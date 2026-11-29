<div
	class="absolute bottom-[12vh] left-1/2 h-[11.9vh] w-[101vw] -translate-x-1/2 phone:bottom-[16vh] phone:h-[8vh]"
>
	<svg
		class="h-[10vh] w-full"
		xmlns="http://www.w3.org/2000/svg"
		xmlns:xlink="http://www.w3.org/1999/xlink"
		viewBox="0 24 150 28"
		preserveAspectRatio="none"
		shape-rendering="auto"
	>
		<defs>
			<path
				id="gentle-wave"
				d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
			/>
		</defs>
		<linearGradient id="Gradient" x1="0" x2="0" y1="0" y2="1">
			<stop offset="0%" stop-color="rgba(0,100, 250,1)" />
			<stop offset="50%" stop-color="rgba(0,28, 50, 1)" stop-opacity="1" />
			<stop offset="100%" stop-color="rgba(0,100, 250,1)" />
		</linearGradient>
		<g class="parallax">
			<use xlink:href="#gentle-wave" x="48" y="5" fill="url(#Gradient)" opacity="0.3" />
			<use xlink:href="#gentle-wave" x="48" y="3" fill="url(#Gradient)" opacity="0.5" />
			<use xlink:href="#gentle-wave" x="48" y="0" fill="url(#Gradient)" opacity="0.7" />
			<use xlink:href="#gentle-wave" x="48" y="7" fill="rgba(0,28,85,1)" opacity="1" />
		</g>
	</svg>
	<svg class="h-[15vh] w-full -translate-y-px">
		<rect width="100%" height="100%" fill="rgba(0,28,85,1)" />
	</svg>
</div>

<style>
	.parallax > use {
		animation: move-forever 25s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
	}
	.parallax > use:nth-child(1) {
		animation-delay: -2s;
		animation-duration: 6s;
	}
	.parallax > use:nth-child(2) {
		animation-delay: -3s;
		animation-duration: 10s;
	}
	.parallax > use:nth-child(3) {
		animation-delay: -4s;
		animation-duration: 13s;
	}
	.parallax > use:nth-child(4) {
		animation-delay: -5s;
		animation-duration: 20s;
	}

	@keyframes move-forever {
		0% {
			transform: translate3d(-90px, 0, 0);
		}
		100% {
			transform: translate3d(85px, 0, 0);
		}
	}
</style>
