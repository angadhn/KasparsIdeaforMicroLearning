import { writable, derived } from 'svelte/store';
import type { Module, Card } from '$lib/data/types';

interface CurrentLessonState {
	module: Module | null;
	currentCardIndex: number;
	isTransitioning: boolean;
	direction: 'up' | 'down' | null;
}

const defaultState: CurrentLessonState = {
	module: null,
	currentCardIndex: 0,
	isTransitioning: false,
	direction: null,
};

function createCurrentLessonStore() {
	const { subscribe, set, update } = writable<CurrentLessonState>(defaultState);

	return {
		subscribe,

		// Set the current module
		setModule: (module: Module, startIndex = 0) => {
			set({
				module,
				currentCardIndex: Math.max(0, Math.min(startIndex, module.cards.length - 1)),
				isTransitioning: false,
				direction: null,
			});
		},

		// Go to next card
		nextCard: () => {
			update((state) => {
				if (!state.module) return state;
				const maxIndex = state.module.cards.length - 1;
				if (state.currentCardIndex >= maxIndex) return state;

				return {
					...state,
					currentCardIndex: state.currentCardIndex + 1,
					isTransitioning: true,
					direction: 'up',
				};
			});
		},

		// Go to previous card
		previousCard: () => {
			update((state) => {
				if (!state.module) return state;
				if (state.currentCardIndex <= 0) return state;

				return {
					...state,
					currentCardIndex: state.currentCardIndex - 1,
					isTransitioning: true,
					direction: 'down',
				};
			});
		},

		// Go to specific card
		goToCard: (index: number) => {
			update((state) => {
				if (!state.module) return state;
				const clampedIndex = Math.max(0, Math.min(index, state.module.cards.length - 1));
				const direction = clampedIndex > state.currentCardIndex ? 'up' : 'down';

				return {
					...state,
					currentCardIndex: clampedIndex,
					isTransitioning: true,
					direction,
				};
			});
		},

		// Clear transitioning state
		finishTransition: () => {
			update((state) => ({
				...state,
				isTransitioning: false,
				direction: null,
			}));
		},

		// Reset
		reset: () => {
			set(defaultState);
		},
	};
}

export const currentLesson = createCurrentLessonStore();

// Derived stores
export const currentCard = derived(currentLesson, ($lesson): Card | null => {
	if (!$lesson.module) return null;
	return $lesson.module.cards[$lesson.currentCardIndex] || null;
});

export const totalCards = derived(currentLesson, ($lesson): number => {
	return $lesson.module?.cards.length || 0;
});

export const progressPercentage = derived(currentLesson, ($lesson): number => {
	if (!$lesson.module || $lesson.module.cards.length === 0) return 0;
	return Math.round((($lesson.currentCardIndex + 1) / $lesson.module.cards.length) * 100);
});

export const isFirstCard = derived(currentLesson, ($lesson): boolean => {
	return $lesson.currentCardIndex === 0;
});

export const isLastCard = derived(currentLesson, ($lesson): boolean => {
	if (!$lesson.module) return true;
	return $lesson.currentCardIndex >= $lesson.module.cards.length - 1;
});
