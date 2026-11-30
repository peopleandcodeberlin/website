<script lang="ts">
	/**
	 * The PeaC plus that turns into chrome. At rest it is the flat lime logo: five squares,
	 * seen head-on, touching. On hover the same five pieces burst apart a little, grow into cubes
	 * and their material blends from flat lime to the liquid-lattice chrome.
	 */
	import * as THREE from 'three';
	import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
	import { studioEnvironment, chromeMaterial, makeRenderer } from '#lib/lab/studio.ts';
	import Mark from '#lib/components/Mark.svelte';

	type Props = { size?: number; download?: boolean; label?: string };
	let { size = 160, download = false, label = 'The PeaC plus' }: Props = $props();

	let wrap = $state<HTMLElement>();

	/** three.js NeutralToneMapping (Khronos PBR Neutral), on linear RGB. */
	function neutral([r, g, b]: number[]) {
		const start = 0.76, desat = 0.15;
		const x = Math.min(r, g, b);
		const offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
		let c = [r - offset, g - offset, b - offset];
		const peak = Math.max(...c);
		if (peak < start) return c;
		const d = 1 - start;
		const newPeak = 1 - (d * d) / (peak + d - start);
		c = c.map((v) => (v * newPeak) / peak);
		const k = 1 - 1 / (desat * (peak - newPeak) + 1);
		return c.map((v) => v * (1 - k) + newPeak * k);
	}
	/** The emissive colour that comes out of tone mapping as exactly `target`, so the lime matches the flat logo. */
	function preToneMap(target: THREE.Color) {
		const want = [target.r, target.g, target.b];
		let x = [...want];
		for (let i = 0; i < 40; i++) {
			const got = neutral(x);
			x = x.map((v, j) => Math.max(0, v + want[j] - got[j]));
		}
		return new THREE.Color(x[0], x[1], x[2]);
	}
	let canvas = $state<HTMLCanvasElement>();
	let savePng = $state<() => void>();
	let ready = $state(false);

	// camera distance at rest; the flat plus then fills this share of the canvas
	const REST_Z = 8.2;
	const PLUS_SHARE = 3 / (2 * REST_Z * Math.tan((15 * Math.PI) / 180));

	const LIME = preToneMap(new THREE.Color('#d5f55c'));
	const CHROME = new THREE.Color('#f3f3f7');
	const BLACK = new THREE.Color(0x000000);

	$effect(() => {
		if (!wrap || !canvas) return;
		const renderer = makeRenderer(canvas);
		const scene = new THREE.Scene();
		const env = studioEnvironment(renderer, { rotation: 0.6 });
		scene.environment = env.texture;
		const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

		const cells = [
			[0, 1],
			[-1, 0],
			[0, 0],
			[1, 0],
			[0, -1]
		];
		// one material per piece so they can change slightly out of step
		// sharp-ish tile at rest, morphing to the lattice's rounded cube (same vertex layout, different radius)
		const geo = new RoundedBoxGeometry(1, 1, 1, 4, 0.04);
		const round = new RoundedBoxGeometry(1, 1, 1, 4, 0.14);
		geo.morphAttributes.position = [round.getAttribute('position')];
		geo.morphAttributes.normal = [round.getAttribute('normal')];
		const pieces = cells.map(([x, y], k) => {
			const mat = chromeMaterial({ roughness: 0.08, iridescence: 0.75 });
			const mesh = new THREE.Mesh(geo, mat);
			scene.add(mesh);
			// the arms go first, the middle piece last
			return { x, y, mat, mesh, delay: k === 2 ? 0.25 : 0.06 * k };
		});

		const resize = () => {
			renderer.setSize(size, size, false);
			camera.aspect = 1;
			camera.updateProjectionMatrix();
		};
		resize();

		let target = 0, p = 0, t = 0;
		let tx = 0, ty = 0, rx = 0, ry = 0;
		const enter = () => (target = 1);
		const leave = () => {
			target = 0;
			tx = ty = 0;
		};
		const move = (e: PointerEvent) => {
			const r = wrap!.getBoundingClientRect();
			tx = ((e.clientX - r.left) / r.width) * 2 - 1;
			ty = ((e.clientY - r.top) / r.height) * 2 - 1;
		};
		// inside a link (like the header logo) the whole link triggers the burst
		const trigger: HTMLElement = wrap.closest('a') ?? wrap;
		trigger.addEventListener('pointerenter', enter);
		trigger.addEventListener('pointerleave', leave);
		trigger.addEventListener('pointermove', move);

		const smooth = (v: number) => v * v * (3 - 2 * v);
		const local = (v: number, delay: number) => smooth(Math.min(1, Math.max(0, (v - delay) / 0.75)));

		const pose = () => {
			// camera drifts from straight on (flat logo) to the lattice's three-quarter view
			const e = smooth(p);
			camera.position.set(0.9 * e, 1.05 * e, REST_Z - 0.3 * e);
			camera.lookAt(0, 0, 0);
			rx += (ty * 0.3 * e - rx) * 0.08;
			ry += (tx * 0.4 * e - ry) * 0.08;

			for (const piece of pieces) {
				const q = local(p, piece.delay);
				const spread = 1 + 0.16 * q; // squares touch at rest, gaps open up
				const depth = 0.02 + 0.84 * q; // flat tile → cube
				const side = 1 - 0.14 * q; // full square → lattice cube size
				const bob = 0.08 * q * Math.sin(t * 1.4 + piece.x * 1.3 + piece.y * 0.9);
				piece.mesh.position.set(piece.x * spread, piece.y * spread, bob);
				piece.mesh.scale.set(side, side, depth);
				piece.mesh.morphTargetInfluences![0] = q;
				piece.mesh.rotation.set(
					rx + 0.12 * q * Math.sin(t * 1.1 + piece.y),
					ry + 0.12 * q * Math.sin(t * 1.2 + piece.x),
					0
				);

				// flat lime (all emissive, no reflections) → chrome
				const m = piece.mat;
				m.color.copy(BLACK).lerp(CHROME, q);
				m.emissive.copy(LIME).multiplyScalar(1 - q);
				m.metalness = q;
				m.roughness = 1 - 0.92 * q;
				m.specularIntensity = q;
				m.iridescence = 0.75 * q;
				m.envMapIntensity = q;
			}
		};

		let raf = 0, last = 0, visible = true;
		const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
		io.observe(wrap);
		const frame = (now: number) => {
			raf = requestAnimationFrame(frame);
			if (!visible) return;
			const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
			last = now;
			if (!reduced) t += dt;
			p = reduced ? target : p + (target - p) * Math.min(1, dt * 4);
			pose();
			renderer.render(scene, camera);
			ready = true;
		};
		raf = requestAnimationFrame(frame);

		// renders the cube state at 2048 px and downloads it as a transparent PNG
		savePng = () => {
			const before = p;
			p = 1;
			pose();
			renderer.setPixelRatio(1);
			renderer.setSize(2048, 2048, false);
			renderer.render(scene, camera);
			const a = document.createElement('a');
			a.href = canvas!.toDataURL('image/png');
			a.download = 'peac-chrome-plus.png';
			a.click();
			renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
			resize();
			p = before;
		};

		return () => {
			cancelAnimationFrame(raf);
			io.disconnect();
			trigger.removeEventListener('pointerenter', enter);
			trigger.removeEventListener('pointerleave', leave);
			trigger.removeEventListener('pointermove', move);
			geo.dispose();
			round.dispose();
			pieces.forEach((piece) => piece.mat.dispose());
			env.dispose();
			renderer.dispose();
		};
	});
</script>

<span bind:this={wrap} class="chrome-mark" style:width="{size}px" style:height="{size}px" role="img" aria-label={label}>
	<!-- the flat plus shows until WebGL has drawn its first frame (and without JS) -->
	{#if !ready}<span class="fallback"><Mark size={Math.round(size * PLUS_SHARE)} /></span>{/if}
	<canvas bind:this={canvas}></canvas>
	{#if download}
		<button class="label dl" onclick={() => savePng?.()}>PNG ↓</button>
	{/if}
</span>

<style>
	.chrome-mark {
		position: relative;
		display: inline-block;
		flex: none;
	}
	.fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
	}
	canvas {
		width: 100%;
		height: 100%;
		display: block;
	}
	.dl {
		position: absolute;
		right: -0.5rem;
		bottom: -0.5rem;
		border: 1px solid var(--line);
		background: var(--card);
		padding: 0.25rem 0.5rem;
		cursor: pointer;
	}
</style>
