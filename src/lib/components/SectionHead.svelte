<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = { eyebrow?: string; aside?: string; level?: 'h1' | 'h2'; children: Snippet };
	let { eyebrow, aside, level = 'h2', children }: Props = $props();
</script>

<div class="head">
	<div class="main">
		{#if eyebrow}<p class="label eyebrow">{eyebrow}</p>{/if}
		<svelte:element this={level} class="title">{@render children()}</svelte:element>
	</div>
	{#if aside}<p class="label muted aside">{aside}</p>{/if}
</div>

<style>
	.head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1rem 2rem;
	}
	.main {
		display: grid;
		gap: 1.1rem;
		max-width: 52rem;
	}
	.title {
		font-size: var(--step-4);
	}
	.aside {
		text-align: right;
	}
</style>
