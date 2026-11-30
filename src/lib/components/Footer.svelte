<script lang="ts">
	import { nav, site } from '#lib/content.ts';
	import ChromeLattice from './lab/ChromeLattice.svelte';
</script>

<footer class="footer">
	<div class="wrap">
		<div class="top">
			<ul class="links">
				{#each nav as item (item.href)}
					<li><a class="label" href={item.href}>{item.label}</a></li>
				{/each}
				<li><a class="label" href="/registration">Registration</a></li>
			</ul>
		</div>

		<div class="bottom">
			<div class="lockup">
				<div class="plus">
					<ChromeLattice n={15} mask="plus" melt={false} hint={false} shadow={false} zoom={1.2} label="The PeaC plus made of rippling chrome cubes" />
				</div>
				<a class="word" href="/" aria-label="PeaC, People and Code: home">PeaC</a>
			</div>
			<div class="meta">
				<p class="label">{site.city} / {site.dates.short}</p>
				<p class="label muted">
					Artwork rendered in code, no image generators<br />
					Photos from our partner conference
					<a href="https://jscraftcamp.org" target="_blank" rel="noopener noreferrer">JSCC 2026 ↗</a>
				</p>
				<p class="label legal">
					<a href="/imprint">Imprint</a> / <a href="/privacy">Privacy</a> /
					<a href="/code-of-conduct">Code of conduct</a> /
					<a href="/components">Components</a> / <a href="/identity">Identity</a>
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
		justify-content: flex-end;
		gap: 1.2rem 2rem;
		align-items: center;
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
	.lockup {
		display: flex;
		align-items: center;
		min-width: 0;
	}
	.word {
		color: inherit;
		text-decoration: none;
	}
	.plus {
		flex: none;
		width: clamp(160px, 4rem + 18vw, 330px);
		aspect-ratio: 1;
		margin-right: clamp(0.5rem, 2vw, 2rem);
	}
	.plus :global(.lattice) {
		min-height: 0;
	}
	.meta {
		display: grid;
		gap: 0.7rem;
		max-width: 26rem;
		padding-bottom: 0.4rem;
	}
</style>
