<script lang="ts">
	import Bubbles from '$lib/components/bubbles/Bubbles.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import Header from '$lib/components/layout/Header.svelte';
	import About from '$lib/components/sections/About.svelte';
	import Blog from '$lib/components/sections/Blog.svelte';
	import Contact from '$lib/components/sections/Contact.svelte';
	import Hero from '$lib/components/sections/Hero.svelte';
	import Projects from '$lib/components/sections/Projects.svelte';
	import ScrollArrow from '$lib/components/ui/ScrollArrow.svelte';

	let waterline = $state(Infinity);
</script>

<svelte:head>
	<title>Will Braun | Software Engineer</title>
	<meta
		name="description"
		content="Will Braun is a software engineer passionate about building simple solutions to complex problems."
	/>
</svelte:head>

<Header {waterline} />
<main class="relative top-0 w-full overflow-hidden bg-navy">
	<Hero bind:waterline />
	<Bubbles />
	<About />
	<Projects />
	<Blog />
	<Contact />
	<ScrollArrow direction="up" target="home" alt="up arrow scroll to top" />
</main>
<Footer />
