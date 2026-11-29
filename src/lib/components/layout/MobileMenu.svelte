<script lang="ts">
	import { cubicInOut } from 'svelte/easing';
	import { fade, fly } from 'svelte/transition';
	import { navSections } from '$lib/data/nav';
	import { scrollToSection } from '$lib/utils/scroll';

	interface Props {
		open: boolean;
	}

	let { open = $bindable() }: Props = $props();

	let closeButton = $state<HTMLButtonElement>();

	const close = () => (open = false);

	$effect(() => {
		if (!open) return;
		closeButton?.focus();
		const { overflow } = document.body.style;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = overflow;
		};
	});
</script>

<svelte:window onkeydown={(event) => open && event.key === 'Escape' && close()} />

{#if open}
	<div
		class="fixed inset-0 z-1040 bg-black/50"
		transition:fade={{ duration: 150 }}
		onclick={close}
		aria-hidden="true"
	></div>
	<div
		class="fixed inset-y-0 right-0 z-1045 flex w-[min(300px,75%)] flex-col overflow-x-hidden border-l border-black/17.5 bg-navy bg-clip-padding text-accent"
		role="dialog"
		aria-modal="true"
		aria-label="Menu"
		transition:fly={{ x: '100%', opacity: 1, duration: 300, easing: cubicInOut }}
	>
		<div class="flex items-center p-4">
			<button
				class="-m-2 ml-auto box-content size-4 rounded-md p-4"
				type="button"
				aria-label="Close"
				onclick={close}
				bind:this={closeButton}
			>
				<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
					<path
						d="M.293.293a1 1 0 0 1 1.414 0L8 6.586 14.293.293a1 1 0 1 1 1.414 1.414L9.414 8l6.293 6.293a1 1 0 0 1-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 0 1-1.414-1.414L6.586 8 .293 1.707a1 1 0 0 1 0-1.414"
					/>
				</svg>
			</button>
		</div>
		<nav class="grow overflow-x-hidden overflow-y-auto p-4">
			<ul class="mb-4">
				{#each navSections as { id, label } (id)}
					<li class="font-display text-[3rem]">
						<button
							class="px-1.5 py-px"
							onclick={() => {
								scrollToSection(id);
								close();
							}}
						>
							{label}
						</button>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
{/if}
