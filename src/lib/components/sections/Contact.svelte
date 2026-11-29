<script lang="ts">
	import ContactForm from '../ui/ContactForm.svelte';
	import Paragraph from '../ui/Paragraph.svelte';
	import Section from '../ui/Section.svelte';
</script>

<Section id="contact" title="Contact">
	<div class="relative flex flex-col items-start justify-between gap-4">
		<h3 class="font-display text-[2rem] text-accent">Have an idea for something new?</h3>
		<Paragraph>I can help bring it to life from concept to implementation.</Paragraph>
		<ContactForm />
	</div>
</Section>
