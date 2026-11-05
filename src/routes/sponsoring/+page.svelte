<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { packages, site } from '#lib/content.ts';

	const days = ['Friday', 'Saturday'] as const;
	const meals = ['Breakfast', 'Lunch', 'Dinner'] as const;
	const find = (day: string, meal: string) => packages.find((p) => p.day === day && p.meal === meal)!;
	const snacks = packages.find((p) => p.id === 'snacks')!;
</script>

<Seo
	title="Sponsoring"
	description="Adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam."
/>

<PageHero
	eyebrow="Sponsoring / food & drinks"
	title="Sponsoring, sponsoring, sponsoring."
	lede="Exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non."
>
	{#snippet art()}
		<enhanced:img
			src="#lib/assets/art/pillow.jpg"
			alt="A soft, square chrome cushion with a lilac and pink reflection in its dent."
			sizes="(max-width: 860px) 100vw, 40vw"
			fetchpriority="high"
		/>
	{/snippet}
</PageHero>

<section class="wrap section">
	<div class="head">
		<div>
			<p class="label">Packages</p>
			<h2>Packages, packages, packages</h2>
		</div>
		<p class="muted note">
			Each package covers one meal for everyone, {site.capacity} people. Amounts depend on the final
			headcount and caterer, so we’ll agree on them together.
		</p>
	</div>

	<div class="menu" role="table" aria-label="Sponsoring packages by day and meal">
		<div class="row header" role="row">
			<span role="columnheader"><span class="visually-hidden">Meal</span></span>
			{#each days as day (day)}
				<span role="columnheader" class="label">{day} / {day === 'Friday' ? '21' : '22'} May</span>
			{/each}
		</div>
		{#each meals as meal (meal)}
			<div class="row" role="row">
				<span role="rowheader" class="meal">{meal}</span>
				{#each days as day (day)}
					{@const p = find(day, meal)}
					<article class="pkg" role="cell">
						<div class="pkg-top">
							<span class="label t">{p.time}</span>
							<span class="label status">Open</span>
						</div>
						<h3>{day} {meal.toLowerCase()}</h3>
						<p>{p.text}</p>
					</article>
				{/each}
			</div>
		{/each}
		<div class="row" role="row">
			<span role="rowheader" class="meal">Snacks & drinks</span>
			<article class="pkg wide" role="cell">
				<div class="pkg-top">
					<span class="label t">{snacks.time} / both days</span>
					<span class="label status">Open</span>
				</div>
				<h3>Snacks & drinks</h3>
				<p>{snacks.text}</p>
			</article>
		</div>
	</div>
</section>

<section class="terms">
	<div class="wrap section terms-inner">
		<div>
			<p class="label">What you get</p>
			<ul>
				<li>Ea commodo consequat duis aute irure dolor in reprehenderit in voluptate.</li>
				<li>In reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</li>
				<li>Dolore eu fugiat nulla pariatur.</li>
				<li>Occaecat cupidatat non proident sunt in culpa qui officia.</li>
			</ul>
		</div>
		<div>
			<p class="label">What we don’t do</p>
			<ul class="no">
				<li>No booths, no stands, no swag tables.</li>
				<li>No sponsored talks. Sessions come from the marketplace.</li>
				<li>No attendee lists or contact data.</li>
				<li>No venue sponsorship.</li>
			</ul>
		</div>
	</div>
</section>

<section class="wrap section contact">
	<h2>Contact, contact, contact</h2>
	{#if site.contactEmail}
		<p>
			Write to <a href="mailto:{site.contactEmail}">{site.contactEmail}</a> Laborum lorem ipsum dolor sit amet consectetur adipiscing.
		</p>
	{:else}
		<p class="muted">
			Qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.
		</p>
	{/if}
</section>

<style>
	.section {
		padding-block: var(--section);
	}
	.head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1rem 3rem;
		margin-bottom: 2.5rem;
	}
	.head h2,
	.contact h2 {
		font-size: var(--step-4);
		margin-top: 1rem;
	}
	.note {
		max-width: 30rem;
	}

	.menu {
		border-top: 2px solid var(--ink);
	}
	.row {
		display: grid;
		grid-template-columns: minmax(0, 12rem) repeat(2, minmax(0, 1fr));
		gap: 1rem;
		padding: 1rem 0;
		border-bottom: 1px solid var(--line);
	}
	.row.header {
		padding: 0.8rem 0;
	}
	.meal {
		font-family: var(--display);
		font-size: var(--step-2);
		padding-top: 0.6rem;
	}
	.pkg {
		background: var(--card);
		border: 1px solid var(--line);
		padding: 1.2rem 1.3rem 1.4rem;
		display: grid;
		gap: 0.5rem;
		align-content: start;
		transition:
			border-color 0.15s,
			box-shadow 0.15s;
	}
	.pkg:hover {
		border-color: var(--ink);
		box-shadow: 6px 6px 0 var(--lime);
	}
	.pkg.wide {
		grid-column: 2 / -1;
	}
	.pkg-top {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
	}
	.t {
		color: var(--muted);
	}
	.status {
		background: var(--lime);
		padding: 0.05rem 0.4rem;
	}
	.pkg h3 {
		font-size: var(--step-1);
		margin-top: 0.4rem;
	}
	.pkg p {
		color: var(--ink-2);
		font-size: 0.9375rem;
	}

	.terms {
		background: var(--paper-2);
	}
	.terms-inner {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(2rem, 6vw, 6rem);
	}
	.terms ul {
		list-style: none;
		margin: 1.2rem 0 0;
		padding: 0;
		border-top: 1px solid var(--ink);
	}
	.terms li {
		padding: 1rem 0 1rem 2rem;
		border-bottom: 1px solid rgba(20, 24, 20, 0.15);
		position: relative;
		font-size: var(--step-1);
	}
	.terms li::before {
		content: '+';
		position: absolute;
		left: 0.2rem;
		font-family: var(--mono);
	}
	.terms .no li::before {
		content: '×';
	}

	.contact {
		display: grid;
		gap: 1rem;
	}

	@media (max-width: 860px) {
		.row {
			grid-template-columns: 1fr 1fr;
		}
		.row.header {
			display: none;
		}
		.meal {
			grid-column: 1 / -1;
			padding-top: 0;
		}
		.terms-inner {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 560px) {
		.row {
			grid-template-columns: 1fr;
		}
		.pkg.wide {
			grid-column: auto;
		}
	}
</style>
