<script lang="ts">
	import type { ProjectMedia } from '$lib/data/projects';

	interface Props {
		media: ProjectMedia;
	}

	let { media }: Props = $props();
</script>

{#if media.type === 'image'}
	<img class="mt-8 w-full rounded-xl" src={media.src} alt={media.alt} loading="lazy" />
{:else if media.type === 'video'}
	<div class="my-8">
		<video class="inline rounded-lg align-baseline" width="100%" muted autoplay loop playsinline>
			<source src={media.src} type="video/mp4" />
		</video>
	</div>
{:else}
	<div class="relative my-8 h-0 pb-[62.5%]">
		<iframe
			class="absolute top-0 left-0 size-full"
			title={media.title}
			src={media.src}
			allowfullscreen
			loading="lazy"
		></iframe>
	</div>
{/if}
