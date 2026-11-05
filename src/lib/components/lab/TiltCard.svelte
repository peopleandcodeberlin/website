<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * Card that tilts towards the pointer with a moving chrome sheen and an iridescent rim.
	 * Pure CSS driven by custom properties; no WebGL.
	 */
	let { children, max = 10 }: { children: Snippet; max?: number } = $props();
	let el = $state<HTMLElement>();

	function move(e: PointerEvent) {
		if (!el) return;
		const r = el.getBoundingClientRect();
		const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
		el.style.setProperty('--rx', `${(0.5 - y) * max}deg`);
		el.style.setProperty('--ry', `${(x - 0.5) * max}deg`);
		el.style.setProperty('--mx', `${x * 100}%`);
		el.style.setProperty('--my', `${y * 100}%`);
		el.style.setProperty('--a', `${Math.atan2(y - 0.5, x - 0.5)}rad`);
	}
	function leave() {
		el?.style.setProperty('--rx', '0deg');
		el?.style.setProperty('--ry', '0deg');
	}
</script>

<div class="scene">
	<div class="tilt" bind:this={el} onpointermove={move} onpointerleave={leave} role="presentation">
		<div class="inner">{@render children()}</div>
		<span class="sheen" aria-hidden="true"></span>
	</div>
</div>

<style>
	.scene {
		perspective: 900px;
	}
	.tilt {
		--rx: 0deg;
		--ry: 0deg;
		--mx: 50%;
		--my: 30%;
		--a: 0rad;
		position: relative;
		transform: rotateX(var(--rx)) rotateY(var(--ry));
		transform-style: preserve-3d;
		transition: transform 0.25s cubic-bezier(0.2, 0.7, 0.2, 1);
		padding: 3px;
		background: conic-gradient(
			from var(--a),
			#e9eaef,
			#c9b6ff,
			#a8eef4,
			#f5f7f8,
			#ffc6d8,
			#d5f55c,
			#e9eaef
		);
		box-shadow: 0 30px 50px -30px rgba(20, 24, 30, 0.45);
	}
	.inner {
		position: relative;
		background: var(--card);
		overflow: hidden;
	}
	.sheen {
		position: absolute;
		inset: 3px;
		pointer-events: none;
		background:
			radial-gradient(circle at var(--mx) var(--my), rgba(255, 255, 255, 0.55), transparent 40%),
			linear-gradient(
				115deg,
				transparent 30%,
				rgba(255, 255, 255, 0.35) calc(var(--mx) - 10%),
				transparent calc(var(--mx) + 10%)
			);
		mix-blend-mode: soft-light;
	}
	@media (prefers-reduced-motion: reduce) {
		.tilt {
			transform: none !important;
		}
	}
</style>
