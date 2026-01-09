<script lang="ts">
	import { onMount } from 'svelte';

	let particles: Array<{
		id: number;
		x: number;
		delay: number;
		color: string;
		size: number;
		duration: number;
	}> = [];

	const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f97316', '#22c55e', '#eab308', '#3b82f6'];

	onMount(() => {
		// Generate confetti particles
		particles = Array.from({ length: 50 }, (_, i) => ({
			id: i,
			x: Math.random() * 100,
			delay: Math.random() * 0.5,
			color: colors[Math.floor(Math.random() * colors.length)],
			size: Math.random() * 8 + 4,
			duration: Math.random() * 1 + 1.5,
		}));

		// Clean up after animation
		const timeout = setTimeout(() => {
			particles = [];
		}, 3000);

		return () => clearTimeout(timeout);
	});
</script>

<div class="confetti-container" aria-hidden="true">
	{#each particles as particle (particle.id)}
		<div
			class="confetti-particle"
			style="
        left: {particle.x}%;
        animation-delay: {particle.delay}s;
        animation-duration: {particle.duration}s;
        background-color: {particle.color};
        width: {particle.size}px;
        height: {particle.size}px;
      "
		/>
	{/each}
</div>

<style>
	.confetti-container {
		position: fixed;
		inset: 0;
		pointer-events: none;
		overflow: hidden;
		z-index: 1000;
	}

	.confetti-particle {
		position: absolute;
		top: -20px;
		border-radius: 2px;
		animation: confetti-fall linear forwards;
	}

	@keyframes confetti-fall {
		0% {
			transform: translateY(0) rotate(0deg) scale(1);
			opacity: 1;
		}
		100% {
			transform: translateY(100vh) rotate(720deg) scale(0.5);
			opacity: 0;
		}
	}

	/* Add some variation to the particles */
	.confetti-particle:nth-child(odd) {
		border-radius: 50%;
	}

	.confetti-particle:nth-child(3n) {
		animation-name: confetti-fall-sway;
	}

	@keyframes confetti-fall-sway {
		0% {
			transform: translateY(0) translateX(0) rotate(0deg);
			opacity: 1;
		}
		25% {
			transform: translateY(25vh) translateX(20px) rotate(180deg);
		}
		50% {
			transform: translateY(50vh) translateX(-20px) rotate(360deg);
		}
		75% {
			transform: translateY(75vh) translateX(10px) rotate(540deg);
		}
		100% {
			transform: translateY(100vh) translateX(0) rotate(720deg);
			opacity: 0;
		}
	}
</style>
