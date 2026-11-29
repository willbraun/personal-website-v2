<script lang="ts">
	import { scrollToSection } from '$lib/utils/scroll';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		target: string;
		alt: string;
		direction?: 'up' | 'down';
		loading?: 'eager' | 'lazy';
		class?: ClassValue;
	}

	let { target, alt, direction = 'down', loading = 'lazy', class: className }: Props = $props();
</script>

<button
	type="button"
	class={[
		'relative bottom-[-2vh] left-1/2 size-12 -translate-x-1/2 px-1.5 py-px phone:bottom-0 phone:size-[15vw]',
		direction === 'up' && 'mb-12 rotate-180',
		className
	]}
	onclick={() => scrollToSection(target)}
>
	<img
		class="w-full filter-accent transition-all hover:scale-110"
		src="/images/angles-down-solid.svg"
		{alt}
		{loading}
	/>
</button>
