<script lang="ts">
	import type { Snippet } from 'svelte';
	import { LiquidSurface, type LiquidOptions } from '#lib/lab/liquid.ts';

	type Props = Partial<LiquidOptions> & {
		as?: 'button' | 'a' | 'div';
		href?: string;
		class?: string;
		style?: string;
		label?: string;
		onclick?: (e: MouseEvent) => void;
		children?: Snippet;
	};
	let { as, href, class: cls = '', style = '', label, onclick, children, ...opts }: Props = $props();

	const tag = $derived(as ?? (href ? 'a' : 'button'));
	let host = $state<HTMLElement>();
	let canvas = $state<HTMLCanvasElement>();
	let surface: LiquidSurface | undefined;

	$effect(() => {
		if (!host || !canvas) return;
		surface = new LiquidSurface(host, canvas, $state.snapshot(opts) as Partial<LiquidOptions>);
		return () => surface?.destroy();
	});
	$effect(() => {
		const o = $state.snapshot(opts) as Partial<LiquidOptions>;
		surface?.set(o);
	});
</script>

<svelte:element
	this={tag}
	bind:this={host}
	class="liquid {cls}"
	{style}
	{href}
	type={tag === 'button' ? 'button' : undefined}
	aria-label={label}
	role={tag === 'div' ? 'group' : undefined}
	{onclick}
>
	<canvas bind:this={canvas} aria-hidden="true"></canvas>
	<span class="content">{@render children?.()}</span>
</svelte:element>

<style>
	.liquid {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border: 0;
		padding: 0;
		background: transparent;
		color: var(--ink);
		font: inherit;
		text-decoration: none;
		cursor: pointer;
		isolation: isolate;
		will-change: transform;
		touch-action: manipulation;
		-webkit-tap-highlight-color: transparent;
	}
	div.liquid {
		cursor: default;
	}
	canvas {
		position: absolute;
		inset: -40px;
		width: calc(100% + 80px);
		height: calc(100% + 80px);
		z-index: -1;
		pointer-events: none;
	}
	.content {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		text-shadow: 0 1px 0 rgba(255, 255, 255, 0.55);
	}
	.liquid:focus-visible {
		outline: 2px solid var(--ink);
		outline-offset: 6px;
		box-shadow: none;
	}
	:global(.liquid-fallback) {
		background: linear-gradient(180deg, #fdfdfe, #c9ccd3 55%, #eef0f3);
		border-radius: 999px;
	}
</style>
