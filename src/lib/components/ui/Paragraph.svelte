<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { AriaRole, ClassValue } from 'svelte/elements';

	interface Props {
		class?: ClassValue;
		role?: AriaRole;
		children: Snippet;
	}

	let { class: className, role, children }: Props = $props();
</script>

<p class={['text-[1.5rem] text-accent phone:text-[1.1rem]', className]} {role}>
	{@render children()}
</p>
