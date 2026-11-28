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
			<div class="scales-badge">
				<Scale size={32} />
			</div>

			<div class="eyebrow" style="justify-content: center;">BAR COUNCIL OF INDIA COMPLIANCE</div>
			<h2 id="disclaimer-title">Before You Continue</h2>

			<div class="disclaimer-body">
				<p>
					Under the rules of the <strong>Bar Council of India</strong>, advocates are prohibited from soliciting work or advertising in any form or manner.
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

			<div class="action-row">
				<button type="button" class="btn btn-primary" onclick={handleAgree}>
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
		background: rgba(6, 11, 24, 0.88);
		backdrop-filter: blur(12px);
		z-index: 9999;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		animation: fadeIn 0.3s ease;
	}

	.disclaimer-card {
		background: #ffffff;
		border: 1px solid var(--gold-400);
		border-radius: var(--radius-lg);
		box-shadow: 0 25px 60px -15px rgba(6, 11, 24, 0.6);
		max-width: 600px;
		width: 100%;
		padding: 2.5rem 2rem 2rem;
		text-align: center;
		position: relative;
	}

	.scales-badge {
		width: 64px;
		height: 64px;
		margin: 0 auto 1.25rem;
		border-radius: 50%;
		background: var(--navy-950);
		color: var(--gold-400);
		border: 2px solid var(--gold-400);
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 8px 20px rgba(184, 145, 70, 0.25);
	}

	h2 {
		font-size: 1.75rem;
		margin-bottom: 1.25rem;
		color: var(--navy-950);
	}

	.disclaimer-body {
		text-align: left;
		font-size: 0.92rem;
		color: #475569;
		line-height: 1.6;
		margin-bottom: 2rem;
		background: var(--parchment-100);
		padding: 1.25rem 1.5rem;
		border-radius: var(--radius-md);
		border-left: 3px solid var(--gold-500);
	}

	.disclaimer-body p {
		margin-bottom: 0.75rem;
	}

	.disclaimer-body ul {
		margin-left: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		font-size: 0.86rem;
	}

	.action-row {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		align-items: center;
	}

	.btn-text {
		background: transparent;
		border: none;
		color: #64748b;
		font-size: 0.88rem;
		cursor: pointer;
		padding: 0.5rem 1rem;
		text-decoration: underline;
		transition: color 0.2s;
	}

	.btn-text:hover {
		color: #dc2626;
	}

	@media (min-width: 500px) {
		.action-row {
			flex-direction: row;
			justify-content: center;
			gap: 1.25rem;
		}
	}
</style>
