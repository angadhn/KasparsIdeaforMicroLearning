import type { Module } from './types';
import { introductionModule } from './modules/01-introduction';

// Module metadata for the home screen
export const moduleMetadata: Omit<Module, 'cards'>[] = [
	{
		id: 'introduction',
		number: 1,
		title: 'Introduction to Robotics',
		description: 'What is a robot? History, applications, and core components',
		icon: '🤖',
		color: '#6366f1',
		estimatedMinutes: 15,
	},
	{
		id: 'coord-transforms',
		number: 2,
		title: 'Coordinate Transforms',
		description: 'Position, orientation, rotation matrices, homogeneous transforms',
		icon: '📐',
		color: '#8b5cf6',
		estimatedMinutes: 25,
	},
	{
		id: 'forward-kinematics',
		number: 3,
		title: 'Forward Kinematics',
		description: 'From joint angles to end-effector position',
		icon: '🦾',
		color: '#ec4899',
		estimatedMinutes: 30,
	},
	{
		id: 'dh-parameters',
		number: 4,
		title: 'DH Parameters',
		description: 'Denavit-Hartenberg convention for systematic FK',
		icon: '📊',
		color: '#f43f5e',
		estimatedMinutes: 35,
	},
	{
		id: 'inverse-kinematics',
		number: 5,
		title: 'Inverse Kinematics',
		description: 'From desired position to joint angles',
		icon: '🎯',
		color: '#f97316',
		estimatedMinutes: 35,
	},
	{
		id: 'jacobians',
		number: 6,
		title: 'Velocity & Jacobians',
		description: 'Relating joint velocities to end-effector velocities',
		icon: '⚡',
		color: '#eab308',
		estimatedMinutes: 30,
	},
	{
		id: 'dynamics',
		number: 7,
		title: 'Robot Dynamics',
		description: 'Forces, torques, and equations of motion',
		icon: '💪',
		color: '#84cc16',
		estimatedMinutes: 35,
	},
	{
		id: 'trajectory',
		number: 8,
		title: 'Trajectory Planning',
		description: 'Path planning, interpolation, and motion profiles',
		icon: '🛤️',
		color: '#22c55e',
		estimatedMinutes: 25,
	},
	{
		id: 'sensors',
		number: 9,
		title: 'Sensors',
		description: 'Encoders, force sensors, vision, and perception',
		icon: '👁️',
		color: '#14b8a6',
		estimatedMinutes: 20,
	},
	{
		id: 'actuators',
		number: 10,
		title: 'Actuators',
		description: 'Motors, drives, and mechanical transmission',
		icon: '⚙️',
		color: '#06b6d4',
		estimatedMinutes: 20,
	},
	{
		id: 'control',
		number: 11,
		title: 'Robot Control',
		description: 'PID, trajectory tracking, and control architectures',
		icon: '🎮',
		color: '#3b82f6',
		estimatedMinutes: 30,
	},
];

// Full modules with cards (loaded lazily)
export const modules: Record<string, Module> = {
	introduction: introductionModule,
};

// Get module by ID
export function getModule(id: string): Module | undefined {
	return modules[id];
}

// Get module metadata by ID
export function getModuleMetadata(id: string): Omit<Module, 'cards'> | undefined {
	return moduleMetadata.find((m) => m.id === id);
}

// Calculate total estimated time
export function getTotalEstimatedMinutes(): number {
	return moduleMetadata.reduce((acc, m) => acc + m.estimatedMinutes, 0);
}
