<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Mark from '#lib/components/Mark.svelte';
	import PixelCluster from '#lib/components/PixelCluster.svelte';
	import Specimen from '#lib/components/lab/Specimen.svelte';
	import LiquidMetal from '#lib/components/lab/LiquidMetal.svelte';
	import PixelButton from '#lib/components/lab/PixelButton.svelte';
	import ScrambleText from '#lib/components/lab/ScrambleText.svelte';
	import PixelDissolve from '#lib/components/lab/PixelDissolve.svelte';
	import Mosaic from '#lib/components/lab/Mosaic.svelte';
	import PixelTrail from '#lib/components/lab/PixelTrail.svelte';
	import OilSlick from '#lib/components/lab/OilSlick.svelte';
	import TiltCard from '#lib/components/lab/TiltCard.svelte';
	import GooTabs from '#lib/components/lab/GooTabs.svelte';
	import ChromeDissolve from '#lib/components/lab/ChromeDissolve.svelte';
	import ChromeLattice from '#lib/components/lab/ChromeLattice.svelte';
	import orbitUrl from '#lib/assets/art/orbit.jpg';
	import heroUrl from '#lib/assets/art/hero-loop.jpg';
	import latticeUrl from '#lib/assets/art/lattice.jpg';

	// playground knobs for the cushion
	let dome = $state(0.45);
	let film = $state(0.8);
	let bevel = $state(34);
	let radius = $state(38);
	let idle = $state(1);
	let tab = $state(0);

	// chrome text follows the pointer
	let chromeX = $state(50);
	function chromeMove(e: PointerEvent) {
		const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
		chromeX = ((e.clientX - r.left) / r.width) * 100;
	}
</script>

<svelte:head><meta name="robots" content="noindex" /></svelte:head>
<Seo title="Components" description="Interactive material studies for PeaC: liquid metal and pixels." />

<section class="wrap intro">
	<p class="label">Components / material lab</p>
	<h1>Liquid metal <span class="amp">×</span> pixels.</h1>
	<p class="lede">
		A playground of interactive pieces for the site. Hover, click, drag and press things. Everything here
		runs live in the browser: WebGL shaders for the metal, canvas and CSS for the pixels.
	</p>
	<p class="label muted">Not linked from the menu / for the team to pick from</p>
</section>

<!-- MERGED -->
<section class="wrap block">
	<header class="bh">
		<span class="label">00</span>
		<h2>Merged: metal that turns into pixels</h2>
		<p class="muted">
			One material at two resolutions. The pixels are made of the same chrome, lit by the same studio,
			so the reflections carry across. Live three.js, move your mouse over them.
		</p>
	</header>

	<div class="mock">
		<div class="mock-copy">
			<p class="label">Berlin / 21–22 May 2027 / unconference</p>
			<p class="mock-h">People<br />and code.</p>
			<p class="muted">In context: the hero with a live ring instead of the static render.</p>
		</div>
		<div class="mock-art">
			<ChromeDissolve shape="ring" />
		</div>
	</div>

	<div class="grid" style="margin-top: 1rem">
		<Specimen name="Chrome snake → pixels" use="Section transitions, wide banners" tone="bare" span={2} tall>
			<div class="fill field"><ChromeDissolve shape="snake" shadow={false} label="A chrome tube whose end dissolves into chrome cubes" /></div>
		</Specimen>
		<Specimen name="Assembling ring" use="Loading, 'coming soon', registration opening" tone="bare" tall>
			<div class="fill field"><ChromeDissolve shape="ring" direction="in" cells={90} label="Chrome cubes flowing in to form a ring" /></div>
		</Specimen>
		<Specimen name="Shared orbit, crumbling" use="Community section" tone="bare" tall>
			<div class="fill field"><ChromeDissolve shape="knot" cells={160} flow={1.2} label="A chrome knot partly dissolving into cubes" /></div>
		</Specimen>
		<Specimen name="Liquid lattice" use="Programming section, interactive hero alternative" tone="bare" span={2} tall>
			<div class="fill field"><ChromeLattice /></div>
		</Specimen>
		<Specimen name="Liquid plus" use="Logo moment, 404, footer" tone="bare" tall>
			<div class="fill field"><ChromeLattice n={15} mask="plus" melt={false} label="The PeaC plus made of rippling chrome cubes" /></div>
		</Specimen>
	</div>
