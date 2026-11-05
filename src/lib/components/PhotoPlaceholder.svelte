<script lang="ts">
	/**
	 * Stand-in for real event photography (to be supplied).
	 * Keeps the black-and-white photo slot from the design without using stock or generated images.
	 */
	let { label, ratio = '16 / 7' }: { label: string; ratio?: string } = $props();
</script>

<div class="photo" style:aspect-ratio={ratio} role="img" aria-label="Photo coming soon: {label}">
	<span class="tag label">{label}</span>
	<span class="note label">Photo / coming after the first edition</span>
</div>

<style>
	.photo {
		position: relative;
		width: 100%;
		max-width: 100%;
		background:
			repeating-linear-gradient(
				0deg,
				transparent 0 calc(var(--pixel) * 2 - 1px),
				rgba(255, 255, 255, 0.05) calc(var(--pixel) * 2 - 1px) calc(var(--pixel) * 2)
			),
			repeating-linear-gradient(
				90deg,
				transparent 0 calc(var(--pixel) * 2 - 1px),
				rgba(255, 255, 255, 0.05) calc(var(--pixel) * 2 - 1px) calc(var(--pixel) * 2)
			),
			linear-gradient(160deg, #3a3d3a, #1d201d 70%);
		overflow: hidden;
	}
	.tag {
		position: absolute;
		top: 1rem;
		left: 1rem;
		background: var(--card);
		color: var(--ink);
		padding: 0.35rem 0.6rem;
	}
	.note {
		position: absolute;
		left: 1rem;
		bottom: 1rem;
		color: rgba(255, 255, 255, 0.55);
	}
</style>
