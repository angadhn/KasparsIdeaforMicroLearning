// Card Types
export type CardType =
	| 'lesson'
	| 'diagram'
	| 'animation'
	| 'interactive'
	| 'equation'
	| 'video'
	| 'resources'
	| 'quiz-mcq'
	| 'quiz-label'
	| 'quiz-calc'
	| 'quiz-match'
	| 'milestone';

// Video configuration
export interface VideoConfig {
	url: string;
	startTime?: number;
	duration?: string;
}

// Resource link configuration
export interface ResourceItem {
	title: string;
	url: string;
	type: 'article' | 'video' | 'paper' | 'book' | 'tool' | 'course';
	source?: string;
	description?: string;
}

// Quiz Option for Multiple Choice
export interface MCQOption {
	id: string;
	text: string;
	isCorrect: boolean;
	feedback?: string;
}

// Label for diagram labeling quiz
export interface LabelItem {
	id: string;
	text: string;
	targetX: number;
	targetY: number;
	tolerance: number;
}

// Calculation step for step-by-step problems
export interface CalculationStep {
	instruction: string;
	expectedAnswer: string | number;
	hint: string;
	explanation: string;
	tolerance?: number;
}

// Calculation quiz config
export interface CalculationConfig {
	problem: string;
	variables?: Record<string, number>;
	steps: CalculationStep[];
	finalAnswer: string | number;
	tolerance?: number;
}

// Match pairs config
export interface MatchPair {
	id: string;
	left: string;
	right: string;
}

// Quiz configuration
export interface QuizConfig {
	question: string;
	type: 'mcq' | 'label' | 'calculation' | 'match';
	options?: MCQOption[];
	labels?: LabelItem[];
	calculation?: CalculationConfig;
	matches?: MatchPair[];
	explanation: string;
	hint?: string;
	diagramSrc?: string;
}

// Diagram configuration
export interface DiagramConfig {
	type: string;
	src?: string;
	svgContent?: string;
	annotations?: Array<{
		x: number;
		y: number;
		text: string;
		color?: string;
	}>;
}

// Interactive element configuration
export interface InteractiveConfig {
	type: 'robot-arm-2d' | 'robot-arm-3d' | 'dh-params' | 'coord-frame' | 'trajectory' | 'control-sim';
	config: Record<string, unknown>;
}

// Animation configuration
export interface AnimationConfig {
	type: string;
	duration?: number;
	autoPlay?: boolean;
	loop?: boolean;
	config?: Record<string, unknown>;
}

// Card metadata
export interface CardMetadata {
	celebrationType?: 'confetti' | 'fireworks' | 'stars';
	xpAwarded?: number;
	achievement?: string;
}

// Card content
export interface CardContent {
	title: string;
	subtitle?: string;
	body?: string;
	equation?: string;
	image?: string;
	diagram?: DiagramConfig;
	interactive?: InteractiveConfig;
	quiz?: QuizConfig;
	animation?: AnimationConfig;
	video?: VideoConfig;
	resources?: ResourceItem[];
}

// Main Card interface
export interface Card {
	id: string;
	type: CardType;
	estimatedSeconds: number;
	content: CardContent;
	metadata?: CardMetadata;
}

// Module interface
export interface Module {
	id: string;
	number: number;
	title: string;
	description: string;
	icon: string;
	color: string;
	estimatedMinutes: number;
	cards: Card[];
	prerequisites?: string[];
}

// Quiz attempt tracking
export interface QuizAttempt {
	cardId: string;
	correct: boolean;
	timestamp: Date;
	attempts: number;
}

// User progress
export interface UserProgress {
	completedCards: string[];
	moduleProgress: Record<string, number>;
	quizScores: Record<string, QuizAttempt[]>;
	achievements: string[];
	streak: number;
	lastVisit: string;
	totalTimeSpent: number;
	currentStreak: number;
	longestStreak: number;
}

// Achievement definition
export interface Achievement {
	id: string;
	title: string;
	description: string;
	icon: string;
	condition: string;
	xpReward: number;
	rarity: 'common' | 'rare' | 'epic' | 'legendary';
}
