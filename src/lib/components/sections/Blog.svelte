<script lang="ts">
	import Paragraph from '../ui/Paragraph.svelte';
	import PrimaryButton from '../ui/PrimaryButton.svelte';
	import Section from '../ui/Section.svelte';
</script>

<Section id="blog" title="Blog">
	<Paragraph>
		I write articles about tech I am working with, personal projects, problems I have solved, and
		life as a developer. Check it out!
	</Paragraph>
	<PrimaryButton
		class="mx-auto mt-8"
		label="Visit My Blog"
		href="https://blog.willbraun.dev"
		icon="external"
	/>
</Section>
