<script lang="ts">
	/** The PeaC plus, built from five pixels. */
	let { size = 22 }: { size?: number } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 15 15" aria-hidden="true" class="mark">
	<rect x="5" y="0" width="5" height="5" />
	<rect x="0" y="5" width="5" height="5" />
	<rect x="5" y="5" width="5" height="5" />
	<rect x="10" y="5" width="5" height="5" />
	<rect x="5" y="10" width="5" height="5" />
</svg>

<style>
	.mark {
		fill: var(--mark-color, var(--lime));
		flex: none;
	}
</style>
