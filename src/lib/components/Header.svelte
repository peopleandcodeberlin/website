<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { nav } from '#lib/content.ts';
	import Mark from './Mark.svelte';

	let open = $state(false);
	afterNavigate(() => (open = false));

	const isCurrent = (href: string) => page.url.pathname === href || page.url.pathname.startsWith(href + '/');
</script>

<div class="draft label">Draft site / dates are set, everything else may still change</div>

<header class="header">
	<div class="wrap bar">
		<a class="brand" href="/" aria-label="PeaC, People and Code: home">
			<Mark size={24} />
			<span class="word">PeaC</span>
			<span class="sub label">People and code<br />↳ low-AI unconference</span>
		</a>

		<button
			class="menu-btn label"
			aria-expanded={open}
			aria-controls="site-nav"
			onclick={() => (open = !open)}
		>
			{open ? 'Close' : 'Menu'}
		</button>

		<nav id="site-nav" class:open aria-label="Main">
			<ul>
				{#each nav as item (item.href)}
					<li>
						<a
							class="label"
							href={item.href}
							aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a
						>
					</li>
				{/each}
			</ul>
			<a class="cta label" href="/registration" aria-current={isCurrent('/registration') ? 'page' : undefined}>
				Registration <span aria-hidden="true">↗</span>
			</a>
		</nav>
	</div>
</header>

<style>
	.draft {
		background: var(--lime);
		text-align: center;
		padding: 0.4rem var(--gutter);
		font-size: 0.625rem;
	}
	.header {
		position: sticky;
		top: 0;
		z-index: 20;
		background: color-mix(in srgb, var(--paper) 88%, transparent);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--line);
	}
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		min-height: 4.25rem;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		text-decoration: none;
	}
	.word {
		font-family: var(--display);
		font-size: 1.6rem;
		font-weight: 600;
		letter-spacing: -0.03em;
	}
	.sub {
		font-size: 0.5625rem;
		color: var(--muted);
		margin-left: 0.4rem;
		line-height: 1.35;
	}
	nav {
		display: flex;
		align-items: center;
		gap: 1.5rem;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		gap: 1.6rem;
	}
	ul a {
		text-decoration: none;
		padding: 0.4rem 0;
		border-bottom: 1px solid transparent;
	}
	ul a:hover,
	ul a[aria-current='page'] {
		border-bottom-color: var(--ink);
	}
	.cta {
		display: inline-flex;
		align-items: center;
		gap: 1.2rem;
		background: var(--lime);
		padding: 0.85rem 1.1rem;
		text-decoration: none;
		font-weight: 500;
	}
	.cta:hover {
		background: var(--lime-deep);
	}
	.menu-btn {
		display: none;
		font: inherit;
		font-family: var(--mono);
		font-size: 0.6875rem;
		background: var(--card);
		border: 1px solid var(--line);
		padding: 0.6rem 0.9rem;
		color: var(--ink);
		cursor: pointer;
	}

	@media (max-width: 960px) {
		.sub {
			display: none;
		}
		.menu-btn {
			display: block;
		}
		nav {
			display: none;
			position: absolute;
			top: 100%;
			left: 0;
			right: 0;
			flex-direction: column;
			align-items: stretch;
			gap: 0;
			background: var(--paper);
			border-bottom: 1px solid var(--line);
			padding: 0.5rem var(--gutter) 1.2rem;
		}
		nav.open {
			display: flex;
		}
		ul {
			flex-direction: column;
			gap: 0;
		}
		ul a {
			display: block;
			padding: 0.95rem 0;
			border-bottom: 1px solid var(--line);
		}
		ul a[aria-current='page'] {
			border-bottom-color: var(--line);
			text-decoration: underline;
		}
		.cta {
			margin-top: 1rem;
			justify-content: space-between;
		}
	}
</style>
