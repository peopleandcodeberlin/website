<script lang="ts">
	/**
	 * A small grid of square "pixels" drawn from a text pattern.
	 *   l = lime   w = white   k = ink   g = grey   . = empty
	 * Uppercase letters blink slowly (skipped for reduced motion).
	 */
	type Props = {
		pattern: string[];
		cell?: number;
		gap?: number;
		class?: string;
		label?: string;
	};
	let { pattern, cell = 14, gap = 2, class: cls = '', label }: Props = $props();

	const fills: Record<string, string> = {
		l: 'var(--lime)',
		w: '#ffffff',
		k: 'var(--ink)',
		g: '#c9cdd3'
	};

	const cells = $derived(
		pattern.flatMap((row, y) =>
			[...row].flatMap((ch, x) =>
				ch === '.' || ch === ' '
					? []
					: [{ x, y, fill: fills[ch.toLowerCase()] ?? fills.g, blink: ch !== ch.toLowerCase() }]
			)
		)
	);
	const cols = $derived(Math.max(...pattern.map((r) => r.length)));
	const w = $derived(cols * (cell + gap) - gap);
	const h = $derived(pattern.length * (cell + gap) - gap);
</script>

<svg
	class="pixels {cls}"
	viewBox="0 0 {w} {h}"
	width={w}
	height={h}
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
>
	{#each cells as c, i (i)}
		<rect
			x={c.x * (cell + gap)}
			y={c.y * (cell + gap)}
			width={cell}
			height={cell}
			fill={c.fill}
			class:blink={c.blink}
			style:animation-delay="{(i * 0.37) % 3}s"
		/>
	{/each}
</svg>

<style>
	.pixels {
		overflow: visible;
	}
	.blink {
		animation: blink 3.2s steps(1, end) infinite;
	}
	@keyframes blink {
		0%,
		60% {
			opacity: 1;
		}
		61%,
		100% {
			opacity: 0;
		}
	}
</style>
