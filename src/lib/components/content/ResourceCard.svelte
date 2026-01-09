<script lang="ts">
	import type { Card } from '$lib/data/types';

	export let card: Card;
	export let moduleColor = '#6366f1';

	interface Resource {
		title: string;
		url: string;
		type: 'article' | 'video' | 'paper' | 'book' | 'tool' | 'course';
		source?: string;
		description?: string;
	}

	const resources: Resource[] = card.content.resources || [];

	function getIcon(type: Resource['type']): string {
		const icons: Record<Resource['type'], string> = {
			article: '📄',
			video: '🎬',
			paper: '📑',
			book: '📚',
			tool: '🔧',
			course: '🎓',
		};
		return icons[type] || '🔗';
	}

	function getTypeLabel(type: Resource['type']): string {
		const labels: Record<Resource['type'], string> = {
			article: 'Article',
			video: 'Video',
			paper: 'Paper',
			book: 'Book',
			tool: 'Tool',
			course: 'Course',
		};
		return labels[type] || 'Link';
	}

	// Parse markdown-like formatting
	function parseBody(text: string): string {
		return text
			.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
			.replace(/\n/g, '<br>');
	}
</script>

<article class="resource-card" style="--module-color: {moduleColor};">
	<header class="card-header">
		<span class="resource-badge">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
				<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
				<polyline points="15 3 21 3 21 9" />
				<line x1="10" y1="14" x2="21" y2="3" />
			</svg>
			Resources
		</span>
		<h1 class="card-title">{card.content.title}</h1>
		{#if card.content.subtitle}
			<p class="card-subtitle">{card.content.subtitle}</p>
		{/if}
	</header>

	{#if card.content.body}
		<p class="intro-text">{@html parseBody(card.content.body)}</p>
	{/if}

	<div class="resources-list">
		{#each resources as resource}
			<a href={resource.url} target="_blank" rel="noopener noreferrer" class="resource-item">
				<span class="resource-icon">{getIcon(resource.type)}</span>
				<div class="resource-content">
					<div class="resource-header">
						<span class="resource-title">{resource.title}</span>
						<span class="resource-type">{getTypeLabel(resource.type)}</span>
					</div>
					{#if resource.source}
						<span class="resource-source">{resource.source}</span>
					{/if}
					{#if resource.description}
						<p class="resource-description">{resource.description}</p>
					{/if}
				</div>
				<svg class="external-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
					<polyline points="15 3 21 3 21 9" />
					<line x1="10" y1="14" x2="21" y2="3" />
				</svg>
			</a>
		{/each}
	</div>

	<p class="disclaimer">Links open in a new tab. We don't control external content.</p>
</article>

<style>
	.resource-card {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.card-header {
		margin-bottom: 1rem;
	}

	.resource-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.25rem 0.75rem;
		background: #14b8a6;
		border-radius: 1rem;
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-bottom: 0.75rem;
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
		color: var(--module-color);
		margin: 0;
	}

	.intro-text {
		font-size: 0.95rem;
		color: rgba(255, 255, 255, 0.8);
		margin: 0 0 1rem;
		line-height: 1.5;
	}

	.resources-list {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		overflow-y: auto;
	}

	.resource-item {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		padding: 1rem;
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 0.75rem;
		text-decoration: none;
		color: inherit;
		transition: all 0.2s ease;
	}

	.resource-item:hover {
		background: rgba(255, 255, 255, 0.1);
		border-color: var(--module-color);
		transform: translateX(4px);
	}

	.resource-icon {
		font-size: 1.5rem;
		flex-shrink: 0;
	}

	.resource-content {
		flex: 1;
		min-width: 0;
	}

	.resource-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.5rem;
		margin-bottom: 0.25rem;
	}

	.resource-title {
		font-weight: 600;
		color: #fff;
		line-height: 1.3;
	}

	.resource-type {
		font-size: 0.625rem;
		padding: 0.125rem 0.5rem;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 1rem;
		color: rgba(255, 255, 255, 0.6);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		flex-shrink: 0;
	}

	.resource-source {
		font-size: 0.75rem;
		color: var(--module-color);
	}

	.resource-description {
		font-size: 0.8rem;
		color: rgba(255, 255, 255, 0.6);
		margin: 0.375rem 0 0;
		line-height: 1.4;
	}

	.external-icon {
		width: 16px;
		height: 16px;
		color: rgba(255, 255, 255, 0.4);
		flex-shrink: 0;
	}

	.disclaimer {
		font-size: 0.7rem;
		color: rgba(255, 255, 255, 0.3);
		text-align: center;
		margin: 1rem 0 0;
	}
</style>
