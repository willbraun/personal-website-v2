<script lang="ts">
	import { onMount } from 'svelte';
	import { techData } from '$lib/data/tech';
	import { createBubblePhysics, type Point } from '$lib/utils/physics';
	import TechLogoBubble from './TechLogoBubble.svelte';

	const height = 650;
	// Set to true to draw the physics wireframes over the bubbles
	const debug = false;

	let container: HTMLDivElement;
	let canvas: HTMLCanvasElement;
	let positions = $state<Point[]>([]);

	onMount(() =>
		createBubblePhysics({
			container,
			canvas,
			count: techData.length,
			height,
			debug,
			onUpdate: (next) => (positions = next)
		})
	);
</script>

<div
	class="relative w-full cursor-pointer overflow-hidden bg-transparent"
	style:height="{height}px"
	bind:this={container}
>
	<canvas
		class={['pointer-events-none absolute top-0 left-0', debug ? 'z-1000 opacity-70' : 'opacity-0']}
		bind:this={canvas}
	></canvas>
	{#each positions as { x, y }, i (techData[i].name)}
		<div
			class="pointer-events-none absolute -translate-1/2 will-change-transform"
			style:left="{x}px"
			style:top="{y}px"
		>
			<TechLogoBubble data={techData[i]} />
		</div>
	{/each}
</div>
