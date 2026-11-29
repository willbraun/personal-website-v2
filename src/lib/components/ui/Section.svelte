<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		title: string;
		children: Snippet;
	}

	let { id, title, children }: Props = $props();
</script>

<section {id} class="mx-auto mb-12 w-full max-w-[992px] scroll-mt-12 px-8">
	<h2 class="mb-4 font-display text-[4rem] text-accent">{title}</h2>
	{@render children()}
</section>
