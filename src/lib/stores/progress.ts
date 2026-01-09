import { writable, derived, get } from 'svelte/store';
import type { UserProgress, QuizAttempt } from '$lib/data/types';
import { browser } from '$app/environment';

const STORAGE_KEY = 'robotics-cafe-progress';

// Default progress state
const defaultProgress: UserProgress = {
	completedCards: [],
	moduleProgress: {},
	quizScores: {},
	achievements: [],
	streak: 0,
	lastVisit: new Date().toISOString(),
	totalTimeSpent: 0,
	currentStreak: 0,
	longestStreak: 0,
};

// Load from localStorage
function loadProgress(): UserProgress {
	if (!browser) return defaultProgress;

	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored) {
			const parsed = JSON.parse(stored);
			// Update streak based on last visit
			const lastVisit = new Date(parsed.lastVisit);
			const today = new Date();
			const daysDiff = Math.floor((today.getTime() - lastVisit.getTime()) / (1000 * 60 * 60 * 24));

			if (daysDiff > 1) {
				// Streak broken
				parsed.currentStreak = 0;
			} else if (daysDiff === 1) {
				// Continue streak
				parsed.currentStreak = (parsed.currentStreak || 0) + 1;
				parsed.longestStreak = Math.max(parsed.longestStreak || 0, parsed.currentStreak);
			}

			parsed.lastVisit = today.toISOString();
			return { ...defaultProgress, ...parsed };
		}
	} catch (e) {
		console.error('Failed to load progress:', e);
	}
	return defaultProgress;
}

// Save to localStorage
function saveProgress(progress: UserProgress) {
	if (!browser) return;

	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
	} catch (e) {
		console.error('Failed to save progress:', e);
	}
}

// Create the writable store
function createProgressStore() {
	const { subscribe, set, update } = writable<UserProgress>(loadProgress());

	// Auto-save on changes
	subscribe((value) => {
		saveProgress(value);
	});

	return {
		subscribe,

		// Mark a card as completed
		completeCard: (cardId: string) => {
			update((p) => {
				if (!p.completedCards.includes(cardId)) {
					return {
						...p,
						completedCards: [...p.completedCards, cardId],
					};
				}
				return p;
			});
		},

		// Update module progress percentage
		setModuleProgress: (moduleId: string, percentage: number) => {
			update((p) => ({
				...p,
				moduleProgress: {
					...p.moduleProgress,
					[moduleId]: Math.min(100, Math.max(0, percentage)),
				},
			}));
		},

		// Record a quiz attempt
		recordQuizAttempt: (cardId: string, correct: boolean) => {
			update((p) => {
				const existing = p.quizScores[cardId] || [];
				const attempt: QuizAttempt = {
					cardId,
					correct,
					timestamp: new Date(),
					attempts: existing.length + 1,
				};
				return {
					...p,
					quizScores: {
						...p.quizScores,
						[cardId]: [...existing, attempt],
					},
				};
			});
		},

		// Add an achievement
		unlockAchievement: (achievementId: string) => {
			update((p) => {
				if (!p.achievements.includes(achievementId)) {
					return {
						...p,
						achievements: [...p.achievements, achievementId],
					};
				}
				return p;
			});
		},

		// Add time spent
		addTimeSpent: (seconds: number) => {
			update((p) => ({
				...p,
				totalTimeSpent: p.totalTimeSpent + seconds,
			}));
		},

		// Reset all progress
		reset: () => {
			set(defaultProgress);
		},

		// Check if card is completed
		isCardCompleted: (cardId: string): boolean => {
			const p = get({ subscribe });
			return p.completedCards.includes(cardId);
		},

		// Get module completion percentage
		getModuleProgress: (moduleId: string): number => {
			const p = get({ subscribe });
			return p.moduleProgress[moduleId] || 0;
		},
	};
}

export const progress = createProgressStore();

// Derived stores for computed values
export const totalCardsCompleted = derived(progress, ($p) => $p.completedCards.length);

export const totalAchievements = derived(progress, ($p) => $p.achievements.length);

export const currentStreak = derived(progress, ($p) => $p.currentStreak);

export const formattedTimeSpent = derived(progress, ($p) => {
	const hours = Math.floor($p.totalTimeSpent / 3600);
	const minutes = Math.floor(($p.totalTimeSpent % 3600) / 60);
	if (hours > 0) {
		return `${hours}h ${minutes}m`;
	}
	return `${minutes}m`;
});
