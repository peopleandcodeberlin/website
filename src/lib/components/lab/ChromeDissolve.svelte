<script lang="ts">
	/**
	 * Liquid chrome that crystallises into chrome pixels, and stays solid while doing it.
	 *
	 * The object is a tube along a curve (ring, snake or knot). In the dissolve zone the smooth
	 * mesh is cut off cleanly at a cross-section, and the tube's whole volume continues as a stack
	 * of chrome voxels (inner cubes included). Loose voxels tumble away, shrink and respawn, so you
	 * always look at more metal behind them, never into a hollow shell.
	 */
	import * as THREE from 'three';
	import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
	import { studioEnvironment, contactShadow, chromeMaterial, makeRenderer } from '#lib/lab/studio.ts';

	type Shape = 'ring' | 'snake' | 'knot';
	type Props = {
		shape?: Shape;
		/** 'out' = dissolve into pixels, 'in' = pixels assemble into metal */
		direction?: 'out' | 'in';
		/** number of voxel slices along the whole object (pixel resolution) */
		cells?: number;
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
		cells = 100,
		speed = 0.09,
		flow = 1.05,
		film = 0.55,
		shadow = true,
		label = 'A solid chrome ring, half of it breaking into small chrome cubes'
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
				amount: (u: number) => sstep(0.55, 0.97, u),
				drift: new THREE.Vector3(1, 0.12, 0),
				startCap: true
			};
		}
		if (kind === 'knot') {
			return {
				curve: new KnotCurve(),
				closed: true,
				r: 0.3,
				amount: (u: number) => 1 - sstep(0.05, 0.16, Math.abs(u - 0.5)),
				drift: new THREE.Vector3(0.8, 0.3, 0.2),
				startCap: false
			};
		}
		return {
			curve: new RingCurve(),
			closed: true,
			r: 0.3,
			// the right half breaks up, fully loose around u = 0 (the +x side)
			amount: (u: number) => 1 - sstep(0.07, 0.2, Math.min(u, 1 - u)),
			drift: new THREE.Vector3(1, 0.25, 0.15),
			startCap: false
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
		const length = S.curve.getLength();
		const c = length / Nu; // voxel size

		// 1D mask along the tube: slices in the dissolve zone are cut out of the smooth mesh
		const zone = new Uint8Array(Nu);
		const maskData = new Uint8Array(Nu * 4);
		for (let s = 0; s < Nu; s++) {
			zone[s] = S.amount((s + 0.5) / Nu) > 0.004 ? 1 : 0;
			maskData[s * 4] = zone[s] ? 255 : 0;
		}
		const mask = new THREE.DataTexture(maskData, Nu, 1, THREE.RGBAFormat);
		mask.magFilter = mask.minFilter = THREE.NearestFilter;
		mask.needsUpdate = true;

		const geo = new THREE.TubeGeometry(S.curve, Math.max(Nu * 4, 360), S.r, 48, S.closed);
		const mat = chromeMaterial({ iridescence: film });
		mat.defines = { USE_UV: '' };
		mat.onBeforeCompile = (sh) => {
			sh.uniforms.uMask = { value: mask };
			sh.fragmentShader = sh.fragmentShader
				.replace('#include <common>', '#include <common>\nuniform sampler2D uMask;')
				.replace(
					'#include <clipping_planes_fragment>',
					'#include <clipping_planes_fragment>\nif (texture2D(uMask, vec2(vUv.x, 0.5)).r > 0.5) discard;'
				);
		};
		const group = new THREE.Group();
		scene.add(group);
		const mesh = new THREE.Mesh(geo, mat);
		group.add(mesh);
		if (S.startCap) {
			const cap = new THREE.Mesh(new THREE.SphereGeometry(S.r, 48, 24), chromeMaterial({ iridescence: film }));
			cap.position.copy(S.curve.getPointAt(0));
			group.add(cap);
		}
		const box = new THREE.Box3().setFromObject(group);

		// voxels: fill the tube's volume slice by slice in the dissolve zone
		const frames = S.curve.computeFrenetFrames(Nu * 2, S.closed);
		type Vox = { p: THREE.Vector3; q: THREE.Quaternion; out: THREE.Vector3; amount: number; h: number; seed: number; axis: THREE.Vector3 };
		const vox: Vox[] = [];
		const G = Math.ceil((2 * S.r) / c) + 1;
		const reach = (S.r + c * 0.4) ** 2;
		const m4 = new THREE.Matrix4();
		for (let s = 0; s < Nu; s++) {
			if (!zone[s]) continue;
			const u = (s + 0.5) / Nu;
			const P = S.curve.getPointAt(u);
			const T = frames.tangents[2 * s + 1], N = frames.normals[2 * s + 1], B = frames.binormals[2 * s + 1];
			m4.makeBasis(N, B, T);
			const q = new THREE.Quaternion().setFromRotationMatrix(m4);
			const amount = S.amount(u);
			for (let gy = 0; gy < G; gy++) {
				for (let gx = 0; gx < G; gx++) {
					const ox = (gx + 0.5 - G / 2) * c, oy = (gy + 0.5 - G / 2) * c;
					if (ox * ox + oy * oy > reach) continue;
					const p = P.clone().addScaledVector(N, ox).addScaledVector(B, oy);
					const out = N.clone().multiplyScalar(ox).addScaledVector(B, oy);
					// inner voxels are a bit less likely to come loose than outer ones
					const depth = Math.sqrt(ox * ox + oy * oy) / S.r;
					vox.push({
						p,
						q,
						out: out.lengthSq() > 1e-6 ? out.normalize() : T.clone(),
						amount: amount * (0.75 + 0.25 * depth),
						h: hash(s, gx, gy),
						seed: hash(s + 3.1, gx + 7.7, gy + 1.3),
						axis: new THREE.Vector3(hash(s, gx + 1, gy) - 0.5, hash(s + 1, gx, gy) - 0.5, hash(s, gx, gy + 2) - 0.5).normalize()
					});
				}
			}
		}

		const cubeMat = chromeMaterial({ roughness: 0.06, iridescence: Math.min(1, film + 0.15) });
		const cubeGeo = new RoundedBoxGeometry(1, 1, 1, 2, 0.14);
		const cubes = new THREE.InstancedMesh(cubeGeo, cubeMat, vox.length);
		cubes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
		cubes.frustumCulled = false;
		group.add(cubes);

		const sh = contactShadow(0.2);
		if (shadow) scene.add(sh);
		const size = box.getSize(new THREE.Vector3()), centre = box.getCenter(new THREE.Vector3());
		group.position.sub(centre);
		sh.position.set(0, -size.y / 2 - 0.45, 0);
		sh.scale.set(size.x * 1.1, size.z * 1.2 + 1, 1);

		const resize = () => {
			const W = wrap!.clientWidth, H = wrap!.clientHeight;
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
		const rest = c * 0.97;
		const frame = (now: number) => {
			raf = requestAnimationFrame(frame);
			if (!visible) return;
			const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
			last = now;
			if (!reduced) t += dt;

			for (let i = 0; i < vox.length; i++) {
				const v = vox[i];
				const loose = v.h < v.amount + 0.06 * Math.sin(t * 0.6 + v.seed * 6.283);
				if (!loose) {
					m4.compose(v.p, v.q, SC.set(rest, rest, rest));
					cubes.setMatrixAt(i, m4);
					continue;
				}
				let ph = (t * speed + v.seed) % 1;
				if (direction === 'in') ph = 1 - ph;
				const travel = Math.pow(ph, 1.8) * flow * (0.35 + 0.65 * v.amount);
				P.copy(v.p)
					.addScaledVector(v.out, travel * 0.5)
					.addScaledVector(drift, travel)
					.add(SC.set(0, Math.sin(ph * 3 + v.seed * 9) * 0.1 * ph, 0));
				tumble.setFromAxisAngle(v.axis, ph * 4 * (0.5 + v.seed));
				Q.copy(v.q).multiply(tumble);
				const grow = Math.min(1, ph / 0.04);
				const s = rest * grow * (1 - 0.65 * ph);
				m4.compose(P, Q, SC.set(s, s, s));
				cubes.setMatrixAt(i, m4);
			}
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
			geo.dispose();
			cubeGeo.dispose();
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
