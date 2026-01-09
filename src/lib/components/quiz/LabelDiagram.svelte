<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import type { Card, LabelItem } from '$lib/data/types';
	import { progress } from '$lib/stores/progress';

	export let card: Card;
	export let moduleColor = '#6366f1';

	const quiz = card.content.quiz!;
	const labels = quiz.labels || [];
	const diagramSrc = quiz.diagramSrc;

	interface DraggableLabel extends LabelItem {
		placed: boolean;
		currentX: number;
		currentY: number;
		isCorrect: boolean | null;
	}

	let draggableLabels: DraggableLabel[] = labels.map((l, i) => ({
		...l,
		placed: false,
		currentX: 10 + (i % 2) * 120,
		currentY: 280 + Math.floor(i / 2) * 40,
		isCorrect: null,
	}));

	let draggedLabel: DraggableLabel | null = null;
	let svgElement: SVGSVGElement;
	let isChecked = false;
	let score = 0;

	function startDrag(label: DraggableLabel, e: MouseEvent | TouchEvent) {
		if (isChecked) return;
		draggedLabel = label;
		e.preventDefault();
	}

	function onDrag(e: MouseEvent | TouchEvent) {
		if (!draggedLabel || !svgElement) return;

		const rect = svgElement.getBoundingClientRect();
		const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
		const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

		// Convert to SVG coordinates
		const x = ((clientX - rect.left) / rect.width) * 300;
		const y = ((clientY - rect.top) / rect.height) * 350;

		draggedLabel.currentX = Math.max(0, Math.min(280, x));
		draggedLabel.currentY = Math.max(0, Math.min(330, y));
		draggableLabels = [...draggableLabels];
	}

	function endDrag() {
		if (draggedLabel) {
			draggedLabel.placed = true;
			draggedLabel = null;
			draggableLabels = [...draggableLabels];
		}
	}

	function checkAnswers() {
		let correct = 0;

		draggableLabels = draggableLabels.map((label) => {
			const distance = Math.sqrt(
				Math.pow(label.currentX - label.targetX, 2) + Math.pow(label.currentY - label.targetY, 2)
			);
			const isCorrect = distance <= label.tolerance;
			if (isCorrect) correct++;
			return { ...label, isCorrect };
		});

		score = correct;
		isChecked = true;
		progress.recordQuizAttempt(card.id, correct === labels.length);

		if ('vibrate' in navigator) {
			navigator.vibrate(correct === labels.length ? [30] : [50, 30, 50]);
		}
	}

	function resetQuiz() {
		draggableLabels = labels.map((l, i) => ({
			...l,
			placed: false,
			currentX: 10 + (i % 2) * 120,
			currentY: 280 + Math.floor(i / 2) * 40,
			isCorrect: null,
		}));
		isChecked = false;
		score = 0;
	}
</script>

<svelte:window on:mousemove={onDrag} on:mouseup={endDrag} on:touchmove={onDrag} on:touchend={endDrag} />

