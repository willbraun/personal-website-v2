<script lang="ts">
	import { page } from '$app/state';

	const gradientText = 'bg-sky-gradient bg-clip-text font-display break-words text-transparent';
</script>

<div class="flex h-screen w-full items-center justify-center bg-navy p-8">
	<section>
		<h1 class={['text-[6rem]', gradientText]}>Error</h1>
		<p class={['text-[3rem]', gradientText]}>{page.status} - {page.error?.message}</p>
		<br />
		<a class="text-[1.5rem] text-sky" href="/">Home</a>
	</section>
</div>