</section>

<!-- LIQUID BUTTONS -->
<section class="wrap block">
	<header class="bh">
		<span class="label">01</span>
		<h2>Liquid metal buttons</h2>
		<p class="muted">Cushions of chrome. They follow the cursor, dent when pressed and wobble after a click.</p>
	</header>
	<div class="grid">
		<Specimen name="Chrome pill" use="Primary call to action" tone="paper">
			<LiquidMetal class="lbl" style="padding: 1.15rem 2.2rem">
				Join the circle <span aria-hidden="true">↗</span>
			</LiquidMetal>
		</Specimen>
		<Specimen name="Cushion" use="Icon button / card artwork" tone="field">
			<LiquidMetal style="width: 150px; height: 150px" radius={42} dome={0.6} film={0.9} bevel={38} label="PeaC">
				<Mark size={34} />
			</LiquidMetal>
		</Specimen>
		<Specimen name="Drops" use="Round icon buttons" tone="paper">
			<LiquidMetal style="width: 84px; height: 84px" label="Open">↗</LiquidMetal>
			<LiquidMetal style="width: 64px; height: 64px" label="Play" film={0.9}>▶</LiquidMetal>
			<LiquidMetal style="width: 48px; height: 48px" label="Add">+</LiquidMetal>
		</Specimen>
		<Specimen name="Lime chrome" use="Brand accent version" tone="paper">
			<LiquidMetal class="lbl" style="padding: 1.15rem 2.2rem" tint={[0.84, 1, 0.42]} film={0.25}>
				Registration <span aria-hidden="true">↗</span>
			</LiquidMetal>
		</Specimen>
		<Specimen name="Dark mirror" use="On dark sections" tone="ink">
			<LiquidMetal class="lbl dark" style="padding: 1.15rem 2.2rem" tint={[0.32, 0.33, 0.37]} film={0.7}>
				Dancefloor <span aria-hidden="true">→</span>
			</LiquidMetal>
		</Specimen>
		<Specimen name="Magnetic" use="Leans towards the cursor" tone="paper">
			<LiquidMetal class="lbl" style="padding: 1.3rem 2.6rem" magnetic={1} radius={18} bevel={20}>
				Propose a session
			</LiquidMetal>
		</Specimen>
	</div>

	<div class="play">
		<div class="play-stage">
			<LiquidMetal
				as="div"
				style="width: min(420px, 80vw); height: 240px"
				{dome}
				{film}
				{bevel}
				{radius}
				{idle}
				label="Playground cushion"
			>
				<span class="play-label label">Press me</span>
			</LiquidMetal>
		</div>
		<div class="knobs">
			<p class="label">Playground</p>
			<label>Dome <input type="range" min="0" max="1.2" step="0.01" bind:value={dome} /><output>{dome.toFixed(2)}</output></label>
			<label>Oil film <input type="range" min="0" max="1" step="0.01" bind:value={film} /><output>{film.toFixed(2)}</output></label>
			<label>Edge <input type="range" min="6" max="110" step="1" bind:value={bevel} /><output>{bevel}px</output></label>
			<label>Corner <input type="range" min="0" max="120" step="1" bind:value={radius} /><output>{radius}px</output></label>
			<label>Idle flow <input type="range" min="0" max="3" step="0.05" bind:value={idle} /><output>{idle.toFixed(2)}</output></label>
		</div>
	</div>
</section>

