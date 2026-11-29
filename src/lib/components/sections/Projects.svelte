<script lang="ts">
	import { projects } from '$lib/data/projects';
	import ProjectCard from '../ui/ProjectCard.svelte';
	import Section from '../ui/Section.svelte';
</script>

<Section id="projects" title="Projects">
	{#each projects as project (project.title)}
		<ProjectCard {project} />
	{/each}
</Section>
