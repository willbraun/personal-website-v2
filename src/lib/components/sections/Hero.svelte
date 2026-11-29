<script lang="ts">
	import { onMount } from 'svelte';
	import ScrollArrow from '../ui/ScrollArrow.svelte';
	import Wave from '../ui/Wave.svelte';

	interface Props {
		/** Page Y offset where the hero's water starts, used for the header's "underwater" style. */
		waterline?: number;
	}

	let { waterline = $bindable(Infinity) }: Props = $props();

	let water: HTMLDivElement;
	onMount(() => {
		waterline = water.getBoundingClientRect().top + window.scrollY;
	});
</script>

<section id="home" class="relative mb-8 h-screen bg-sky-gradient">
	<div
		class="absolute top-[40%] m-0 flex w-full -translate-y-[40%] flex-wrap items-center p-0 phone:top-[20%] phone:-translate-y-[20%] tablet:top-0 tablet:translate-y-0"
	>
		<div
			class="relative w-full px-3 pb-4 text-center text-navy lg:w-7/12 tablet:mt-[4vh] tablet:mb-4"
		>
			<h1 class="font-display text-[clamp(4rem,15vw,6rem)]">Hi, I'm Will</h1>
			<p class="text-[1.5rem]">Software engineer, problem-solver, creator</p>
		</div>
		<div class="relative w-full px-3 lg:w-5/12">
			<div class="relative m-auto size-[375px] phone:size-[35vh] tablet:size-[45vh]">
				<img
					class="size-full rounded-full border-[0.8rem] border-navy"
					src="/images/headshot.jpg"
					alt="Headshot"
					loading="eager"
				/>
			</div>
		</div>
	</div>
	<Wave />
	<div
		class="absolute bottom-0 h-[12vh] w-full bg-navy phone:h-[15vh] below-lg:-bottom-[10px] tablet:h-[12vh]"
		bind:this={water}
	>
		<ScrollArrow target="about" alt="Down arrow to scroll to About" loading="eager" />
	</div>
</section>