<!-- PIXEL BUTTONS -->
<section class="wrap block">
	<header class="bh">
		<span class="label">02</span>
		<h2>Pixel buttons</h2>
		<p class="muted">Discrete, stepped, a little bit 8-bit. Hover each one.</p>
	</header>
	<div class="grid">
		<Specimen name="Pixel fill" use="Secondary buttons">
			<PixelButton variant="fill">Read the story <span aria-hidden="true">↗</span></PixelButton>
		</Specimen>
		<Specimen name="Dissolve" use="Chrome → pixel, as a button">
			<PixelButton variant="dissolve">Bring an idea <span aria-hidden="true">→</span></PixelButton>
		</Specimen>
		<Specimen name="Corner creep" use="Nav call to action">
			<PixelButton variant="corner">Schedule <span aria-hidden="true">↗</span></PixelButton>
		</Specimen>
		<Specimen name="Stacked shadow" use="Press feels physical">
			<PixelButton variant="stack">Patch in <span aria-hidden="true">↗</span></PixelButton>
		</Specimen>
		<Specimen name="Ghost steps" use="Playful links">
			<PixelButton variant="ghost">Code of conduct</PixelButton>
		</Specimen>
		<Specimen name="Marching border" use="Loading / waiting states">
			<PixelButton variant="march">Opens Feb 2027</PixelButton>
		</Specimen>
		<Specimen name="Scramble label" use="Mono links and labels" span={3}>
			<PixelButton variant="fill"><ScrambleText text="Join the circle" /> <span aria-hidden="true">↗</span></PixelButton>
			<a class="scramble-link label" href="/schedule"><ScrambleText text="Fri 21 – Sat 22 May 2027" /></a>
			<a class="scramble-link label" href="/unconference"><ScrambleText text="Low-AI / high signal" /></a>
		</Specimen>
	</div>
</section>

<!-- CARDS -->
<section class="wrap block">
	<header class="bh">
		<span class="label">03</span>
		<h2>Cards</h2>
		<p class="muted">Containers that carry the material without shouting over the content.</p>
	</header>
	<div class="grid">
		<Specimen name="Liquid card" use="Sponsoring packages, highlights" tone="field" tall>
			<LiquidMetal as="div" style="width: min(340px, 78vw); height: 210px" radius={30} bevel={28} dome={0.2} film={0.7}>
				<span class="lcard">
					<span class="label">Fri / 13:00</span>
					<strong>Friday lunch</strong>
					<span class="label">Open for a sponsor</span>
				</span>
			</LiquidMetal>
		</Specimen>
		<Specimen name="Tilt + iridescent rim" use="Image cards" tall>
			<div style="width: min(300px, 78vw)">
				<TiltCard>
					<img src={orbitUrl} alt="Chrome loops" style="aspect-ratio: 4/3; object-fit: cover; width: 100%" />
					<div class="tc-body">
						<span class="label muted">Community</span>
						<strong>Shared orbit</strong>
					</div>
				</TiltCard>
			</div>
		</Specimen>
		<Specimen name="Pixel drop shadow" use="Info cards, FAQ" tall>
			<article class="pcard">
				<span class="label">Room 2002</span>
				<strong>No AI tools in here.</strong>
				<p>Docs, a search engine and each other.</p>
			</article>
		</Specimen>
		<Specimen name="Stepped corners" use="Labels, sections" tone="lime">
			<article class="notch">
				<span class="label">01 / Format</span>
				<strong>You are the program.</strong>
			</article>
		</Specimen>
		<Specimen name="Dithered shadow" use="Big statements" tone="paper">
			<article class="dither">
				<strong>More hands.<br />Less AI.</strong>
			</article>
		</Specimen>
		<Specimen name="Pixel cluster" use="Corner ornament" tone="field">
			<PixelCluster pattern={['....l.Lw', '..lw.wl.', '.wl.lWl.', 'lw.wl.wl', '.lwL.w..']} cell={22} gap={3} />
		</Specimen>
	</div>
</section>

<!-- IMAGES -->
<section class="wrap block">
	<header class="bh">
		<span class="label">04</span>
		<h2>Images that react</h2>
		<p class="muted">Take any render and give it pixel behaviour.</p>
	</header>
	<div class="grid">
		<Specimen name="Chrome → pixel scrubber" use="Section transitions, hero" tone="bare" span={2} tall>
			<PixelDissolve src={heroUrl} alt="Chrome loop dissolving into pixels" />
		</Specimen>
		<Specimen name="Mosaic sharpen" use="Image reveal on hover" tone="bare" tall>
			<Mosaic src={latticeUrl} alt="Chrome tile lattice" />
		</Specimen>
	</div>
