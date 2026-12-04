<script module lang="ts">
	import * as THREE from 'three';
	import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
	import { studioEnvironment, chromeMaterial, makeRenderer } from '#lib/lab/studio.ts';
	import type { Cube } from '#lib/logo/peac.ts';

	// one shared WebGL context for every card
	let gl: { renderer: THREE.WebGLRenderer; env: THREE.Texture } | undefined;
	function getGl() {
		if (!gl) {
			const renderer = makeRenderer(document.createElement('canvas'));
			renderer.setPixelRatio(1);
			gl = { renderer, env: studioEnvironment(renderer, { rotation: 0.6 }).texture };
		}
		return gl;
	}

	export type View = 'front' | 'iso' | 'top';
	/** Renders cubes to a canvas of w×h (transparent). */
	export function renderCubes(cubes: Cube[], w: number, h: number, view: View, flat: boolean) {
		const { renderer, env } = getGl();
		renderer.setSize(w, h, false);
		const scene = new THREE.Scene();
		scene.environment = env;
		const geo = new RoundedBoxGeometry(0.86, 0.86, 0.86, 3, 0.13);
		const lime = new THREE.Color('#d5f55c');
		const mats = flat
			? [new THREE.MeshLambertMaterial({ color: lime }), new THREE.MeshLambertMaterial({ color: '#141814' })]
			: [chromeMaterial({ roughness: 0.08, iridescence: 0.75 }), chromeMaterial({ color: lime, roughness: 0.15, iridescence: 0.3 })];
		if (flat) {
			scene.add(new THREE.HemisphereLight('#ffffff', '#8a9a55', 1.6));
			const sun = new THREE.DirectionalLight('#ffffff', 1.6);
			sun.position.set(2, 5, 3);
			scene.add(sun);
		}
		const box = new THREE.Box3();
		[false, true].forEach((isLime, k) => {
			const list = cubes.filter((c) => !!c.lime === isLime);
			if (!list.length) return;
			const mesh = new THREE.InstancedMesh(geo, mats[k], list.length);
			const m = new THREE.Matrix4();
			list.forEach((c, i) => {
				m.setPosition(c.x, c.y, c.z);
				mesh.setMatrixAt(i, m);
				box.expandByPoint(new THREE.Vector3(c.x, c.y, c.z));
			});
			scene.add(mesh);
		});
		box.expandByScalar(0.5);
		const center = box.getCenter(new THREE.Vector3());
		const dir = view === 'front' ? new THREE.Vector3(0.18, 0.22, 1) : view === 'top' ? new THREE.Vector3(0.25, 1.4, 1) : new THREE.Vector3(1, 0.85, 1.25);
		const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000);
		cam.position.copy(center).addScaledVector(dir.normalize(), 200);
		cam.lookAt(center);
		cam.updateMatrixWorld();
		// fit the box corners into the frame with a margin
		let sx = 0, sy = 0;
		for (let i = 0; i < 8; i++) {
			const p = new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z);
			p.applyMatrix4(cam.matrixWorldInverse);
			sx = Math.max(sx, Math.abs(p.x));
			sy = Math.max(sy, Math.abs(p.y));
		}
		const s = Math.max(sx, sy * (w / h)) * 1.08;
		Object.assign(cam, { left: -s, right: s, top: s * (h / w), bottom: -s * (h / w) });
		cam.updateProjectionMatrix();
		renderer.render(scene, cam);
		const out = document.createElement('canvas');
		out.width = w;
		out.height = h;
		out.getContext('2d')!.drawImage(renderer.domElement, 0, 0);
		geo.dispose();
		mats.forEach((m) => m.dispose());
		return out;
	}
</script>

<script lang="ts">
	type Props = {
		title: string;
		/** width / height of the mark area */
		aspect?: number;
		/** 2D: draw into ctx sized w×h (device pixels) */
		draw?: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
		cubes?: () => Cube[];
		view?: View;
		flat?: boolean;
		/** write "People and Code Berlin" below */
		name?: boolean;
		bg?: string;
		ink?: string;
	};
	let { title, aspect = 1.6, draw, cubes, view = 'iso', flat = false, name = false, bg = '#f4f5f0', ink = '#141814' }: Props = $props();

	let img = $state<HTMLCanvasElement>();
	let cached: Cube[] | undefined;

	function compose(W: number, transparent: boolean) {
		const markH = Math.round(W / aspect);
		const nameH = name ? Math.round(W * 0.14) : 0;
		const c = document.createElement('canvas');
		c.width = W;
		c.height = markH + nameH;
		const ctx = c.getContext('2d')!;
		if (!transparent) {
			ctx.fillStyle = bg;
			ctx.fillRect(0, 0, c.width, c.height);
		}
		if (cubes) ctx.drawImage(renderCubes((cached ??= cubes()), W, markH, view, flat), 0, 0);
		else draw?.(ctx, W, markH);
		if (name) {
			ctx.fillStyle = ink;
			ctx.font = `500 ${Math.round(W * 0.052)}px 'Space Grotesk Variable', 'Space Grotesk', sans-serif`;
			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			ctx.fillText('People and Code Berlin', W / 2, markH + nameH * 0.42);
		}
		return c;
	}

	$effect(() => {
		if (!img) return;
		let alive = true;
		document.fonts.ready.then(() => {
			if (!alive) return;
			const c = compose(900, false);
			img!.width = c.width;
			img!.height = c.height;
			img!.getContext('2d')!.drawImage(c, 0, 0);
		});
		return () => (alive = false);
	});

	function save(transparent: boolean) {
		const a = document.createElement('a');
		a.href = compose(3200, transparent).toDataURL('image/png');
		a.download = `peac-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}${transparent ? '-transparent' : ''}.png`;
		a.click();
	}
</script>

<figure class="card">
	<canvas bind:this={img} aria-label={title}></canvas>
	<figcaption>
		<span>{title}</span>
		<span class="dl">
			<button onclick={() => save(false)}>PNG</button>
			<button onclick={() => save(true)}>PNG transparent</button>
		</span>
	</figcaption>
</figure>

<style>
	.card {
		margin: 0;
		border: 1px solid var(--line);
		background: var(--card);
	}
	canvas {
		display: block;
		width: 100%;
		height: auto;
	}
	figcaption {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		flex-wrap: wrap;
		padding: 0.5rem 0.7rem;
		border-top: 1px solid var(--line);
		font-size: 0.85rem;
	}
	button {
		border: 1px solid var(--line);
		background: none;
		padding: 0.15rem 0.45rem;
		cursor: pointer;
		font: inherit;
	}
</style>
