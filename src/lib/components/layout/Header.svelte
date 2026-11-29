<script lang="ts">
	import { navSections } from '$lib/data/nav';
	import { scrollToSection } from '$lib/utils/scroll';
	import MobileMenu from './MobileMenu.svelte';

	interface Props {
		/** Page Y offset past which the header switches to its dark "underwater" style. */
		waterline: number;
	}

	let { waterline }: Props = $props();

	let scrollY = $state(0);
	let menuOpen = $state(false);
	const underwater = $derived(scrollY > waterline);
</script>

<svelte:window bind:scrollY />

<header class="fixed top-0 z-10 h-12 w-screen">
	<nav
		class={[
			'h-full backdrop-blur-[10px] below-lg:hidden',
			underwater ? 'bg-navy/50' : 'bg-transparent'
		]}
	>
		<ul class="absolute top-1/2 right-0 ml-auto flex -translate-y-1/2 justify-end px-8">
			{#each navSections as { id, label } (id)}
				<li class="ml-4 text-[1.2rem]">
					<button
						class={[
							'px-1.5 py-px transition-all hover:underline',
							underwater ? 'text-accent' : 'text-navy'
						]}
						onclick={() => scrollToSection(id)}
					>
						{label}
					</button>
				</li>
			{/each}
		</ul>
	</nav>
	<button
		class="fixed top-4 right-2 hidden w-6 below-lg:block"
		type="button"
		onclick={() => (menuOpen = true)}
	>
		<img
			class={['size-full transition-all', underwater && 'filter-accent']}
			src="/images/bars-solid.svg"
			alt="menu icon"
			loading="eager"
		/>
	</button>
</header>

<MobileMenu bind:open={menuOpen} />