</section>

<!-- SURFACES -->
<section class="wrap block">
	<header class="bh">
		<span class="label">05</span>
		<h2>Surfaces</h2>
		<p class="muted">Backgrounds that move when you do.</p>
	</header>
	<div class="grid">
		<Specimen name="Live oil on pearl" use="Hero or call-to-action background" tone="bare" span={2} tall>
			<OilSlick>
				<div class="oil-over">
					<p class="label">Move your cursor through the oil</p>
					<p class="oil-title">Don’t just show up. Patch in.</p>
				</div>
			</OilSlick>
		</Specimen>
		<Specimen name="Pixel trail" use="404 page, footer toy" tone="bare" tall>
			<PixelTrail />
		</Specimen>
	</div>
</section>

<!-- TYPE -->
<section class="wrap block">
	<header class="bh">
		<span class="label">06</span>
		<h2>Type</h2>
		<p class="muted">Headlines with a bit of material.</p>
	</header>
	<div class="grid">
		<Specimen name="Chrome type" use="Hero word, footer" span={2} tone="field">
			<p class="chrome" style:--x="{chromeX}%" onpointermove={chromeMove} role="presentation">PeaC</p>
		</Specimen>
		<Specimen name="Pixel shadow type" use="Section openers" tone="paper">
			<p class="pxtype">Patch in.</p>
		</Specimen>
		<Specimen name="Decode on view" use="Big statements" tone="ink" span={2}>
			<p class="decode"><ScrambleText text="PEOPLE AND CODE." trigger="load" speed={45} /></p>
		</Specimen>
		<Specimen name="Terminal cursor" use="Wordmark" tone="paper">
			<p class="cursor">PeaC<span aria-hidden="true">_</span></p>
		</Specimen>
	</div>
</section>

