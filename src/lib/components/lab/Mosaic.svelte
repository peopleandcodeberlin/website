<script lang="ts">
	/** Image that sits pixelated and sharpens in stepped resolution jumps on hover. */
	let { src, alt, start = 28 }: { src: string; alt: string; start?: number } = $props();

	let canvas = $state<HTMLCanvasElement>();
	let wrap = $state<HTMLElement>();

	$effect(() => {
		if (!canvas || !wrap) return;
		const ctx = canvas.getContext('2d')!;
		const img = new Image();
		img.src = src;
		const steps = [start, Math.round(start / 2), Math.round(start / 4), 4, 2, 1];
		let level = 0, timer = 0, dir = 0;
		const small = document.createElement('canvas');
		const sctx = small.getContext('2d')!;

		const render = () => {
			const dpr = Math.min(devicePixelRatio || 1, 2);
			const W = Math.round(wrap!.clientWidth * dpr), H = Math.round(wrap!.clientHeight * dpr);
			if (!W || !img.naturalWidth) return;
			canvas!.width = W;
			canvas!.height = H;
			const block = steps[level] * dpr;
			const sw = Math.max(1, Math.round(W / block)), shh = Math.max(1, Math.round(H / block));
			small.width = sw;
			small.height = shh;
			const s = Math.max(sw / img.naturalWidth, shh / img.naturalHeight);
			const iw = img.naturalWidth * s, ih = img.naturalHeight * s;
			sctx.imageSmoothingEnabled = true;
			sctx.drawImage(img, (sw - iw) / 2, (shh - ih) / 2, iw, ih);
			ctx.imageSmoothingEnabled = steps[level] <= 1;
			ctx.drawImage(small, 0, 0, W, H);
		};
		const tick = () => {
			const next = level + dir;
			if (next < 0 || next >= steps.length) return;
			level = next;
			render();
			timer = window.setTimeout(tick, 90);
		};
		const enter = () => {
			dir = 1;
			clearTimeout(timer);
			tick();
		};
		const leave = () => {
			dir = -1;
			clearTimeout(timer);
			tick();
		};
		img.onload = render;
		wrap.addEventListener('pointerenter', enter);
		wrap.addEventListener('pointerleave', leave);
		wrap.addEventListener('focus', enter);
		wrap.addEventListener('blur', leave);
		const ro = new ResizeObserver(render);
		ro.observe(wrap);
		return () => {
			clearTimeout(timer);
			ro.disconnect();
		};
	});
</script>

<div class="mosaic" bind:this={wrap} role="img" aria-label={alt} tabindex="-1">
	<canvas bind:this={canvas}></canvas>
</div>

<style>
	.mosaic {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 220px;
	}
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		image-rendering: pixelated;
	}
</style>
