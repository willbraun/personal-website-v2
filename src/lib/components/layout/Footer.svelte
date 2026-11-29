<script lang="ts">
	import { socialLinks } from '$lib/data/social';

	const year = new Date().getFullYear();
</script>

<footer class="relative w-full bg-footer p-4">
	<div class="mx-auto flex items-center justify-center gap-8 below-md:gap-4">
		<p class="font-display text-[1.8rem] text-muted">Will Braun {year}</p>
		{#each socialLinks as { label, href, icon } (href)}
			<a {href} target="_blank" rel="noopener noreferrer">
				<img
					class="w-10 max-w-none filter-muted transition-[filter] hover:filter-white"
					src={icon}
					alt="{label} icon"
					loading="lazy"
				/>
			</a>
		{/each}
	</div>
</footer>
