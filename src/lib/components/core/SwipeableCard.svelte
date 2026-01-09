<script lang="ts">
	import { createEventDispatcher, onMount } from 'svelte';
	import { spring } from 'svelte/motion';
	import type { Card } from '$lib/data/types';

	export let card: Card;
	export let isActive = true;
	export let moduleColor = '#6366f1';

	const dispatch = createEventDispatcher<{
		next: void;
		previous: void;
	}>();

	// Spring physics for smooth animation
	const coords = spring(
		{ y: 0 },
		{
			stiffness: 0.15,
			damping: 0.8,
		}
	);

	let startY = 0;
	let startTime = 0;
	let isDragging = false;
	let cardElement: HTMLDivElement;

	const SWIPE_THRESHOLD = 80;
	const VELOCITY_THRESHOLD = 0.3;

	function handleTouchStart(e: TouchEvent) {
		if (!isActive) return;
		isDragging = true;
		startY = e.touches[0].clientY;
		startTime = Date.now();
		coords.stiffness = 1; // Immediate response while dragging
		coords.damping = 1;
	}

	function handleTouchMove(e: TouchEvent) {
		if (!isDragging || !isActive) return;
		const currentY = e.touches[0].clientY;
		const deltaY = currentY - startY;

		// Add resistance at boundaries
		const resistance = deltaY > 0 ? 0.4 : 0.7;
		coords.set({ y: deltaY * resistance });
	}

	function handleTouchEnd(e: TouchEvent) {
		if (!isDragging || !isActive) return;
		isDragging = false;

		const endY = e.changedTouches[0].clientY;
		const deltaY = endY - startY;
		const deltaTime = Date.now() - startTime;
		const velocity = deltaY / deltaTime;

		coords.stiffness = 0.15;
		coords.damping = 0.8;

		if (deltaY < -SWIPE_THRESHOLD || velocity < -VELOCITY_THRESHOLD) {
			// Swipe up - next card
			dispatch('next');
		} else if (deltaY > SWIPE_THRESHOLD || velocity > VELOCITY_THRESHOLD) {
			// Swipe down - previous card
			dispatch('previous');
		}

		// Snap back
		coords.set({ y: 0 });
	}

	// Keyboard navigation
	function handleKeyDown(e: KeyboardEvent) {
		if (!isActive) return;

		if (e.key === 'ArrowDown' || e.key === ' ' || e.key === 'Enter') {
			e.preventDefault();
			dispatch('next');
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			dispatch('previous');
		}
	}

	onMount(() => {
		if (isActive && cardElement) {
			cardElement.focus();
		}
	});

	// Haptic feedback (if available)
	function hapticFeedback(type: 'light' | 'medium' | 'heavy' = 'light') {
		if ('vibrate' in navigator) {
			const patterns = {
				light: 10,
				medium: 20,
				heavy: 30,
			};
			navigator.vibrate(patterns[type]);
		}
	}
</script>

<div
	bind:this={cardElement}
	class="swipeable-card"
	class:active={isActive}
	style="transform: translateY({$coords.y}px); --module-color: {moduleColor};"
	on:touchstart={handleTouchStart}
	on:touchmove={handleTouchMove}
	on:touchend={handleTouchEnd}
	on:keydown={handleKeyDown}
	tabindex={isActive ? 0 : -1}
	role="article"
	aria-label={card.content.title}
>
	<div class="card-content">
		<slot />
	</div>

	{#if isActive}
		<div class="swipe-hint">
			<svg
				width="24"
				height="24"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
			>
				<path d="M12 19V5M5 12l7-7 7 7" />
			</svg>
			<span>Swipe up to continue</span>
		</div>
	{/if}
</div>

<style>
	.swipeable-card {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		background: linear-gradient(180deg, #1a1a24 0%, #12121a 100%);
		border-radius: 1.5rem;
		overflow: hidden;
		touch-action: pan-y;
		will-change: transform;
		outline: none;
		box-shadow:
			0 4px 6px -1px rgba(0, 0, 0, 0.3),
			0 2px 4px -2px rgba(0, 0, 0, 0.2),
			inset 0 1px 0 0 rgba(255, 255, 255, 0.05);
	}

	.swipeable-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 3px;
		background: var(--module-color, #6366f1);
		opacity: 0.8;
	}

	.swipeable-card:not(.active) {
		pointer-events: none;
		opacity: 0;
	}

	.swipeable-card:focus {
		box-shadow:
			0 0 0 2px var(--module-color, #6366f1),
			0 4px 6px -1px rgba(0, 0, 0, 0.3);
	}

	.card-content {
		flex: 1;
		overflow-y: auto;
		padding: 1.5rem;
		padding-bottom: 5rem;
		-webkit-overflow-scrolling: touch;
	}

	.swipe-hint {
		position: absolute;
		bottom: 1.5rem;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		color: rgba(255, 255, 255, 0.4);
		font-size: 0.75rem;
		animation: swipeHint 2s ease-in-out infinite;
	}

	@keyframes swipeHint {
		0%,
		100% {
			transform: translateX(-50%) translateY(0);
			opacity: 0.4;
		}
		50% {
			transform: translateX(-50%) translateY(-8px);
			opacity: 0.8;
		}
	}

	/* Desktop: hide swipe hint, show scroll indicator */
	@media (hover: hover) {
		.swipe-hint span {
			content: 'Press ↓ or Space to continue';
		}
	}
</style>
