<script lang="ts">
	import { nav, site } from '#lib/content.ts';
	import Mark from './Mark.svelte';
</script>

<footer class="footer">
	<div class="wrap">
		<div class="top">
			<p class="motto"><Mark size={20} /> Curiosity without ego. The joy of building together.</p>
			<ul class="links">
				{#each nav as item (item.href)}
					<li><a class="label" href={item.href}>{item.label}</a></li>
				{/each}
				<li><a class="label" href="/registration">Registration</a></li>
			</ul>
		</div>

		<div class="bottom">
			<p class="word" aria-label="PeaC">PeaC<span class="caret" aria-hidden="true">_</span></p>
			<div class="meta">
				<p class="label">{site.city} / {site.dates.short}</p>
				<p class="label muted">
					{site.price} / {site.capacity} people / venue {site.venue ?? 'TBA'}<br />
					Artwork rendered in code, no image generators
				</p>
				<p class="label legal">
					<a href="/imprint">Imprint</a> / <a href="/privacy">Privacy</a> /
					<a href="/code-of-conduct">Code of conduct</a> /
					<a href="/components">Components</a>
				</p>
			</div>
		</div>
	</div>
</footer>

<style>
	.footer {
		border-top: 1px solid var(--line);
		padding-block: 2.2rem 1.5rem;
		overflow: hidden;
	}
	.top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 1.2rem 2rem;
		align-items: center;
	}
	.motto {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		font-size: 0.9375rem;
	}
	.links {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 1.4rem;
	}
	.links a,
	.legal a {
		color: var(--muted);
		text-decoration: none;
	}
	.links a:hover,
	.legal a:hover {
		color: var(--ink);
		text-decoration: underline;
	}
	.bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 2rem;
		margin-top: clamp(2.5rem, 6vw, 5rem);
	}
	.word {
		font-family: var(--display);
		font-weight: 600;
		font-size: clamp(5rem, 3rem + 13vw, 15rem);
		line-height: 0.78;
		letter-spacing: -0.055em;
		margin-left: -0.04em;
	}
	.caret {
		animation: caret 1.1s steps(1, end) infinite;
	}
	@keyframes caret {
		50% {
			opacity: 0;
		}
	}
	.meta {
		display: grid;
		gap: 0.7rem;
		max-width: 26rem;
		padding-bottom: 0.4rem;
	}
</style>
