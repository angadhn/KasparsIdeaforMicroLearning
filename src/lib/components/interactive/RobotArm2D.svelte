<script lang="ts">
	import { spring } from 'svelte/motion';

	export let joints = 2;
	export let linkLengths = [100, 80];
	export let showAngles = true;
	export let showCoordinates = true;
	export let interactive = true;
	export let moduleColor = '#6366f1';

	// Joint angles with spring physics
	const theta1 = spring(45, { stiffness: 0.1, damping: 0.5 });
	const theta2 = spring(30, { stiffness: 0.1, damping: 0.5 });

	// Computed positions
	$: joint1 = { x: 0, y: 0 };
	$: joint2 = {
		x: linkLengths[0] * Math.cos(($theta1 * Math.PI) / 180),
		y: linkLengths[0] * Math.sin(($theta1 * Math.PI) / 180),
	};
	$: endEffector = {
		x: joint2.x + linkLengths[1] * Math.cos((($theta1 + $theta2) * Math.PI) / 180),
		y: joint2.y + linkLengths[1] * Math.sin((($theta1 + $theta2) * Math.PI) / 180),
	};

	// Colors for links
	const linkColors = ['#8b5cf6', '#22c55e'];
	const jointColor = '#ec4899';

	// Handle slider changes
	function updateTheta1(e: Event) {
		const target = e.target as HTMLInputElement;
		theta1.set(parseFloat(target.value));
	}

	function updateTheta2(e: Event) {
		const target = e.target as HTMLInputElement;
		theta2.set(parseFloat(target.value));
	}

	// Format angle for display
	function formatAngle(angle: number): string {
		return angle.toFixed(1) + '°';
	}

	// Format coordinate for display
	function formatCoord(value: number): string {
		return value.toFixed(1);
	}
</script>