<!-- SMALL THINGS -->
<section class="wrap block">
	<header class="bh">
		<span class="label">07</span>
		<h2>Small things</h2>
		<p class="muted">Details for states, progress and navigation.</p>
	</header>
	<div class="grid">
		<Specimen name="Mercury tabs" use="Day switcher on the schedule">
			<GooTabs bind:value={tab} />
		</Specimen>
		<Specimen name="Pixel loader" use="Registration countdown, loading">
			<div class="loader" role="progressbar" aria-label="Loading" aria-valuemin="0" aria-valuemax="100">
				{#each Array(12) as _, i (i)}<span style:--i={i}></span>{/each}
			</div>
			<div class="spinner" aria-hidden="true">
				{#each Array(8) as _, i (i)}<span style:--i={i}></span>{/each}
			</div>
		</Specimen>
		<Specimen name="Pixel checkbox" use="Forms, filters">
			<label class="pcheck"><input type="checkbox" checked /> <span></span> Vegetarian</label>
			<label class="pcheck"><input type="checkbox" /> <span></span> Bring a laptop</label>
		</Specimen>
		<Specimen name="Ticker" use="Under the hero" tone="bare" span={3}>
			<div class="ticker" aria-hidden="true">
				<div class="track">
					{#each Array(2) as _, k (k)}
						<span>More hands</span><i></i><span>Less AI</span><i></i><span>More joy</span><i></i><span>More signal</span><i></i>
						<span>Berlin 21–22 May 2027</span><i></i>
					{/each}
				</div>
			</div>
		</Specimen>
	</div>
</section>

<style>
	.intro {
		padding-block: clamp(3rem, 7vw, 6rem) 2rem;
		display: grid;
		gap: 1.3rem;
	}
	h1 {
		font-size: var(--step-5);
		line-height: 0.95;
		letter-spacing: -0.035em;
	}
	.amp {
		color: var(--lime-deep);
	}
	.lede {
		font-size: var(--step-1);
		color: var(--ink-2);
		max-width: 44rem;
	}

	.mock {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		border: 1px solid var(--line);
		min-height: 560px;
	}
	.mock-copy {
		display: flex;
		flex-direction: column;
		gap: 1.4rem;
		padding: 2.5rem 2rem;
		background: var(--paper);
	}
	.mock-h {
		font-family: var(--display);
		font-weight: 600;
		font-size: clamp(3rem, 6vw, 5.5rem);
		text-transform: uppercase;
		line-height: 0.92;
		letter-spacing: -0.035em;
	}
	.mock-art {
		position: relative;
		background: var(--field);
		min-height: 420px;
	}
	.fill {
		position: absolute;
		inset: 0;
	}
	.fill.field {
		background: var(--field);
	}
	:global(.spec .stage.bare.tall) {
		position: relative;
	}

	.block {
		padding-block: 3.5rem;
	}
	.bh {
		display: grid;
		grid-template-columns: 3rem minmax(0, auto) minmax(0, 1fr);
		gap: 0.4rem 1.5rem;
		align-items: baseline;
		padding-bottom: 1.4rem;
		margin-bottom: 1.5rem;
		border-bottom: 1px solid var(--ink);
	}
	.bh h2 {
		font-size: var(--step-3);
	}
	.bh p {
		justify-self: end;
		text-align: right;
		max-width: 28rem;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
	}

	:global(.liquid.lbl) {
		font-family: var(--mono);
		font-size: 0.8125rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}
	:global(.liquid.dark) {
		color: #fff;
	}
	:global(.liquid.dark .content) {
		text-shadow: 0 1px 0 rgba(0, 0, 0, 0.4);
	}

	.play {
		margin-top: 1rem;
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
		border: 1px solid var(--line);
		background: var(--card);
	}
	.play-stage {
		display: grid;
		place-items: center;
		min-height: 400px;
		background: var(--field);
		padding: 3rem 1rem;
	}
	.play-label {
		font-size: 0.8125rem;
	}
	.knobs {
		display: grid;
		gap: 1.1rem;
		align-content: center;
		padding: 2rem;
	}
	.knobs label {
		display: grid;
		grid-template-columns: 5.5rem minmax(0, 1fr) 3.5rem;
		gap: 0.8rem;
		align-items: center;
		font-size: 0.875rem;
	}
	.knobs output {
		font-family: var(--mono);
		font-size: 0.75rem;
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
	input[type='range'] {
		accent-color: var(--ink);
		width: 100%;
	}

	.scramble-link {
		text-decoration: none;
		border-bottom: 1px solid var(--ink);
		padding-bottom: 0.2rem;
	}

	.lcard {
		display: grid;
		gap: 0.4rem;
		text-align: center;
		justify-items: center;
	}
	.lcard strong {
		font-family: var(--display);
		font-weight: 500;
		font-size: 1.6rem;
	}
	.tc-body {
		padding: 1rem 1.1rem 1.2rem;
		display: grid;
		gap: 0.3rem;
	}
	.tc-body strong {
		font-family: var(--display);
		font-weight: 500;
		font-size: 1.3rem;
	}

	.pcard {
		width: min(280px, 100%);
		background: var(--card);
		border: 2px solid var(--ink);
		padding: 1.3rem;
		display: grid;
		gap: 0.5rem;
		box-shadow:
			6px 6px 0 var(--lime),
			6px 6px 0 2px var(--ink),
			12px 12px 0 2px var(--ink);
		transition:
			transform 0.15s steps(3, end),
			box-shadow 0.15s steps(3, end);
	}
	.pcard:hover {
		transform: translate(-6px, -6px);
		box-shadow:
			12px 12px 0 var(--lime),
			12px 12px 0 2px var(--ink),
			18px 18px 0 2px var(--ink);
	}
	.pcard strong,
	.notch strong,
	.dither strong {
		font-family: var(--display);
		font-weight: 500;
		font-size: 1.4rem;
		line-height: 1.15;
	}
	.pcard p {
		color: var(--ink-2);
		font-size: 0.9375rem;
	}

	.notch {
		--s: 10px;
		width: min(280px, 100%);
		background: var(--ink);
		color: var(--paper);
		padding: 1.5rem;
		display: grid;
		gap: 0.6rem;
		clip-path: polygon(
			0 calc(var(--s) * 2), var(--s) calc(var(--s) * 2), var(--s) var(--s), calc(var(--s) * 2) var(--s),
			calc(var(--s) * 2) 0, calc(100% - var(--s) * 2) 0, calc(100% - var(--s) * 2) var(--s),
			calc(100% - var(--s)) var(--s), calc(100% - var(--s)) calc(var(--s) * 2), 100% calc(var(--s) * 2),
			100% calc(100% - var(--s) * 2), calc(100% - var(--s)) calc(100% - var(--s) * 2),
			calc(100% - var(--s)) calc(100% - var(--s)), calc(100% - var(--s) * 2) calc(100% - var(--s)),
			calc(100% - var(--s) * 2) 100%, calc(var(--s) * 2) 100%, calc(var(--s) * 2) calc(100% - var(--s)),
			var(--s) calc(100% - var(--s)), var(--s) calc(100% - var(--s) * 2), 0 calc(100% - var(--s) * 2)
		);
	}
	.notch .label {
		color: var(--lime);
	}

	.dither {
		position: relative;
		isolation: isolate;
		padding: 1.6rem 1.8rem;
		width: min(280px, 100%);
	}
	.dither::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: var(--card);
		border: 2px solid var(--ink);
	}
	.dither::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -2;
		transform: translate(14px, 14px);
		background: conic-gradient(var(--ink) 25%, transparent 0 50%, var(--ink) 0 75%, transparent 0) 0 0 / 6px 6px;
		transition: transform 0.2s steps(3, end);
	}
	.dither:hover::after {
		transform: translate(22px, 22px);
	}

	.oil-over {
		position: relative;
		height: 100%;
		min-height: 380px;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		gap: 0.6rem;
		padding: 2rem;
		pointer-events: none;
	}
	.oil-title {
		font-family: var(--display);
		font-size: var(--step-3);
		font-weight: 500;
		text-transform: uppercase;
		line-height: 1;
		max-width: 14ch;
	}

	.chrome {
		--x: 50%;
		font-family: var(--display);
		font-weight: 700;
		font-size: clamp(5rem, 14vw, 11rem);
		letter-spacing: -0.06em;
		line-height: 0.9;
		background: linear-gradient(
			180deg,
			#ffffff 0%,
			#e9ebf0 30%,
			#8a8e9b 48%,
			#2c2f36 52%,
			#a5a9b5 60%,
			#d6c9fb 72%,
			#ffffff 100%
		);
		background-size: 100% 100%;
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		filter: drop-shadow(0 2px 0 rgba(255, 255, 255, 0.9)) drop-shadow(0 18px 18px rgba(20, 24, 30, 0.25));
		position: relative;
		cursor: crosshair;
	}
	.chrome::after {
		content: 'PeaC';
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at var(--x) 40%, rgba(255, 255, 255, 0.95), transparent 22%),
			linear-gradient(100deg, transparent calc(var(--x) - 12%), rgba(168, 238, 244, 0.6) var(--x), transparent calc(var(--x) + 12%));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		mix-blend-mode: soft-light;
	}

	.pxtype {
		font-family: var(--display);
		font-weight: 700;
		font-size: clamp(3rem, 6vw, 4.6rem);
		letter-spacing: -0.03em;
		text-transform: uppercase;
		line-height: 1;
		color: var(--paper);
		-webkit-text-stroke: 2px var(--ink);
		text-shadow:
			3px 3px 0 var(--lime),
			6px 6px 0 var(--lime),
			9px 9px 0 var(--ink);
		transition: text-shadow 0.2s steps(3, end);
	}
	.pxtype:hover {
		text-shadow:
			3px 3px 0 var(--lime),
			6px 6px 0 var(--lime),
			9px 9px 0 var(--lime),
			12px 12px 0 var(--lime),
			15px 15px 0 var(--ink);
	}

	.decode {
		font-family: var(--mono);
		font-size: clamp(1.6rem, 4vw, 3.2rem);
		color: var(--lime);
		letter-spacing: 0.02em;
	}

	.cursor {
		font-family: var(--display);
		font-weight: 600;
		font-size: clamp(3.5rem, 8vw, 6rem);
		letter-spacing: -0.05em;
	}
	.cursor span {
		animation: blink 1.05s steps(1, end) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	.loader {
		display: flex;
		gap: 3px;
		padding: 4px;
		border: 2px solid var(--ink);
	}
	.loader span {
		width: 12px;
		height: 18px;
		background: var(--ink);
		opacity: 0.12;
		animation: fillstep 2.4s steps(1, end) infinite;
		animation-delay: calc(var(--i) * 0.15s);
	}
	@keyframes fillstep {
		0% {
			opacity: 0.12;
		}
		10%,
		70% {
			opacity: 1;
			background: var(--lime-deep);
		}
		71%,
		100% {
			opacity: 0.12;
		}
	}
	.spinner {
		position: relative;
		width: 42px;
		height: 42px;
	}
	.spinner span {
		position: absolute;
		width: 10px;
		height: 10px;
		background: var(--ink);
		left: 16px;
		top: 16px;
		transform: rotate(calc(var(--i) * 45deg)) translate(16px) rotate(calc(var(--i) * -45deg));
		animation: spin 0.8s steps(1, end) infinite;
		animation-delay: calc(var(--i) * 0.1s - 0.8s);
		opacity: 0.15;
	}
	@keyframes spin {
		0%,
		12% {
			opacity: 1;
			background: var(--lime-deep);
		}
		13%,
		100% {
			opacity: 0.15;
		}
	}

	.pcheck {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		cursor: pointer;
		font-size: 0.9375rem;
	}
	.pcheck input {
		position: absolute;
		opacity: 0;
	}
	.pcheck span {
		width: 22px;
		height: 22px;
		border: 2px solid var(--ink);
		background: var(--card);
		position: relative;
	}
	.pcheck input:checked + span {
		background: var(--lime);
	}
	.pcheck input:checked + span::after {
		content: '';
		position: absolute;
		left: 3px;
		top: 3px;
		width: 12px;
		height: 12px;
		background:
			linear-gradient(var(--ink) 0 0) 0 6px / 3px 3px no-repeat,
			linear-gradient(var(--ink) 0 0) 3px 9px / 3px 3px no-repeat,
			linear-gradient(var(--ink) 0 0) 6px 6px / 3px 3px no-repeat,
			linear-gradient(var(--ink) 0 0) 9px 3px / 3px 3px no-repeat,
			linear-gradient(var(--ink) 0 0) 12px 0 / 3px 3px no-repeat;
	}
	.pcheck input:focus-visible + span {
		outline: 2px solid var(--ink);
		outline-offset: 3px;
	}

	.ticker {
		background: var(--lime);
		overflow: hidden;
		border-block: 1px solid var(--ink);
	}
	.track {
		display: flex;
		align-items: center;
		gap: 2rem;
		width: max-content;
		padding: 1rem 0;
		animation: tick 22s linear infinite;
	}
	.ticker:hover .track {
		animation-play-state: paused;
	}
	.track span {
		font-family: var(--display);
		font-weight: 600;
		font-size: var(--step-2);
		text-transform: uppercase;
		white-space: nowrap;
	}
	.track i {
		width: 14px;
		height: 14px;
		background:
			linear-gradient(var(--ink) 0 0) 5px 0 / 4px 14px no-repeat,
			linear-gradient(var(--ink) 0 0) 0 5px / 14px 4px no-repeat;
	}
	@keyframes tick {
		to {
			transform: translateX(-50%);
		}
	}

	@media (max-width: 1000px) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.play,
		.mock {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 860px) {
		.grid {
			grid-template-columns: 1fr;
		}
		.bh {
			grid-template-columns: 2.5rem minmax(0, 1fr);
		}
		.bh p {
			grid-column: 2;
			justify-self: start;
			text-align: left;
		}
	}
</style>
