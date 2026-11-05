<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import WikiCard from '#lib/components/WikiCard.svelte';
	import Button from '#lib/components/Button.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { rooms, site } from '#lib/content.ts';

	const steps = [
		{
			time: '09:00',
			title: 'Arrive',
			text: 'Voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat.'
		},
		{
			time: '10:00',
			title: 'Marketplace',
			text: 'Nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit.'
		},
		{
			time: '10:45',
			title: 'The board',
			text: 'Proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor.'
		},
		{
			time: '11:00',
			title: 'Sessions',
			text: 'Mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore.'
		},
		{
			time: '17:00',
			title: 'Review',
			text: 'Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim.'
		}
	];

	const formats = [
		['Discussion', 'Veniam quis nostrud exercitation ullamco laboris nisi.'],
		['Live coding', 'Ut aliquip ex ea commodo consequat.'],
		['Pairing & mobbing', 'Aute irure dolor in reprehenderit in voluptate velit esse.'],
		['Skillshare', 'Velit esse cillum dolore eu fugiat.'],
		['Show & tell', 'Pariatur excepteur sint occaecat cupidatat non proident sunt.'],
		['Listening', 'Sunt in culpa qui officia deserunt mollit.']
	];

	const faq = [
		{
			q: 'Aliquip ex ea commodo consequat?',
			a: `Irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.`
		},
		{
			q: 'Esse cillum dolore eu fugiat nulla pariatur?',
			a: 'Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor.'
		},
		{
			q: 'In culpa qui officia deserunt mollit?',
			a: 'Id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut.'
		},
		{
			q: 'Amet consectetur adipiscing elit sed?',
			a: 'Tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris.'
		},
		{
			q: 'Aliqua ut enim ad?',
			a: 'Nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit.'
		},
		{
			q: 'Ex ea commodo consequat?',
			a: `Dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.`
		},
		{
			q: 'Cillum dolore eu fugiat?',
			a: `Sint occaecat cupidatat non proident sunt in culpa qui officia.`
		}
	];
</script>

<Seo
	title="The unconference"
	description="Culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod."
/>

<PageHero
	eyebrow="The unconference / how it works"
	title="Unconference, unconference, unconference."
	lede="Minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla."
