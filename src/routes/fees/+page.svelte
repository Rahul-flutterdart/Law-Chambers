<script lang="ts">
	import { base } from '#lib';
	import { Scale, Clock, FileText, Briefcase, Receipt, ShieldCheck, Calendar, ArrowRight, CheckCircle2 } from '@lucide/svelte';
</script>

<svelte:head>
	<title>Professional Fees & Consultation | Advocate Saksham Anand</title>
	<meta name="description" content="Transparent legal fee structure for Advocate Saksham Anand: Flat ₹1,000 for 30 min consultation, drafting, litigation, court expenses, and ethical rules." />
</svelte:head>

<header class="pagehead">
	<div class="wrap">
		<div class="eyebrow light">
			<Receipt size={14} />
			<span>PROFESSIONAL ENGAGEMENT & CHARGES</span>
		</div>
		<h1>Fees & Consultation</h1>
		<p>
			Professional legal fees are structured transparently based on the nature, procedural stage, forum, factual record, and professional time involved.
		</p>
	</div>
</header>

<main class="wrap section">
	<!-- Featured Consultation Rate Card -->
	<div class="card fee-featured-card card-gold-border">
		<div class="featured-grid">
			<div class="featured-left">
				<div class="badge-gold">TRANSPARENT ADVISORY CHARGE</div>
				<h2>Initial Consultation Fee</h2>
				<p class="featured-desc">
					Every matter begins with a focused, document-led consultation to determine legal maintainability, limitation, forum jurisdiction, and realistic remedies.
				</p>
				<div class="fee-points">
					<div class="f-point">
						<CheckCircle2 size={16} class="check-icon" />
						<span>Includes preliminary examination of FIR, orders, or title chain</span>
					</div>
					<div class="f-point">
						<CheckCircle2 size={16} class="check-icon" />
						<span>Available In-Person at Patna Chamber or via Google Meet</span>
					</div>
					<div class="f-point">
						<CheckCircle2 size={16} class="check-icon" />
						<span>No payment gateway required — pay via UPI or Chamber Cash</span>
					</div>
				</div>
			</div>

			<div class="featured-right">
				<div class="rate-box">
					<span class="rate-prefix">Flat Fee</span>
					<div class="rate-amount font-heading">₹1,000</div>
					<span class="rate-duration">FOR EVERY 30 MINUTES</span>
					<a href="{base}/appointment" class="btn btn-primary" style="width: 100%; margin-top: 1.5rem;">
						<Calendar size={18} />
						<span>Reserve 30-Min Slot</span>
					</a>
				</div>
			</div>
		</div>
	</div>

	<!-- Fee Categories Grid -->
	<div class="grid-2 fee-categories-grid">
		<!-- Section 1: Consultation -->
		<div class="card fee-card">
			<div class="fee-icon">
				<Clock size={24} />
			</div>
			<h3>01. Consultation Policy</h3>
			<p>
				Consultation fees are communicated before scheduling and confirmed upon slot selection. A consultation is an exploratory evaluation of the legal merits and procedural roadmap. It does not by itself constitute acceptance of a formal brief or create an advocate-client relationship until execution of a Vakalatnama.
			</p>
		</div>

		<!-- Section 2: Drafting -->
		<div class="card fee-card">
			<div class="fee-icon">
				<FileText size={24} />
			</div>
			<h3>02. Drafting & Legal Opinions</h3>
			<p>
				Charges for drafting petitions (Bail applications, Writs, Plaints, Written Statements), statutory notices under Section 138 NI Act or Section 80 CPC, rejoinders, and formal written legal opinions on property titles are determined based on factual voluminousness, research involved, and document complexity.
			</p>
		</div>

		<!-- Section 3: Litigation -->
		<div class="card fee-card">
			<div class="fee-icon">
				<Briefcase size={24} />
			</div>
			<h3>03. Court Appearances & Litigation</h3>
			<p>
				Professional appearance fees before the Hon’ble Patna High Court, District & Sessions Courts, Family Courts, or specialized tribunals are agreed with reference to the specific court forum, stage of proceedings, urgency, and expected court dates. Fee quotations are provided transparently prior to filing.
			</p>
		</div>

		<!-- Section 4: Expenses -->
		<div class="card fee-card">
			<div class="fee-icon">
				<Receipt size={24} />
			</div>
			<h3>04. Judicial Expenses & Disbursements</h3>
			<p>
				Statutory court fees, process fees, stamp duty, typing, certified copy inspection charges, advocate-clerk charges, and outstation travel/accommodation (for district courts outside Patna) are actual third-party disbursements and separate from professional advocacy fees.
			</p>
		</div>
	</div>

	<!-- Bar Council Ethical Clause -->
	<div class="ethical-notice card">
		<div class="ethical-header">
			<ShieldCheck size={22} class="ethical-icon" />
			<h3 class="font-heading">Bar Council of India Rule: No Outcome Guarantee</h3>
		</div>
		<p>
			Under the rules of the Bar Council of India and Indian judicial ethics, an advocate cannot and does not guarantee or warrant a particular court order or judicial outcome. Professional fees compensate the advocate’s time, legal acumen, drafting preparation, and vigorous representation in court. Any commitment of guaranteed relief is strictly unethical and contrary to law.
		</p>
	</div>
