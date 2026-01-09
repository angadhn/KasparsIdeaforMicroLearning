<script lang="ts">
	import { moduleMetadata, getTotalEstimatedMinutes } from '$lib/data/curriculum';
	import { progress, totalCardsCompleted, currentStreak, formattedTimeSpent } from '$lib/stores/progress';

	const totalMinutes = getTotalEstimatedMinutes();

	function getModuleProgress(moduleId: string): number {
		return $progress.moduleProgress[moduleId] || 0;
	}
</script>

<svelte:head>
	<title>RoboticsCafe - Learn Robotics</title>
</svelte:head>

<div class="home-page">
	<!-- Header -->
	<header class="header">
		<div class="logo">
			<span class="logo-icon">🤖</span>
			<div class="logo-text">
				<h1>RoboticsCafe</h1>
				<p>Introduction to Robotics</p>
			</div>
		</div>

		<div class="stats">
			<div class="stat">
				<span class="stat-value">{$totalCardsCompleted}</span>
				<span class="stat-label">Cards</span>
			</div>
			<div class="stat">
				<span class="stat-value">{$currentStreak}</span>
				<span class="stat-label">Streak</span>
			</div>
			<div class="stat">
				<span class="stat-value">{$formattedTimeSpent}</span>
				<span class="stat-label">Time</span>
			</div>
		</div>
	</header>

	<!-- Module Grid -->
	<main class="modules-container">
		<h2 class="section-title">Modules</h2>
		<p class="section-subtitle">{totalMinutes} minutes of bite-sized learning</p>

		<div class="modules-grid">
			{#each moduleMetadata as module}
				{@const moduleProgress = getModuleProgress(module.id)}
				{@const isLocked = module.number > 1 && getModuleProgress(moduleMetadata[module.number - 2].id) < 50}
				<a
					href={isLocked ? '#' : `/learn/${module.id}`}
					class="module-card"
					class:locked={isLocked}
					style="--module-color: {module.color};"
				>
					<div class="module-header">
						<span class="module-icon">{module.icon}</span>
						<span class="module-number">Module {module.number}</span>
					</div>

					<h3 class="module-title">{module.title}</h3>
					<p class="module-description">{module.description}</p>

					<div class="module-footer">
						<span class="module-time">{module.estimatedMinutes} min</span>

						{#if moduleProgress > 0}
							<div class="module-progress">
								<div class="progress-bar">
									<div class="progress-fill" style="width: {moduleProgress}%;" />
								</div>
								<span class="progress-text">{Math.round(moduleProgress)}%</span>
							</div>
						{/if}
					</div>

					{#if isLocked}
						<div class="lock-overlay">
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
								<path d="M7 11V7a5 5 0 0 1 10 0v4" />
							</svg>
							<span>Complete previous module</span>
						</div>
					{/if}
				</a>
			{/each}
		</div>
	</main>

	<!-- Footer -->
	<footer class="footer">
		<p>A QMUL Learning Resource</p>
		<p class="footer-course">EMS516U - Introduction to Robotics</p>
	</footer>
</div>

<style>
	.home-page {
		height: 100%;
		display: flex;
		flex-direction: column;
		padding: env(safe-area-inset-top, 1rem) 1rem env(safe-area-inset-bottom, 1rem);
		overflow-y: auto;
		-webkit-overflow-scrolling: touch;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		padding: 1rem 0;
		margin-bottom: 1rem;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.logo-icon {
		font-size: 2.5rem;
	}

	.logo-text h1 {
		font-size: 1.5rem;
		font-weight: 700;
		margin: 0;
		background: linear-gradient(135deg, #fff 0%, #6366f1 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.logo-text p {
		font-size: 0.75rem;
		color: rgba(255, 255, 255, 0.5);
		margin: 0;
	}

	.stats {
		display: flex;
		gap: 1rem;
	}

	.stat {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 0.5rem 0.75rem;
		background: rgba(255, 255, 255, 0.05);
		border-radius: 0.5rem;
	}

	.stat-value {
		font-size: 1.125rem;
		font-weight: 700;
		color: #fff;
	}

	.stat-label {
		font-size: 0.625rem;
		color: rgba(255, 255, 255, 0.5);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.modules-container {
		flex: 1;
	}

	.section-title {
		font-size: 1.25rem;
		font-weight: 600;
		margin: 0 0 0.25rem;
	}

	.section-subtitle {
		font-size: 0.875rem;
		color: rgba(255, 255, 255, 0.5);
		margin: 0 0 1.5rem;
	}

	.modules-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: 1rem;
	}

	.module-card {
		position: relative;
		display: flex;
		flex-direction: column;
		padding: 1.25rem;
		background: linear-gradient(135deg, #1a1a24 0%, #12121a 100%);
		border-radius: 1rem;
		text-decoration: none;
		color: inherit;
		transition: all 0.3s ease;
		overflow: hidden;
	}

	.module-card::before {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		padding: 1px;
		background: linear-gradient(135deg, var(--module-color), transparent 60%);
		-webkit-mask:
			linear-gradient(#fff 0 0) content-box,
			linear-gradient(#fff 0 0);
		-webkit-mask-composite: xor;
		mask-composite: exclude;
		pointer-events: none;
	}

	.module-card:hover:not(.locked) {
		transform: translateY(-4px);
		box-shadow: 0 10px 40px -10px var(--module-color);
	}

	.module-card.locked {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.module-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.75rem;
	}

	.module-icon {
		font-size: 2rem;
	}

	.module-number {
		font-size: 0.75rem;
		color: var(--module-color);
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.module-title {
		font-size: 1.125rem;
		font-weight: 600;
		margin: 0 0 0.5rem;
		color: #fff;
	}

	.module-description {
		font-size: 0.875rem;
		color: rgba(255, 255, 255, 0.6);
		margin: 0 0 1rem;
		flex: 1;
		line-height: 1.4;
	}

	.module-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.module-time {
		font-size: 0.75rem;
		color: rgba(255, 255, 255, 0.4);
	}

	.module-progress {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.progress-bar {
		width: 60px;
		height: 4px;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 2px;
		overflow: hidden;
	}

	.progress-fill {
		height: 100%;
		background: var(--module-color);
		border-radius: 2px;
		transition: width 0.5s ease;
	}

	.progress-text {
		font-size: 0.75rem;
		color: var(--module-color);
		font-weight: 500;
	}

	.lock-overlay {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 0.5rem;
		background: rgba(10, 10, 15, 0.8);
		color: rgba(255, 255, 255, 0.5);
	}

	.lock-overlay svg {
		width: 32px;
		height: 32px;
	}

	.lock-overlay span {
		font-size: 0.75rem;
	}

	.footer {
		text-align: center;
		padding: 2rem 0 1rem;
		color: rgba(255, 255, 255, 0.3);
		font-size: 0.75rem;
	}

	.footer p {
		margin: 0;
	}

	.footer-course {
		margin-top: 0.25rem !important;
		font-size: 0.625rem;
	}

	/* Mobile adjustments */
	@media (max-width: 640px) {
		.header {
			flex-direction: column;
			gap: 1rem;
		}

		.stats {
			width: 100%;
			justify-content: space-around;
		}

		.modules-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
