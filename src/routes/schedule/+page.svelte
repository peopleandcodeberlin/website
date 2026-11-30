<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Button from '#lib/components/Button.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import PixelCluster from '#lib/components/PixelCluster.svelte';
	import { schedule, site } from '#lib/content.ts';

	const kindLabel = {
		meal: 'Food',
		session: 'Sessions',
		plenary: 'Everyone',
		evening: 'Evening',
		door: 'Doors'
	} as const;
</script>

<Seo
	title="Schedule"
	description="Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex."
/>

<PageHero
	title="Schedule, schedule, schedule."
	lede="Est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad."
>
	{#snippet art()}
		<enhanced:img
			src="#lib/assets/photos/board-wall.jpg"
			alt="The session board on a glass wall in a sunny office."
			sizes="(max-width: 860px) 100vw, 40vw"
			fetchpriority="high"
		/>
	{/snippet}
</PageHero>

<section class="wrap section">
	<div class="days">
		{#each schedule as day (day.day)}
			<article class="day">
				<header>
					<h2>{day.day}</h2>
					<p class="label muted">{day.date}</p>
				</header>
				<ol>
					{#each day.slots as slot (slot.time + slot.title)}
						<li class="slot {slot.kind}">
							<time class="t">{slot.time}</time>
							<div class="body">
								<p class="title">{slot.title}</p>
								{#if slot.note}<p class="note">{slot.note}</p>{/if}
							</div>
							<span class="kind label">{kindLabel[slot.kind]}</span>
						</li>
					{/each}
				</ol>
			</article>
		{/each}
	</div>
</section>

<section class="night">
	<div class="wrap night-inner">
		<div>
			<h2>Dancefloor, dancefloor, dancefloor</h2>
		</div>
		<p class="night-copy">
			Consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in.
		</p>
		<PixelCluster
			class="night-pixels"
			pattern={['l.L.l.lL', '.l.l.L.l', 'L.lL.l.l', '.l.l.lL.']}
			cell={16}
			gap={4}
		/>
	</div>
</section>

<section class="wrap section foot">
	<p class="muted">
		Incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex.
	</p>
	<div class="actions">
		<Button href="/sponsoring" variant="outline">Sponsoring</Button>
		<Button href="/unconference" variant="outline">How sessions work</Button>
	</div>
</section>

<style>
	.section {
		padding-block: var(--section);
	}
	.days {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(2rem, 5vw, 5rem);
	}
	.day header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		padding-bottom: 1.2rem;
		border-bottom: 2px solid var(--ink);
	}
	.day h2 {
		font-size: var(--step-4);
	}
	ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.slot {
		display: grid;
		grid-template-columns: 4.5rem minmax(0, 1fr) auto;
		gap: 1rem;
		align-items: baseline;
		padding: 1.1rem 0;
		border-bottom: 1px solid var(--line);
	}
	.t {
		font-family: var(--mono);
		font-size: 0.875rem;
		font-variant-numeric: tabular-nums;
	}
	.title {
		font-family: var(--display);
		font-size: var(--step-1);
		line-height: 1.3;
	}
	.note {
		color: var(--muted);
		font-size: 0.9375rem;
		margin-top: 0.2rem;
	}
	.kind {
		border: 1px solid var(--line);
		padding: 0.15rem 0.45rem;
		color: var(--muted);
	}
	.meal .kind {
		border-color: var(--lime-deep);
		background: color-mix(in srgb, var(--lime) 35%, transparent);
		color: var(--ink);
	}
	.session .kind,
	.plenary .kind {
		color: var(--ink);
		border-color: var(--ink);
	}
	.evening {
		background: var(--ink);
		color: var(--paper);
		margin-inline: -0.8rem;
		padding-inline: 0.8rem;
	}
	.evening .note {
		color: rgba(243, 245, 241, 0.65);
	}
	.evening .kind {
		border-color: var(--lime);
		color: var(--lime);
	}

	.night {
		background: var(--ink);
		color: var(--paper);
		overflow: hidden;
	}
	.night-inner {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: 2rem clamp(2rem, 6vw, 6rem);
		padding-block: var(--section);
		align-items: end;
	}
	.night .label {
		color: var(--lime);
	}
	.night h2 {
		font-size: var(--step-5);
		margin-top: 1rem;
		text-transform: uppercase;
		font-weight: 600;
		line-height: 0.92;
	}
	.night-copy {
		font-size: var(--step-1);
		color: rgba(243, 245, 241, 0.8);
		max-width: 34rem;
	}
	.night-inner :global(.night-pixels) {
		position: absolute;
		right: var(--gutter);
		top: clamp(1.5rem, 4vw, 3rem);
		width: clamp(110px, 12vw, 170px);
		height: auto;
	}

	.foot {
		display: grid;
		gap: 1.2rem;
		justify-items: start;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	@media (max-width: 860px) {
		.days,
		.night-inner {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 480px) {
		.slot {
			grid-template-columns: 3.6rem minmax(0, 1fr);
		}
		.kind {
			display: none;
		}
	}
</style>
