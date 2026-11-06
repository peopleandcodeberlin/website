<script lang="ts">
	/**
	 * Liquid chrome that gradually turns into chrome cubes.
	 *
	 * Along the tube, four stages blend into each other:
	 *   1. smooth liquid chrome
	 *   2. faint seams appear on the surface in a grid that follows the tube
	 *   3. cells are replaced by cubes sitting flush in the surface (tiles that still read as a ring)
	 *   4. cubes come loose, tumble away and shrink
	 * A tapering metal core sits underneath the tile layer, so gaps always show metal, never a hollow tube.
	 */
	import * as THREE from 'three';
	import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
	import { studioEnvironment, contactShadow, chromeMaterial, makeRenderer } from '#lib/lab/studio.ts';

	type Shape = 'ring' | 'snake' | 'knot';
	type Props = {
		shape?: Shape;
		/** 'out' = dissolve into cubes, 'in' = cubes assemble into metal */
		direction?: 'out' | 'in';
		/** cubes around the tube's circumference (pixel size) */
		around?: number;
		speed?: number;
		/** how far loose cubes travel */
		flow?: number;
		/** 0..1 iridescence */
		film?: number;
		shadow?: boolean;
		label?: string;
	};
	let {
		shape = 'ring',
		direction = 'out',
		around = 12,
		speed = 0.07,
		flow = 1.5,
		film = 0.7,
		shadow = true,
		label = 'A liquid chrome ring that gradually turns into chrome cubes which drift away'
	}: Props = $props();

	let wrap = $state<HTMLElement>();
	let canvas = $state<HTMLCanvasElement>();

	const hash = (x: number, y: number, z = 0) => {
		const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
		return h - Math.floor(h);
	};
	const sstep = (a: number, b: number, x: number) => {
		const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
		return t * t * (3 - 2 * t);
	};

	class RingCurve extends THREE.Curve<THREE.Vector3> {
		constructor() {
			super();
		}
		getPoint(t: number, target = new THREE.Vector3()) {
			const a = t * Math.PI * 2;
			return target.set(1.1 * Math.cos(a), 1.1 * Math.sin(a), 0);
		}
	}
	class KnotCurve extends THREE.Curve<THREE.Vector3> {
		constructor() {
			super();
		}
		getPoint(t: number, target = new THREE.Vector3()) {
			const p = 2, q = 3, r = 0.95, u = t * p * Math.PI * 2, cs = Math.cos((q / p) * u);
			return target.set(r * (2 + cs) * 0.5 * Math.cos(u), r * (2 + cs) * 0.5 * Math.sin(u), r * Math.sin((q / p) * u) * 0.5);
		}
	}

	/** A cube with softly rounded edges and very slightly convex faces, so it reflects like chrome. */
	function chromeCube(n = 8, detail = 6) {
		let g: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, detail);
		g.deleteAttribute('normal');
		g.deleteAttribute('uv');
		g = mergeVertices(g);
		const p = g.attributes.position, v = new THREE.Vector3();
		for (let i = 0; i < p.count; i++) {
			v.fromBufferAttribute(p, i);
			const r = Math.pow(Math.abs(v.x) ** n + Math.abs(v.y) ** n + Math.abs(v.z) ** n, 1 / n);
			v.multiplyScalar(0.5 / r);
			p.setXYZ(i, v.x, v.y, v.z);
		}
		g.computeVertexNormals();
		return g;
	}

	/** progress s(u): 0 = fully liquid, 1 = fully dissolved */
	function build(kind: Shape) {
		if (kind === 'snake') {
			const pts: THREE.Vector3[] = [];
			for (let i = 0; i <= 40; i++) {
				const t = i / 40;
				pts.push(new THREE.Vector3(-2.6 + t * 4.6, 0.55 * Math.sin(t * Math.PI * 2.2 + 0.5), 0.3 * Math.cos(t * Math.PI * 1.6)));
			}
			return {
				curve: new THREE.CatmullRomCurve3(pts) as THREE.Curve<THREE.Vector3>,
				closed: false,
				r: 0.3,
				s: (u: number) => u,
				drift: new THREE.Vector3(1, 0.12, 0),
				tilt: [0.15, -0.25],
				startCap: true
			};
		}
		if (kind === 'knot') {
			return {
				curve: new KnotCurve(),
				closed: true,
				r: 0.3,
				s: (u: number) => 1 - Math.min(1, Math.abs(u - 0.5) / 0.32),
				drift: new THREE.Vector3(0.8, 0.3, 0.2),
				tilt: [0.18, -0.35],
				startCap: false
			};
		}
		return {
			curve: new RingCurve(),
			closed: true,
			r: 0.3,
			// both arms transform towards the right side (u = 0)
			s: (u: number) => 1 - Math.min(u, 1 - u) / 0.5,
			drift: new THREE.Vector3(1, 0.3, 0.2),
			tilt: [0.75, -0.45],
			startCap: false
		};
	}
	// stage curves over progress s
	const seams = (s: number) => sstep(0.28, 0.5, s);
	const tiles = (s: number) => sstep(0.4, 0.62, s);
	const loose = (s: number) => sstep(0.58, 0.95, s);
	const coreK = (s: number) => 1 - sstep(0.72, 0.97, s);

	$effect(() => {
		if (!wrap || !canvas) return;
		const renderer = makeRenderer(canvas);
		const scene = new THREE.Scene();
		const env = studioEnvironment(renderer);
		scene.environment = env.texture;
		const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

		const S = build(shape);
		const Nv = around;
		const cell = (2 * Math.PI * S.r) / Nv;
		const Nu = Math.max(8, Math.round(S.curve.getLength() / cell));
		const KU = 8, KV = 4;
		const TU = Nu * KU, RV = Nv * KV;

		// outer skin
		const geo = new THREE.TubeGeometry(S.curve, TU, S.r, RV, S.closed);
		const pos = geo.attributes.position, nor = geo.attributes.normal;
		const vid = (i: number, j: number) => i * (RV + 1) + j;

		// per-cell state: replaced by a cube? how strong are the seams?
		type Cell = {
			rest: THREE.Vector3;
			q: THREE.Quaternion;
			out: THREE.Vector3;
			scale: THREE.Vector3;
			loose: number;
			h: number;
			seed: number;
			axis: THREE.Vector3;
		};
		const cellsArr: Cell[] = [];
		const maskData = new Uint8Array(Nu * Nv * 4);
		const a = new THREE.Vector3(), b = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3();
		const m4 = new THREE.Matrix4();
		const depth = cell * 0.95;
		for (let cv = 0; cv < Nv; cv++) {
			for (let cu = 0; cu < Nu; cu++) {
				const u = (cu + 0.5) / Nu;
				const s = S.s(u);
				const h = hash(cu, cv);
				const k = (cv * Nu + cu) * 4;
				maskData[k + 1] = Math.round(seams(s) * 255);
				if (h >= tiles(s)) continue;
				maskData[k] = 255;
				const i = cu * KU + KU / 2, j = cv * KV + KV / 2;
				const p = new THREE.Vector3().fromBufferAttribute(pos, vid(i, j));
				Z.fromBufferAttribute(nor, vid(i, j)).normalize();
				a.fromBufferAttribute(pos, vid(i, j + KV / 2));
				b.fromBufferAttribute(pos, vid(i, j - KV / 2));
				const w = a.distanceTo(b);
				X.subVectors(a, b).normalize();
				a.fromBufferAttribute(pos, vid(i + KU / 2, j));
				b.fromBufferAttribute(pos, vid(i - KU / 2, j));
				const l = a.distanceTo(b);
				Y.crossVectors(Z, X).normalize();
				X.crossVectors(Y, Z).normalize();
				m4.makeBasis(X, Y, Z);
				cellsArr.push({
					rest: p.clone().addScaledVector(Z, -depth / 2 + 0.004),
					q: new THREE.Quaternion().setFromRotationMatrix(m4),
					out: Z.clone(),
					scale: new THREE.Vector3(w * 0.95, l * 0.95, depth),
					loose: loose(s),
					h: hash(cu + 11, cv + 5),
					seed: hash(cu + 3.1, cv + 7.7),
					axis: new THREE.Vector3(hash(cu, cv + 1) - 0.5, hash(cu + 1, cv) - 0.5, hash(cu + 2, cv + 2) - 0.5).normalize()
				});
			}
		}
		const mask = new THREE.DataTexture(maskData, Nu, Nv, THREE.RGBAFormat);
		mask.magFilter = mask.minFilter = THREE.NearestFilter;
		mask.needsUpdate = true;

		const skinMat = chromeMaterial({ iridescence: film });
		skinMat.defines = { USE_UV: '' };
		skinMat.onBeforeCompile = (sh) => {
			sh.uniforms.uMask = { value: mask };
			sh.uniforms.uCells = { value: new THREE.Vector2(Nu, Nv) };
			sh.fragmentShader = sh.fragmentShader
				.replace('#include <common>', '#include <common>\nuniform sampler2D uMask;\nuniform vec2 uCells;')
				.replace(
					'#include <roughnessmap_fragment>',
					`#include <roughnessmap_fragment>
					vec4 mk = texture2D(uMask, vUv);
					if (mk.r > 0.5) discard;
					vec2 cf = fract(vUv * uCells);
					float ed = min(min(cf.x, 1.0 - cf.x), min(cf.y, 1.0 - cf.y));
					float gw = mk.g * 0.075;
					float groove = gw > 0.001 ? 1.0 - smoothstep(gw * 0.35, gw, ed) : 0.0;
					diffuseColor.rgb *= 1.0 - 0.82 * groove;
					roughnessFactor = mix(roughnessFactor, 0.35, groove);`
				)
				.replace(
					'#include <lights_physical_fragment>',
					'#include <lights_physical_fragment>\n#ifdef USE_IRIDESCENCE\nmaterial.iridescence *= 1.0 - groove;\n#endif'
				);
		};

		const group = new THREE.Group();
		scene.add(group);
		group.add(new THREE.Mesh(geo, skinMat));

		// metal core under the tile layer, tapering to nothing where the cubes have left
		const coreGeo = new THREE.TubeGeometry(S.curve, TU, S.r - depth * 0.9, 32, S.closed);
		{
			const cp = coreGeo.attributes.position, P = new THREE.Vector3();
			for (let i = 0; i <= TU; i++) {
				const u = (S.closed && i === TU ? 0 : i) / TU;
				S.curve.getPointAt(u, P);
				const k = coreK(S.s(u));
				for (let j = 0; j <= 32; j++) {
					const id = i * 33 + j;
					a.fromBufferAttribute(cp, id).sub(P).multiplyScalar(k).add(P);
					cp.setXYZ(id, a.x, a.y, a.z);
				}
			}
			coreGeo.computeVertexNormals();
		}
		const coreMat = chromeMaterial({ iridescence: film * 0.6, roughness: 0.12 });
		group.add(new THREE.Mesh(coreGeo, coreMat));

		if (S.startCap) {
			const cap = new THREE.Mesh(new THREE.SphereGeometry(S.r, 48, 24), chromeMaterial({ iridescence: film }));
			cap.position.copy(S.curve.getPointAt(0));
			group.add(cap);
		}

		const cubeGeo = chromeCube();
		const cubeMat = chromeMaterial({ roughness: 0.05, iridescence: Math.min(1, film + 0.1) });
		const cubes = new THREE.InstancedMesh(cubeGeo, cubeMat, cellsArr.length);
		cubes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
		cubes.frustumCulled = false;
		group.add(cubes);

		const sh = contactShadow(0.22);
		if (shadow) scene.add(sh);

		// tilt the object, then centre it inside an untilted pivot that handles sway and pointer
		const pivot = new THREE.Group();
		scene.remove(group);
		pivot.add(group);
		scene.add(pivot);
		group.rotation.set(S.tilt[0], S.tilt[1], 0);
		pivot.updateMatrixWorld(true);
		const tilted = new THREE.Box3().setFromObject(group.children[0]);
		const size = tilted.getSize(new THREE.Vector3());
		group.position.sub(tilted.getCenter(new THREE.Vector3()));
		sh.position.set(0, -size.y / 2 - 0.5, 0);
		sh.scale.set(size.x * 1.1, size.z * 1.4 + 1, 1);

		const resize = () => {
			const W = wrap!.clientWidth, H = wrap!.clientHeight;
			renderer.setSize(W, H, false);
			camera.aspect = W / H;
			const fit = Math.max((size.x + 1.2) / camera.aspect, size.y) * 1.2 + 0.6;
			camera.position.set(0, 0.25, fit / (2 * Math.tan(THREE.MathUtils.degToRad(15))));
			camera.lookAt(0.25, 0, 0);
			camera.updateProjectionMatrix();
		};
		const ro = new ResizeObserver(resize);
		ro.observe(wrap);
		resize();

		let tx = 0, ty = 0, rx = 0, ry = 0;
		const move = (e: PointerEvent) => {
			const r = wrap!.getBoundingClientRect();
			tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
			ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
		};
		const leave = () => (tx = ty = 0);
		wrap.addEventListener('pointermove', move);
		wrap.addEventListener('pointerleave', leave);

		let visible = true, raf = 0, t = 0, last = 0;
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
		io.observe(wrap);

		const drift = S.drift.clone().normalize();
		const P = new THREE.Vector3(), Q = new THREE.Quaternion(), SC = new THREE.Vector3(), tumble = new THREE.Quaternion();
		const frame = (now: number) => {
			raf = requestAnimationFrame(frame);
			if (!visible) return;
			const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
			last = now;
			if (!reduced) t += dt;

			for (let i = 0; i < cellsArr.length; i++) {
				const c = cellsArr[i];
				if (c.h >= c.loose) {
					m4.compose(c.rest, c.q, c.scale);
					cubes.setMatrixAt(i, m4);
					continue;
				}
				let ph = (t * speed + c.seed) % 1;
				if (direction === 'in') ph = 1 - ph;
				// cubes ease out of their slot, then drift and tumble
				const travel = Math.pow(ph, 1.7) * flow * (0.4 + 0.6 * c.loose);
				P.copy(c.rest)
					.addScaledVector(c.out, Math.min(ph * 6, 1) * c.scale.z * 0.6 + travel * 0.45)
					.addScaledVector(drift, travel)
					.add(SC.set(0, Math.sin(ph * 3 + c.seed * 9) * 0.08 * ph, 0));
				tumble.setFromAxisAngle(c.axis, Math.pow(ph, 1.3) * 3.5 * (0.5 + c.seed));
				Q.copy(c.q).multiply(tumble);
				const grow = Math.min(1, ph / 0.03);
				const k = grow * (1 - 0.7 * ph);
				const cube = Math.max(c.scale.x, c.scale.y);
				// the tile becomes a true cube as it leaves
				const f = Math.min(1, ph * 5);
				SC.set(
					(c.scale.x + (cube - c.scale.x) * f) * k,
					(c.scale.y + (cube - c.scale.y) * f) * k,
					(c.scale.z + (cube - c.scale.z) * f) * k
				);
				m4.compose(P, Q, SC);
				cubes.setMatrixAt(i, m4);
			}
			cubes.instanceMatrix.needsUpdate = true;

			rx += (ty * 0.15 - rx) * 0.05;
			ry += (tx * 0.3 - ry) * 0.05;
			pivot.rotation.set(rx, Math.sin(t * 0.22) * 0.18 + ry, 0);
			renderer.render(scene, camera);
		};
		raf = requestAnimationFrame(frame);

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			io.disconnect();
			wrap?.removeEventListener('pointermove', move);
			wrap?.removeEventListener('pointerleave', leave);
			geo.dispose();
			coreGeo.dispose();
			cubeGeo.dispose();
			skinMat.dispose();
			coreMat.dispose();
			cubeMat.dispose();
			cubes.dispose();
			mask.dispose();
			env.dispose();
			renderer.dispose();
		};
	});
</script>

<div class="dissolve3d" bind:this={wrap} role="img" aria-label={label}>
	<canvas bind:this={canvas}></canvas>
</div>

<style>
	.dissolve3d {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 320px;
	}
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
</style>
