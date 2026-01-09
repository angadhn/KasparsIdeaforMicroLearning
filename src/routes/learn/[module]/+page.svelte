<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { onMount, onDestroy } from 'svelte';
	import { getModule, getModuleMetadata } from '$lib/data/curriculum';
	import CardStack from '$lib/components/core/CardStack.svelte';
	import { currentLesson } from '$lib/stores/currentLesson';

	$: moduleId = $page.params.module;
	$: module = getModule(moduleId);
	$: moduleMeta = getModuleMetadata(moduleId);

	onMount(() => {
		if (module) {
			currentLesson.setModule(module);
		}
	});

	onDestroy(() => {
		currentLesson.reset();
	});

	function goBack() {
		goto('/');
	}
</script>

<svelte:head>
	<title>{moduleMeta?.title || 'Learn'} - RoboticsCafe</title>
</svelte:head>

<div class="lesson-page" style="--module-color: {moduleMeta?.color || '#6366f1'};">
	<!-- Back button -->
	<button class="back-button" on:click={goBack} aria-label="Back to modules">
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<path d="M19 12H5M12 19l-7-7 7-7" />
		</svg>
	</button>

	<!-- Module info badge -->
	<div class="module-badge">
		<span class="module-icon">{moduleMeta?.icon}</span>
		<span class="module-title">{moduleMeta?.title}</span>
	</div>

	{#if module}
		<CardStack cards={module.cards} moduleColor={moduleMeta?.color || '#6366f1'} {moduleId} />
	{:else}
		<div class="not-found">
			<h2>Module not found</h2>
			<p>This module is coming soon!</p>
			<button on:click={goBack}>Back to modules</button>
		</div>
	{/if}
</div>

<style>
	.lesson-page {
		position: relative;
		height: 100%;
		background: #0a0a0f;
	}

	.back-button {
		position: absolute;
		top: env(safe-area-inset-top, 1rem);
		left: 1rem;
		z-index: 100;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 40px;
		background: rgba(255, 255, 255, 0.1);
		border: none;
		border-radius: 50%;
		color: #fff;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.back-button:hover {
		background: rgba(255, 255, 255, 0.2);
		transform: scale(1.1);
	}

	.back-button svg {
		width: 20px;
		height: 20px;
	}

	.module-badge {
		position: absolute;
		top: env(safe-area-inset-top, 1rem);
		left: 50%;
		transform: translateX(-50%);
		z-index: 100;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 1rem;
		background: rgba(0, 0, 0, 0.6);
		border-radius: 2rem;
		backdrop-filter: blur(10px);
	}

	.module-icon {
		font-size: 1.25rem;
	}

	.module-title {
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--module-color);
	}

	.not-found {
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		text-align: center;
		padding: 2rem;
	}

	.not-found h2 {
		font-size: 1.5rem;
		margin: 0 0 0.5rem;
	}

	.not-found p {
		color: rgba(255, 255, 255, 0.6);
		margin: 0 0 1.5rem;
	}

	.not-found button {
		padding: 0.75rem 1.5rem;
		background: var(--module-color);
		border: none;
		border-radius: 0.5rem;
		color: #fff;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.not-found button:hover {
		transform: scale(1.05);
	}
</style>
