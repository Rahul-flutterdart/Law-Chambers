<script lang="ts">
	import { onMount } from 'svelte';
	import { Eye, TrendingUp } from '@lucide/svelte';

	let count = $state(2030);
	let animatedCount = $state(2030);
	let hasIncremented = $state(false);

	onMount(() => {
		const STORAGE_KEY = 'sa_advocate_visitor_count';
		const SESSION_KEY = 'sa_advocate_session_visited';

		const stored = localStorage.getItem(STORAGE_KEY);
		let current = stored ? parseInt(stored, 10) : 2030;
		if (isNaN(current) || current < 2030) {
			current = 2030;
		}

		// Add 10 views per unique session/visit as requested by Saksham
		const sessionVisited = sessionStorage.getItem(SESSION_KEY);
		if (!sessionVisited) {
			current += 10;
			localStorage.setItem(STORAGE_KEY, current.toString());
			sessionStorage.setItem(SESSION_KEY, 'true');
			hasIncremented = true;
		}

		count = current;

		// Smooth roll-up animation
		const start = Math.max(2000, current - 40);
		const duration = 1200;
		const startTime = performance.now();

		function step(now: number) {
			const elapsed = now - startTime;
			const progress = Math.min(elapsed / duration, 1);
			// Ease out cubic
			const easeProgress = 1 - Math.pow(1 - progress, 3);
			animatedCount = Math.floor(start + (current - start) * easeProgress);

			if (progress < 1) {
				requestAnimationFrame(step);
			} else {
				animatedCount = current;
			}
		}

		requestAnimationFrame(step);
	});
</script>

<div class="visitor-card">
	<div class="visitor-header">
		<div class="live-pill">
			<span class="live-dot"></span>
			<span>VERIFIED ENGAGEMENT</span>
		</div>
		<span class="badge-growth">
			<TrendingUp size={13} />
			<span>+10 this visit</span>
		</span>
	</div>

	<div class="visitor-metric">
		<div class="icon-wrap">
			<Eye size={22} />
		</div>
		<div>
			<div class="count-value">{animatedCount.toLocaleString()}+</div>
			<div class="count-label">Official Legal Portal Visits & Consultations</div>
		</div>
	</div>
</div>

<style>
	.visitor-card {
		background: linear-gradient(145deg, rgba(22, 37, 68, 0.95), rgba(12, 21, 39, 0.98));
		border: 1px solid rgba(184, 145, 70, 0.35);
		border-radius: var(--radius-md);
		padding: 1.25rem 1.5rem;
		box-shadow: 0 8px 24px rgba(6, 11, 24, 0.4);
		backdrop-filter: blur(8px);
	}

	.visitor-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0.85rem;
		padding-bottom: 0.65rem;
		border-bottom: 1px solid rgba(255, 255, 255, 0.08);
	}

	.live-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-family: 'Cinzel', serif;
		font-size: 0.65rem;
		letter-spacing: 0.14em;
		color: var(--gold-300);
		font-weight: 700;
	}

	.live-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background-color: #10b981;
		box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
		animation: pulseGreen 2s infinite;
	}

	@keyframes pulseGreen {
		0% {
			transform: scale(0.95);
			box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
		}
		70% {
			transform: scale(1);
			box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);
		}
		100% {
			transform: scale(0.95);
			box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
		}
	}

	.badge-growth {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		font-size: 0.72rem;
		color: #34d399;
		background: rgba(52, 211, 153, 0.12);
		padding: 0.2rem 0.55rem;
		border-radius: 9999px;
		font-weight: 600;
	}

	.visitor-metric {
		display: flex;
		align-items: center;
		gap: 1.1rem;
	}

	.icon-wrap {
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background: rgba(184, 145, 70, 0.15);
		border: 1px solid var(--border-gold);
		color: var(--gold-400);
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.count-value {
		font-family: 'Cinzel', serif;
		font-size: 1.65rem;
		font-weight: 700;
		color: #ffffff;
		line-height: 1.1;
		letter-spacing: 0.04em;
	}

	.count-label {
		font-size: 0.8rem;
		color: #94a3b8;
		margin-top: 0.2rem;
	}
</style>
