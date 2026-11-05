<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * Buttons with pixel behaviour.
	 *  fill     lime pixels fill the button in random order on hover
	 *  dissolve the dark button breaks into pixels that drift off to the right
	 *  stack    hard stepped pixel shadow, pressing pushes the button into it
	 *  ghost    steps up-left in discrete moves, leaving lime/lilac trails
	 *  march    a pixel border that marches around the edge
	 *  corner   pixels creep in from the bottom-right corner
	 */
	type Variant = 'fill' | 'dissolve' | 'stack' | 'ghost' | 'march' | 'corner';
	type Props = { variant?: Variant; href?: string; children: Snippet; cols?: number; rows?: number };
	let { variant = 'fill', href, children, cols = 18, rows = 4 }: Props = $props();

	// deterministic pseudo-random so SSR and client match
	const rand = (i: number) => {
		const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
		return x - Math.floor(x);
	};
	const cells = $derived(
		Array.from({ length: cols * rows }, (_, i) => {
			const x = i % cols, y = Math.floor(i / cols);
			const r = rand(i + 1);
			let delay = r * 0.32;
			if (variant === 'dissolve') delay = (x / cols) * 0.25 + r * 0.12;
			if (variant === 'corner') delay = ((cols - x) / cols + (rows - y) / rows) * 0.16 + r * 0.06;
			return { i, delay, dx: 20 + r * 70, dy: (rand(i + 99) - 0.5) * 40 };
		})
	);
	const pixelated = $derived(variant === 'fill' || variant === 'dissolve' || variant === 'corner');
	const tag = $derived(href ? 'a' : 'button');
</script>

<svelte:element
	this={tag}
	{href}
	type={tag === 'button' ? 'button' : undefined}
	class="pbtn {variant}"
	style:--cols={cols}
	style:--rows={rows}
>
	{#if pixelated}
		<span class="grid" aria-hidden="true">
			{#each cells as c (c.i)}
				<span
					class="px"
					style:--d="{c.delay}s"
					style:--dx="{c.dx}px"
					style:--dy="{c.dy}px"
				></span>
			{/each}
		</span>
	{/if}
	<span class="txt">{@render children()}</span>
</svelte:element>

<style>
	.pbtn {
		--ink: #141814;
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 1.2rem;
		min-height: 3.1rem;
		padding: 0.8rem 1.4rem;
		font-family: var(--mono);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		text-decoration: none;
		color: var(--ink);
		background: var(--card);
		border: 1px solid var(--ink);
		cursor: pointer;
		isolation: isolate;
	}
	.txt {
		position: relative;
		z-index: 2;
		display: inline-flex;
		gap: 1rem;
		align-items: center;
		transition: color 0.2s steps(2, end);
	}
	.grid {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(var(--cols), 1fr);
		grid-template-rows: repeat(var(--rows), 1fr);
		z-index: 1;
		pointer-events: none;
	}
	.px {
		transition-property: transform, opacity;
		transition-timing-function: steps(1, end);
		transition-duration: 0.01s;
		transition-delay: var(--d);
	}

	/* fill */
	.fill .px {
		background: var(--lime);
		transform: scale(0);
	}
	.fill:hover .px,
	.fill:focus-visible .px {
		transform: scale(1.02);
	}

	/* dissolve */
	.dissolve {
		background: transparent;
		color: var(--paper);
	}
	.dissolve .px {
		background: var(--ink);
		transform: scale(1.08);
		transition-timing-function: cubic-bezier(0.3, 0, 0.6, 1);
		transition-duration: 0.45s;
	}
	.dissolve:hover,
	.dissolve:focus-visible {
		color: var(--ink);
	}
	.dissolve:hover .px,
	.dissolve:focus-visible .px {
		transform: translate(var(--dx), var(--dy)) scale(0.5);
		opacity: 0;
	}

	/* corner */
	.corner .px {
		background: var(--ink);
		transform: scale(0);
	}
	.corner:hover,
	.corner:focus-visible {
		color: var(--lime);
	}
	.corner:hover .px,
	.corner:focus-visible .px {
		transform: scale(1.02);
	}

	/* stack: stepped pixel shadow */
	.stack {
		background: var(--lime);
		box-shadow:
			4px 4px 0 var(--ink),
			8px 8px 0 var(--ink);
		transition:
			transform 0.12s steps(2, end),
			box-shadow 0.12s steps(2, end);
	}
	.stack:hover {
		transform: translate(-4px, -4px);
		box-shadow:
			4px 4px 0 var(--ink),
			8px 8px 0 var(--ink),
			12px 12px 0 var(--ink);
	}
	.stack:active {
		transform: translate(8px, 8px);
		box-shadow: 0 0 0 var(--ink);
	}

	/* ghost: discrete steps with colour trails */
	.ghost {
		box-shadow:
			0 0 0 var(--lime),
			0 0 0 var(--lilac);
		transition:
			transform 0.24s steps(3, end),
			box-shadow 0.24s steps(3, end);
	}
	.ghost:hover,
	.ghost:focus-visible {
		transform: translate(-9px, -9px);
		box-shadow:
			5px 5px 0 var(--lime),
			10px 10px 0 var(--lilac);
	}

	/* march: pixel border running around */
	.march {
		border: 0;
		--px: 6px;
		background:
			linear-gradient(90deg, var(--ink) 50%, transparent 0) top / calc(var(--px) * 2) var(--px) repeat-x,
			linear-gradient(90deg, var(--ink) 50%, transparent 0) bottom / calc(var(--px) * 2) var(--px) repeat-x,
			linear-gradient(0deg, var(--ink) 50%, transparent 0) left / var(--px) calc(var(--px) * 2) repeat-y,
			linear-gradient(0deg, var(--ink) 50%, transparent 0) right / var(--px) calc(var(--px) * 2) repeat-y,
			var(--card);
	}
	.march:hover,
	.march:focus-visible {
		animation: march 0.6s steps(2) infinite;
		background-color: var(--lime);
	}
	@keyframes march {
		to {
			background-position:
				calc(var(--px) * 2) 0,
				calc(var(--px) * -2) 100%,
				0 calc(var(--px) * -2),
				100% calc(var(--px) * 2),
				0 0;
		}
	}

	.pbtn:focus-visible {
		outline: 2px solid var(--ink);
		outline-offset: 4px;
		box-shadow: none;
	}
</style>
