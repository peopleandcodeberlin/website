<script lang="ts">
	/**
	 * One pixel per spot, stacked as a staircase triangle into the bottom-right corner.
	 * Spots fill from the bottom up: taken spots are lime, open spots white,
	 * and the next open spot blinks (skipped for reduced motion).
	 */
	type Props = { taken: number; total: number; cell?: number; gap?: number; class?: string };
	let { taken, total, cell = 24, gap = 6, class: cls = '' }: Props = $props();

	const filled = $derived(Math.min(taken, total));
	const step = $derived(cell + gap);

	// Smallest bottom row that fits everything in a triangle, then each row above is one shorter.
	const rows = $derived.by(() => {
		let bottom = 1;
		while ((bottom * (bottom + 1)) / 2 < total) bottom++;
		const out: number[] = [];
		for (let len = bottom, left = total; left > 0; len--) {
			out.push(Math.min(len, left));
			left -= len;
		}
		return out; // bottom row first
	});
	const cols = $derived(rows[0] ?? 0);
	const w = $derived(cols * step - gap);
	const h = $derived(rows.length * step - gap);

	const cells = $derived(
		rows.flatMap((len, r) =>
			Array.from({ length: len }, (_, c) => ({ x: (cols - 1 - c) * step, y: (rows.length - 1 - r) * step }))
		)
	);
</script>

<figure class="spots {cls}">
	<figcaption class="label">
		<strong>{filled}</strong> / {total} spots taken
		{#if filled >= total}<span>· waiting list</span>{/if}
	</figcaption>
	<svg viewBox="0 0 {w} {h}" width={w} height={h} aria-hidden="true">
		{#each cells as c, i (i)}
			<rect x={c.x} y={c.y} width={cell} height={cell} class:taken={i < filled} class:next={i === filled} />
		{/each}
	</svg>
</figure>

<style>
	.spots {
		margin: 0;
		display: grid;
		justify-items: end;
		gap: 0.6rem;
	}
	svg {
		display: block;
		max-width: 100%;
		height: auto;
	}
	figcaption {
		line-height: 1.4;
		background: var(--card);
		padding: 0.3rem 0.55rem;
	}
	rect {
		fill: #ffffff;
	}
	rect.taken {
		fill: var(--lime);
	}
	rect.next {
		animation: blink 1.6s steps(1, end) infinite;
	}
	@keyframes blink {
		50% {
			fill: var(--lime);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		rect.next {
			animation: none;
		}
	}
</style>
