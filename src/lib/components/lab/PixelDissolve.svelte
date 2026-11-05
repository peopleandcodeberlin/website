<script lang="ts">
	/**
	 * Chrome → pixel, live. Draws an image and breaks it into drifting pixel blocks
	 * to the right of a "front" that follows the pointer (or animates on its own).
	 */
	let { src, alt, cell = 12 }: { src: string; alt: string; cell?: number } = $props();

	let canvas = $state<HTMLCanvasElement>();
	let wrap = $state<HTMLElement>();

	$effect(() => {
		if (!canvas || !wrap) return;
		const ctx = canvas.getContext('2d')!;
		const img = new Image();
		img.src = src;
		let raf = 0, front = 0.62, target = 0.62, hovering = false, t0 = performance.now();
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const off = document.createElement('canvas');
		const octx = off.getContext('2d')!;
		let W = 0, H = 0, dpr = 1, cols = 0, rows = 0, avg: Uint8ClampedArray | null = null;
		const rnd = (i: number) => {
			const x = Math.sin(i * 91.3 + 7.1) * 43758.5453;
			return x - Math.floor(x);
		};

		const layout = () => {
			dpr = Math.min(devicePixelRatio || 1, 2);
			W = Math.round(wrap!.clientWidth * dpr);
			H = Math.round(wrap!.clientHeight * dpr);
			canvas!.width = W;
			canvas!.height = H;
			if (!img.complete || !img.naturalWidth) return;
			off.width = W;
			off.height = H;
			// cover-fit
			const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
			const iw = img.naturalWidth * s, ih = img.naturalHeight * s;
			octx.drawImage(img, (W - iw) / 2, (H - ih) / 2, iw, ih);
			const c = cell * dpr;
			cols = Math.ceil(W / c);
			rows = Math.ceil(H / c);
			const small = document.createElement('canvas');
			small.width = cols;
			small.height = rows;
			const sctx = small.getContext('2d')!;
			sctx.imageSmoothingEnabled = true;
			sctx.drawImage(off, 0, 0, cols, rows);
			avg = sctx.getImageData(0, 0, cols, rows).data;
		};

		const draw = (now: number) => {
			raf = requestAnimationFrame(draw);
			if (!avg) return;
			if (!hovering && !reduced) target = 0.55 + 0.12 * Math.sin((now - t0) / 1400);
			front += (target - front) * 0.08;
			const fx = front * W;
			const c = cell * dpr;
			ctx.clearRect(0, 0, W, H);
			// solid part
			ctx.save();
			ctx.beginPath();
			ctx.rect(0, 0, Math.floor(fx / c) * c, H);
			ctx.clip();
			ctx.drawImage(off, 0, 0);
			ctx.restore();
			// pixel part
			const startCol = Math.floor(fx / c);
			for (let y = 0; y < rows; y++) {
				for (let x = startCol; x < cols; x++) {
					const i = y * cols + x;
					const dist = (x - startCol) / Math.max(1, cols - startCol);
					const r = rnd(i);
					if (r < dist * 1.15) continue; // thin out with distance
					const k = (y * cols + x) * 4;
					const lum = avg[k] * 0.3 + avg[k + 1] * 0.59 + avg[k + 2] * 0.11;
					if (lum > 226 && r > 0.35) continue; // drop near-background cells
					const drift = dist * dist * c * 6 * (r - 0.3);
					const lift = dist * c * 3 * (rnd(i + 3) - 0.5);
					const size = c * (1 - dist * 0.55) * (0.75 + 0.25 * r);
					ctx.fillStyle = `rgb(${avg[k]},${avg[k + 1]},${avg[k + 2]})`;
					ctx.fillRect(x * c + drift, y * c + lift, size - dpr, size - dpr);
				}
			}
		};

		const move = (e: PointerEvent) => {
			const r = wrap!.getBoundingClientRect();
			target = Math.min(0.98, Math.max(0.05, (e.clientX - r.left) / r.width));
		};
		const enter = () => (hovering = true);
		const leave = () => (hovering = false);
		wrap.addEventListener('pointermove', move);
		wrap.addEventListener('pointerenter', enter);
		wrap.addEventListener('pointerleave', leave);
		img.onload = layout;
		const ro = new ResizeObserver(layout);
		ro.observe(wrap);
		raf = requestAnimationFrame(draw);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			wrap?.removeEventListener('pointermove', move);
			wrap?.removeEventListener('pointerenter', enter);
			wrap?.removeEventListener('pointerleave', leave);
		};
	});
</script>

<div class="dissolve" bind:this={wrap} role="img" aria-label={alt}>
	<canvas bind:this={canvas}></canvas>
</div>

<style>
	.dissolve {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 220px;
		cursor: ew-resize;
	}
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
</style>
