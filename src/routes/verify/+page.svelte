<script lang="ts">
	import { base } from '#lib';
	import { ShieldCheck, ShieldAlert, Phone, Mail, Scale, CheckCircle2, AlertTriangle, ArrowRight } from '@lucide/svelte';
</script>

<svelte:head>
	<title>Verification & Identity Safety | Advocate Saksham Anand</title>
	<meta name="description" content="Verify the official identity, credentials, and payment safety guidelines of Advocate Saksham Anand (Patna High Court). Protect against fake callers and cyber fraud." />
</svelte:head>

<header class="pagehead">
	<div class="wrap">
		<div class="eyebrow light">
			<ShieldCheck size={14} />
			<span>OFFICIAL CREDENTIALS & INTEGRITY</span>
		</div>
		<h1>Professional Verification & Safety</h1>
		<p>
			Protect yourself against impersonators, phishing calls, and unauthorized payment demands. Verify official credentials and communication channels here.
		</p>
	</div>
</header>

<main class="wrap wrap-narrow section">
	<!-- Official Identity Card -->
	<div class="card id-card card-gold-border">
		<div class="id-header">
			<div class="badge-gold">AUTHENTICATED ADVOCATE RECORD</div>
			<h2>Official Practice Identity</h2>
			<div class="gold-bar"></div>
		</div>

		<div class="id-table">
			<div class="id-row">
				<span class="id-label">Full Name:</span>
				<span class="id-val font-heading">Saksham Anand</span>
			</div>
			<div class="id-row">
				<span class="id-label">Professional Role:</span>
				<span class="id-val">Advocate (High Court of Judicature at Patna & District Courts)</span>
			</div>
			<div class="id-row">
				<span class="id-label">State Bar Council:</span>
				<span class="id-val">Bihar State Bar Council</span>
			</div>
			<div class="id-row">
				<span class="id-label">Official Phone:</span>
				<span class="id-val font-bold"><a href="tel:+917543034594">+91 7543034594</a></span>
			</div>
			<div class="id-row">
				<span class="id-label">Official Email:</span>
				<span class="id-val font-bold"><a href="mailto:sakshamanand20@gmail.com">sakshamanand20@gmail.com</a></span>
			</div>
			<div class="id-row">
				<span class="id-label">Chamber Location:</span>
				<span class="id-val"><a href="https://www.google.com/maps/place/Advocate+Saksham+Anand/@25.6383427,85.0566395,17z/data=!3m1!4b1!4m6!3m5!1s0x39ed5797af367d75:0xec17bd099bf4c2e9!8m2!3d25.6383427!4d85.0566395!16s%2Fg%2F11zzqf600h?hl=en&entry=ttu" target="_blank" rel="noopener noreferrer">Advocate Saksham Anand, Patna, Bihar (Open on Google Maps ↗)</a></span>
			</div>
			<div class="id-row">
				<span class="id-label">Standard Consultation Fee:</span>
				<span class="id-val fee-highlight">Flat ₹1,000 / 30 Minutes</span>
			</div>
		</div>
	</div>

	<!-- Cyber & Payment Safety Advisory -->
	<div class="card warning-card">
		<div class="warn-title">
			<ShieldAlert size={26} class="warn-icon" />
			<h3>Cyber & Fraud Safety Advisory</h3>
		</div>
		<p class="warn-lead">
			Litigants in India are increasingly targeted by fraudulent actors posing as police officers, court clerks, or advocates demanding urgent wire transfers.
		</p>

		<div class="safety-rules">
			<div class="rule-box">
				<AlertTriangle size={18} class="rule-icon" />
				<div>
					<strong>Never Share Banking Credentials or OTPs</strong>
					<p>Advocate Saksham Anand or chamber associates will never ask for your debit card PIN, net-banking passwords, or OTP under any circumstance.</p>
				</div>
			</div>

			<div class="rule-box">
				<AlertTriangle size={18} class="rule-icon" />
				<div>
					<strong>Verify Unsolicited WhatsApp/Telegram Calls</strong>
					<p>If you receive a message alleging an arrest warrant, bail settlement, or court fine demanding money, verify immediately with our published phone number (+91 7543034594) before remitting any funds.</p>
				</div>
			</div>

			<div class="rule-box">
				<AlertTriangle size={18} class="rule-icon" />
				<div>
					<strong>No Online Gateway Required</strong>
					<p>We do not use high-pressure payment links or third-party gateways. Consultation charges (₹1,000 / 30m) are paid directly via official verified UPI or in-chamber cash upon mutual confirmation.</p>
				</div>
			</div>
		</div>
	</div>

	<!-- Need Verification Assistance -->
	<div class="text-center" style="margin-top: 3rem;">
		<p style="color: #64748b; font-size: 0.95rem; margin-bottom: 1rem;">
			Received a suspicious document or summons claiming our chamber's representation?
		</p>
		<a href="{base}/contact" class="btn btn-navy">
			<Phone size={16} />
			<span>Contact Office Directly to Verify</span>
		</a>
	</div>
