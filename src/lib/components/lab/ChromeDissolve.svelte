<script lang="ts">
	/**
	 * Liquid chrome that crystallises into chrome pixels.
	 *
	 * The surface is divided into a grid of cells (in UV space). Cells in the dissolve zone are cut
	 * out of the mesh and replaced by small chrome cubes that sit exactly in the hole, then tumble
	 * and drift away, shrink and respawn. Same material and studio light as the renders, so the
	 * reflections stay continuous between the liquid part and the pixel part.
	 */
	import * as THREE from 'three';
	import { studioEnvironment, contactShadow, chromeMaterial, makeRenderer } from '#lib/lab/studio.ts';

	type Shape = 'ring' | 'snake' | 'knot';
	type Props = {
		shape?: Shape;
		/** 'out' = dissolve into pixels, 'in' = pixels assemble into metal */
		direction?: 'out' | 'in';
		/** cubes per lap of the ring (resolution of the pixel grid) */
		cells?: number;
		speed?: number;
		/** how far the cubes travel */
		flow?: number;
		/** 0..1 iridescence */
		film?: number;
		shadow?: boolean;
		label?: string;
	};
	let {
		shape = 'ring',
		direction = 'out',
		cells = 120,
		speed = 0.09,
		flow = 1.05,
		film = 0.55,
		shadow = true,
		label = 'A chrome ring, half of it dissolving into small chrome cubes'
	}: Props = $props();

	let wrap = $state<HTMLElement>();
	let canvas = $state<HTMLCanvasElement>();

	const hash = (x: number, y: number) => {
		const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
		return h - Math.floor(h);
	};
	const sstep = (a: number, b: number, x: number) => {
		const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
		return t * t * (3 - 2 * t);
	};

	function build(kind: Shape) {
		if (kind === 'snake') {
			const pts: THREE.Vector3[] = [];
			for (let i = 0; i <= 40; i++) {
				const t = i / 40;
				pts.push(new THREE.Vector3(-2.6 + t * 4.6, 0.55 * Math.sin(t * Math.PI * 2.2 + 0.5), 0.3 * Math.cos(t * Math.PI * 1.6)));
			}
			const curve = new THREE.CatmullRomCurve3(pts);
			return {
				geo: new THREE.TubeGeometry(curve, 360, 0.3, 36, false),
				US: 360,
				VS: 36,
				uMajor: true,
				// dissolve the last part of the tube
				amount: (u: number) => sstep(0.42, 0.95, u),
				drift: new THREE.Vector3(1, 0.12, 0),
				cap: curve.getPoint(0),
				aspect: 0.28
			};
		}
		if (kind === 'knot') {
			return {
				geo: new THREE.TorusKnotGeometry(0.95, 0.3, 480, 36, 2, 3),
				US: 480,
				VS: 36,
				uMajor: true,
				amount: (u: number) => 1 - sstep(0.03, 0.2, Math.min(Math.abs(u - 0.5), 1 - Math.abs(u - 0.5)) * 1),
				drift: new THREE.Vector3(0.8, 0.3, 0.2),
				cap: null,
				aspect: 0.3
			};
		}
		// ring: TorusGeometry uv.x runs around the ring, uv.y around the tube
		return {
			geo: new THREE.TorusGeometry(1.1, 0.3, 36, 360),
			US: 360,
			VS: 36,
			uMajor: true,
			// the right half crumbles, fully gone around u = 0 (the +x side)
			amount: (u: number) => 1 - sstep(0.03, 0.27, Math.min(u, 1 - u)),
			drift: new THREE.Vector3(1, 0.25, 0.15),
			cap: null,
			aspect: 0.3
		};
	}

	$effect(() => {
		if (!wrap || !canvas) return;
		const renderer = makeRenderer(canvas);
		const scene = new THREE.Scene();
		const env = studioEnvironment(renderer);
		scene.environment = env.texture;
		const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

		const S = build(shape);
		const Nu = cells;
		const Nv = Math.max(6, Math.round(cells * S.aspect * 0.5));

		// mask texture: 255 = cell is cut out of the surface
		const maskData = new Uint8Array(Nu * Nv * 4);
		const mask = new THREE.DataTexture(maskData, Nu, Nv, THREE.RGBAFormat);
		mask.magFilter = mask.minFilter = THREE.NearestFilter;

		const mat = chromeMaterial({ side: THREE.DoubleSide, iridescence: film });
		mat.defines = { USE_UV: '' };
		mat.onBeforeCompile = (sh) => {
			sh.uniforms.uMask = { value: mask };
			sh.vertexShader = sh.vertexShader
				.replace('#include <common>', '#include <common>\nattribute vec3 aCap;\nvarying vec3 vCapN;')
				.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCapN = normalize(normalMatrix * aCap);');
			sh.fragmentShader = sh.fragmentShader
				.replace('#include <common>', '#include <common>\nuniform sampler2D uMask;\nvarying vec3 vCapN;')
				.replace(
					'#include <clipping_planes_fragment>',
					'#include <clipping_planes_fragment>\nif (texture2D(uMask, vUv).r > 0.5) discard;'
				)
				// Looking through a hole we see the inside of the tube. Shade those back faces as the
				// flat cut face of a solid bar instead, so the object reads as solid metal.
				.replace(
					'#include <normal_fragment_begin>',
					'#include <normal_fragment_begin>\nif (!gl_FrontFacing) { normal = normalize(normalize(vCapN) + vec3(0.0, 0.15, 0.7)); nonPerturbedNormal = normal; }'
				)
				.replace(
					'#include <lights_physical_fragment>',
					'#include <lights_physical_fragment>\nif (!gl_FrontFacing) { material.roughness = max(material.roughness, 0.28); diffuseColor.rgb *= 0.92;\n#ifdef USE_IRIDESCENCE\nmaterial.iridescence = 0.0;\n#endif\n}'
				);
		};
		const group = new THREE.Group();
		scene.add(group);
		const mesh = new THREE.Mesh(S.geo, mat);
		group.add(mesh);
		if (S.cap) {
			const cap = new THREE.Mesh(new THREE.SphereGeometry(0.3, 48, 24), chromeMaterial({ iridescence: film }));
			cap.position.copy(S.cap);
			group.add(cap);
		}

		// sample surface positions/normals/tangents per cell centre from the geometry's vertex grid
		const pos = S.geo.attributes.position, nor = S.geo.attributes.normal, uv = S.geo.attributes.uv;
		const grid = new Map<string, number>();
		for (let i = 0; i < pos.count; i++) grid.set(`${Math.round(uv.getX(i) * S.US)},${Math.round(uv.getY(i) * S.VS)}`, i);
		const at = (u: number, v: number) => grid.get(`${Math.round(u * S.US)},${Math.round(v * S.VS)}`) ?? 0;

		// per-vertex cut-face direction: along the tube, pointing towards the dissolving side
		const cap = new Float32Array(pos.count * 3);
		const a = new THREE.Vector3(), b = new THREE.Vector3();
		for (let i = 0; i < pos.count; i++) {
			const u = uv.getX(i), v = uv.getY(i), du = 1 / S.US;
			a.fromBufferAttribute(pos, at(Math.min(1, u + du), v));
			b.fromBufferAttribute(pos, at(Math.max(0, u - du), v));
			const g = S.amount(Math.min(1, u + 0.01)) - S.amount(Math.max(0, u - 0.01));
			a.sub(b).normalize().multiplyScalar(g >= 0 ? 1 : -1);
			cap.set([a.x, a.y, a.z], i * 3);
		}
		S.geo.setAttribute('aCap', new THREE.BufferAttribute(cap, 3));

		type Cell = { p: THREE.Vector3; q: THREE.Quaternion; n: THREE.Vector3; seed: number; h: number; amount: number; size: number; axis: THREE.Vector3 };
		const cellList: Cell[] = [];
		const tmpT = new THREE.Vector3(), tmpB = new THREE.Vector3(), m4 = new THREE.Matrix4();
		const uvGapU = 1 / Nu, uvGapV = 1 / Nv;
		for (let y = 0; y < Nv; y++) {
			for (let x = 0; x < Nu; x++) {
				const u = (x + 0.5) / Nu, v = (y + 0.5) / Nv;
				const i0 = at(u, v), i1 = at(Math.min(1, u + uvGapU * 0.5), v), i2 = at(u, Math.min(1, v + uvGapV * 0.5));
				const p = new THREE.Vector3().fromBufferAttribute(pos, i0);
				const n = new THREE.Vector3().fromBufferAttribute(nor, i0).normalize();
				tmpT.fromBufferAttribute(pos, i1).sub(p);
				const lenU = tmpT.length() * 2;
				tmpT.normalize();
				tmpB.fromBufferAttribute(pos, i2).sub(p);
				const lenV = tmpB.length() * 2;
				tmpB.crossVectors(n, tmpT).normalize();
				tmpT.crossVectors(tmpB, n).normalize();
				m4.makeBasis(tmpT, tmpB, n);
				const q = new THREE.Quaternion().setFromRotationMatrix(m4);
				cellList.push({
					p,
					q,
					n,
					seed: hash(x + 3.1, y + 7.7),
					h: hash(x, y),
					amount: S.amount(u),
					size: Math.min(lenU, lenV) * 0.95,
					axis: new THREE.Vector3(hash(x, y + 1) - 0.5, hash(x + 1, y) - 0.5, hash(x + 2, y + 2) - 0.5).normalize()
				});
			}
		}

		const cubeMat = chromeMaterial({ roughness: 0.1, iridescence: Math.min(1, film + 0.2) });
		const cubes = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), cubeMat, cellList.length);
		cubes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
		group.add(cubes);

		const sh = contactShadow(0.2);
		if (shadow) scene.add(sh);

		// frame the object
		const box = new THREE.Box3().setFromObject(group);
		const size = box.getSize(new THREE.Vector3()), centre = box.getCenter(new THREE.Vector3());
		group.position.sub(centre);
		sh.position.set(0, -size.y / 2 - 0.45, 0);
		sh.scale.set(size.x * 1.1, size.z * 1.2 + 1, 1);

		let W = 0, H = 0;
		const resize = () => {
			W = wrap!.clientWidth;
			H = wrap!.clientHeight;
			renderer.setSize(W, H, false);
			camera.aspect = W / H;
			const fit = Math.max(size.x / camera.aspect, size.y) * 1.25 + 0.8;
			camera.position.set(0, 0.35, fit / (2 * Math.tan(THREE.MathUtils.degToRad(15))));
			camera.lookAt(0, 0, 0);
			camera.updateProjectionMatrix();
		};
		const ro = new ResizeObserver(resize);
		ro.observe(wrap);
		resize();

		// pointer tilt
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

			// the edge shimmers: cells near the threshold flip in and out over time
			let k = 0;
			for (let i = 0; i < cellList.length; i++) {
				const c = cellList[i];
				const thresh = c.amount + 0.07 * Math.sin(t * 0.6 + c.seed * 6.283);
				const cut = c.h < thresh;
				maskData[k] = cut ? 255 : 0;
				k += 4;
				if (!cut) {
					m4.makeScale(0, 0, 0);
					cubes.setMatrixAt(i, m4);
					continue;
				}
				let ph = (t * speed + c.seed) % 1;
				if (direction === 'in') ph = 1 - ph;
				const travel = Math.pow(ph, 1.8) * flow * (0.35 + 0.65 * c.amount);
				P.copy(c.p)
					.addScaledVector(c.n, travel * 0.55)
					.addScaledVector(drift, travel)
					.add(SC.set(0, Math.sin(ph * 3 + c.seed * 9) * 0.12 * ph, 0));
				tumble.setFromAxisAngle(c.axis, ph * 4 * (0.5 + c.seed));
				Q.copy(c.q).multiply(tumble);
				const grow = Math.min(1, ph / 0.04);
				const s = c.size * grow * (1 - 0.65 * ph);
				m4.compose(P, Q, SC.set(s, s, s));
				cubes.setMatrixAt(i, m4);
			}
			mask.needsUpdate = true;
			cubes.instanceMatrix.needsUpdate = true;

			rx += (ty * 0.18 - rx) * 0.05;
			ry += (tx * 0.35 - ry) * 0.05;
			group.rotation.set(0.18 + rx, -0.35 + Math.sin(t * 0.25) * 0.25 + ry, 0);
			renderer.render(scene, camera);
		};
		raf = requestAnimationFrame(frame);

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			io.disconnect();
			wrap?.removeEventListener('pointermove', move);
			wrap?.removeEventListener('pointerleave', leave);
			S.geo.dispose();
			mat.dispose();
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
