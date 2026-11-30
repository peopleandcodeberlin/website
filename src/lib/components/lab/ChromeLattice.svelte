<script lang="ts">
	/**
	 * A grid of chrome cubes that behaves like liquid: the pointer pushes a wave through it,
	 * clicks drop ripples, and part of the grid can be melted into a molten edge.
	 * Optional mask shapes the grid (the PeaC plus).
	 */
	import * as THREE from 'three';
	import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
	import { studioEnvironment, contactShadow, chromeMaterial, makeRenderer } from '#lib/lab/studio.ts';

	type Props = { n?: number; mask?: 'square' | 'plus'; melt?: boolean; hint?: boolean; zoom?: number; shadow?: boolean; label?: string };
	let {
		n = 16,
		mask = 'square',
		melt = true,
		hint = true,
		zoom = 1,
		shadow = true,
		label = 'A grid of chrome cubes rippling like liquid'
	}: Props = $props();

	let wrap = $state<HTMLElement>();
	let canvas = $state<HTMLCanvasElement>();

	$effect(() => {
		if (!wrap || !canvas) return;
		const renderer = makeRenderer(canvas);
		const scene = new THREE.Scene();
		const env = studioEnvironment(renderer, { rotation: 0.6 });
		scene.environment = env.texture;
		const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

		const size = 3.2, step = size / n, cube = step * 0.86;
		const inMask = (x: number, y: number) => {
			if (mask === 'square') return true;
			const t = n / 3;
			return (x >= t && x < 2 * t) || (y >= t && y < 2 * t);
		};
		const cells: { x: number; z: number; i: number; j: number; seed: number }[] = [];
		for (let j = 0; j < n; j++)
			for (let i = 0; i < n; i++)
				if (inMask(i, j))
					cells.push({ i, j, x: (i + 0.5) * step - size / 2, z: (j + 0.5) * step - size / 2, seed: Math.random() });

		const mat = chromeMaterial({ roughness: 0.08, iridescence: 0.75 });
		const geo = new RoundedBoxGeometry(cube, cube, cube, 3, cube * 0.18);
		const cubes = new THREE.InstancedMesh(geo, mat, cells.length);
		cubes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
		const group = new THREE.Group();
		group.add(cubes);
		scene.add(group);

		const sh = contactShadow(0.28);
		sh.position.y = -0.55;
		sh.scale.set(size * 1.6, size * 1.6, 1);
		if (shadow) scene.add(sh);

		const resize = () => {
			const W = wrap!.clientWidth, H = wrap!.clientHeight;
			renderer.setSize(W, H, false);
			camera.aspect = W / H;
			// zoom > 1 moves the camera back, e.g. to fit the whole plus in a tight box
			const d = (5.4 * zoom) / Math.min(1, camera.aspect * 0.9);
			camera.position.set(d * 0.45, d * 0.48, d * 0.78);
			// the plus is centred in its box; the square grid leaves room for its molten edge
			if (mask === 'plus') camera.lookAt(0, -0.2, 0);
			else camera.lookAt(0.2, -0.15, 0);
			camera.updateProjectionMatrix();
		};
		const ro = new ResizeObserver(resize);
		ro.observe(wrap);
		resize();

		// pointer → point on the grid plane
		const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
		const hit = new THREE.Vector3(), ndc = new THREE.Vector2();
		let px = 99, pz = 99, hover = 0, hoverT = 0;
		const ripples: { x: number; z: number; t0: number }[] = [];
		let t = 0;
		const toPlane = (e: PointerEvent) => {
			const r = wrap!.getBoundingClientRect();
			ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
			ray.setFromCamera(ndc, camera);
			return ray.ray.intersectPlane(plane, hit);
		};
		const move = (e: PointerEvent) => {
			if (toPlane(e)) {
				px = hit.x;
				pz = hit.z;
				hoverT = 1;
			}
		};
		const down = (e: PointerEvent) => {
			if (toPlane(e)) {
				ripples.push({ x: hit.x, z: hit.z, t0: t });
				if (ripples.length > 5) ripples.shift();
			}
		};
		const leave = () => (hoverT = 0);
		wrap.addEventListener('pointermove', move);
		wrap.addEventListener('pointerdown', down);
		wrap.addEventListener('pointerleave', leave);

		const heightAt = (x: number, z: number) => {
			let h = 0.06 * Math.sin(x * 2.1 + t * 1.3) * Math.sin(z * 1.7 - t * 1.1);
			const d2 = (x - px) ** 2 + (z - pz) ** 2;
			h += hover * 0.35 * Math.exp(-d2 / 0.35);
			for (const r of ripples) {
				const age = t - r.t0, d = Math.hypot(x - r.x, z - r.z);
				h += 0.3 * Math.sin(d * 6 - age * 9) * Math.exp(-age * 1.4) * Math.exp(-((d - age * 1.6) ** 2) / 0.4);
			}
			return h;
		};

		let visible = true, raf = 0, last = 0;
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
		io.observe(wrap);
		const m4 = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), E = new THREE.Euler();
		const frame = (now: number) => {
			raf = requestAnimationFrame(frame);
			if (!visible) return;
			const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
			last = now;
			if (!reduced) t += dt;
			hover += (hoverT - hover) * 0.08;
			while (ripples.length && t - ripples[0].t0 > 3) ripples.shift();

			cells.forEach((c, k) => {
				const h = heightAt(c.x, c.z);
				const hx = heightAt(c.x + 0.05, c.z) - h, hz = heightAt(c.x, c.z + 0.05) - h;
				// the last columns slump and widen into a molten edge
				const slump = melt && mask === 'square' ? Math.min(1, Math.max(0, (c.i - (n - 6)) / 5)) : 0;
				P.set(c.x + slump * step * 0.25, h * (1 + slump) - slump * cube * 0.35 + slump * 0.06 * Math.sin(c.z * 5 + t * 1.6), c.z);
				E.set(hz * 11, 0, -hx * 11);
				Q.setFromEuler(E);
				S.set(1 + slump * 0.32, 1 - slump * 0.62, 1 + slump * 0.2);
				m4.compose(P, Q, S);
				cubes.setMatrixAt(k, m4);
			});
			cubes.instanceMatrix.needsUpdate = true;

			group.rotation.y = -0.15 + Math.sin(t * 0.2) * 0.06;
			renderer.render(scene, camera);
		};
		raf = requestAnimationFrame(frame);

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			io.disconnect();
			wrap?.removeEventListener('pointermove', move);
			wrap?.removeEventListener('pointerdown', down);
			wrap?.removeEventListener('pointerleave', leave);
			geo.dispose();
			mat.dispose();
			env.dispose();
			renderer.dispose();
		};
	});
</script>

<div class="lattice" bind:this={wrap} role="img" aria-label={label}>
	<canvas bind:this={canvas}></canvas>
	{#if hint}<span class="label hint">Move and click</span>{/if}
</div>

<style>
	.lattice {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 320px;
		cursor: pointer;
		touch-action: none;
	}
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.hint {
		position: absolute;
		left: 1rem;
		bottom: 0.8rem;
		color: var(--muted);
		pointer-events: none;
	}
</style>
