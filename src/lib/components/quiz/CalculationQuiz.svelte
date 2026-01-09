<script lang="ts">
	import type { Card, CalculationStep } from '$lib/data/types';
	import { progress } from '$lib/stores/progress';

	export let card: Card;
	export let moduleColor = '#6366f1';

	const quiz = card.content.quiz!;
	const calculation = quiz.calculation!;
	const steps = calculation.steps;

	let currentStepIndex = 0;
	let userAnswers: string[] = new Array(steps.length).fill('');
	let stepResults: ('pending' | 'correct' | 'incorrect' | 'skipped')[] = new Array(steps.length).fill('pending');
	let showHint = false;
	let isComplete = false;

	$: currentStep = steps[currentStepIndex];
	$: allCorrect = stepResults.every((r) => r === 'correct');

	function checkAnswer() {
		const userAnswer = userAnswers[currentStepIndex].trim();
		const expected = String(calculation.steps[currentStepIndex].expectedAnswer);
		const tolerance = calculation.steps[currentStepIndex].tolerance || 0.01;

		// Check if numeric comparison needed
		const userNum = parseFloat(userAnswer);
		const expectedNum = parseFloat(expected);

		let isCorrect = false;
		if (!isNaN(userNum) && !isNaN(expectedNum)) {
			isCorrect = Math.abs(userNum - expectedNum) <= tolerance;
		} else {
			isCorrect = userAnswer.toLowerCase() === expected.toLowerCase();
		}

		stepResults[currentStepIndex] = isCorrect ? 'correct' : 'incorrect';
		stepResults = [...stepResults]; // Trigger reactivity

		if (isCorrect) {
			// Haptic feedback
			if ('vibrate' in navigator) navigator.vibrate(30);

			// Auto-advance after delay
			setTimeout(() => {
				if (currentStepIndex < steps.length - 1) {
					currentStepIndex++;
					showHint = false;
				} else {
					isComplete = true;
					progress.recordQuizAttempt(card.id, true);
				}
			}, 800);
		} else {
			if ('vibrate' in navigator) navigator.vibrate([50, 30, 50]);
		}
	}

	function skipStep() {
		stepResults[currentStepIndex] = 'skipped';
		userAnswers[currentStepIndex] = String(currentStep.expectedAnswer);
		stepResults = [...stepResults];

		setTimeout(() => {
			if (currentStepIndex < steps.length - 1) {
				currentStepIndex++;
				showHint = false;
			} else {
				isComplete = true;
				progress.recordQuizAttempt(card.id, false);
			}
		}, 500);
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			e.preventDefault();
			checkAnswer();
		}
	}
</script>

