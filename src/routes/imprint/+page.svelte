<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
</script>

<Seo title="Imprint" description="Legal notice for the PeaC website." />

<PageHero eyebrow="Imprint / Impressum" title="Imprint." />

<section class="wrap section">
	<div class="prose">
		<p class="todo label">Draft / to be completed before the site goes live</p>
		<h2>Information according to § 5 DDG</h2>
		<p>Name or organisation: <em>to be added</em><br />Address: <em>to be added</em></p>
		<h2>Contact</h2>
		<p>Email: <em>to be added</em></p>
		<h2>Responsible for content according to § 18 (2) MStV</h2>
		<p><em>To be added</em></p>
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