>
	{#snippet art()}
		<enhanced:img
			src="#lib/assets/art/orbit.jpg"
			alt="Interlinked loops of liquid chrome, like three rings holding on to each other."
			sizes="(max-width: 860px) 100vw, 40vw"
			fetchpriority="high"
		/>
	{/snippet}
</PageHero>

<section class="wrap section definition">
	<div class="prose">
		<h2>Unconference, unconference, unconference</h2>
		<p>
			Nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat.
		</p>
		<p>
			Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore.
		</p>
	</div>
	<WikiCard />
</section>

<section class="day-flow" aria-labelledby="day-heading">
	<div class="wrap section">
		<p class="label">A day at PeaC</p>
		<h2 id="day-heading" class="h2">Day, day, day</h2>
		<ol class="steps">
			{#each steps as s, i (s.title)}
				<li>
					<span class="label num">{String(i + 1).padStart(2, '0')} / {s.time}</span>
					<h3>{s.title}</h3>
					<p>{s.text}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="wrap section two-feet">
	<div class="feet-copy">
		<p class="label">The one rule</p>
		<h2 class="h2">Sessions, sessions, sessions</h2>
		<div class="prose">
			<p>
				Do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit.
			</p>
			<p>
				Dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
			</p>
		</div>
	</div>
	<ul class="formats" aria-label="Session formats">
		{#each formats as [name, text] (name)}
			<li><span class="f-name">{name}</span><span class="muted">{text}</span></li>
		{/each}
	</ul>
</section>

<section class="wrap section low-ai">
	<figure>
		<enhanced:img
			src="#lib/assets/art/fold.jpg"
			alt="A close-up of folded liquid silver with soft pastel reflections."
			sizes="(max-width: 860px) 100vw, 45vw"
			loading="lazy"
		/>
	</figure>
	<div class="prose">
		<p class="label">Low-AI</p>
		<h2>Low-AI, low-ai, low-ai</h2>
		<p>
			Anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis.
		</p>
		<p>
			Sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris.
		</p>
		<p>
			Eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex.
		</p>
	</div>
</section>

<section class="wrap section">
	<p class="label">Rooms with a purpose</p>
	<h2 class="h2">Rooms, rooms, rooms</h2>
	<ul class="rooms">
		{#each rooms as room (room.code)}
			<li><span class="code">{room.code}</span><strong>{room.name}</strong><span>{room.text}</span></li>
		{/each}
	</ul>
</section>

<section class="care">
	<div class="wrap section care-inner">
		<div>
			<p class="label">Taking up space</p>
			<h2 class="h2">Space, space, space</h2>
		</div>
		<div class="prose">
			<p>
				Magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.
			</p>
			<p>
				Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.
			</p>
			<p><a href="/code-of-conduct">Read the code of conduct</a></p>
		</div>
	</div>
</section>

<section class="wrap section faq">
	<p class="label">Questions</p>
	<h2 class="h2">Questions, questions, questions</h2>
	<dl>
		{#each faq as item (item.q)}
			<div>
				<dt>{item.q}</dt>
				<dd>{item.a}</dd>
			</div>
		{/each}
	</dl>
	<div class="actions">
		<Button href="/registration">Registration</Button>
		<Button href="/schedule" variant="outline">Schedule</Button>
	</div>
</section>

<style>
	.section {
		padding-block: var(--section);
	}
	.h2 {
		font-size: var(--step-4);
		margin-top: 1rem;
	}
	.definition {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 6rem);
		align-items: center;
	}
	.definition h2 {
		margin-top: 0;
		font-size: var(--step-3);
	}

	.day-flow {
		background: var(--ink);
		color: var(--paper);
	}
	.day-flow .label {
		color: var(--lime);
	}
	.steps {
		list-style: none;
		margin: 3rem 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 1px;
		background: rgba(255, 255, 255, 0.14);
		border: 1px solid rgba(255, 255, 255, 0.14);
	}
	.steps li {
		background: var(--ink);
		padding: 1.4rem;
		display: grid;
		gap: 0.7rem;
		align-content: start;
	}
	.steps h3 {
		font-size: var(--step-2);
	}
	.steps p {
		color: rgba(243, 245, 241, 0.72);
		font-size: 0.9375rem;
	}

	.two-feet {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 6rem);
	}
	.feet-copy {
		display: grid;
		gap: 1.4rem;
		align-content: start;
	}
	.formats {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--ink);
		align-self: end;
	}
	.formats li {
		display: grid;
		grid-template-columns: minmax(0, 12rem) minmax(0, 1fr);
		gap: 1rem;
		padding: 1rem 0;
		border-bottom: 1px solid var(--line);
	}
	.f-name {
		font-family: var(--display);
		font-size: var(--step-1);
	}

	.low-ai {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 6rem);
		align-items: center;
		padding-top: 0;
	}
	.low-ai figure {
		margin: 0;
		background: var(--field);
	}
	.low-ai h2 {
		font-size: var(--step-3);
		margin-top: 0;
	}

	.rooms {
		list-style: none;
		margin: 2.5rem 0 0;
		padding: 0;
		border-top: 1px solid var(--ink);
	}
	.rooms li {
		display: grid;
		grid-template-columns: 7rem minmax(0, 16rem) minmax(0, 1fr);
		gap: 1rem;
		align-items: baseline;
		padding: 1.2rem 0;
		border-bottom: 1px solid var(--line);
	}
	.rooms strong {
		font-family: var(--display);
		font-weight: 500;
		font-size: var(--step-1);
	}
	.rooms span:last-child {
		color: var(--ink-2);
	}
	.code {
		justify-self: start;
		font-family: var(--mono);
		font-size: 0.75rem;
		font-weight: 500;
		background: var(--ink);
		color: var(--lime);
		padding: 0.15rem 0.45rem;
	}

	.care {
		background: var(--paper-2);
	}
	.care-inner {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 6rem);
	}

	.faq dl {
		margin: 2.5rem 0 3rem;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0 clamp(2rem, 5vw, 5rem);
	}
	.faq dl div {
		padding: 1.3rem 0;
		border-top: 1px solid var(--line);
	}
	.faq dt {
		font-family: var(--display);
		font-size: var(--step-1);
		margin-bottom: 0.5rem;
	}
	.faq dd {
		margin: 0;
		color: var(--ink-2);
		max-width: 38rem;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	@media (max-width: 1100px) {
		.steps {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 860px) {
		.definition,
		.two-feet,
		.low-ai,
		.care-inner,
		.faq dl {
			grid-template-columns: 1fr;
		}
		.rooms li {
			grid-template-columns: 1fr;
			gap: 0.4rem;
		}
	}
	@media (max-width: 560px) {
		.steps {
			grid-template-columns: 1fr;
		}
		.formats li {
			grid-template-columns: 1fr;
			gap: 0.2rem;
		}
	}
</style>
