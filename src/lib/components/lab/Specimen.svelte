<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		name: string;
		use?: string;
		tone?: 'paper' | 'field' | 'ink' | 'lime' | 'bare';
		span?: 1 | 2 | 3;
		tall?: boolean;
		children: Snippet;
	};
	let { name, use, tone = 'paper', span = 1, tall = false, children }: Props = $props();
</script>

<figure class="spec" style:--span={span}>
	<div class="stage {tone}" class:tall>
		{@render children()}
	</div>
	<figcaption>
		<span class="name">{name}</span>
		{#if use}<span class="label muted">{use}</span>{/if}
	</figcaption>
</figure>

<style>
	.spec {
		margin: 0;
		grid-column: span var(--span);
		display: grid;
		grid-template-rows: 1fr auto;
		border: 1px solid var(--line);
		background: var(--card);
		min-width: 0;
	}
	.stage {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-wrap: wrap;
		gap: 2.2rem;
		min-height: 260px;
		padding: 3rem 2rem;
		position: relative;
		overflow: hidden;
	}
	.stage.tall {
		min-height: 380px;
	}
	.paper {
		background: var(--paper);
	}
	.field {
		background: var(--field);
	}
	.ink {
		background: var(--ink);
		color: var(--paper);
	}
	.lime {
		background: var(--lime);
	}
	.bare {
		padding: 0;
		display: block;
		min-height: 0;
	}
	figcaption {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.3rem 1rem;
		padding: 0.9rem 1.1rem;
		border-top: 1px solid var(--line);
	}
	.name {
		font-family: var(--display);
		font-size: 1.05rem;
	}
	@media (max-width: 860px) {
		.spec {
			grid-column: span 1;
		}
	}
</style>