</main>

<style>
	.fee-featured-card {
		padding: 3rem;
		background: #ffffff;
		margin-bottom: 3.5rem;
	}

	.featured-grid {
		display: grid;
		grid-template-columns: 1.4fr 1fr;
		gap: 3.5rem;
		align-items: center;
	}

	.featured-left h2 {
		font-size: 2rem;
		margin: 0.75rem 0 1rem;
		color: var(--navy-950);
	}

	.featured-desc {
		font-size: 1.05rem;
		color: #475569;
		line-height: 1.65;
		margin-bottom: 1.5rem;
	}

	.fee-points {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.f-point {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		font-size: 0.92rem;
		color: #334155;
	}

	:global(.check-icon) {
		color: var(--gold-600);
		flex-shrink: 0;
	}

	.rate-box {
		background: radial-gradient(circle at 50% 30%, var(--navy-850), var(--navy-950));
		border: 1px solid var(--gold-400);
		border-radius: var(--radius-md);
		padding: 2.25rem 2rem;
		text-align: center;
		color: #ffffff;
		box-shadow: 0 15px 35px rgba(6, 11, 24, 0.35);
	}

	.rate-prefix {
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: var(--gold-400);
		text-transform: uppercase;
		display: block;
		margin-bottom: 0.3rem;
	}

	.rate-amount {
		font-size: 3.2rem;
		font-weight: 700;
		color: #ffffff;
		line-height: 1.05;
		margin-bottom: 0.3rem;
	}

	.rate-duration {
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		color: var(--gold-300);
		display: block;
	}

	.fee-categories-grid {
		gap: 2rem;
		margin-bottom: 3.5rem;
	}

	.fee-card {
		padding: 2.25rem;
		background: #ffffff;
	}

	.fee-icon {
		width: 48px;
		height: 48px;
		border-radius: var(--radius-sm);
		background: var(--parchment-100);
		color: var(--navy-950);
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--border-subtle);
		margin-bottom: 1.25rem;
	}

	.fee-card h3 {
		font-size: 1.25rem;
		color: var(--navy-950);
		margin-bottom: 0.75rem;
	}

	.fee-card p {
		font-size: 0.92rem;
		color: #475569;
		line-height: 1.7;
	}

	.ethical-notice {
		background: var(--parchment-100);
		border-left: 4px solid var(--navy-950);
		padding: 2.25rem;
	}

	.ethical-header {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.75rem;
	}

	:global(.ethical-icon) {
		color: var(--gold-600);
		flex-shrink: 0;
	}

	.ethical-header h3 {
		font-size: 1.25rem;
		color: var(--navy-950);
	}

	.ethical-notice p {
		font-size: 0.92rem;
		color: #475569;
		line-height: 1.7;
	}

	@media (max-width: 900px) {
		.featured-grid {
			grid-template-columns: 1fr;
			gap: 2.5rem;
		}

		.fee-featured-card {
			padding: 2rem;
		}
	}

	@media (max-width: 640px) {
		.fee-featured-card {
			padding: 1.25rem 1rem;
		}

		.rate-box {
			padding: 1.75rem 1.25rem;
		}

		.rate-amount {
			font-size: 2.6rem;
		}

		.fee-card {
			padding: 1.35rem 1.1rem;
		}

		.ethical-notice {
			padding: 1.35rem 1.1rem;
		}
	}
</style>
