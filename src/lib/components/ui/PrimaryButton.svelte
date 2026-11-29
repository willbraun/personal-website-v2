<script lang="ts">
	import type { ClassValue } from 'svelte/elements';

	type Icon = 'external' | 'github';

	interface Props {
		label: string;
		/** Renders an external link when set, otherwise a <button>. */
		href?: string;
		icon?: Icon;
		type?: 'button' | 'submit';
		disabled?: boolean;
		class?: ClassValue;
	}

	let { label, href, icon, type = 'button', disabled = false, class: className }: Props = $props();

	const icons: Record<Icon, { src: string; alt: string }> = {
		external: { src: '/images/arrow-up-right-from-square-solid.svg', alt: 'external link icon' },
		github: { src: '/images/github.svg', alt: 'github icon' }
	};

	const classes = $derived([
		'flex h-12 w-fit items-center justify-between rounded-lg border border-accent bg-accent px-[0.6rem] py-2 text-[1.4rem] font-semibold text-black transition-all hover:brightness-85 phone:text-[1.2rem]',
		'disabled:cursor-not-allowed disabled:opacity-60',
		className
	]);
</script>

{#snippet content()}
	<span>{label}</span>
	{#if icon}
		<img class="ml-4 w-6" src={icons[icon].src} alt={icons[icon].alt} loading="lazy" />
	{/if}
{/snippet}

{#if href}
	<a class={classes} {href} target="_blank" rel="noopener noreferrer">{@render content()}</a>
{:else}
	<button class={classes} {type} {disabled}>{@render content()}</button>
{/if}
