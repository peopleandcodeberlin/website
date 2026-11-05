<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
</script>

<Seo title="Privacy" description="How the PeaC website handles your data: as little as possible." />

<PageHero
	eyebrow="Privacy / Datenschutz"
	title="Privacy."
	lede="Short version: this website doesn’t track you."
/>

<section class="wrap section">
	<div class="prose">
		<p class="todo label">Draft / legal text to be completed once hosting and contact are set</p>
		<h2>What this site does not do</h2>
		<ul>
			<li>No cookies.</li>
			<li>No analytics or tracking scripts.</li>
			<li>No embedded content from third parties (no maps, videos or social widgets).</li>
			<li>
				No external font services. All fonts are served from this website’s own server.
			</li>
		</ul>
		<h2>Server logs</h2>
		<p>
			The hosting provider may process technical data such as your IP address, browser and the time of
			your request in order to deliver the website and keep it secure. Details will be added here once
			the hosting provider is chosen.
		</p>
		<h2>Registration</h2>
		<p>
			Registration happens through a pull request on GitHub. What you write into your entry is public in
			that repository. GitHub’s own privacy policy applies to your GitHub account.
		</p>
		<h2>Controller</h2>
		<p><em>To be added</em> (see imprint).</p>
	</div>
</section>

<style>
	.section {
		padding-block: var(--section);
	}
	.todo {
		justify-self: start;
		background: var(--lime);
		padding: 0.3rem 0.6rem;
		color: var(--ink);
	}
</style>
