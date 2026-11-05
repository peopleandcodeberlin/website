<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import PixelCluster from '#lib/components/PixelCluster.svelte';
	import WikiCard from '#lib/components/WikiCard.svelte';
	import PhotoPlaceholder from '#lib/components/PhotoPlaceholder.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { site, sampleSessions, rooms, schedule, packages } from '#lib/content.ts';

	const heroPixels = ['....l.Lw', '..lw.wl.', '.wl.lWl.', 'lw.wl.wl', '.lwL.w..'];
</script>

<Seo />

<!-- HERO -->
<section class="hero">
	<div class="hero-copy">
		<p class="label">{site.city} / {site.dates.short} / unconference × low-AI programming</p>
		<h1>People<br />and code.</h1>
		<p class="lede">
			Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi.
		</p>
		<div class="actions">
			<Button href="/registration">Registration opens {site.registrationOpens}</Button>
			<Button href="/unconference" variant="outline">How it works</Button>
		</div>
		<p class="label muted facts">
			{site.price} / {site.capacity} people<br />Two days in {site.city}, venue to be announced
		</p>
	</div>

	<div class="hero-art">
		<enhanced:img
			src="#lib/assets/art/hero-loop.jpg"
			alt="A loop of liquid chrome with a pale lilac sheen, floating over a soft shadow."
			sizes="(max-width: 860px) 100vw, 58vw"
			fetchpriority="high"
		/>
		<PixelCluster class="hero-pixels" pattern={heroPixels} cell={18} gap={3} />
		<dl class="hero-meta label">
			<div><dt>Date</dt><dd>Fri 21 – Sat 22 May 2027</dd></div>
			<div><dt>Location</dt><dd>{site.city}, venue {site.venue ?? 'TBA'}</dd></div>
		</dl>
	</div>
</section>