<article class="label-quiz" style="--module-color: {moduleColor};">
	<header class="card-header">
		<span class="quiz-badge">Label It</span>
		<h1 class="card-title">{card.content.title}</h1>
	</header>

	<p class="instructions">{quiz.question}</p>

	<div class="diagram-area">
		<svg bind:this={svgElement} viewBox="0 0 300 350" class="diagram-svg">
			<!-- Background grid -->
			<defs>
				<pattern id="label-grid" width="20" height="20" patternUnits="userSpaceOnUse">
					<path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="0.5" />
				</pattern>
			</defs>
			<rect width="300" height="350" fill="url(#label-grid)" />

			<!-- Robot arm diagram -->
			<g transform="translate(100, 20)">
				<!-- Base -->
				<rect x="25" y="200" width="50" height="30" rx="5" fill="#4a5568" />

				<!-- Link 1 -->
				<line x1="50" y1="200" x2="50" y2="120" stroke="#8b5cf6" stroke-width="16" stroke-linecap="round" />

				<!-- Joint 1 -->
				<circle cx="50" cy="200" r="12" fill="#ec4899" />

				<!-- Link 2 -->
				<line x1="50" y1="120" x2="120" y2="80" stroke="#22c55e" stroke-width="12" stroke-linecap="round" />

				<!-- Joint 2 -->
				<circle cx="50" cy="120" r="10" fill="#f97316" />

				<!-- End effector -->
				<g transform="translate(120, 80)">
					<rect x="-8" y="-20" width="16" height="40" rx="3" fill="#3b82f6" />
					<rect x="-12" y="18" width="10" height="15" rx="2" fill="#3b82f6" />
					<rect x="2" y="18" width="10" height="15" rx="2" fill="#3b82f6" />
				</g>
			</g>

			<!-- Target zones (shown after check) -->
			{#if isChecked}
				{#each labels as label}
					<circle
						cx={label.targetX}
						cy={label.targetY}
						r={label.tolerance}
						fill="none"
						stroke="rgba(34, 197, 94, 0.5)"
						stroke-width="2"
						stroke-dasharray="4,4"
					/>
				{/each}
			{/if}

			<!-- Draggable labels -->
			{#each draggableLabels as label (label.id)}
				<g
					class="label-tag"
					class:dragging={draggedLabel === label}
					class:correct={label.isCorrect === true}
					class:incorrect={label.isCorrect === false}
					transform="translate({label.currentX}, {label.currentY})"
					on:mousedown={(e) => startDrag(label, e)}
					on:touchstart={(e) => startDrag(label, e)}
					role="button"
					tabindex="0"
				>
					<rect x="0" y="0" width="80" height="28" rx="4" class="label-bg" />
					<text x="40" y="18" text-anchor="middle" class="label-text">{label.text}</text>
					{#if label.isCorrect !== null}
						<text x="70" y="18" class="label-icon">
							{label.isCorrect ? '✓' : '✗'}
						</text>
					{/if}
				</g>
			{/each}
		</svg>
	</div>

	<div class="actions">
		{#if !isChecked}
			<button class="check-btn" on:click={checkAnswers}>Check Answers</button>
		{:else}
			<div class="result">
				<span class="score">{score} / {labels.length} correct</span>
				<button class="reset-btn" on:click={resetQuiz}>Try Again</button>
			</div>
		{/if}
	</div>

	{#if isChecked}
		<p class="explanation">{quiz.explanation}</p>
	{/if}
</article>

<style>
	.label-quiz {
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.card-header {
		margin-bottom: 0.75rem;
	}

	.quiz-badge {
		display: inline-block;
		padding: 0.25rem 0.75rem;
		background: #8b5cf6;
		border-radius: 1rem;
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-bottom: 0.5rem;
	}

	.card-title {
		font-size: 1.25rem;
		font-weight: 600;
		margin: 0;
		color: #fff;
	}

	.instructions {
		font-size: 0.9rem;
		color: rgba(255, 255, 255, 0.7);
		margin: 0 0 0.75rem;
	}

	.diagram-area {
		flex: 1;
		background: rgba(0, 0, 0, 0.2);
		border-radius: 0.75rem;
		overflow: hidden;
		touch-action: none;
	}

	.diagram-svg {
		width: 100%;
		height: 100%;
		cursor: default;
	}

	.label-tag {
		cursor: grab;
		user-select: none;
	}

	.label-tag:active {
		cursor: grabbing;
	}

	.label-tag.dragging {
		opacity: 0.8;
	}

	.label-bg {
		fill: rgba(99, 102, 241, 0.9);
		transition: fill 0.2s ease;
	}

	.label-tag:hover .label-bg {
		fill: rgba(139, 92, 246, 0.9);
	}

	.label-tag.correct .label-bg {
		fill: rgba(34, 197, 94, 0.9);
	}

	.label-tag.incorrect .label-bg {
		fill: rgba(239, 68, 68, 0.9);
	}

	.label-text {
		fill: #fff;
		font-size: 11px;
		font-weight: 500;
	}

	.label-icon {
		fill: #fff;
		font-size: 12px;
	}

	.actions {
		margin-top: 1rem;
	}

	.check-btn {
		width: 100%;
		padding: 0.75rem;
		background: var(--module-color);
		border: none;
		border-radius: 0.5rem;
		color: #fff;
		font-weight: 600;
		font-size: 1rem;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.check-btn:hover {
		transform: scale(1.02);
	}

	.result {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.score {
		font-weight: 600;
		color: #22c55e;
	}

	.reset-btn {
		padding: 0.5rem 1rem;
		background: rgba(255, 255, 255, 0.1);
		border: none;
		border-radius: 0.5rem;
		color: #fff;
		cursor: pointer;
	}

	.explanation {
		margin-top: 1rem;
		font-size: 0.875rem;
		color: rgba(255, 255, 255, 0.7);
		line-height: 1.5;
	}
</style>
