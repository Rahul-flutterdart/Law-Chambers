<script lang="ts">
	import { onMount } from 'svelte';
	import { Scale, CheckCircle2, ShieldAlert } from '@lucide/svelte';

	let isOpen = $state(false);

	onMount(() => {
		const agreed = localStorage.getItem('sa_bci_disclaimer_agreed');
		if (!agreed) {
			isOpen = true;
		}
	});

	function handleAgree() {
		localStorage.setItem('sa_bci_disclaimer_agreed', 'true');
		isOpen = false;
	}

	function handleDisagree() {
		window.location.href = 'https://www.google.com';
	}
</script>

{#if isOpen}
	<div class="disclaimer-backdrop">
		<div class="disclaimer-card" role="dialog" aria-modal="true" aria-labelledby="disclaimer-title">
			<div class="disclaimer-scroll-content">
				<div class="scales-badge">
					<Scale size={28} />
				</div>

				<div class="eyebrow" style="justify-content: center;">BAR COUNCIL OF INDIA COMPLIANCE</div>
				<h2 id="disclaimer-title">Before You Continue</h2>

				<div class="disclaimer-body">
					<p>
						Under the statutory rules of the <strong>Bar Council of India</strong>, advocates are prohibited from soliciting work or advertising in any form or manner.
					</p>
					<p>
						By clicking <strong>“I Agree & Enter”</strong>, you acknowledge and confirm that:
					</p>
					<ul>
						<li>
							You are accessing this website voluntarily to obtain general information about the legal practice of <strong>Advocate Saksham Anand</strong> (Patna High Court & District Courts).
						</li>
						<li>
							There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort by the advocate or associates.
						</li>
						<li>
							The content provided herein does not constitute legal advice and does not create an advocate-client relationship.
						</li>
						<li>
							Any action taken based on this website is at your own discretion.
						</li>
					</ul>
				</div>
			</div>

			<div class="action-row">
				<button type="button" class="btn btn-primary agree-btn" onclick={handleAgree}>
					<CheckCircle2 size={18} />
					<span>I Agree & Enter</span>
				</button>
				<button type="button" class="btn-text" onclick={handleDisagree}>
					Disagree / Exit
				</button>
			</div>
		</div>
	</div>
{/if}

<style>
	.disclaimer-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(6, 11, 24, 0.92);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		z-index: 9999;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1rem;
		overflow-y: auto;
		-webkit-overflow-scrolling: touch;
		animation: fadeIn 0.3s ease;
	}

	.disclaimer-card {
		background: #ffffff;
		border: 1px solid var(--gold-400);
		border-radius: var(--radius-lg);
		box-shadow: 0 25px 60px -15px rgba(6, 11, 24, 0.7);
		max-width: 580px;
		width: 100%;
		max-height: calc(100dvh - 2rem);
		max-height: calc(100vh - 2rem);
		display: flex;
		flex-direction: column;
		padding: 2rem 1.75rem 1.5rem;
		text-align: center;
		position: relative;
		margin: auto;
	}

	.disclaimer-scroll-content {
		overflow-y: auto;
		-webkit-overflow-scrolling: touch;
		padding-right: 0.25rem;
		margin-bottom: 1.25rem;
	}

	.scales-badge {
		width: 54px;
		height: 54px;
		margin: 0 auto 1rem;
		border-radius: 50%;
		background: var(--navy-950);
		color: var(--gold-400);
		border: 2px solid var(--gold-400);
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 6px 18px rgba(184, 145, 70, 0.25);
		flex-shrink: 0;
	}

	h2 {
		font-size: 1.6rem;
		margin-bottom: 1rem;
		color: var(--navy-950);
	}

	.disclaimer-body {
		text-align: left;
		font-size: 0.88rem;
		color: #475569;
		line-height: 1.55;
		background: var(--parchment-100);
		padding: 1rem 1.25rem;
		border-radius: var(--radius-md);
		border-left: 3px solid var(--gold-500);
	}

	.disclaimer-body p {
		margin-bottom: 0.65rem;
	}

	.disclaimer-body ul {
		margin-left: 1.2rem;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		font-size: 0.84rem;
	}

	.action-row {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		align-items: center;
		padding-top: 0.75rem;
		border-top: 1px solid var(--border-subtle);
		flex-shrink: 0;
	}

	.agree-btn {
		width: 100%;
		padding: 0.85rem 1.25rem;
		font-size: 0.95rem;
	}

	.btn-text {
		background: transparent;
		border: none;
		color: #64748b;
		font-size: 0.85rem;
		cursor: pointer;
		padding: 0.4rem 0.85rem;
		text-decoration: underline;
		transition: color 0.2s;
	}

	.btn-text:hover {
		color: #dc2626;
	}

	@media (min-width: 540px) {
		.action-row {
			flex-direction: row;
			justify-content: center;
			gap: 1.25rem;
		}

		.agree-btn {
			width: auto;
			min-width: 220px;
		}
	}

	@media (max-width: 480px) {
		.disclaimer-backdrop {
			padding: 0.5rem;
		}

		.disclaimer-card {
			padding: 1.25rem 1rem 1rem;
			max-height: calc(100dvh - 1rem);
			max-height: calc(100vh - 1rem);
			border-radius: var(--radius-md);
		}

		.scales-badge {
			width: 44px;
			height: 44px;
			margin-bottom: 0.75rem;
		}

		h2 {
			font-size: 1.35rem;
			margin-bottom: 0.75rem;
		}

		.disclaimer-body {
			padding: 0.85rem;
			font-size: 0.82rem;
		}

		.disclaimer-body ul {
			margin-left: 1rem;
			gap: 0.4rem;
			font-size: 0.8rem;
		}
	}
</style>
