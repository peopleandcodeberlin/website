<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Mark from '#lib/components/Mark.svelte';
	import Specimen from '#lib/components/lab/Specimen.svelte';
	import ChromeMark from '#lib/components/lab/ChromeMark.svelte';
	import LogoCard from '#lib/components/lab/LogoCard.svelte';
	import * as D from '#lib/logo/draw.ts';
	import * as P from '#lib/logo/peac.ts';

	type Swatch = { token: string; hex: string; role: string; dark?: boolean };

	const brand: Swatch[] = [
		{ token: '--lime', hex: '#D5F55C', role: 'Brand accent. Logo, primary buttons, highlights. Never as text on light grounds.' },
		{ token: '--ink', hex: '#141814', role: 'Type, lines, dark sections. Text on lime.', dark: true },
		{ token: '--paper', hex: '#F3F5F1', role: 'Page ground.' }
	];
	const support: Swatch[] = [
		{ token: '--lime-deep', hex: '#B9DC35', role: 'Lime on hover, small accents on paper.' },
		{ token: '--lilac', hex: '#B9A6F5', role: 'Echoes the chrome renders. Use sparingly.' },
		{ token: '--paper-2', hex: '#E8EFE3', role: 'Tinted panels.' },
		{ token: '--field', hex: '#E8E9EC', role: 'Ground behind images and renders.' },
		{ token: '--card', hex: '#FBFCFA', role: 'Cards, labels on photos.' },
		{ token: '--ink-2', hex: '#3C433C', role: 'Body copy.', dark: true },
		{ token: '--muted', hex: '#6A7169', role: 'Secondary text, captions.', dark: true },
		{ token: '--line', hex: '#D2D7CE', role: 'Hairlines and borders.' }
	];
	const pairs = [
		{ fg: 'var(--ink)', bg: 'var(--lime)', name: 'Ink on lime', ok: true },
		{ fg: 'var(--ink)', bg: 'var(--paper)', name: 'Ink on paper', ok: true },
		{ fg: 'var(--lime)', bg: 'var(--ink)', name: 'Lime on ink', ok: true },
		{ fg: 'var(--lime)', bg: 'var(--paper)', name: 'Lime on paper', ok: false }
	];
	const fonts = [
		{ name: 'Space Grotesk', varName: '--display', use: 'Headlines, wordmark', sample: 'People and Code.' },
		{ name: 'Inter', varName: '--body', use: 'Body copy', sample: 'Bring a question, not a keynote.' },
		{ name: 'IBM Plex Mono', varName: '--mono', use: 'Labels, buttons, meta', sample: 'FRI 21 – SAT 22 MAY 2027' }
	];

	let copied = $state('');
	async function copy(hex: string) {
		await navigator.clipboard?.writeText(hex);
		copied = hex;
		setTimeout(() => copied === hex && (copied = ''), 1200);
	}
</script>

<svelte:head><meta name="robots" content="noindex" /></svelte:head>
<Seo title="Identity" description="PeaC logo, colours and type." />