<div class="robot-arm-container" style="--module-color: {moduleColor};">
	<svg viewBox="-50 -200 350 250" class="robot-svg">
		<!-- Grid -->
		<defs>
			<pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
				<path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="0.5" />
			</pattern>
		</defs>
		<rect x="-50" y="-200" width="350" height="250" fill="url(#grid)" />

		<!-- Origin axes -->
		<line x1="-30" y1="0" x2="250" y2="0" stroke="rgba(255,255,255,0.2)" stroke-width="1" />
		<line x1="0" y1="30" x2="0" y2="-180" stroke="rgba(255,255,255,0.2)" stroke-width="1" />
		<text x="255" y="5" fill="rgba(255,255,255,0.4)" font-size="12">x</text>
		<text x="5" y="-185" fill="rgba(255,255,255,0.4)" font-size="12">y</text>

		<!-- Base -->
		<rect x="-20" y="-5" width="40" height="15" rx="3" fill="#4a5568" />
		<rect x="-15" y="-10" width="30" height="8" rx="2" fill={moduleColor} />

		<!-- Link 1 -->
		<line
			x1={joint1.x}
			y1={-joint1.y}
			x2={joint2.x}
			y2={-joint2.y}
			stroke={linkColors[0]}
			stroke-width="14"
			stroke-linecap="round"
			class="robot-link"
		/>

		<!-- Joint 1 -->
		<circle cx={joint1.x} cy={-joint1.y} r="10" fill={jointColor} class="robot-joint" />
		<circle cx={joint1.x} cy={-joint1.y} r="4" fill="#1a1a24" />

		<!-- Link 2 -->
		{#if joints >= 2}
			<line
				x1={joint2.x}
				y1={-joint2.y}
				x2={endEffector.x}
				y2={-endEffector.y}
				stroke={linkColors[1]}
				stroke-width="10"
				stroke-linecap="round"
				class="robot-link"
			/>

			<!-- Joint 2 -->
			<circle cx={joint2.x} cy={-joint2.y} r="8" fill={jointColor} class="robot-joint" />
			<circle cx={joint2.x} cy={-joint2.y} r="3" fill="#1a1a24" />
		{/if}

		<!-- End Effector -->
		<g transform="translate({endEffector.x}, {-endEffector.y})">
			<circle r="12" fill="#3b82f6" class="end-effector" />
			<circle r="5" fill="#1a1a24" />
		</g>

		<!-- Angle arcs -->
		{#if showAngles}
			<!-- Theta1 arc -->
			<path
				d="M 30 0 A 30 30 0 0 0 {30 * Math.cos(($theta1 * Math.PI) / 180)} {-30 *
					Math.sin(($theta1 * Math.PI) / 180)}"
				fill="none"
				stroke={linkColors[0]}
				stroke-width="2"
				stroke-dasharray="4,2"
			/>
			<text
				x={40 * Math.cos((($theta1 / 2) * Math.PI) / 180)}
				y={-40 * Math.sin((($theta1 / 2) * Math.PI) / 180)}
				fill={linkColors[0]}
				font-size="11"
				font-weight="500"
			>
				θ₁
			</text>

			<!-- Theta2 arc (at joint2) -->
			{#if joints >= 2}
				<g transform="translate({joint2.x}, {-joint2.y})">
					<path
						d="M {20 * Math.cos(($theta1 * Math.PI) / 180)} {-20 *
							Math.sin(($theta1 * Math.PI) / 180)} A 20 20 0 0 0 {20 *
							Math.cos((($theta1 + $theta2) * Math.PI) / 180)} {-20 *
							Math.sin((($theta1 + $theta2) * Math.PI) / 180)}"
						fill="none"
						stroke={linkColors[1]}
						stroke-width="2"
						stroke-dasharray="4,2"
					/>
				</g>
			{/if}
		{/if}

		<!-- Coordinate display -->
		{#if showCoordinates}
			<g class="coord-display">
				<rect
					x={endEffector.x + 18}
					y={-endEffector.y - 12}
					width="85"
					height="24"
					rx="4"
					fill="rgba(0,0,0,0.6)"
				/>
				<text x={endEffector.x + 25} y={-endEffector.y + 4} fill="#fff" font-size="11" font-family="monospace">
					({formatCoord(endEffector.x)}, {formatCoord(endEffector.y)})
				</text>
			</g>
		{/if}
	</svg>

	<!-- Controls -->
	{#if interactive}
		<div class="controls">
			<div class="control-group">
				<label>
					<span class="label-text" style="color: {linkColors[0]}">θ₁</span>
					<span class="label-value">{formatAngle($theta1)}</span>
				</label>
				<input
					type="range"
					min="-180"
					max="180"
					value={$theta1}
					on:input={updateTheta1}
					style="--slider-color: {linkColors[0]}"
				/>
			</div>

			{#if joints >= 2}
				<div class="control-group">
					<label>
						<span class="label-text" style="color: {linkColors[1]}">θ₂</span>
						<span class="label-value">{formatAngle($theta2)}</span>
					</label>
					<input
						type="range"
						min="-180"
						max="180"
						value={$theta2}
						on:input={updateTheta2}
						style="--slider-color: {linkColors[1]}"
					/>
				</div>
			{/if}
		</div>
	{/if}
</div>

<style>
	.robot-arm-container {
		display: flex;
		flex-direction: column;
		width: 100%;
		height: 100%;
	}

	.robot-svg {
		flex: 1;
		width: 100%;
		min-height: 200px;
	}

	.robot-link {
		transition: stroke 0.3s ease;
	}

	.robot-joint {
		transition: r 0.2s ease;
		cursor: pointer;
	}

	.robot-joint:hover {
		r: 12;
	}

	.end-effector {
		filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.5));
	}

	.coord-display {
		opacity: 0;
		animation: fadeIn 0.3s ease forwards 0.5s;
	}

	@keyframes fadeIn {
		to {
			opacity: 1;
		}
	}

	.controls {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: 1rem;
		background: rgba(0, 0, 0, 0.3);
		border-radius: 0.75rem;
		margin-top: 1rem;
	}

	.control-group {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.control-group label {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.label-text {
		font-weight: 600;
		font-size: 0.9rem;
	}

	.label-value {
		font-family: 'JetBrains Mono', monospace;
		font-size: 0.875rem;
		color: rgba(255, 255, 255, 0.7);
	}

	input[type='range'] {
		-webkit-appearance: none;
		width: 100%;
		height: 6px;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 3px;
		outline: none;
	}

	input[type='range']::-webkit-slider-thumb {
		-webkit-appearance: none;
		width: 20px;
		height: 20px;
		background: var(--slider-color, var(--module-color));
		border-radius: 50%;
		cursor: pointer;
		transition: transform 0.2s ease;
	}

	input[type='range']::-webkit-slider-thumb:hover {
		transform: scale(1.2);
	}

	input[type='range']::-moz-range-thumb {
		width: 20px;
		height: 20px;
		background: var(--slider-color, var(--module-color));
		border-radius: 50%;
		cursor: pointer;
		border: none;
	}
</style>
