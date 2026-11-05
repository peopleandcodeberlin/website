<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Button from '#lib/components/Button.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { site } from '#lib/content.ts';

	const steps = [
		{
			title: 'Fork the repository',
			text: 'Enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis.'
		},
		{
			title: 'Add yourself',
			text: 'Commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non.'
		},
		{
			title: 'Open a pull request',
			text: 'Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat.'
		}
	];
</script>

<Seo
	title="Registration"
	description="Officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur."
/>

<PageHero
	eyebrow="Registration / opens {site.registrationOpens}"
	title="Registration, registration, registration."
	lede="Ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure."
/>

<section class="wrap section">
	<div class="status">
		<span class="dot" aria-hidden="true"></span>
		<p><strong>Not open yet.</strong> Come back in {site.registrationOpens}.</p>
	</div>

	<ol class="steps">
		{#each steps as s, i (s.title)}
			<li>
				<span class="num">{i + 1}</span>
				<h2>{s.title}</h2>
				<p>{s.text}</p>
			</li>
		{/each}
	</ol>
</section>

<section class="wrap section why">
	<div>
		<p class="label">Why a pull request?</p>
		<h2>Pull request, pull request, pull request</h2>
	</div>
	<div class="prose">
		<p>
			Eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.
		</p>
		<p>
			Cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut.
		</p>
	</div>
</section>

<section class="wrap section facts">
	<dl>
		<div><dt class="label">When</dt><dd>{site.dates.long}</dd></div>
		<div><dt class="label">Where</dt><dd>{site.city}, venue {site.venue ?? 'to be announced'}</dd></div>
		<div><dt class="label">Cost</dt><dd>{site.price}, including food</dd></div>
		<div><dt class="label">Places</dt><dd>{site.capacity}</dd></div>
	</dl>
	<div class="actions">
		<Button href="/unconference" variant="outline">How it works</Button>
		<Button href="/code-of-conduct" variant="outline">Code of conduct</Button>
	</div>
</section>

<style>
	.section {
		padding-block: var(--section);
	}
	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.8rem;
		border: 1px solid var(--line);
		background: var(--card);
		padding: 0.8rem 1.1rem;
		margin-bottom: 3rem;
	}
	.dot {
		width: 10px;
		height: 10px;
		background: var(--lime-deep);
		animation: pulse 1.6s steps(1, end) infinite;
	}
	@keyframes pulse {
		50% {
			opacity: 0.2;
		}
	}
	.steps {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1rem, 3vw, 2.5rem);
	}
	.steps li {
		border-top: 2px solid var(--ink);
		padding-top: 1.2rem;
		display: grid;
		gap: 0.8rem;
		align-content: start;
	}
	.num {
		font-family: var(--display);
		font-size: var(--step-4);
		line-height: 1;
		color: var(--lime-deep);
		-webkit-text-stroke: 1px var(--ink);
	}
	.steps h2 {
		font-size: var(--step-2);
	}
	.steps p {
		color: var(--ink-2);
	}
	.why {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 6rem);
		padding-top: 0;
	}
	.why h2 {
		font-size: var(--step-3);
		margin-top: 1rem;
	}
	.facts {
		padding-top: 0;
		display: grid;
		gap: 2rem;
		justify-items: start;
	}
	dl {
		margin: 0;
		width: 100%;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		border-top: 1px solid var(--ink);
	}
	dl div {
		padding: 1rem 1rem 1rem 0;
		display: grid;
		gap: 0.3rem;
	}
	dt {
		color: var(--muted);
	}
	dd {
		margin: 0;
		font-family: var(--display);
		font-size: var(--step-1);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}
	@media (max-width: 860px) {
		.steps,
		.why {
			grid-template-columns: 1fr;
		}
		dl {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