<section class="wrap intro">
	<p class="label">Identity / logo & colours</p>
	<h1>The <span class="amp">PeaC</span> basics.</h1>
	<p class="lede">
		One place for the logo, the colours and the type, so the website, stickers, slides and social posts all
		look like the same event.
	</p>
	<p class="label muted">Not linked from the menu / logo is still a draft (orga #6)</p>
</section>

<!-- LOGO -->
<section class="wrap block">
	<header class="bh">
		<span class="label">01</span>
		<h2>Logo</h2>
		<p class="muted">A plus built from five pixels, next to the wordmark.</p>
	</header>
	<div class="grid">
		<Specimen name="Primary" use="Default, on light grounds" span={2} tall>
			<span class="lockup big"><Mark size={64} /><span class="word">PeaC</span></span>
		</Specimen>
		<Specimen name="Mark" use="Favicon, avatars, stickers" tall>
			<Mark size={96} />
		</Specimen>
		<Specimen name="On ink" use="Dark sections, slides" tone="ink">
			<span class="lockup on-ink"><Mark size={40} /><span class="word">PeaC</span></span>
		</Specimen>
		<Specimen name="On lime" use="Lime surfaces, merch" tone="lime">
			<span class="lockup on-lime"><Mark size={40} /><span class="word">PeaC</span></span>
		</Specimen>
		<Specimen name="With descriptor" use="Header, first mention">
			<span class="lockup">
				<Mark size={40} /><span class="word">PeaC</span>
				<span class="sub label">People and Code<br />↳ low-AI unconference</span>
			</span>
		</Specimen>
	</div>

	<div class="grid rules">
		<Specimen name="Clear space" use="Proposal: one pixel of the mark free on every side" tone="field">
			<span class="clear"><Mark size={90} /></span>
		</Specimen>
		<Specimen name="Sizes" use="Proposal: mark no smaller than 16 px">
			<span class="sizes">
				{#each [16, 24, 40, 64] as s (s)}<Mark size={s} />{/each}
			</span>
		</Specimen>
		<Specimen name="Spelling" use="Always PeaC: capital P and C">
			<span class="spelling">
				<span class="yes">PeaC</span>
				<span class="no">PEAC</span>
				<span class="no">Peac</span>
			</span>
		</Specimen>
	</div>
</section>

<!-- CHROME LOGO -->
<section class="wrap block">
	<header class="bh">
		<span class="label">01b</span>
		<h2>Alternative: lime to chrome</h2>
		<p class="muted">At rest it is the flat lime plus. Hover it and the same five pieces burst apart into chrome cubes, the material of the liquid lattice.</p>
	</header>
	<div class="grid">
		<Specimen name="Primary, interactive" use="Hover the plus" span={2} tall>
			<span class="lockup big"><ChromeMark size={150} /><span class="word">PeaC</span></span>
		</Specimen>
		<Specimen name="Mark" use="Hover it. PNG export is the chrome state, 2048 px, transparent" tall>
			<ChromeMark size={200} download />
		</Specimen>
		<Specimen name="On ink" use="Dark sections, slides" tone="ink">
			<span class="lockup on-ink"><ChromeMark size={90} /><span class="word">PeaC</span></span>
		</Specimen>
		<Specimen name="Small" use="Below ~32 px the cubes get hard to read" span={2} tone="field">
			<span class="sizes">
				{#each [32, 48, 72] as s (s)}<ChromeMark size={s} />{/each}
			</span>
		</Specimen>
	</div>
</section>

<!-- PEAK EXPLORATIONS -->
<section class="wrap block">
	<header class="bh">
		<span class="label">01c</span>
		<h2>Explorations: PeaC as a peak</h2>
		<p class="muted">Pixels, chrome cubes and contour lines. Every card exports a 3200 px PNG, with or without background.</p>
	</header>
	<div class="logos">
		<LogoCard title="Wordmark" draw={D.wordLine('ink')} aspect={2.4} />
		<LogoCard title="Wordmark with name" draw={D.wordLine('ink')} aspect={2.4} name />
		<LogoCard title="Wordmark lime outline" draw={D.wordLine('outline')} aspect={2.4} name />
		<LogoCard title="Summit e over a" draw={D.wordSummit} aspect={1.6} />
		<LogoCard title="Stacked" draw={D.wordStack} aspect={1.2} name />
		<LogoCard title="Climb" draw={D.wordClimb} aspect={2} />
		<LogoCard title="Pixel peak lime" draw={D.pixelPeak} aspect={1.8} name />
		<LogoCard title="Pixel word peak" draw={D.pixelWord} aspect={2.2} />
		<LogoCard title="Chrome peak front" cubes={() => P.peakCubes(15)} view="front" aspect={1.8} name />
		<LogoCard title="Chrome step pyramid" cubes={() => P.pyramidCubes(5)} aspect={1.4} />
		<LogoCard title="Chrome letters" cubes={() => P.letterCubes(11)} view="front" aspect={2.6} name />
		<LogoCard title="Chrome letter ridges" cubes={() => P.letterRidgeCubes(13)} view="top" aspect={2.2} />
		<LogoCard title="Lime letters on chrome hill" cubes={() => P.letterOnPeakCubes(9)} aspect={2} name />
		<LogoCard title="Lime cube peak" cubes={() => P.peakCubes(15)} view="iso" flat aspect={1.8} />
		<LogoCard title="Contour" draw={D.contour()} aspect={2.4} />
		<LogoCard title="Contour on paper" draw={D.contour({ paper: true })} aspect={2.4} name />
	</div>
</section>

<!-- COLOURS -->
<section class="wrap block">
	<header class="bh">
		<span class="label">02</span>
		<h2>Colours</h2>
		<p class="muted">Light grounds and dark type. Colour lives in the photos and artwork; lime marks what you can do. Click a swatch to copy it.</p>
	</header>

	<div class="swatches brand">
		{#each brand as c (c.token)}
			<button class="swatch" class:dark={c.dark} style:--c={c.hex} onclick={() => copy(c.hex)}>
				<span class="chip"></span>
				<span class="meta">
					<strong>{c.token.slice(2)}</strong>
					<span class="label">{copied === c.hex ? 'Copied' : c.hex} / var({c.token})</span>
					<span class="role">{c.role}</span>
				</span>
			</button>
		{/each}
	</div>
	<div class="swatches">
		{#each support as c (c.token)}
			<button class="swatch small" class:dark={c.dark} style:--c={c.hex} onclick={() => copy(c.hex)}>
				<span class="chip"></span>
				<span class="meta">
					<strong>{c.token.slice(2)}</strong>
					<span class="label">{copied === c.hex ? 'Copied' : c.hex}</span>
					<span class="role">{c.role}</span>
				</span>
			</button>
		{/each}
	</div>

	<div class="pairs">
		{#each pairs as p (p.name)}
			<div class="pair" style:color={p.fg} style:background={p.bg}>
				<span class="pair-word">Aa</span>
				<span class="label pair-name" style:color={p.bg === 'var(--ink)' ? 'var(--paper)' : 'var(--ink)'}>
					{p.ok ? '✓' : '✕'} {p.name}
				</span>
			</div>
		{/each}
	</div>
	<p class="label muted note">Lime text on light grounds only with an ink outline, like the PeaC letters in the hero.</p>
</section>

<!-- TYPE -->
<section class="wrap block">
	<header class="bh">
		<span class="label">03</span>
		<h2>Type</h2>
		<p class="muted">Three open-source families, self-hosted. Headlines in sentence case, labels in mono caps.</p>
	</header>
	<ul class="fonts">
		{#each fonts as f (f.name)}
			<li>
				<span class="label muted">{f.name} / var({f.varName})</span>
				<span class="font-sample" style:font-family="var({f.varName})">{f.sample}</span>
				<span class="label muted">{f.use}</span>
			</li>
		{/each}
	</ul>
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
		color: var(--lime);
		-webkit-text-stroke: 0.035em var(--ink);
		paint-order: stroke fill;
	}
	.lede {
		font-size: var(--step-1);
		color: var(--ink-2);
		max-width: 44rem;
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
		max-width: 30rem;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
	}
	.rules {
		margin-top: 1rem;
	}

	/* logo */
	.lockup {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
	}
	.word {
		font-family: var(--display);
		font-size: 2.6rem;
		font-weight: 600;
		letter-spacing: -0.03em;
		line-height: 1;
	}
	.big {
		gap: 1rem;
	}
	.big .word {
		font-size: 4.4rem;
	}
	.on-ink {
		color: var(--paper);
	}
	.on-lime {
		--mark-color: var(--ink);
		color: var(--ink);
	}
	.sub {
		font-size: 0.625rem;
		color: var(--muted);
		margin-left: 0.4rem;
		line-height: 1.35;
	}
	.clear {
		display: inline-block;
		padding: 30px;
		outline: 1px dashed var(--muted);
		background:
			linear-gradient(var(--card), var(--card)) content-box,
			repeating-linear-gradient(45deg, transparent 0 6px, rgba(20, 24, 20, 0.08) 6px 7px);
		line-height: 0;
	}
	.sizes {
		display: flex;
		align-items: flex-end;
		gap: 1.6rem;
	}
	.spelling {
		display: flex;
		gap: 1.4rem;
		font-family: var(--display);
		font-size: 1.8rem;
		font-weight: 600;
	}
	.no {
		color: var(--muted);
		text-decoration: line-through;
		text-decoration-thickness: 2px;
	}

	/* colours */
	.swatches {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
		margin-bottom: 1rem;
	}
	.swatches.brand {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
	.swatch {
		all: unset;
		cursor: pointer;
		display: grid;
		grid-template-rows: auto 1fr;
		border: 1px solid var(--line);
		background: var(--card);
	}
	.swatch:focus-visible {
		outline: 2px solid var(--ink);
		outline-offset: 2px;
	}
	.chip {
		display: block;
		background: var(--c);
		height: 11rem;
		border-bottom: 1px solid var(--line);
	}
	.small .chip {
		height: 6rem;
	}
	.meta {
		display: grid;
		gap: 0.35rem;
		padding: 1rem 1.1rem 1.2rem;
	}
	.meta strong {
		font-family: var(--display);
		font-size: var(--step-2);
		font-weight: 500;
	}
	.small .meta strong {
		font-size: 1.15rem;
	}
	.role {
		color: var(--ink-2);
		font-size: 0.9rem;
	}
	.pairs {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
		margin-top: 1rem;
	}
	.pair {
		display: grid;
		gap: 1rem;
		padding: 1.4rem;
		border: 1px solid var(--line);
	}
	.pair-word {
		font-family: var(--display);
		font-size: 4rem;
		font-weight: 600;
		line-height: 1;
	}
	.note {
		margin-top: 1rem;
	}

	/* type */
	.fonts {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.fonts li {
		display: grid;
		grid-template-columns: 14rem minmax(0, 1fr) 12rem;
		gap: 1.5rem;
		align-items: baseline;
		padding: 1.6rem 0;
		border-bottom: 1px solid var(--line);
	}
	.font-sample {
		font-size: var(--step-3);
		line-height: 1.1;
	}

	@media (max-width: 1000px) {
		.grid,
		.swatches,
		.swatches.brand,
		.pairs {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.fonts li {
			grid-template-columns: 1fr;
			gap: 0.5rem;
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
	.logos {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr));
		align-items: start;
		gap: 1rem;
	}
</style>
