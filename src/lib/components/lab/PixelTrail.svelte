<script lang="ts">
	/** A pad where the pointer leaves lime pixels on a grid that decay in steps. */
	let { cell = 18, colors = ['#d5f55c', '#d5f55c', '#141814', '#ffffff', '#b9a6f5'] } = $props();

	let canvas = $state<HTMLCanvasElement>();
	let wrap = $state<HTMLElement>();

	$effect(() => {
		if (!canvas || !wrap) return;
		const ctx = canvas.getContext('2d')!;
		const life = new Map<number, { v: number; c: string }>();
		let W = 0, H = 0, dpr = 1, cols = 0, rows = 0, raf = 0, lx = -1, ly = -1, idle = 0;
		const layout = () => {
			dpr = Math.min(devicePixelRatio || 1, 2);
			W = canvas!.width = Math.round(wrap!.clientWidth * dpr);
			H = canvas!.height = Math.round(wrap!.clientHeight * dpr);
			cols = Math.ceil(W / (cell * dpr));
			rows = Math.ceil(H / (cell * dpr));
		};
		const paint = (cx: number, cy: number) => {
			if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) return;
			const c = colors[(Math.random() * colors.length) | 0];
			life.set(cy * cols + cx, { v: 1, c });
		};
		const line = (x0: number, y0: number, x1: number, y1: number) => {
			const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
			for (let i = 0; i <= n; i++) paint(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n));
		};
		const move = (e: PointerEvent) => {
			const r = wrap!.getBoundingClientRect();
			const x = Math.floor((e.clientX - r.left) / cell), y = Math.floor((e.clientY - r.top) / cell);
			if (lx >= 0) line(lx, ly, x, y);
			else paint(x, y);
			if (Math.random() < 0.5) paint(x + (Math.random() < 0.5 ? -1 : 1), y);
			lx = x;
			ly = y;
			idle = 0;
		};
		const leave = () => (lx = ly = -1);
		const draw = () => {
			raf = requestAnimationFrame(draw);
			ctx.clearRect(0, 0, W, H);
			const c = cell * dpr;
			// idle doodle: a pixel walker so the pad is never empty
			if (++idle > 90 && Math.random() < 0.3) {
				const t = performance.now() / 600;
				paint(Math.round(cols / 2 + Math.cos(t) * cols * 0.3), Math.round(rows / 2 + Math.sin(t * 1.7) * rows * 0.3));
			}
			for (const [k, p] of life) {
				p.v -= 0.012;
				if (p.v <= 0) {
					life.delete(k);
					continue;
				}
				const x = k % cols, y = Math.floor(k / cols);
				const s = Math.ceil(p.v * 4) / 4; // stepped decay
				const size = c * s;
				ctx.fillStyle = p.c;
				ctx.fillRect(x * c + (c - size) / 2, y * c + (c - size) / 2, size - dpr, size - dpr);
			}
		};
		layout();
		const ro = new ResizeObserver(layout);
		ro.observe(wrap);
		wrap.addEventListener('pointermove', move);
		wrap.addEventListener('pointerleave', leave);
		raf = requestAnimationFrame(draw);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			wrap?.removeEventListener('pointermove', move);
			wrap?.removeEventListener('pointerleave', leave);
		};
	});
</script>

<div class="trail" bind:this={wrap}>
	<canvas bind:this={canvas} aria-hidden="true"></canvas>
	<span class="label hint">Draw here</span>
</div>

<style>
	.trail {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 240px;
		background-image:
			linear-gradient(rgba(20, 24, 20, 0.06) 1px, transparent 1px),
			linear-gradient(90deg, rgba(20, 24, 20, 0.06) 1px, transparent 1px);
		background-size: 18px 18px;
		cursor: crosshair;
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
