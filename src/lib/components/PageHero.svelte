<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = { eyebrow: string; title: string; lede?: string; art?: Snippet; children?: Snippet };
	let { eyebrow, title, lede, art, children }: Props = $props();
</script>

<section class="page-hero" class:has-art={!!art}>
	<div class="wrap inner">
		<div class="copy">
			<p class="label">{eyebrow}</p>
			<h1>{title}</h1>
			{#if lede}<p class="lede">{lede}</p>{/if}
			{@render children?.()}
		</div>
		{#if art}
			<div class="art">{@render art()}</div>
		{/if}
	</div>
</section>

<style>
	.page-hero {
		border-bottom: 1px solid var(--line);
	}
	.inner {
		display: grid;
		gap: clamp(2rem, 5vw, 4rem);
		padding-block: clamp(3rem, 7vw, 6rem);
		align-items: center;
	}
	.has-art .inner {
		grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
		padding-block: clamp(2.5rem, 5vw, 4rem);
	}
	.copy {
		display: grid;
		gap: 1.4rem;
		justify-items: start;
	}
	h1 {
		font-size: var(--step-5);
		font-weight: 500;
		line-height: 0.95;
		letter-spacing: -0.035em;
	}
	.lede {
		font-size: var(--step-1);
		color: var(--ink-2);
		max-width: 40rem;
	}
	.art {
		background: var(--field);
		overflow: hidden;
	}
	.art :global(img) {
		width: 100%;
	}
	@media (max-width: 860px) {
		.has-art .inner {
			grid-template-columns: 1fr;
		}
	}
</style>
