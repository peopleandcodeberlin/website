<script lang="ts">
	/**
	 * Tabs with a liquid chrome indicator: two blobs chase each other through an SVG goo filter,
	 * so the indicator stretches and snaps like mercury when you switch.
	 */
	let { items = ['Friday', 'Saturday', 'Night'], value = $bindable(0) } = $props();
	const uid = $props.id();
	const id = `goo-${uid}`;

	let tabs = $state<HTMLElement[]>([]);
	let lead = $state({ x: 0, w: 0 });
	let tail = $state({ x: 0, w: 0 });
	let timer = 0;

	function measure(i: number) {
		const t = tabs[i];
		return t ? { x: t.offsetLeft, w: t.offsetWidth } : { x: 0, w: 0 };
	}
	$effect(() => {
		const m = measure(value);
		lead = m;
		clearTimeout(timer);
		timer = window.setTimeout(() => (tail = measure(value)), 140);
	});
	$effect(() => {
		const r = () => {
			lead = tail = measure(value);
		};
		r();
		addEventListener('resize', r);
		return () => removeEventListener('resize', r);
	});
</script>

<div class="tabs" role="tablist">
	<svg class="defs" aria-hidden="true" width="0" height="0">
		<filter id={id}>
			<feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" />
			<feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" result="g" />
		</filter>
	</svg>
	<div class="blobs" style:filter="url(#{id})" aria-hidden="true">
		<span class="blob" style:left="{lead.x}px" style:width="{lead.w}px"></span>
		<span class="blob" style:left="{tail.x}px" style:width="{tail.w}px"></span>
	</div>
	{#each items as item, i (item)}
		<button
			bind:this={tabs[i]}
			role="tab"
			aria-selected={value === i}
			class="tab label"
			onclick={() => (value = i)}>{item}</button
		>
	{/each}
</div>

<style>
	.tabs {
		position: relative;
		display: inline-flex;
		padding: 6px;
		border-radius: 999px;
		background: var(--card);
		border: 1px solid var(--line);
	}
	.defs {
		position: absolute;
	}
	.blobs {
		position: absolute;
		inset: 6px 0;
	}
	.blob {
		position: absolute;
		top: 0;
		bottom: 0;
		border-radius: 999px;
		background: linear-gradient(180deg, #ffffff, #d9dbe2 40%, #80848f 50%, #c8b8f6 62%, #f2f3f6);
		transition:
			left 0.35s cubic-bezier(0.6, 0, 0.2, 1.4),
			width 0.35s cubic-bezier(0.6, 0, 0.2, 1.4);
	}
	.tab {
		position: relative;
		z-index: 1;
		border: 0;
		background: transparent;
		padding: 0.75rem 1.3rem;
		color: var(--ink);
		cursor: pointer;
		font-weight: 500;
	}
	.tab[aria-selected='true'] {
		text-shadow: 0 1px 0 rgba(255, 255, 255, 0.7);
	}
</style>
