<script lang="ts">
	import type { Card } from '$lib/data/types';

	export let card: Card;
	export let moduleColor = '#6366f1';

	// Extract video ID and platform from URL
	function parseVideoUrl(url: string): { platform: 'youtube' | 'vimeo' | 'unknown'; id: string } {
		// YouTube formats
		const youtubeMatch = url.match(
			/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
		);
		if (youtubeMatch) {
			return { platform: 'youtube', id: youtubeMatch[1] };
		}

		// Vimeo formats
		const vimeoMatch = url.match(/(?:vimeo\.com\/)(\d+)/);
		if (vimeoMatch) {
			return { platform: 'vimeo', id: vimeoMatch[1] };
		}

		return { platform: 'unknown', id: '' };
	}

	const videoUrl = card.content.video?.url || '';
	const { platform, id } = parseVideoUrl(videoUrl);
	const startTime = card.content.video?.startTime || 0;

	function getEmbedUrl(): string {
		if (platform === 'youtube') {
			return `https://www.youtube.com/embed/${id}?rel=0&start=${startTime}`;
		} else if (platform === 'vimeo') {
			return `https://player.vimeo.com/video/${id}`;
		}
		return '';
	}

	// Parse markdown-like formatting
	function parseBody(text: string): string {
		return text
			.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
			.replace(/\*(.+?)\*/g, '<em>$1</em>')
			.replace(/\n\n/g, '</p><p>')
			.replace(/\n/g, '<br>');
	}
</script>

<article class="video-card" style="--module-color: {moduleColor};">
	<header class="card-header">
		<span class="video-badge">
			<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
				<path d="M8 5v14l11-7z" />
			</svg>
			Video
		</span>
		<h1 class="card-title">{card.content.title}</h1>
		{#if card.content.subtitle}
			<p class="card-subtitle">{card.content.subtitle}</p>
		{/if}
	</header>

	<div class="video-container">
		{#if platform !== 'unknown' && id}
			<iframe
				src={getEmbedUrl()}
				title={card.content.title}
				frameborder="0"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
				allowfullscreen
			></iframe>
		{:else}
			<div class="video-placeholder">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
					<line x1="7" y1="2" x2="7" y2="22" />
					<line x1="17" y1="2" x2="17" y2="22" />
					<line x1="2" y1="12" x2="22" y2="12" />
					<line x1="2" y1="7" x2="7" y2="7" />
					<line x1="2" y1="17" x2="7" y2="17" />
					<line x1="17" y1="17" x2="22" y2="17" />
					<line x1="17" y1="7" x2="22" y2="7" />
				</svg>
				<p>Video unavailable</p>
			</div>
		{/if}
	</div>

	{#if card.content.body}
		<div class="card-body">
			<p>{@html parseBody(card.content.body)}</p>
		</div>
	{/if}

	{#if card.content.video?.duration}
		<div class="video-duration">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
				<circle cx="12" cy="12" r="10" />
				<polyline points="12 6 12 12 16 14" />
			</svg>
			{card.content.video.duration}
		</div>
	{/if}
</article>

<style>
	.video-card {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.card-header {
		margin-bottom: 1rem;
	}

	.video-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.25rem 0.75rem;
		background: #ef4444;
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
		color: var(--module-color, #6366f1);
		margin: 0;
		font-weight: 500;
	}

	.video-container {
		position: relative;
		width: 100%;
		padding-bottom: 56.25%; /* 16:9 aspect ratio */
		background: #000;
		border-radius: 0.75rem;
		overflow: hidden;
		margin-bottom: 1rem;
	}

	.video-container iframe {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
	}

	.video-placeholder {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 0.5rem;
		color: rgba(255, 255, 255, 0.4);
	}

	.video-placeholder svg {
		width: 48px;
		height: 48px;
	}

	.card-body {
		flex: 1;
		font-size: 0.95rem;
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.8);
	}

	.card-body :global(p) {
		margin: 0;
	}

	.card-body :global(strong) {
		color: #fff;
	}

	.video-duration {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		font-size: 0.75rem;
		color: rgba(255, 255, 255, 0.5);
		margin-top: auto;
	}
</style>
