<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		href: string;
		variant?: 'primary' | 'outline' | 'ink';
		arrow?: '↗' | '→' | '↓' | '';
		children: Snippet;
	};
	let { href, variant = 'primary', arrow, children }: Props = $props();
	const external = $derived(/^https?:/.test(href));
	// ↗ only for links that open a new tab
	const icon = $derived(arrow ?? (external ? '↗' : '→'));
</script>

<a
	{href}
	class="btn {variant}"
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener noreferrer' : undefined}
>
	<span>{@render children()}</span>
	{#if icon}<span class="arrow" aria-hidden="true">{icon}</span>{/if}
</a>

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		gap: 1.6rem;
		min-height: 3rem;
		padding: 0.7rem 1.1rem;
		font-family: var(--mono);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		text-decoration: none;
		border: 1px solid transparent;
		border-radius: var(--radius);
		transition:
			background-color 0.15s,
			border-color 0.15s,
			transform 0.15s;
	}
	.btn:hover {
		transform: translateY(-1px);
	}
	.arrow {
		font-family: var(--body);
		font-size: 1rem;
		transition: transform 0.15s;
	}
	.btn:hover .arrow {
		transform: translate(2px, -2px);
	}
	.primary {
		background: var(--lime);
		color: var(--ink);
	}
	.primary:hover {
		background: var(--lime-deep);
	}
	.outline {
		border-color: var(--line);
		background: var(--card);
		color: var(--ink);
	}
	.outline:hover {
		border-color: var(--ink);
	}
	.ink {
		background: var(--ink);
		color: var(--paper);
	}
	.ink:hover {
		background: #2a302a;
	}
</style>
