<script lang="ts">
	import type { Card } from '$lib/data/types';

	export let card: Card;
	export let moduleColor = '#6366f1';

	// Parse markdown-like formatting in body text
	function parseBody(text: string): string {
		return text
			.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
			.replace(/\*(.+?)\*/g, '<em>$1</em>')
			.replace(/`(.+?)`/g, '<code>$1</code>')
			.replace(/→/g, '<span class="arrow">→</span>')
			.replace(/✓/g, '<span class="check">✓</span>')
			.replace(/\n\n/g, '</p><p>')
			.replace(/\n/g, '<br>');
	}
</script>

<article class="lesson-card" style="--module-color: {moduleColor};">
	{#if card.content.image}
		<div class="card-image">
			<img src={card.content.image} alt={card.content.title} />
		</div>
	{/if}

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
</article>

<style>
	.lesson-card {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.card-image {
		width: 100%;
		max-height: 40%;
		border-radius: 1rem;
		overflow: hidden;
		margin-bottom: 1.5rem;
	}

	.card-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.card-header {
		margin-bottom: 1.5rem;
	}

	.card-title {
		font-size: 1.75rem;
		font-weight: 700;
		line-height: 1.2;
		margin: 0 0 0.5rem;
		background: linear-gradient(135deg, #fff 0%, rgba(255, 255, 255, 0.8) 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.card-subtitle {
		font-size: 1rem;
		color: var(--module-color, #6366f1);
		margin: 0;
		font-weight: 500;
	}

	.card-body {
		flex: 1;
		font-size: 1.0625rem;
		line-height: 1.7;
		color: rgba(255, 255, 255, 0.85);
	}

	.card-body :global(p) {
		margin: 0 0 1rem;
	}

	.card-body :global(strong) {
		color: #fff;
		font-weight: 600;
	}

	.card-body :global(em) {
		font-style: italic;
		color: rgba(255, 255, 255, 0.9);
	}

	.card-body :global(code) {
		background: rgba(255, 255, 255, 0.1);
		padding: 0.125rem 0.375rem;
		border-radius: 0.25rem;
		font-family: 'JetBrains Mono', monospace;
		font-size: 0.9em;
	}

	.card-body :global(.arrow) {
		color: var(--module-color, #6366f1);
		font-weight: bold;
	}

	.card-body :global(.check) {
		color: #22c55e;
		font-weight: bold;
	}
</style>
