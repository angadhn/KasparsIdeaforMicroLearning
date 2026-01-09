<script lang="ts">
	import { onMount } from 'svelte';
	import type { Card } from '$lib/data/types';

	export let card: Card;
	export let moduleColor = '#6366f1';

	let equationHtml = '';
	let katexLoaded = false;

	// Parse markdown-like formatting
	function parseBody(text: string): string {
		return text
			.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
			.replace(/\*(.+?)\*/g, '<em>$1</em>')
			.replace(/\n\n/g, '</p><p>')
			.replace(/\n/g, '<br>');
	}

	onMount(async () => {
		if (card.content.equation) {
			try {
				// Dynamically import KaTeX
				const katex = await import('katex');
				await import('katex/dist/katex.min.css');

				equationHtml = katex.default.renderToString(card.content.equation, {
					displayMode: true,
					throwOnError: false,
					trust: true,
				});
				katexLoaded = true;
			} catch (e) {
				console.error('KaTeX error:', e);
				// Fallback to plain text
				equationHtml = `<pre>${card.content.equation}</pre>`;
				katexLoaded = true;
			}
		}
	});
</script>

<article class="equation-card" style="--module-color: {moduleColor};">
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

	{#if card.content.equation}
		<div class="equation-container">
			{#if katexLoaded}
				<div class="equation">
					{@html equationHtml}
				</div>
			{:else}
				<div class="equation-loading">
					<div class="spinner"></div>
				</div>
			{/if}
		</div>
	{/if}
</article>

<style>
	.equation-card {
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

	.card-body {
		font-size: 1rem;
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.85);
		margin-bottom: 1.5rem;
	}

	.card-body :global(p) {
		margin: 0;
	}

	.card-body :global(strong) {
		color: #fff;
	}

	.equation-container {
		flex: 1;
		display: flex;
		justify-content: center;
		align-items: center;
		background: rgba(0, 0, 0, 0.3);
		border-radius: 1rem;
		padding: 2rem;
		min-height: 120px;
	}

	.equation {
		color: #fff;
		font-size: 1.2em;
		text-align: center;
		overflow-x: auto;
	}

	/* KaTeX overrides for dark theme */
	.equation :global(.katex) {
		color: #fff;
	}

	.equation :global(.katex .mord) {
		color: #fff;
	}

	.equation :global(.katex .mrel) {
		color: var(--module-color, #6366f1);
	}

	.equation-loading {
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.spinner {
		width: 24px;
		height: 24px;
		border: 2px solid rgba(255, 255, 255, 0.2);
		border-top-color: var(--module-color, #6366f1);
		border-radius: 50%;
		animation: spin 0.8s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
