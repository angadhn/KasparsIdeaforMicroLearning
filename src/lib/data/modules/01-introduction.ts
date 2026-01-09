import type { Module } from '../types';

export const introductionModule: Module = {
	id: 'introduction',
	number: 1,
	title: 'Introduction to Robotics',
	description: 'What is a robot? History, applications, and core components',
	icon: '🤖',
	color: '#6366f1',
	estimatedMinutes: 20,
	cards: [
		// Card 1: Hook
		{
			id: 'intro-hook',
			type: 'lesson',
			estimatedSeconds: 60,
			content: {
				title: 'What Makes a Robot... a Robot?',
				subtitle: 'More than just metal and motors',
				body: `Is a washing machine a robot? What about a self-driving car? A factory arm?

The answer might surprise you. Robotics sits at the intersection of **mechanical engineering**, **electronics**, and **computer science**.

By the end of this module, you'll know exactly what separates a robot from a regular machine.`,
			},
		},

		// Card 2: VIDEO - Introduction to Robotics
		{
			id: 'intro-video',
			type: 'video',
			estimatedSeconds: 180,
			content: {
				title: 'What is Robotics?',
				subtitle: 'A 3-minute introduction',
				video: {
					url: 'https://www.youtube.com/watch?v=3XkL0qQ21Oo',
					duration: '3:12',
				},
				body: `This video from MIT gives a great overview of what robotics is all about and why it matters.`,
			},
		},

		// Card 3: Definition
		{
			id: 'intro-definition',
			type: 'lesson',
			estimatedSeconds: 90,
			content: {
				title: 'The Three Pillars of Robotics',
				body: `A robot is a machine that can:

**1. SENSE** - Perceive its environment
   Cameras, touch sensors, encoders

**2. THINK** - Process information
   Control algorithms, AI, decision making

**3. ACT** - Affect the physical world
   Motors, grippers, wheels

This **Sense-Think-Act** loop is what defines robotics.`,
			},
		},

		// Card 4: Quick Quiz
		{
			id: 'intro-quiz-1',
			type: 'quiz-mcq',
			estimatedSeconds: 45,
			content: {
				title: 'Quick Check',
				quiz: {
					question: 'Which of these is NOT one of the three pillars of robotics?',
					type: 'mcq',
					options: [
						{ id: 'a', text: 'Sense', isCorrect: false, feedback: 'Sensing is essential for perceiving the environment.' },
						{ id: 'b', text: 'Think', isCorrect: false, feedback: 'Thinking (processing) is how robots make decisions.' },
						{ id: 'c', text: 'Act', isCorrect: false, feedback: 'Acting is how robots affect the physical world.' },
						{ id: 'd', text: 'Dream', isCorrect: true, feedback: 'Correct! Robots sense, think, and act - but dreaming is not part of the robotics loop (yet!).' },
					],
					explanation: 'The three pillars are Sense, Think, and Act - the fundamental loop that defines robotic systems.',
				},
			},
		},

		// Card 5: Types of Robots
		{
			id: 'intro-types',
			type: 'lesson',
			estimatedSeconds: 90,
			content: {
				title: 'Robot Families',
				body: `**Industrial Manipulators**
Fixed-base arms for manufacturing
→ Welding, painting, assembly

**Mobile Robots**
Wheeled, legged, or flying
→ Warehouses, delivery, exploration

**Humanoids**
Human-shaped for human environments
→ Research, service, entertainment

**Collaborative Robots (Cobots)**
Designed to work alongside humans
→ Safe, flexible, easy to program`,
			},
		},

		// Card 6: LABEL DIAGRAM QUIZ - Robot Arm Parts
		{
			id: 'intro-quiz-label',
			type: 'quiz-label',
			estimatedSeconds: 120,
			content: {
				title: 'Label the Robot Arm',
				quiz: {
					question: 'Drag each label to the correct part of the robot arm.',
					type: 'label',
					labels: [
						{ id: 'base', text: 'Base', targetX: 150, targetY: 220, tolerance: 30 },
						{ id: 'joint1', text: 'Joint 1', targetX: 150, targetY: 190, tolerance: 25 },
						{ id: 'link1', text: 'Link 1', targetX: 150, targetY: 155, tolerance: 30 },
						{ id: 'joint2', text: 'Joint 2', targetX: 150, targetY: 120, tolerance: 25 },
						{ id: 'gripper', text: 'Gripper', targetX: 220, targetY: 95, tolerance: 30 },
					],
					explanation: 'A robot arm consists of a base, joints (which rotate), links (rigid segments), and an end-effector like a gripper.',
				},
			},
		},

		// Card 7: Degrees of Freedom
		{
			id: 'intro-dof',
			type: 'lesson',
			estimatedSeconds: 90,
			content: {
				title: 'Degrees of Freedom',
				subtitle: 'How many ways can your robot move?',
				body: `**Degrees of Freedom (DOF)** = number of independent motions

Your arm has **7 DOF**:
- 3 at shoulder
- 1 at elbow
- 3 at wrist

Industrial robots typically have **6 DOF** - enough to position and orient an object anywhere in 3D space.

More DOF = more flexibility, but also more complexity!`,
			},
		},

		// Card 8: CALCULATION QUIZ - Simple DOF calculation
		{
			id: 'intro-quiz-calc',
			type: 'quiz-calc',
			estimatedSeconds: 180,
			content: {
				title: 'Calculate: Workspace Reach',
				quiz: {
					question: 'Calculate the maximum reach of a 2-link robot arm',
					type: 'calculation',
					calculation: {
						problem: 'A robot arm has two links: L₁ = 0.5m and L₂ = 0.3m. What is the maximum distance the end-effector can reach from the base?',
						variables: { L1: 0.5, L2: 0.3 },
						steps: [
							{
								instruction: 'When is the arm fully extended? (Enter the angle between links in degrees)',
								expectedAnswer: '0',
								hint: 'The arm reaches furthest when both links point in the same direction',
								explanation: 'When the angle between links is 0°, they form a straight line.',
							},
							{
								instruction: 'What is L₁ + L₂? (in meters)',
								expectedAnswer: '0.8',
								hint: 'Simply add the two link lengths',
								explanation: '0.5m + 0.3m = 0.8m',
							},
						],
						finalAnswer: '0.8 meters',
					},
					explanation: 'The maximum reach of a serial robot arm is the sum of all link lengths, achieved when all joints are aligned.',
				},
			},
		},

		// Card 9: Interactive - DOF Explorer
		{
			id: 'intro-dof-interactive',
			type: 'interactive',
			estimatedSeconds: 120,
			content: {
				title: 'Try It: Move the Robot',
				subtitle: 'Use the sliders to control each joint',
				interactive: {
					type: 'robot-arm-2d',
					config: {
						joints: 2,
						showAngles: true,
						showCoordinates: true,
						interactive: true,
					},
				},
			},
		},

		// Card 10: Math intro - position equation
		{
			id: 'intro-equation',
			type: 'equation',
			estimatedSeconds: 90,
			content: {
				title: 'Position Mathematics',
				subtitle: 'How we describe where the robot is',
				body: `For a simple 2-link robot arm, we can calculate the end-effector position using trigonometry:`,
				equation: `\\begin{aligned}
x &= L_1 \\cos(\\theta_1) + L_2 \\cos(\\theta_1 + \\theta_2) \\\\
y &= L_1 \\sin(\\theta_1) + L_2 \\sin(\\theta_1 + \\theta_2)
\\end{aligned}`,
			},
		},

		// Card 11: RESOURCES - External links
		{
			id: 'intro-resources',
			type: 'resources',
			estimatedSeconds: 60,
			content: {
				title: 'Explore Further',
				subtitle: 'Curated resources for deeper learning',
				body: `Want to dive deeper? Here are some excellent resources:`,
				resources: [
					{
						title: 'Introduction to Robotics (Stanford)',
						url: 'https://see.stanford.edu/Course/CS223A',
						type: 'course',
						source: 'Stanford Engineering',
						description: 'Full lecture videos from the classic Stanford robotics course',
					},
					{
						title: 'Modern Robotics Textbook (Free)',
						url: 'http://hades.mech.northwestern.edu/index.php/Modern_Robotics',
						type: 'book',
						source: 'Northwestern University',
						description: 'Free online textbook with videos and exercises',
					},
					{
						title: 'ROS (Robot Operating System)',
						url: 'https://www.ros.org/',
						type: 'tool',
						source: 'Open Robotics',
						description: 'The most popular framework for robot software development',
					},
					{
						title: 'Robotics History Timeline',
						url: 'https://en.wikipedia.org/wiki/History_of_robots',
						type: 'article',
						source: 'Wikipedia',
						description: 'Comprehensive history from ancient automata to modern robots',
					},
				],
			},
		},

		// Card 12: What You'll Learn
		{
			id: 'intro-roadmap',
			type: 'lesson',
			estimatedSeconds: 90,
			content: {
				title: 'Your Robotics Journey',
				subtitle: "What's coming next",
				body: `In this course, you'll master:

**Kinematics** - Where is the robot pointing?
**Dynamics** - What forces are involved?
**Control** - How do we make it move precisely?
**Sensors** - How does it perceive the world?

Each module builds on the last. By the end, you'll understand how to model, analyze, and control robotic systems.

Let's start with **coordinate transforms** - the mathematical foundation of robotics!`,
			},
		},

		// Card 13: Milestone
		{
			id: 'intro-complete',
			type: 'milestone',
			estimatedSeconds: 30,
			content: {
				title: 'Module Complete!',
				subtitle: "You've taken your first step into robotics",
				body: `**You learned:**

✓ The Sense-Think-Act loop
✓ Types of robots and their applications
✓ Robot anatomy: links, joints, actuators
✓ Degrees of freedom and workspace
✓ Basic position equations

**Next up:** Coordinate Transforms - the mathematical foundation that makes everything else possible.`,
			},
			metadata: {
				celebrationType: 'confetti',
				xpAwarded: 150,
				achievement: 'first-module',
			},
		},
	],
};
