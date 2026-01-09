<script lang="ts">
	import { onMount } from 'svelte';
	import type { Card } from '$lib/data/types';
	import Confetti from '../ui/Confetti.svelte';
	import { progress } from '$lib/stores/progress';

	export let card: Card;
	export let moduleColor = '#6366f1';

	let showConfetti = false;

	// Parse body text
	function parseBody(text: string): string {
		return text
			.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
			.replace(/✓/g, '<span class="check">✓</span>')
			.replace(/\n\n/g, '</p><p>')
			.replace(/\n/g, '<br>');
	}

	onMount(() => {
		// Trigger confetti on mount
		if (card.metadata?.celebrationType === 'confetti') {
			showConfetti = true;
		}

		// Unlock achievement if specified
		if (card.metadata?.achievement) {
			progress.unlockAchievement(card.metadata.achievement);
		}

		// Haptic feedback
		if ('vibrate' in navigator) {
			navigator.vibrate([50, 50, 100]);
		}
	});
</script>

{#if showConfetti}
	<Confetti />
{/if}

<article class="milestone-card" style="--module-color: {moduleColor};">
	<div class="milestone-icon">
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
		</svg>
	</div>

	<header class="card-header">
		<h1 class="card-title">{card.content.title}</h1>
		{#if card.content.subtitle}
			<p class="card-subtitle">{card.content.subtitle}</p>
		{/if}
	</header>

	{#if card.content.body}
		<div class="card-body">
			<p>{@html parseBody(card.content.body)}</p>
		</div>
	{/if}

	{#if card.metadata?.xpAwarded}
		<div class="xp-badge">
			+{card.metadata.xpAwarded} XP
		</div>
	{/if}
</article>

<style>
	.milestone-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		height: 100%;
		text-align: center;
		padding: 2rem;
	}

	.milestone-icon {
		width: 80px;
		height: 80px;
		margin-bottom: 1.5rem;
		color: var(--module-color, #6366f1);
		animation: pulse 2s ease-in-out infinite;
	}

	.milestone-icon svg {
		width: 100%;
		height: 100%;
		filter: drop-shadow(0 0 20px var(--module-color, #6366f1));
	}

	@keyframes pulse {
		0%, 100% {
			transform: scale(1);
			opacity: 1;
		}
		50% {
			transform: scale(1.1);
			opacity: 0.8;
		}
	}

	.card-header {
		margin-bottom: 1.5rem;
	}

	.card-title {
		font-size: 2rem;
		font-weight: 700;
		line-height: 1.2;
		margin: 0 0 0.5rem;
		background: linear-gradient(135deg, #fff 0%, var(--module-color, #6366f1) 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.card-subtitle {
		font-size: 1rem;
		color: rgba(255, 255, 255, 0.7);
		margin: 0;
	}

	.card-body {
		font-size: 1rem;
		line-height: 1.7;
		color: rgba(255, 255, 255, 0.85);
		max-width: 400px;
	}

	.card-body :global(p) {
		margin: 0 0 1rem;
	}

	.card-body :global(strong) {
		color: #fff;
	}

	.card-body :global(.check) {
		color: #22c55e;
		font-weight: bold;
	}

	.xp-badge {
		margin-top: 2rem;
		padding: 0.5rem 1.5rem;
		background: linear-gradient(135deg, var(--module-color, #6366f1), #8b5cf6);
		border-radius: 2rem;
		font-weight: 700;
		font-size: 1.25rem;
		color: #fff;
		animation: bounceIn 0.5s ease-out 0.3s both;
	}

	@keyframes bounceIn {
		0% {
			transform: scale(0);
			opacity: 0;
		}
		50% {
			transform: scale(1.2);
		}
		100% {
			transform: scale(1);
			opacity: 1;
		}
	}
</style>
