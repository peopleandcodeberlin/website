<script lang="ts">
	import { site } from '#lib/content.ts';

	let { title, description = site.tagline }: { title?: string; description?: string } = $props();
	const full = $derived(title ? `${title} · PeaC Berlin` : `PeaC Berlin · People and Code · ${site.dates.short}`);
</script>

<svelte:head>
	<title>{full}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={full} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<!-- TODO: make absolute once the domain exists -->
	<meta property="og:image" content="/og.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