</main>

<style>
	.id-card {
		padding: 2.75rem;
		background: #ffffff;
		margin-bottom: 3.5rem;
	}

	.id-header {
		text-align: center;
		margin-bottom: 2rem;
	}

	.id-header h2 {
		font-size: 1.85rem;
		color: var(--navy-950);
		margin-top: 0.75rem;
	}

	.gold-bar {
		width: 48px;
		height: 2px;
		background: var(--gold-500);
		margin: 0.85rem auto 0;
	}

	.id-table {
		display: flex;
		flex-direction: column;
		background: var(--parchment-50);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
	}

	.id-row {
		display: flex;
		justify-content: space-between;
		padding: 1rem 1.25rem;
		border-bottom: 1px solid var(--border-subtle);
		font-size: 0.92rem;
	}

	.id-row:last-child {
		border-bottom: none;
	}

	.id-label {
		color: #64748b;
		font-weight: 600;
		flex-basis: 35%;
	}

	.id-val {
		color: var(--navy-950);
		font-weight: 500;
		flex-basis: 65%;
		text-align: right;
	}

	.id-val a {
		color: var(--navy-950);
		text-decoration: underline;
	}

	.fee-highlight {
		font-family: 'Cinzel', serif;
		color: var(--gold-600);
		font-weight: 700;
	}

	.warning-card {
		background: var(--parchment-100);
		border: 1px solid var(--border-subtle);
		border-left: 4px solid #dc2626;
		padding: 2.5rem;
	}

	.warn-title {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.75rem;
	}

	:global(.warn-icon) {
		color: #dc2626;
		flex-shrink: 0;
	}

	.warn-title h3 {
		font-size: 1.45rem;
		color: var(--navy-950);
	}

	.warn-lead {
		font-size: 0.95rem;
		color: #475569;
		line-height: 1.65;
		margin-bottom: 1.75rem;
	}

	.safety-rules {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.rule-box {
		background: #ffffff;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
		padding: 1.25rem;
		display: flex;
		align-items: flex-start;
		gap: 1rem;
	}

	:global(.rule-icon) {
		color: #ea580c;
		margin-top: 0.2rem;
		flex-shrink: 0;
	}

	.rule-box strong {
		display: block;
		font-size: 0.95rem;
		color: var(--navy-950);
		margin-bottom: 0.25rem;
	}

	.rule-box p {
		font-size: 0.88rem;
		color: #64748b;
		line-height: 1.55;
	}

	.text-center {
		text-align: center;
	}

	@media (max-width: 640px) {
		.id-card, .warning-card {
			padding: 1.35rem 1.1rem;
		}

		.id-row {
			flex-direction: column;
			gap: 0.25rem;
		}

		.id-val {
			text-align: left;
			word-break: break-word;
		}

		.rule-box {
			padding: 1rem 0.85rem;
			gap: 0.75rem;
		}
	}
</style>