<article class="calc-quiz" style="--module-color: {moduleColor};">
	<header class="card-header">
		<span class="quiz-badge">Calculation</span>
		<h1 class="card-title">{card.content.title}</h1>
	</header>

	<!-- Problem statement -->
	<div class="problem">
		<p class="problem-label">Problem:</p>
		<p class="problem-text">{calculation.problem}</p>
	</div>

	<!-- Step progress -->
	<div class="step-progress">
		{#each steps as step, i}
			<div
				class="step-dot"
				class:active={i === currentStepIndex}
				class:correct={stepResults[i] === 'correct'}
				class:incorrect={stepResults[i] === 'incorrect'}
				class:skipped={stepResults[i] === 'skipped'}
			/>
		{/each}
	</div>

	{#if !isComplete}
		<!-- Current step -->
		<div class="current-step">
			<p class="step-number">Step {currentStepIndex + 1} of {steps.length}</p>
			<p class="step-instruction">{currentStep.instruction}</p>

			<div class="input-group">
				<input
					type="text"
					bind:value={userAnswers[currentStepIndex]}
					on:keydown={handleKeydown}
					placeholder="Your answer..."
					class:correct={stepResults[currentStepIndex] === 'correct'}
					class:incorrect={stepResults[currentStepIndex] === 'incorrect'}
					disabled={stepResults[currentStepIndex] !== 'pending'}
				/>
				<button class="check-btn" on:click={checkAnswer} disabled={stepResults[currentStepIndex] !== 'pending'}>
					Check
				</button>
			</div>

			{#if stepResults[currentStepIndex] === 'incorrect'}
				<p class="feedback incorrect">Not quite. Try again or skip to see the answer.</p>
			{/if}

			{#if stepResults[currentStepIndex] === 'correct'}
				<p class="feedback correct">Correct! {currentStep.explanation}</p>
			{/if}

			{#if stepResults[currentStepIndex] === 'skipped'}
				<p class="feedback skipped">Answer: {currentStep.expectedAnswer} — {currentStep.explanation}</p>
			{/if}

			<div class="step-actions">
				{#if !showHint && stepResults[currentStepIndex] === 'pending'}
					<button class="hint-btn" on:click={() => (showHint = true)}>Show hint</button>
				{/if}

				{#if showHint}
					<p class="hint">{currentStep.hint}</p>
				{/if}

				{#if stepResults[currentStepIndex] === 'pending' || stepResults[currentStepIndex] === 'incorrect'}
					<button class="skip-btn" on:click={skipStep}>Skip this step</button>
				{/if}
			</div>
		</div>
	{:else}
		<!-- Completion -->
		<div class="completion">
			<div class="completion-icon" class:success={allCorrect}>
				{#if allCorrect}
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
						<polyline points="22 4 12 14.01 9 11.01" />
					</svg>
				{:else}
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<circle cx="12" cy="12" r="10" />
						<line x1="12" y1="8" x2="12" y2="12" />
						<line x1="12" y1="16" x2="12.01" y2="16" />
					</svg>
				{/if}
			</div>

			<h2>{allCorrect ? 'Perfect!' : 'Calculation Complete'}</h2>
			<p class="final-answer">
				<strong>Final Answer:</strong> {calculation.finalAnswer}
			</p>
			<p class="explanation">{quiz.explanation}</p>
		</div>
	{/if}
</article>

<style>
	.calc-quiz {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.card-header {
		margin-bottom: 1rem;
	}

	.quiz-badge {
		display: inline-block;
		padding: 0.25rem 0.75rem;
		background: #f97316;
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
		margin: 0;
		color: #fff;
	}

	.problem {
		background: rgba(0, 0, 0, 0.3);
		border-radius: 0.75rem;
		padding: 1rem;
		margin-bottom: 1rem;
	}

	.problem-label {
		font-size: 0.75rem;
		color: rgba(255, 255, 255, 0.5);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin: 0 0 0.5rem;
	}

	.problem-text {
		font-family: 'JetBrains Mono', monospace;
		font-size: 0.95rem;
		color: #fff;
		margin: 0;
	}

	.step-progress {
		display: flex;
		justify-content: center;
		gap: 0.5rem;
		margin-bottom: 1.5rem;
	}

	.step-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.2);
		transition: all 0.3s ease;
	}

	.step-dot.active {
		background: var(--module-color);
		transform: scale(1.3);
	}

	.step-dot.correct {
		background: #22c55e;
	}

	.step-dot.incorrect,
	.step-dot.skipped {
		background: #f97316;
	}

	.current-step {
		flex: 1;
	}

	.step-number {
		font-size: 0.75rem;
		color: var(--module-color);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin: 0 0 0.5rem;
	}

	.step-instruction {
		font-size: 1.1rem;
		color: #fff;
		margin: 0 0 1rem;
		line-height: 1.4;
	}

	.input-group {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	.input-group input {
		flex: 1;
		padding: 0.75rem 1rem;
		background: rgba(255, 255, 255, 0.1);
		border: 2px solid rgba(255, 255, 255, 0.2);
		border-radius: 0.5rem;
		color: #fff;
		font-size: 1rem;
		font-family: 'JetBrains Mono', monospace;
		outline: none;
		transition: all 0.2s ease;
	}

	.input-group input:focus {
		border-color: var(--module-color);
	}

	.input-group input.correct {
		border-color: #22c55e;
		background: rgba(34, 197, 94, 0.1);
	}

	.input-group input.incorrect {
		border-color: #ef4444;
		background: rgba(239, 68, 68, 0.1);
	}

	.check-btn {
		padding: 0.75rem 1.5rem;
		background: var(--module-color);
		border: none;
		border-radius: 0.5rem;
		color: #fff;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.check-btn:hover:not(:disabled) {
		transform: scale(1.05);
	}

	.check-btn:disabled {
		opacity: 0.5;
		cursor: default;
	}

	.feedback {
		font-size: 0.9rem;
		padding: 0.75rem;
		border-radius: 0.5rem;
		margin: 0 0 1rem;
	}

	.feedback.correct {
		background: rgba(34, 197, 94, 0.15);
		color: #22c55e;
	}

	.feedback.incorrect {
		background: rgba(239, 68, 68, 0.15);
		color: #ef4444;
	}

	.feedback.skipped {
		background: rgba(249, 115, 22, 0.15);
		color: #f97316;
	}

	.step-actions {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.hint-btn,
	.skip-btn {
		padding: 0.5rem 1rem;
		background: transparent;
		border: 1px dashed rgba(255, 255, 255, 0.3);
		border-radius: 0.5rem;
		color: rgba(255, 255, 255, 0.6);
		font-size: 0.875rem;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.hint-btn:hover,
	.skip-btn:hover {
		border-color: var(--module-color);
		color: var(--module-color);
	}

	.hint {
		font-size: 0.875rem;
		color: rgba(255, 255, 255, 0.7);
		background: rgba(255, 255, 255, 0.05);
		padding: 0.75rem;
		border-radius: 0.5rem;
		margin: 0;
		font-style: italic;
	}

	.completion {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		text-align: center;
	}

	.completion-icon {
		width: 64px;
		height: 64px;
		margin-bottom: 1rem;
		color: #f97316;
	}

	.completion-icon.success {
		color: #22c55e;
	}

	.completion h2 {
		font-size: 1.5rem;
		margin: 0 0 1rem;
	}

	.final-answer {
		font-family: 'JetBrains Mono', monospace;
		font-size: 1.1rem;
		margin: 0 0 1rem;
	}

	.explanation {
		font-size: 0.9rem;
		color: rgba(255, 255, 255, 0.7);
		margin: 0;
		line-height: 1.5;
	}
</style>