<!-- BAND -->
<div class="band" role="list" aria-label="What PeaC is for">
	{#each ['More hands', 'Less AI', 'More joy', 'More signal'] as word (word)}
		<p role="listitem">{word} <span aria-hidden="true">+</span></p>
	{/each}
</div>

<!-- FORMAT -->
<section class="wrap section format">
	<div class="format-copy">
		<SectionHead eyebrow="01 / The format">Unconference, unconference, unconference</SectionHead>
		<div class="prose">
			<p>
				Elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in.
			</p>
			<p>
				Labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.
			</p>
		</div>
		<Button href="/unconference" variant="outline">How a day works</Button>
	</div>
	<div class="format-card">
		<WikiCard />
	</div>
</section>

<!-- TWO CHANNELS -->
<section class="wrap section channels" aria-label="What you get out of it">
	<article>
		<PhotoPlaceholder label="Channel_A / code" />
		<h3>Sed do eiusmod tempor incididunt ut.</h3>
		<p>
			Deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad.
		</p>
		<p class="label muted">Open sessions / skillshares / hands-on experiments</p>
	</article>
	<article>
		<PhotoPlaceholder label="Channel_B / collaboration" />
		<h3>Et dolore magna aliqua ut enim ad.</h3>
		<p>
			Ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud.
		</p>
		<p class="label muted">Peer learning / shared curiosity / a little techno</p>
	</article>
</section>

<!-- SAMPLE SESSIONS -->
<section class="wrap section sessions">
	<SectionHead eyebrow="02 / Sessions" aside="Examples / not a lineup">Program, program, program</SectionHead>
	<ul class="session-list">
		{#each sampleSessions as s (s.title)}
			<li>
				<details>
					<summary>
						<span class="plus" aria-hidden="true"></span>
						<span class="label muted fmt">{s.format}</span>
						<span class="s-title">{s.title}</span>
						<span class="label muted s-meta">{s.meta}</span>
					</summary>
					<p class="s-text">{s.text}</p>
				</details>
			</li>
		{/each}
	</ul>
</section>

<!-- ROOMS -->
<section class="wrap section rooms">
	<SectionHead eyebrow="03 / Rooms" aside="Some rooms have a purpose">Rooms, rooms, rooms</SectionHead>
	<div class="room-grid">
		<figure class="room-art">
			<enhanced:img
				src="#lib/assets/art/lattice.jpg"
				alt="A grid of small chrome tiles that melts into a liquid wave at one edge."
				sizes="(max-width: 760px) 100vw, 33vw"
				loading="lazy"
			/>
		</figure>
		{#each rooms as room (room.code)}
			<article class="room">
				<p class="code">{room.code}</p>
				<h3>{room.name}</h3>
				<p>{room.text}</p>
			</article>
		{/each}
	</div>
</section>

<!-- TRANSITION -->
<div class="transition" aria-hidden="true">
	<enhanced:img src="#lib/assets/art/pixel-wave.jpg" alt="" sizes="100vw" loading="lazy" />
</div>

<!-- SCHEDULE PREVIEW -->
<section class="wrap section schedule">
	<SectionHead eyebrow="04 / Two days" aside="First draft of the timetable">Fri 21 & Sat 22 May 2027</SectionHead>
	<div class="days">
		{#each schedule as day (day.day)}
			<div class="day">
				<h3>{day.day} <span class="label muted">{day.date}</span></h3>
				<ol>
					{#each day.slots as slot (slot.time + slot.title)}
						<li class:evening={slot.kind === 'evening'}>
							<span class="t">{slot.time}</span>
							<span>{slot.title}</span>
						</li>
					{/each}
				</ol>
			</div>
		{/each}
	</div>
	<Button href="/schedule" variant="outline">Full schedule</Button>
</section>

<!-- SPONSORING -->
<section class="wrap section sponsor">
	<figure class="sponsor-art">
		<enhanced:img
			src="#lib/assets/art/pillow.jpg"
			alt="A soft, square chrome cushion with a lilac and pink reflection in its dent."
			sizes="(max-width: 860px) 100vw, 40vw"
			loading="lazy"
		/>
	</figure>
	<div class="sponsor-copy">
		<p class="label">05 / Sponsoring</p>
		<h2>Sponsoring, sponsoring, sponsoring</h2>
		<p class="prose">
			Laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui.
		</p>
		<ul class="chips">
			{#each packages as p (p.id)}
				<li class="label">{p.day === 'Both days' ? '' : p.day.slice(0, 3) + ' / '}{p.meal}</li>
			{/each}
		</ul>
		<Button href="/sponsoring" variant="ink">Sponsoring packages</Button>
	</div>
</section>

<!-- CTA -->
<section class="cta">
	<div class="wrap cta-inner">
		<div>
			<p class="label">06 / The best part is still unwritten</p>
			<h2>Registration, registration, registration</h2>
			<div class="actions">
				<Button href="/registration">Registration</Button>
				<Button href="/code-of-conduct" variant="outline">Code of conduct</Button>
			</div>
		</div>
		<div>
			<p class="cta-lede">
				Consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint.
			</p>
			<ol class="steps">
				<li><span class="label">01</span>In voluptate velit esse cillum dolore.</li>
				<li><span class="label">02</span>Fugiat nulla pariatur excepteur sint occaecat cupidatat non.</li>
				<li><span class="label">03</span>Non proident sunt in culpa.</li>
			</ol>
		</div>
	</div>
	<div class="oil" aria-hidden="true">
		<enhanced:img src="#lib/assets/art/oil.jpg" alt="" sizes="100vw" loading="lazy" />
	</div>
</section>

<style>
	.section {
		padding-block: var(--section);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	/* HERO */
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		min-height: min(88vh, 860px);
		border-bottom: 1px solid var(--line);
	}
	.hero-copy {
		display: flex;
		flex-direction: column;
		gap: 1.8rem;
		padding: clamp(2rem, 4vw, 3.5rem) var(--gutter) 2rem;
		padding-left: max(var(--gutter), calc((100vw - var(--max)) / 2 + var(--gutter)));
	}
	h1 {
		font-size: var(--step-5);
		font-weight: 600;
		text-transform: uppercase;
		line-height: 0.92;
		letter-spacing: -0.035em;
		margin-top: 0.6rem;
	}
	.lede {
		font-size: var(--step-1);
		color: var(--ink-2);
		max-width: 34rem;
	}
	.facts {
		margin-top: auto;
	}
	.hero-art {
		position: relative;
		background: var(--field);
		overflow: hidden;
		min-height: 420px;
	}
	.hero-art :global(img) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 55% 45%;
	}
	.hero-art :global(.hero-pixels) {
		position: absolute;
		right: clamp(1rem, 4vw, 3.5rem);
		bottom: clamp(5rem, 9vw, 7rem);
		width: clamp(120px, 14vw, 180px);
		height: auto;
	}
	.hero-meta {
		position: absolute;
		left: clamp(1rem, 3vw, 2rem);
		right: clamp(1rem, 3vw, 2rem);
		bottom: 1.4rem;
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem 2.5rem;
	}
	.hero-meta div {
		display: flex;
		gap: 0.6rem;
	}
	.hero-meta dt {
		color: var(--muted);
	}
	.hero-meta dt::after {
		content: ' /';
	}
	.hero-meta dd {
		margin: 0;
	}

	/* BAND */
	.band {
		background: var(--lime);
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		border-bottom: 1px solid var(--ink);
	}
	.band p {
		font-family: var(--display);
		font-weight: 600;
		font-size: var(--step-2);
		text-transform: uppercase;
		letter-spacing: -0.01em;
		padding: 1rem var(--gutter);
		display: flex;
		justify-content: space-between;
		gap: 1rem;
	}
	.band p + p {
		border-left: 1px solid rgba(20, 24, 20, 0.2);
	}

	/* FORMAT */
	.format {
		display: grid;
		grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
		gap: clamp(2.5rem, 6vw, 6rem);
		align-items: center;
	}
	.format-copy {
		display: grid;
		gap: 2rem;
		justify-items: start;
	}

	/* CHANNELS */
	.channels {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(1.5rem, 3vw, 2.5rem);
		padding-top: 0;
	}
	.channels article {
		display: grid;
		gap: 1rem;
		align-content: start;
	}
	.channels h3 {
		font-size: var(--step-3);
		margin-top: 0.6rem;
	}
	.channels p:not(.label) {
		color: var(--ink-2);
		max-width: 38rem;
	}

	/* SESSIONS */
	.session-list {
		list-style: none;
		margin: 2.5rem 0 0;
		padding: 0;
		border-top: 1px solid var(--line);
	}
	.session-list li {
		border-bottom: 1px solid var(--line);
	}
	summary {
		list-style: none;
		display: grid;
		grid-template-columns: 1.5rem 9rem minmax(0, 1fr) auto;
		gap: 1rem;
		align-items: center;
		padding: 1.3rem 0;
		cursor: pointer;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	.plus {
		width: 12px;
		height: 12px;
		position: relative;
	}
	.plus::before,
	.plus::after {
		content: '';
		position: absolute;
		background: var(--ink);
		transition: transform 0.2s;
	}
	.plus::before {
		left: 0;
		right: 0;
		top: 5px;
		height: 2px;
	}
	.plus::after {
		top: 0;
		bottom: 0;
		left: 5px;
		width: 2px;
	}
	details[open] .plus::after {
		transform: scaleY(0);
	}
	.s-title {
		font-family: var(--display);
		font-size: var(--step-2);
		line-height: 1.2;
	}
	summary:hover .s-title {
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.2em;
	}
	.s-text {
		color: var(--ink-2);
		max-width: 46rem;
		margin: -0.3rem 0 1.5rem calc(1.5rem + 9rem + 2rem);
	}

	/* ROOMS */
	.room-grid {
		margin-top: 2.5rem;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1px;
		background: var(--line);
		border: 1px solid var(--line);
	}
	.room,
	.room-art {
		background: var(--paper);
		margin: 0;
	}
	.room {
		padding: clamp(1.4rem, 2.5vw, 2rem);
		display: grid;
		gap: 0.6rem;
		align-content: start;
		min-height: 15rem;
	}
	.room h3 {
		font-size: var(--step-2);
	}
	.room p:not(.code) {
		color: var(--ink-2);
	}
	.code {
		justify-self: start;
		font-family: var(--mono);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.06em;
		background: var(--ink);
		color: var(--lime);
		padding: 0.2rem 0.5rem;
		margin-bottom: 1.2rem;
	}
	.room-art {
		background: var(--field);
		overflow: hidden;
	}
	.room-art :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* TRANSITION */
	.transition {
		max-width: var(--max);
		margin-inline: auto;
	}
	.transition :global(img) {
		width: 100%;
		height: auto;
	}

	/* SCHEDULE */
	.schedule {
		display: grid;
		gap: 2.5rem;
		justify-items: start;
		padding-top: clamp(1rem, 3vw, 3rem);
	}
	.days {
		width: 100%;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(1.5rem, 4vw, 4rem);
	}
	.day h3 {
		font-size: var(--step-2);
		display: flex;
		gap: 1rem;
		align-items: baseline;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--ink);
	}
	.day ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.day li {
		display: grid;
		grid-template-columns: 5rem 1fr;
		padding: 0.7rem 0;
		border-bottom: 1px solid var(--line);
	}
	.day li.evening {
		background: var(--ink);
		color: var(--lime);
		padding-inline: 0.6rem;
		margin-inline: -0.6rem;
	}
	.t {
		font-family: var(--mono);
		font-size: 0.8125rem;
		padding-top: 0.15rem;
		font-variant-numeric: tabular-nums;
	}

	/* SPONSOR */
	.sponsor {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
		gap: clamp(2rem, 5vw, 5rem);
		align-items: center;
	}
	.sponsor-art {
		margin: 0;
		background: var(--field);
	}
	.sponsor-copy {
		display: grid;
		gap: 1.4rem;
		justify-items: start;
	}
	.sponsor-copy h2 {
		font-size: var(--step-4);
	}
	.chips {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.chips li {
		border: 1px solid var(--line);
		background: var(--card);
		padding: 0.35rem 0.6rem;
	}

	/* CTA */
	.cta {
		position: relative;
		background: var(--paper-2);
		overflow: hidden;
	}
	.cta-inner {
		position: relative;
		z-index: 1;
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(2rem, 5vw, 5rem);
		padding-block: var(--section);
	}
	.cta h2 {
		font-size: var(--step-5);
		text-transform: uppercase;
		font-weight: 500;
		line-height: 0.95;
		margin: 1.2rem 0 2rem;
	}
	.cta-lede {
		font-size: var(--step-1);
		color: var(--ink-2);
		margin-bottom: 1.5rem;
	}
	.steps {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.steps li {
		display: flex;
		gap: 1.5rem;
		align-items: baseline;
		padding: 1rem 0;
		border-top: 1px solid rgba(20, 24, 20, 0.15);
		font-size: var(--step-1);
	}
	.oil {
		position: absolute;
		right: 0;
		top: 0;
		bottom: 0;
		width: 34%;
		mask-image: linear-gradient(90deg, transparent, #000 60%);
		-webkit-mask-image: linear-gradient(90deg, transparent, #000 60%);
		opacity: 0.55;
	}
	.oil :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* RESPONSIVE */
	@media (max-width: 1100px) {
		.oil {
			display: none;
		}
	}
	@media (max-width: 860px) {
		.hero {
			grid-template-columns: 1fr;
			min-height: 0;
		}
		.hero-art {
			aspect-ratio: 4 / 4.2;
			min-height: 0;
		}
		.band {
			grid-template-columns: 1fr 1fr;
		}
		.band p:nth-child(3) {
			border-left: 0;
		}
		.band p:nth-child(n + 3) {
			border-top: 1px solid rgba(20, 24, 20, 0.2);
		}
		.format,
		.channels,
		.sponsor,
		.cta-inner,
		.days {
			grid-template-columns: 1fr;
		}
		.room-grid {
			grid-template-columns: 1fr 1fr;
		}
		summary {
			grid-template-columns: 1.5rem minmax(0, 1fr);
			row-gap: 0.3rem;
		}
		.fmt {
			grid-column: 2;
			grid-row: 1;
		}
		.s-title {
			grid-column: 2;
		}
		.s-meta {
			grid-column: 2;
		}
		.s-text {
			margin-left: 2.5rem;
		}
	}
	@media (max-width: 560px) {
		.room-grid {
			grid-template-columns: 1fr;
		}
		.room-art {
			aspect-ratio: 4 / 3;
		}
		.band p {
			font-size: 1.05rem;
		}
	}
</style>
