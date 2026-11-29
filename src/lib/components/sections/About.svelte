<script lang="ts">
	import { scrollToSection } from '$lib/utils/scroll';
	import Paragraph from '../ui/Paragraph.svelte';
	import Section from '../ui/Section.svelte';
</script>

<Section id="about" title="About">
	<Paragraph class="pb-4">
		I'm passionate about making ideas come to life on the web. As a senior software engineer with
		experience in product management, consulting, and chemical engineering, I have a wide range of
		tools in my toolbox and bring a unique perspective to every project. I strive to build robust
		and intuitive solutions across the tech stack.
	</Paragraph>
	<Paragraph class="pb-4">
		I also build web apps in my spare time. Have an idea? Tired of vibe coding? Let's <button
			class="pb-4 underline"
			onclick={() => scrollToSection('contact')}
		>
			chat!
		</button>
	</Paragraph>
</Section>
