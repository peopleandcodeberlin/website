<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { site } from '#lib/content.ts';
</script>

<Seo
	title="Code of conduct"
	description="The PeaC code of conduct, adapted from the Berlin Code of Conduct."
/>

<PageHero
	eyebrow="Code of conduct / adapted from the Berlin Code of Conduct"
	title="Be kind. Make room."
	lede="PeaC only works if everyone feels safe enough to be a beginner in front of others. This code of conduct applies to everyone: participants, hosts, organisers, volunteers and sponsors."
/>

<div class="wrap section layout">
	<nav class="toc" aria-label="On this page">
		<p class="label muted">On this page</p>
		<ol>
			<li><a href="#purpose">Purpose</a></li>
			<li><a href="#citizenship">Open citizenship</a></li>
			<li><a href="#expected">Expected behaviour</a></li>
			<li><a href="#unacceptable">Unacceptable behaviour</a></li>
			<li><a href="#consequences">Consequences</a></li>
			<li><a href="#report">If something happens</a></li>
			<li><a href="#grievances">Grievances</a></li>
			<li><a href="#scope">Scope</a></li>
			<li><a href="#license">License</a></li>
		</ol>
	</nav>

	<article class="prose coc">
		<h2 id="purpose">Purpose</h2>
		<p>
			A primary goal of PeaC is to be inclusive to the largest number of people, with the most varied
			and diverse backgrounds possible. We are committed to providing a friendly, safe and welcoming
			environment for all, regardless of gender, sexual orientation, ability, ethnicity, socioeconomic
			status, age, experience level and religion (or lack thereof).
		</p>
		<p>
			This code of conduct outlines our expectations for everyone who takes part, and the consequences
			for unacceptable behaviour. We invite all participants to help us create a safe and positive
			experience for everyone.
		</p>

		<h2 id="citizenship">Open source, culture and tech citizenship</h2>
		<p>
			A supplemental goal of this code of conduct is to encourage participants to recognise and
			strengthen the relationships between our actions and their effects on our community.
		</p>
		<p>
			Communities mirror the societies in which they exist, and positive action is essential to
			counteract the many forms of inequality and abuses of power that exist in society. That is why
			PeaC reserves rooms for FLINTA* people and for first-timers.
		</p>
		<p>
			If you see someone making an extra effort to ensure our community is welcoming, friendly and
			encourages everyone to contribute, we want to know.
		</p>

		<h2 id="expected">Expected behaviour</h2>
		<ul>
			<li>Participate in an authentic and active way. In doing so, you contribute to the health and longevity of this community.</li>
			<li>Exercise consideration and respect in your speech and actions.</li>
			<li>Attempt collaboration before conflict.</li>
			<li>Refrain from demeaning, discriminatory or harassing behaviour and speech.</li>
			<li>
				Be mindful of how much space you take up. If you’ve been talking a lot, let others go first.
				There are no stupid questions at PeaC, and nobody should feel they need to prove what they know.
			</li>
			<li>Ask before you take photos of people or include them in recordings, and respect a no.</li>
			<li>
				Be mindful of your surroundings and of your fellow participants. Alert the awareness team or an
				organiser if you notice a dangerous situation, someone in distress, or violations of this code
				of conduct, even if they seem inconsequential.
			</li>
		</ul>

		<h2 id="unacceptable">Unacceptable behaviour</h2>
		<p>
			Unacceptable behaviours include intimidating, harassing, abusive, discriminatory, derogatory or
			demeaning speech or actions by any participant, at the event and in all related online spaces and
			one-on-one communications. The venue may be shared with members of the public; please be respectful
			to everyone there.
		</p>
		<p>
			Harassment includes: harmful or prejudicial verbal or written comments related to gender, sexual
			orientation, race, religion or disability; inappropriate use of nudity and/or sexual images
			(including on slides and screens); inappropriate depictions of violence; deliberate intimidation,
			stalking or following; harassing photography or recording; sustained disruption of sessions or
			other activities; inappropriate physical contact; and unwelcome sexual attention. This applies on
			the dancefloor as much as in the session rooms.
		</p>

		<h2 id="consequences">Consequences of unacceptable behaviour</h2>
		<p>
			Unacceptable behaviour from anyone, including sponsors and organisers, will not be tolerated.
			Anyone asked to stop unacceptable behaviour is expected to comply immediately.
		</p>
		<p>
			If someone engages in unacceptable behaviour, the organisers may take any action they deem
			appropriate, up to and including asking the person to leave the event without warning, and
			excluding them from future events.
		</p>

		<h2 id="report">If you witness or experience unacceptable behaviour</h2>
		<p>
			Please talk to a member of the awareness team or any organiser as soon as possible. The awareness
			team will be easy to recognise on both days, and you’ll meet them at the opening.
		</p>
		<p>
			We will listen, take you seriously and not share what you tell us without your consent. Organisers
			can help you contact local law enforcement, find a quiet space or get home safely, and will
			accompany you if you want them to.
		</p>
		<p>
			If you’d rather not talk to someone in person, use the anonymous feedback card you get every
			morning.
			{#if site.contactEmail}
				You can also write to <a href="mailto:{site.contactEmail}">{site.contactEmail}</a> before or after
				the event.
			{:else}
				An email contact for reports before and after the event will be published here.
			{/if}
		</p>

		<h2 id="grievances">Addressing grievances</h2>
		<p>
			If you feel you have been falsely or unfairly accused of violating this code of conduct, notify one
			of the organisers with a concise description of your grievance. It will be handled fairly and in
			confidence.
		</p>

		<h2 id="scope">Scope</h2>
		<p>
			We expect everyone (participants, hosts, organisers, volunteers, sponsors and other guests) to
			abide by this code of conduct at the venue, during the evening programme, in all online spaces
			connected to PeaC, including the registration repository, and in all one-on-one communication
			related to the event.
		</p>

		<h2 id="license">License and attribution</h2>
		<p>
			This code of conduct is adapted from the
			<a href="https://berlincodeofconduct.org/" target="_blank" rel="noopener noreferrer"
				>Berlin Code of Conduct</a
			>, which is based on the pdx.rb Code of Conduct. Both this adaptation and the original are
			distributed under a
			<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer"
				>Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)</a
			> license.
		</p>
	</article>
</div>

<style>
	.section {
		padding-block: var(--section);
	}
	.layout {
		display: grid;
		grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 6rem);
		align-items: start;
	}
	.toc {
		position: sticky;
		top: 6rem;
	}
	.toc ol {
		list-style: none;
		margin: 1rem 0 0;
		padding: 0;
		border-top: 1px solid var(--line);
	}
	.toc a {
		display: block;
		padding: 0.55rem 0;
		border-bottom: 1px solid var(--line);
		text-decoration: none;
		font-size: 0.9375rem;
	}
	.toc a:hover {
		text-decoration: underline;
	}
	.coc h2 {
		scroll-margin-top: 6rem;
	}
	.coc h2:first-child {
		margin-top: 0;
	}
	@media (max-width: 860px) {
		.layout {
			grid-template-columns: 1fr;
		}
		.toc {
			position: static;
		}
	}
</style>
