<script lang="ts">
	/**
	 * Text that scrambles through mono glyphs and resolves left to right.
	 * Triggers on hover of the closest interactive ancestor (or itself), or when `play` changes.
	 */
	let { text, trigger = 'hover', speed = 28 }: { text: string; trigger?: 'hover' | 'load' | 'none'; speed?: number } =
		$props();

	const GLYPHS = '█▓▒░<>/\\[]{}=+*#_01';
	let shown = $state('');
	let el = $state<HTMLElement>();
	let timer = 0;

	$effect(() => {
		shown = text;
	});

	export function play() {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		cancelAnimationFrame(timer);
		const start = performance.now();
		const step = (now: number) => {
			const done = Math.floor((now - start) / speed);
			let out = '';
			for (let i = 0; i < text.length; i++) {
				const ch = text[i];
				out += i < done || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
			}
			shown = out;
			if (done < text.length) timer = requestAnimationFrame(step);
		};
		timer = requestAnimationFrame(step);
	}

	$effect(() => {
		if (!el) return;
		if (trigger === 'load') {
			const io = new IntersectionObserver(([e]) => e.isIntersecting && play(), { threshold: 0.6 });
			io.observe(el);
			return () => io.disconnect();
		}
		if (trigger === 'hover') {
			const target = (el.closest('a,button,[data-scramble]') as HTMLElement) ?? el;
			target.addEventListener('pointerenter', play);
			target.addEventListener('focus', play);
			return () => {
				target.removeEventListener('pointerenter', play);
				target.removeEventListener('focus', play);
			};
		}
	});
</script>

<span bind:this={el} class="scramble" aria-label={text}><span aria-hidden="true">{shown}</span></span>

<style>
	.scramble {
		font-variant-numeric: tabular-nums;
		white-space: pre;
	}
</style>
