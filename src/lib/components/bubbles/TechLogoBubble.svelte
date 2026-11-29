<script lang="ts">
	import type { TechData } from '$lib/data/tech';

	interface Props {
		data: TechData;
	}

	let { data }: Props = $props();
</script>

<div class="relative w-32 phone:w-24">
	<div class="bubble relative flex aspect-square w-full flex-col items-center justify-center">
		<img
			class="relative z-2 h-[55%] max-w-[70%] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]"
			src={data.imageSrc}
			alt="{data.name} logo"
		/>
		<p
			class={[
				'relative z-2 text-center font-display text-ink text-shadow-[0_1px_2px_rgba(255,255,255,0.8)]',
				data.name.length > 10
					? 'text-[0.9rem] phone:text-[0.7rem]'
					: 'text-[1.2rem] phone:text-[0.8rem]'
			]}
		>
			{data.name}
		</p>
	</div>
</div>

<style>
	/* Glassy soap-bubble look: layered gradients, shadows and highlights */
	.bubble {
		background: radial-gradient(
			circle at 30% 30%,
			rgba(255, 255, 255, 0.95) 0%,
			rgba(220, 235, 255, 0.85) 20%,
			rgba(200, 225, 255, 0.75) 50%,
			rgba(180, 215, 255, 0.65) 100%
		);
		border-radius: 50%;
		box-shadow:
			inset -10px -10px 20px rgba(255, 255, 255, 0.8),
			inset 10px 10px 20px rgba(200, 220, 255, 0.3),
			0 8px 16px rgba(0, 0, 0, 0.15),
			0 2px 4px rgba(0, 0, 0, 0.1);
		border: 2px solid rgba(255, 255, 255, 0.6);
		backdrop-filter: blur(10px);
		will-change: transform;
	}

	.bubble::before {
		content: '';
		position: absolute;
		top: 10%;
		left: 15%;
		width: 40%;
		height: 40%;
		background: radial-gradient(
			circle at center,
			rgba(255, 255, 255, 0.9) 0%,
			rgba(255, 255, 255, 0.4) 50%,
			transparent 70%
		);
		border-radius: 50%;
		pointer-events: none;
		z-index: 1;
	}

	.bubble::after {
		content: '';
		position: absolute;
		bottom: 5%;
		left: 20%;
		width: 60%;
		height: 30%;
		background: radial-gradient(ellipse at center, rgba(0, 0, 100, 0.1) 0%, transparent 70%);
		border-radius: 50%;
		pointer-events: none;
		z-index: 0;
	}

	@media (max-width: 768px) {
		/* backdrop-filter is expensive on mobile */
		.bubble {
			backdrop-filter: none;
		}
	}

	@media (max-width: 576px) {
		.bubble {
			box-shadow:
				inset -8px -8px 16px rgba(255, 255, 255, 0.8),
				inset 8px 8px 16px rgba(200, 220, 255, 0.3),
				0 6px 12px rgba(0, 0, 0, 0.15),
				0 2px 4px rgba(0, 0, 0, 0.1);
		}
	}
</style>
