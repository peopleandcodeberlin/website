<script lang="ts">
	import { page } from '$app/state';
	import Button from '#lib/components/Button.svelte';
	import PixelCluster from '#lib/components/PixelCluster.svelte';
</script>

<svelte:head><title>{page.status} · PeaC Berlin</title></svelte:head>

<section class="wrap err">
	<PixelCluster pattern={['kk.k.kk', 'k..k..k', 'kk.k.kk', '..Lk.k.', 'kk.k.kk']} cell={14} gap={3} />
	<p class="label">Error {page.status}</p>
	<h1>{page.status === 404 ? 'This page isn’t on the board.' : 'Something broke.'}</h1>
	<p class="muted">{page.status === 404 ? 'Maybe it got moved to another room.' : page.error?.message}</p>
	<Button href="/" variant="outline" arrow="→">Back to the start</Button>
</section>

<style>
	.err {
		padding-block: var(--section);
		display: grid;
		gap: 1.2rem;
		justify-items: start;
	}
	h1 {
		font-size: var(--step-4);
	}
</style>
