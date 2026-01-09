<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import type { Card } from '$lib/data/types';
	import { progress } from '$lib/stores/progress';

	export let card: Card;
	export let moduleColor = '#6366f1';

	const dispatch = createEventDispatcher();
	const quiz = card.content.quiz!;

	let selectedOption: string | null = null;
	let isAnswered = false;
	let isCorrect = false;
	let showExplanation = false;

	function selectOption(optionId: string) {
		if (isAnswered) return;

		selectedOption = optionId;
		const option = quiz.options?.find((o) => o.id === optionId);

		if (option) {
			isAnswered = true;
			isCorrect = option.isCorrect;

			// Record the attempt
			progress.recordQuizAttempt(card.id, isCorrect);

			// Haptic feedback
			if ('vibrate' in navigator) {
				navigator.vibrate(isCorrect ? [30] : [50, 30, 50]);
			}

			// Show explanation after a short delay
			setTimeout(() => {
				showExplanation = true;
			}, 300);
		}
	}

	function getOptionClass(optionId: string): string {
		if (!isAnswered) return '';
		const option = quiz.options?.find((o) => o.id === optionId);
		if (!option) return '';

		if (optionId === selectedOption) {
			return option.isCorrect ? 'correct selected' : 'incorrect selected';
		}
		if (option.isCorrect) {
			return 'correct';
		}
		return 'dimmed';
	}
</script>

<article class="quiz-card" style="--module-color: {moduleColor};">
	<header class="card-header">
		<span class="quiz-badge">Quiz</span>
		<h1 class="card-title">{card.content.title}</h1>
	</header>

	<div class="question">
		<p>{quiz.question}</p>
	</div>

	<div class="options">
		{#if quiz.type === 'mcq' && quiz.options}
			{#each quiz.options as option}
				<button
					class="option {getOptionClass(option.id)}"
					on:click={() => selectOption(option.id)}
					disabled={isAnswered}
				>
					<span class="option-letter">{option.id.toUpperCase()}</span>
					<span class="option-text">{option.text}</span>
					{#if isAnswered && option.id === selectedOption}
						<span class="option-icon">
							{#if option.isCorrect}
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
									<path d="M20 6L9 17l-5-5" />
								</svg>
							{:else}
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
									<path d="M18 6L6 18M6 6l12 12" />
								</svg>
							{/if}
						</span>
					{/if}
				</button>
			{/each}
		{/if}
	</div>

	{#if showExplanation}
		<div class="explanation" class:correct={isCorrect}>
			<div class="explanation-header">
				{#if isCorrect}
					<span class="result-icon correct">✓</span>
					<span>Correct!</span>
				{:else}
					<span class="result-icon incorrect">✗</span>
					<span>Not quite...</span>
				{/if}
			</div>
			<p class="explanation-text">{quiz.explanation}</p>
			{#if !isCorrect && quiz.options}
				{@const correctOption = quiz.options.find((o) => o.isCorrect)}
				{#if correctOption?.feedback}
					<p class="feedback">{correctOption.feedback}</p>
				{/if}
			{/if}
		</div>
	{/if}

	{#if quiz.hint && !isAnswered}
		<button class="hint-button" on:click={() => {}}>
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<circle cx="12" cy="12" r="10" />
				<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
				<path d="M12 17h.01" />
			</svg>
			Need a hint?
		</button>
	{/if}
</article>

<style>
	.quiz-card {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.card-header {
		margin-bottom: 1.5rem;
	}

	.quiz-badge {
		display: inline-block;
		padding: 0.25rem 0.75rem;
		background: var(--module-color, #6366f1);
		border-radius: 1rem;
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-bottom: 0.75rem;
	}

	.card-title {
		font-size: 1.25rem;
		font-weight: 600;
		line-height: 1.3;
		margin: 0;
		color: #fff;
	}

	.question {
		font-size: 1.125rem;
		line-height: 1.5;
		color: rgba(255, 255, 255, 0.9);
		margin-bottom: 1.5rem;
	}

	.question p {
		margin: 0;
	}

	.options {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		margin-bottom: 1.5rem;
	}

	.option {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1rem;
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 0.75rem;
		cursor: pointer;
		transition: all 0.2s ease;
		text-align: left;
		color: #fff;
		font-size: 1rem;
	}

	.option:hover:not(:disabled) {
		background: rgba(255, 255, 255, 0.1);
		transform: translateX(4px);
	}

	.option:disabled {
		cursor: default;
	}

	.option.correct {
		background: rgba(34, 197, 94, 0.15);
		border-color: #22c55e;
	}

	.option.incorrect {
		background: rgba(239, 68, 68, 0.15);
		border-color: #ef4444;
	}

	.option.dimmed {
		opacity: 0.5;
	}

	.option.selected {
		border-width: 2px;
	}

	.option-letter {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 28px;
		height: 28px;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 50%;
		font-weight: 600;
		font-size: 0.875rem;
		flex-shrink: 0;
	}

	.option.correct .option-letter {
		background: #22c55e;
	}

	.option.incorrect .option-letter {
		background: #ef4444;
	}

	.option-text {
		flex: 1;
	}

	.option-icon {
		width: 24px;
		height: 24px;
		flex-shrink: 0;
	}

	.option.correct .option-icon {
		color: #22c55e;
	}

	.option.incorrect .option-icon {
		color: #ef4444;
	}

	.explanation {
		padding: 1rem;
		background: rgba(255, 255, 255, 0.05);
		border-radius: 0.75rem;
		animation: slideUp 0.3s ease-out;
	}

	@keyframes slideUp {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.explanation-header {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-weight: 600;
		font-size: 1.125rem;
		margin-bottom: 0.75rem;
	}

	.result-icon {
		font-size: 1.25rem;
	}

	.result-icon.correct {
		color: #22c55e;
	}

	.result-icon.incorrect {
		color: #ef4444;
	}

	.explanation-text {
		font-size: 0.9375rem;
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.8);
		margin: 0;
	}

	.feedback {
		margin-top: 0.5rem;
		font-size: 0.875rem;
		color: rgba(255, 255, 255, 0.6);
		font-style: italic;
	}

	.hint-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.75rem;
		background: transparent;
		border: 1px dashed rgba(255, 255, 255, 0.2);
		border-radius: 0.5rem;
		color: rgba(255, 255, 255, 0.5);
		font-size: 0.875rem;
		cursor: pointer;
		transition: all 0.2s ease;
		margin-top: auto;
	}

	.hint-button:hover {
		border-color: var(--module-color, #6366f1);
		color: var(--module-color, #6366f1);
	}

	.hint-button svg {
		width: 18px;
		height: 18px;
	}
</style>
