<script lang="ts">
	import type { Card } from '$lib/data/types';

	export let card: Card;
	export let moduleColor = '#6366f1';

	// Parse markdown-like formatting
	function parseBody(text: string): string {
		return text
			.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
			.replace(/\*(.+?)\*/g, '<em>$1</em>')
			.replace(/\n\n/g, '</p><p>')
			.replace(/\n/g, '<br>');
	}
</script>

<article class="diagram-card" style="--module-color: {moduleColor};">
	<header class="card-header">
		<h1 class="card-title">{card.content.title}</h1>
		{#if card.content.subtitle}
			<p class="card-subtitle">{card.content.subtitle}</p>
		{/if}
	</header>

	<div class="diagram-container">
		{#if card.content.diagram?.type === 'robot-anatomy'}
			<!-- Built-in robot anatomy diagram -->
			<svg viewBox="0 0 200 180" class="robot-diagram">
				<!-- Base -->
				<rect x="35" y="150" width="30" height="20" rx="3" fill="#4a5568" />
				<rect x="40" y="145" width="20" height="8" rx="2" fill="#6366f1" />

				<!-- Link 1 -->
				<line x1="50" y1="145" x2="80" y2="80" stroke="#8b5cf6" stroke-width="12" stroke-linecap="round" />

				<!-- Joint 1 -->
				<circle cx="50" cy="145" r="8" fill="#ec4899" />
				<circle cx="50" cy="145" r="4" fill="#1a1a24" />

				<!-- Link 2 -->
				<line x1="80" y1="80" x2="130" y2="60" stroke="#22c55e" stroke-width="10" stroke-linecap="round" />

				<!-- Joint 2 -->
				<circle cx="80" cy="80" r="7" fill="#f97316" />
				<circle cx="80" cy="80" r="3" fill="#1a1a24" />

				<!-- End effector -->
				<g transform="translate(130, 60)">
					<rect x="-5" y="-15" width="10" height="30" rx="2" fill="#3b82f6" />
					<rect x="-8" y="12" width="6" height="12" rx="1" fill="#3b82f6" />
					<rect x="2" y="12" width="6" height="12" rx="1" fill="#3b82f6" />
				</g>

				<!-- Annotations -->
				{#if card.content.diagram?.annotations}
					{#each card.content.diagram.annotations as annotation}
						<g class="annotation">
							<line
								x1={annotation.x}
								y1={annotation.y}
								x2={annotation.x + 25}
								y2={annotation.y - 15}
								stroke={annotation.color || '#fff'}
								stroke-width="1"
								stroke-dasharray="2,2"
							/>
							<text
								x={annotation.x + 28}
								y={annotation.y - 15}
								fill={annotation.color || '#fff'}
								font-size="10"
								font-weight="500"
							>
								{annotation.text}
							</text>
						</g>
					{/each}
				{/if}
			</svg>
		{:else if card.content.diagram?.src}
			<!-- External image -->
			<img src={card.content.diagram.src} alt={card.content.title} class="diagram-image" />
		{:else if card.content.diagram?.svgContent}
			<!-- Raw SVG content -->
			{@html card.content.diagram.svgContent}
		{/if}
	</div>

	{#if card.content.body}
		<div class="card-body">
			<p>{@html parseBody(card.content.body)}</p>
		</div>
	{/if}
</article>

<style>
	.diagram-card {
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

	.diagram-container {
		flex: 1;
		display: flex;
		justify-content: center;
		align-items: center;
		background: rgba(0, 0, 0, 0.2);
		border-radius: 1rem;
		padding: 1rem;
		margin-bottom: 1rem;
		min-height: 200px;
	}

	.robot-diagram {
		width: 100%;
		max-width: 300px;
		height: auto;
	}

	.diagram-image {
		max-width: 100%;
		max-height: 100%;
		object-fit: contain;
		border-radius: 0.5rem;
	}

	.annotation {
		opacity: 0;
		animation: fadeIn 0.5s ease forwards;
	}

	.annotation:nth-child(1) { animation-delay: 0.3s; }
	.annotation:nth-child(2) { animation-delay: 0.5s; }
	.annotation:nth-child(3) { animation-delay: 0.7s; }
	.annotation:nth-child(4) { animation-delay: 0.9s; }
	.annotation:nth-child(5) { animation-delay: 1.1s; }
	.annotation:nth-child(6) { animation-delay: 1.3s; }

	@keyframes fadeIn {
		from { opacity: 0; transform: translateX(-5px); }
		to { opacity: 1; transform: translateX(0); }
	}

	.card-body {
		font-size: 0.95rem;
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.85);
	}

	.card-body :global(p) {
		margin: 0;
	}

	.card-body :global(strong) {
		color: #fff;
		font-weight: 600;
	}
</style>
