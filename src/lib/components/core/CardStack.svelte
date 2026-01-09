<script lang="ts">
	import { onMount } from 'svelte';
	import type { Card } from '$lib/data/types';
	import SwipeableCard from './SwipeableCard.svelte';
	import LessonCard from '../content/LessonCard.svelte';
	import DiagramCard from '../content/DiagramCard.svelte';
	import EquationCard from '../content/EquationCard.svelte';
	import VideoCard from '../content/VideoCard.svelte';
	import ResourceCard from '../content/ResourceCard.svelte';
	import QuizCard from '../quiz/QuizCard.svelte';
	import CalculationQuiz from '../quiz/CalculationQuiz.svelte';
	import LabelDiagram from '../quiz/LabelDiagram.svelte';
	import InteractiveCard from '../content/InteractiveCard.svelte';
	import MilestoneCard from '../content/MilestoneCard.svelte';
	import { currentLesson, currentCard, progressPercentage, isLastCard } from '$lib/stores/currentLesson';
	import { progress } from '$lib/stores/progress';

	export let cards: Card[];
	export let moduleColor = '#6366f1';
	export let moduleId = '';

	let startTime: number;

	onMount(() => {
		startTime = Date.now();

		return () => {
			// Track time spent when leaving
			const timeSpent = Math.floor((Date.now() - startTime) / 1000);
			progress.addTimeSpent(timeSpent);
		};
	});

	function handleNext() {
		if ($isLastCard) {
			// Module complete
			progress.setModuleProgress(moduleId, 100);
			return;
		}

		// Mark current card as completed
		if ($currentCard) {
			progress.completeCard($currentCard.id);
		}

		currentLesson.nextCard();

		// Update module progress
		const newProgress = (($currentLesson.currentCardIndex + 1) / cards.length) * 100;
		progress.setModuleProgress(moduleId, newProgress);
	}

	function handlePrevious() {
		currentLesson.previousCard();
	}

	function getCardComponent(type: Card['type']) {
		switch (type) {
			case 'lesson':
			case 'animation':
				return LessonCard;
			case 'diagram':
				return DiagramCard;
			case 'equation':
				return EquationCard;
			case 'video':
				return VideoCard;
			case 'resources':
				return ResourceCard;
			case 'quiz-mcq':
			case 'quiz-match':
				return QuizCard;
			case 'quiz-calc':
				return CalculationQuiz;
			case 'quiz-label':
				return LabelDiagram;
			case 'interactive':
				return InteractiveCard;
			case 'milestone':
				return MilestoneCard;
			default:
				return LessonCard;
		}
	}
</script>

<div class="card-stack" style="--module-color: {moduleColor};">
	<!-- Progress bar -->
	<div class="progress-container">
		<div class="progress-bar">
			<div class="progress-fill" style="width: {$progressPercentage}%;" />
		</div>
		<span class="progress-text">
			{$currentLesson.currentCardIndex + 1} / {cards.length}
		</span>
	</div>

	<!-- Card viewport -->
	<div class="card-viewport">
		{#each cards as card, index (card.id)}
			{@const isActive = index === $currentLesson.currentCardIndex}
			<SwipeableCard {card} {isActive} {moduleColor} on:next={handleNext} on:previous={handlePrevious}>
				<svelte:component this={getCardComponent(card.type)} {card} {moduleColor} />
			</SwipeableCard>
		{/each}
	</div>

	<!-- Navigation dots (for desktop) -->
	<div class="nav-dots">
		{#each cards as card, index}
			<button
				class="nav-dot"
				class:active={index === $currentLesson.currentCardIndex}
				class:completed={progress.isCardCompleted(card.id)}
				on:click={() => currentLesson.goToCard(index)}
				aria-label="Go to card {index + 1}"
			/>
		{/each}
	</div>
</div>

<style>
	.card-stack {
		position: relative;
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		padding: env(safe-area-inset-top, 0) env(safe-area-inset-right, 0) env(safe-area-inset-bottom, 0)
			env(safe-area-inset-left, 0);
	}

	.progress-container {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		z-index: 10;
		padding: 1rem 1rem 0.5rem;
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: linear-gradient(180deg, rgba(10, 10, 15, 0.9) 0%, transparent 100%);
	}

	.progress-bar {
		flex: 1;
		height: 4px;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 2px;
		overflow: hidden;
	}

	.progress-fill {
		height: 100%;
		background: var(--module-color, #6366f1);
		border-radius: 2px;
		transition: width 0.5s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.progress-text {
		font-size: 0.75rem;
		color: rgba(255, 255, 255, 0.6);
		font-variant-numeric: tabular-nums;
		min-width: 3rem;
		text-align: right;
	}

	.card-viewport {
		flex: 1;
		position: relative;
		margin: 3.5rem 1rem 1rem;
		overflow: hidden;
	}

	.nav-dots {
		position: absolute;
		right: 0.5rem;
		top: 50%;
		transform: translateY(-50%);
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: 0.5rem;
		z-index: 10;
	}

	.nav-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.2);
		border: none;
		padding: 0;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.nav-dot:hover {
		background: rgba(255, 255, 255, 0.4);
		transform: scale(1.2);
	}

	.nav-dot.active {
		background: var(--module-color, #6366f1);
		transform: scale(1.3);
	}

	.nav-dot.completed {
		background: rgba(34, 197, 94, 0.6);
	}

	.nav-dot.completed.active {
		background: var(--module-color, #6366f1);
	}

	/* Hide nav dots on mobile - too many cards */
	@media (max-width: 768px) {
		.nav-dots {
			display: none;
		}
	}
</style>
