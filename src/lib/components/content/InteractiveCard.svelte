<script lang="ts">
	import type { Card } from '$lib/data/types';
	import RobotArm2D from '../interactive/RobotArm2D.svelte';

	export let card: Card;
	export let moduleColor = '#6366f1';

	const interactiveType = card.content.interactive?.type || 'robot-arm-2d';
	const config = card.content.interactive?.config || {};
</script>

<article class="interactive-card" style="--module-color: {moduleColor};">
	<header class="card-header">
		<h1 class="card-title">{card.content.title}</h1>
		{#if card.content.subtitle}
			<p class="card-subtitle">{card.content.subtitle}</p>
		{/if}
	</header>

	<div class="interactive-container">
		{#if interactiveType === 'robot-arm-2d'}
			<RobotArm2D
				joints={config.joints || 2}
				showAngles={config.showAngles !== false}
				showCoordinates={config.showCoordinates !== false}
				interactive={config.interactive !== false}
				{moduleColor}
			/>
		{:else}
			<div class="placeholder">
				<p>Interactive element: {interactiveType}</p>
				<p class="coming-soon">Coming soon!</p>
			</div>
		{/if}
	</div>

	{#if card.content.body}
		<p class="card-hint">{card.content.body}</p>
	{/if}
</article>

<style>
	.interactive-card {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.card-header {
		margin-bottom: 1rem;
	}

	.card-title {
		font-size: 1.5rem;
		font-weight: 700;
		line-height: 1.2;
		margin: 0 0 0.5rem;
		color: #fff;
	}

	.card-subtitle {
		font-size: 0.9rem;
		color: var(--module-color, #6366f1);
		margin: 0;
		font-weight: 500;
	}

	.interactive-container {
		flex: 1;
		display: flex;
		flex-direction: column;
		background: rgba(0, 0, 0, 0.2);
		border-radius: 1rem;
		padding: 1rem;
		min-height: 300px;
	}

	.placeholder {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		color: rgba(255, 255, 255, 0.5);
	}

	.coming-soon {
		font-size: 0.875rem;
		color: var(--module-color, #6366f1);
	}

	.card-hint {
		margin-top: 1rem;
		font-size: 0.875rem;
		color: rgba(255, 255, 255, 0.6);
		text-align: center;
	}
</style>
