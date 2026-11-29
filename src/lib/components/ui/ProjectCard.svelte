<script lang="ts">
	import type { Project } from '$lib/data/projects';
	import Paragraph from './Paragraph.svelte';
	import PrimaryButton from './PrimaryButton.svelte';
	import ProjectMedia from './ProjectMedia.svelte';

	interface Props {
		project: Project;
	}

	let { project }: Props = $props();
	const primaryLink = $derived(project.links[0]);
</script>

{#snippet links()}
	<div class="my-8 flex w-full flex-wrap justify-evenly gap-4">
		{#each project.links as link (link.href)}
			<PrimaryButton label={link.label} href={link.href} icon={link.icon} />
		{/each}
	</div>
{/snippet}

<article class="mb-16">
	<h3 class="font-display text-[2rem] text-accent">{project.title}</h3>
	{#if project.layout === 'split' && project.media.type === 'image'}
		<div class="-mx-3 flex flex-wrap">
			<div class="w-full px-3 md:w-2/3">
				{#each project.description as paragraph, i (i)}
					<Paragraph class={[i > 0 && 'mt-6']}>{paragraph}</Paragraph>
				{/each}
				{@render links()}
			</div>
			<div class="group relative mx-auto my-4 w-full max-w-87.5 overflow-hidden px-3 md:w-1/3">
				<a
					class="phone:pointer-events-none"
					href={primaryLink.href}
					target="_blank"
					rel="noopener noreferrer"
				>
					<img
						class="w-full rounded-xl transition-all group-hover:blur-[3px] group-hover:brightness-50 phone:group-hover:filter-none"
						src={project.media.src}
						alt={project.media.alt}
						loading="lazy"
					/>
					<div
						class="absolute top-0 left-0 flex h-[99%] w-full items-center justify-center rounded-xl text-[2rem] font-semibold text-white opacity-0 transition-all group-hover:opacity-100 phone:hidden"
					>
						Click to play
					</div>
				</a>
			</div>
		</div>
	{:else}
		{#each project.description as paragraph, i (i)}
			<Paragraph>{paragraph}</Paragraph>
		{/each}
		<ProjectMedia media={project.media} />
		{@render links()}
	{/if}
</article>
