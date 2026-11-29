<script lang="ts">
	import { base } from '#lib';
	import {
		Scale,
		ShieldAlert,
		HeartHandshake,
		Landmark,
		FileText,
		Laptop,
		PenTool,
		Briefcase,
		AlertCircle,
		BookOpen,
		ArrowRight,
		CheckCircle2,
		Calendar,
		Clock,
		MapPin,
		FileCheck,
		HelpCircle
	} from '@lucide/svelte';
	import { PRACTICE_AREAS, FAQ_LIST } from '#lib/data/legalData';

	const iconMap: Record<string, any> = {
		ShieldAlert,
		HeartHandshake,
		Landmark,
		FileText,
		Scale,
		Laptop,
		PenTool,
		Briefcase,
		AlertCircle,
		BookOpen
	};

	let photoLoaded = $state(false);

	const quickStats = [
		{ val: '10+', label: 'Core Practice Areas', sub: 'Comprehensive Legal Coverage' },
		{ val: '02', label: 'Tier Jurisdiction', sub: 'Patna High Court & District' },
		{ val: '₹1,000', label: 'Transparent Rate', sub: 'Per 30 Min Consultation' },
		{ val: '01', label: 'Document-First Method', sub: 'Chronology & Record Review' }
	];

	const workSteps = [
		{
			num: '01',
			title: 'Initial Consultation',
			desc: 'Focused 30-minute evaluation of facts, timelines, immediate legal hazard, and urgency.'
		},
		{
			num: '02',
			title: 'Comprehensive Record Review',
			desc: 'Scrutiny of certified court orders, FIRs, charge-sheets, title chain, or departmental memos.'
		},
		{
			num: '03',
			title: 'Legal Strategy & Forum Choice',
			desc: 'Determining exact jurisdiction, statutory limitation, maintainability, and relief formulation.'
		},
		{
			num: '04',
			title: 'Pleadings & Procedural Care',
			desc: 'Drafting petitions, affidavits, and rejoinders with documentary precision and judicial precedents.'
		},
		{
			num: '05',
			title: 'Hearing & Follow-Through',
			desc: 'Vigorous oral advocacy before bench, prompt procurement of orders, and next-step compliance.'
		}
	];
</script>

<!-- Hero Section -->
<section class="hero-section">
	<div class="wrap hero-container">
		<div class="hero-left">
			<div class="eyebrow light">
				<Scale size={14} />
				<span>PATNA HIGH COURT • LITIGATION • LEGAL ADVISORY</span>
			</div>

			<h1 class="hero-title">
				Advocate<br />
				<em>Saksham Anand</em>
			</h1>

			<p class="hero-desc">
				Independent legal practice serving clients across Patna and Bihar with focused assistance in litigation, bail remedies, high court writs, matrimonial disputes, property title, and legal drafting.
			</p>

			<div class="practice-chips">
				<span class="chip">Criminal Defence & Bail</span>
				<span class="chip">Family & Matrimonial</span>
				<span class="chip">Property & Land Partition</span>
				<span class="chip">Writ Petitions & Service</span>
			</div>

			<div class="hero-cta-group">
				<a href="{base}/appointment" class="btn btn-primary">
					<Calendar size={18} />
					<span>Book Consultation (₹1,000 / 30m)</span>
				</a>
				<a href="{base}/contact" class="btn btn-outline-light">
					<span>Contact Chamber</span>
					<ArrowRight size={16} />
				</a>
			</div>

			<p class="hero-disclaimer">
				Professional information only. Engagement is subject to consultation, documents, forum jurisdiction, and Bar Council of India rules.
			</p>
		</div>

		<!-- Advocate Profile Card -->
		<div class="hero-right">
			<div class="profile-card">
				<div class="profile-avatar-wrap">
					<div class="profile-avatar">
						<img
							src="{base}/images/saksham-anand.jpg"
							alt="Advocate Saksham Anand"
							class="profile-img"
							class:hidden={!photoLoaded}
							onload={() => (photoLoaded = true)}
							onerror={() => (photoLoaded = false)}
						/>
						{#if !photoLoaded}
							<span class="avatar-monogram font-heading">SA</span>
						{/if}
					</div>
					<div class="court-seal">
						<Scale size={18} />
					</div>
				</div>

				<h3 class="profile-name font-heading">Advocate Saksham Anand</h3>
				<p class="profile-court">Patna High Court & District Courts</p>
				<div class="gold-separator"></div>

				<div class="profile-meta-list">
					<div class="p-meta-item">
						<MapPin size={15} />
						<span>Patna, Bihar (Chamber Near High Court)</span>
					</div>
					<div class="p-meta-item">
						<Clock size={15} />
						<span>Consultation: Flat ₹1,000 / 30 Mins</span>
					</div>
					<div class="p-meta-item">
						<FileCheck size={15} />
						<span>Verified Identity & Enrolment</span>
					</div>
				</div>

				<div class="profile-tags">
					<span>Criminal</span>
					<span>•</span>
					<span>Civil</span>
					<span>•</span>
					<span>Writs</span>
					<span>•</span>
					<span>Property</span>
					<span>•</span>
					<span>Cyber</span>
				</div>

				<a href="{base}/appointment" class="btn btn-navy" style="width: 100%; margin-top: 1.25rem;">
					<span>Reserve Slot</span>
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Quick Stats Band -->
<section class="quick-stats-band">
	<div class="wrap stats-grid">
		{#each quickStats as stat}
			<div class="stat-card">
				<div class="stat-num font-heading">{stat.val}</div>
				<div class="stat-label">{stat.label}</div>
				<div class="stat-sub">{stat.sub}</div>
			</div>
		{/each}
	</div>
</section>

<!-- Professional Introduction Section -->
<section class="section">
	<div class="wrap">
		<div class="intro-header">
			<div class="eyebrow">PROFESSIONAL ADVOCACY</div>
			<h2>Independent legal practice built around preparation, procedure and representation.</h2>
		</div>

		<div class="intro-grid">
			<div class="intro-col">
				<p class="lead-text">
					Advocate Saksham Anand practises primarily before the Hon’ble Patna High Court and competent District & Sessions Courts, assisting individuals, families, and businesses with matters involving criminal law, bail, civil litigation, matrimonial disputes, land and revenue conflicts, service law, and legal drafting.
				</p>
			</div>
			<div class="intro-col">
				<p>
					The foundational method is document-led: thoroughly examine the chronological record, identify the precise cause of action and jurisdictional boundaries, scrutinize limitations, and formulate cogent pleadings backed by judicial authorities.
				</p>
				<div class="method-callout">
					<CheckCircle2 size={20} class="callout-icon" />
					<div>
						<strong>Document-Led Precision</strong>
						<span>Every case is examined on facts and documentary record before accepting formal engagement.</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Practice Areas Grid -->
<section class="section cream">
	<div class="wrap">
		<div class="section-title-wrap">
			<div class="eyebrow">PRACTICE CATEGORIES</div>
			<h2>Detailed Legal Practice Areas</h2>
			<p class="lead-text" style="max-width: 640px; margin: 0 auto;">
				Principal fields in which legal consultation, drafting, and representation are provided before the High Court and District Courts.
			</p>
		</div>

		<div class="practice-cards-grid">
			{#each PRACTICE_AREAS as area}
				{@const Icon = iconMap[area.iconName] || Scale}
				<a href="{base}/practice#{area.id}" class="card practice-card">
					<div class="p-card-top">
						<span class="p-num font-heading">{area.num}</span>
						<div class="p-icon">
							<Icon size={20} />
						</div>
					</div>
					<h3 class="p-title">{area.title}</h3>
					<p class="p-summary">{area.summary}</p>
					<span class="p-link-arrow">
						<span>Explore details</span>
						<ArrowRight size={14} />
					</span>
				</a>
			{/each}
		</div>

		<div class="text-center" style="margin-top: 3rem;">
			<a href="{base}/practice" class="btn btn-navy">
				<span>View Full Practice Breakdown & Remedies</span>
				<ArrowRight size={16} />
			</a>
		</div>
	</div>
</section>

<!-- Method of Work Section -->
<section class="section dark">
	<div class="wrap">
		<div class="method-split">
			<div class="method-left">
				<div class="eyebrow light">METHOD OF WORK</div>
				<h2>A structured process for every legal matter.</h2>
				<p class="lead-text" style="color: #cbd5e1; margin-top: 1rem;">
					Legal representation demands methodical preparation. We approach every brief with procedural discipline to safeguard our clients’ interests at each stage of the proceedings.
				</p>
				<div class="fee-note-box">
					<div class="font-heading" style="color: var(--gold-300); font-size: 1.1rem; margin-bottom: 0.3rem;">
						Consultation Fee: ₹1,000 / 30 Min
					</div>
					<p style="font-size: 0.88rem; color: #94a3b8;">
						Exploratory evaluation ensures you understand the judicial remedy and maintainability before proceeding to litigation.
					</p>
				</div>
			</div>

			<div class="steps-container">
				{#each workSteps as step}
					<div class="step-card">
						<div class="step-num font-heading">{step.num}</div>
						<div class="step-content">
							<h4>{step.title}</h4>
							<p>{step.desc}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- FAQ Preview Section -->
<section class="section">
	<div class="wrap wrap-narrow">
		<div class="section-title-wrap text-center">
			<div class="eyebrow" style="justify-content: center;">FREQUENT QUESTIONS</div>
			<h2>Common Inquiries Before Scheduling</h2>
		</div>

		<div class="faq-list">
			{#each FAQ_LIST.slice(0, 4) as item}
				<details class="faq-accordion card">
					<summary class="faq-summary">
						<span>{item.q}</span>
						<HelpCircle size={18} class="faq-icon" />
					</summary>
					<div class="faq-answer">
						<p>{item.a}</p>
					</div>
				</details>
			{/each}
		</div>

		<div class="text-center" style="margin-top: 2.5rem;">
			<a href="{base}/faq" class="arrow-text-link">
				<span>View all Frequently Asked Questions</span>
				<ArrowRight size={16} />
			</a>
		</div>
	</div>
</section>

<!-- Contact Banner Band -->
<section class="contact-cta-band">
	<div class="wrap cta-banner-inner">
		<div class="cta-banner-text">
			<div class="eyebrow light">GET IN TOUCH</div>
			<h2>Discuss your legal matter with Advocate Saksham Anand.</h2>
			<p>
				Schedule an appointment for chamber consultation in Patna or remote video consultation via Google Meet.
			</p>
		</div>

		<div class="cta-banner-buttons">
			<a href="{base}/appointment" class="btn btn-primary">
				<Calendar size={18} />
				<span>Book ₹1,000 Consultation</span>
			</a>
			<a href="{base}/contact" class="btn btn-outline-light">
				<span>Chamber Details & Map</span>
			</a>
		</div>
	</div>
</section>

<style>
	.hero-section {
		background: radial-gradient(circle at 85% 15%, var(--navy-800) 0%, var(--navy-950) 100%);
		color: #ffffff;
		padding: 5.5rem 0 5rem;
		border-bottom: 2px solid var(--gold-500);
		position: relative;
	}

	.hero-section::before {
		content: "";
		position: absolute;
		inset: 0;
		background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d4ab5d' fill-opacity='0.025' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E");
		pointer-events: none;
	}

	.hero-container {
		display: grid;
		grid-template-columns: 1.35fr 1fr;
		gap: 3.5rem;
		align-items: center;
		position: relative;
		z-index: 1;
	}

	.hero-title {
		font-size: clamp(2.5rem, 5vw, 3.8rem);
		color: #ffffff;
		line-height: 1.12;
		margin-bottom: 1.25rem;
	}

	.hero-title em {
		font-style: italic;
		color: var(--gold-300);
		font-weight: 500;
	}

	.hero-desc {
		font-size: 1.12rem;
		line-height: 1.65;
		color: #cbd5e1;
		margin-bottom: 1.75rem;
		max-width: 620px;
	}

	.practice-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-bottom: 2.25rem;
	}

	.chip {
		background: rgba(255, 255, 255, 0.08);
		border: 1px solid rgba(184, 145, 70, 0.3);
		color: #e2e8f0;
		font-size: 0.82rem;
		font-weight: 600;
		padding: 0.35rem 0.85rem;
		border-radius: 9999px;
	}

	.hero-cta-group {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		margin-bottom: 1.75rem;
	}

	.hero-disclaimer {
		font-size: 0.76rem;
		color: #64748b;
		max-width: 580px;
		line-height: 1.5;
	}

	/* Advocate Profile Card */
	.profile-card {
		background: linear-gradient(145deg, rgba(22, 37, 68, 0.85), rgba(12, 21, 39, 0.95));
		border: 1px solid var(--gold-400);
		border-radius: var(--radius-lg);
		padding: 2.5rem 2rem;
		text-align: center;
		box-shadow: 0 20px 45px rgba(6, 11, 24, 0.5);
		backdrop-filter: blur(10px);
	}

	.profile-avatar-wrap {
		position: relative;
		width: 110px;
		height: 110px;
		margin: 0 auto 1.5rem;
	}

	.profile-avatar {
		width: 100%;
		height: 100%;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--navy-800), var(--navy-950));
		border: 3px solid var(--gold-400);
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
		overflow: hidden;
	}

	.profile-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 50%;
	}

	.profile-img.hidden {
		display: none;
	}

	.avatar-monogram {
		font-size: 2.2rem;
		font-weight: 800;
		color: var(--gold-300);
		letter-spacing: 0.05em;
	}

	.court-seal {
		position: absolute;
		bottom: 2px;
		right: 2px;
		width: 32px;
		height: 32px;
		border-radius: 50%;
		background: var(--gold-500);
		color: var(--navy-950);
		display: flex;
		align-items: center;
		justify-content: center;
		border: 2px solid var(--navy-900);
	}

	.profile-name {
		color: #ffffff;
		font-size: 1.5rem;
		margin-bottom: 0.3rem;
	}

	.profile-court {
		color: var(--gold-300);
		font-size: 0.88rem;
		font-weight: 600;
	}

	.gold-separator {
		width: 48px;
		height: 2px;
		background: var(--gold-400);
		margin: 1rem auto;
	}

	.profile-meta-list {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		font-size: 0.84rem;
		color: #cbd5e1;
		margin-bottom: 1.25rem;
		text-align: left;
		background: rgba(0, 0, 0, 0.2);
		padding: 1rem;
		border-radius: var(--radius-sm);
	}

	.p-meta-item {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	:global(.p-meta-item svg) {
		color: var(--gold-400);
		flex-shrink: 0;
	}

	.profile-tags {
		display: flex;
		justify-content: center;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.4rem;
		font-size: 0.75rem;
		color: #94a3b8;
		letter-spacing: 0.04em;
	}

	/* Quick Stats Band */
	.quick-stats-band {
		background: #ffffff;
		border-bottom: 1px solid var(--border-subtle);
		padding: 2.25rem 0;
		box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
	}

	.stats-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 2rem;
	}

	.stat-card {
		text-align: center;
		border-right: 1px solid var(--border-subtle);
		padding: 0 1rem;
	}

	.stat-card:last-child {
		border-right: none;
	}

	.stat-num {
		font-size: 2.4rem;
		font-weight: 700;
		color: var(--navy-950);
		line-height: 1.1;
		margin-bottom: 0.25rem;
	}

	.stat-label {
		font-size: 0.92rem;
		font-weight: 700;
		color: var(--gold-600);
		margin-bottom: 0.15rem;
	}

	.stat-sub {
		font-size: 0.78rem;
		color: var(--text-muted);
	}

	/* Intro Section */
	.intro-header {
		max-width: 800px;
		margin-bottom: 2.5rem;
	}

	.intro-header h2 {
		font-size: clamp(1.8rem, 3vw, 2.5rem);
		color: var(--navy-950);
		line-height: 1.25;
	}

	.intro-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3rem;
		align-items: start;
	}

	.intro-col p {
		color: #475569;
		font-size: 1.02rem;
		line-height: 1.7;
		margin-bottom: 1.5rem;
	}

	.method-callout {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		background: var(--parchment-100);
		border-left: 3px solid var(--gold-500);
		padding: 1.25rem 1.5rem;
		border-radius: var(--radius-sm);
	}

	:global(.callout-icon) {
		color: var(--gold-600);
		flex-shrink: 0;
		margin-top: 0.2rem;
	}

	.method-callout strong {
		color: var(--navy-950);
		font-size: 0.95rem;
		display: block;
		margin-bottom: 0.2rem;
	}

	.method-callout span {
		font-size: 0.86rem;
		color: #64748b;
		line-height: 1.5;
	}

	/* Practice Cards Grid */
	.section-title-wrap {
		text-align: center;
		margin-bottom: 3.5rem;
	}

	.section-title-wrap h2 {
		font-size: clamp(1.8rem, 3vw, 2.6rem);
		margin-bottom: 0.75rem;
	}

	.practice-cards-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.75rem;
	}

	.practice-card {
		text-decoration: none;
		display: flex;
		flex-direction: column;
		height: 100%;
		border-top: 3px solid transparent;
		background: #ffffff;
	}

	.practice-card:hover {
		border-top-color: var(--gold-500);
	}

	.p-card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.25rem;
	}

	.p-num {
		font-size: 1.15rem;
		font-weight: 700;
		color: var(--gold-500);
	}

	.p-icon {
		width: 40px;
		height: 40px;
		border-radius: var(--radius-sm);
		background: var(--parchment-100);
		color: var(--navy-950);
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--border-subtle);
		transition: all 0.25s;
	}

	.practice-card:hover .p-icon {
		background: var(--navy-950);
		color: var(--gold-400);
		border-color: var(--navy-950);
	}

	.p-title {
		font-size: 1.2rem;
		color: var(--navy-950);
		margin-bottom: 0.75rem;
		line-height: 1.35;
	}

	.p-summary {
		font-size: 0.88rem;
		color: #64748b;
		line-height: 1.6;
		margin-bottom: 1.5rem;
		flex: 1;
	}

	.p-link-arrow {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.84rem;
		font-weight: 700;
		color: var(--gold-600);
		transition: transform 0.2s;
	}

	.practice-card:hover .p-link-arrow {
		transform: translateX(4px);
		color: var(--navy-950);
	}

	/* Method of Work */
	.method-split {
		display: grid;
		grid-template-columns: 1fr 1.3fr;
		gap: 4rem;
		align-items: start;
	}

	.fee-note-box {
		margin-top: 2.5rem;
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(184, 145, 70, 0.3);
		border-radius: var(--radius-md);
		padding: 1.5rem;
	}

	.steps-container {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.step-card {
		display: flex;
		align-items: flex-start;
		gap: 1.5rem;
		background: rgba(16, 28, 52, 0.7);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: var(--radius-md);
		padding: 1.5rem;
		transition: border-color 0.2s;
	}

	.step-card:hover {
		border-color: var(--gold-400);
	}

	.step-num {
		font-size: 1.6rem;
		font-weight: 700;
		color: var(--gold-400);
		line-height: 1;
		flex-shrink: 0;
	}

	.step-content h4 {
		font-size: 1.15rem;
		color: #ffffff;
		margin-bottom: 0.4rem;
	}

	.step-content p {
		font-size: 0.88rem;
		color: #94a3b8;
		line-height: 1.6;
	}

	/* FAQ Accordion */
	.faq-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.faq-accordion {
		background: #ffffff;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		padding: 1.25rem 1.5rem;
		cursor: pointer;
	}

	.faq-summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 1.05rem;
		font-weight: 600;
		color: var(--navy-950);
		list-style: none;
		gap: 1rem;
	}

	.faq-summary::-webkit-details-marker {
		display: none;
	}

	:global(.faq-icon) {
		color: var(--gold-500);
		flex-shrink: 0;
	}

	.faq-answer {
		margin-top: 1rem;
		padding-top: 1rem;
		border-top: 1px dashed var(--border-subtle);
		font-size: 0.92rem;
		color: #475569;
		line-height: 1.65;
	}

	.arrow-text-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-weight: 700;
		font-size: 0.95rem;
		color: var(--navy-950);
		text-decoration: none;
		border-bottom: 2px solid var(--gold-500);
		padding-bottom: 2px;
		transition: color 0.2s;
	}

	.arrow-text-link:hover {
		color: var(--gold-600);
	}

	/* Contact Banner Band */
	.contact-cta-band {
		background: radial-gradient(circle at 10% 50%, var(--navy-900) 0%, var(--navy-950) 100%);
		border-top: 1px solid var(--gold-500);
		padding: 4.5rem 0;
		color: #ffffff;
	}

	.cta-banner-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 2.5rem;
	}

	.cta-banner-text h2 {
		color: #ffffff;
		font-size: clamp(1.8rem, 3.2vw, 2.5rem);
		margin-bottom: 0.65rem;
	}

	.cta-banner-text p {
		color: #cbd5e1;
		font-size: 1.05rem;
		max-width: 620px;
	}

	.cta-banner-buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
	}

	.text-center {
		text-align: center;
	}

	@media (max-width: 1024px) {
		.hero-container {
			grid-template-columns: 1fr;
			gap: 3rem;
		}

		.profile-card {
			max-width: 480px;
			margin: 0 auto;
		}

		.stats-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 1.5rem;
		}

		.stat-card:nth-child(2) {
			border-right: none;
		}

		.practice-cards-grid {
			grid-template-columns: repeat(2, 1fr);
		}

		.method-split {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.hero-title {
			font-size: clamp(1.85rem, 7.5vw, 2.4rem);
			line-height: 1.18;
		}

		.hero-desc {
			font-size: 0.98rem;
		}

		.hero-cta-group {
			flex-direction: column;
			width: 100%;
			gap: 0.75rem;
		}

		.hero-cta-group .btn {
			width: 100%;
		}

		.profile-card {
			padding: 1.75rem 1.25rem;
		}

		.stats-grid {
			grid-template-columns: 1fr;
		}

		.stat-card {
			border-right: none;
			border-bottom: 1px solid var(--border-subtle);
			padding-bottom: 1.5rem;
		}

		.stat-card:last-child {
			border-bottom: none;
		}

		.intro-grid {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}

		.practice-cards-grid {
			grid-template-columns: 1fr;
		}

		.cta-banner-inner {
			flex-direction: column;
			align-items: flex-start;
			gap: 1.5rem;
		}

		.cta-banner-buttons {
			flex-direction: column;
			width: 100%;
			gap: 0.75rem;
		}

		.cta-banner-buttons .btn {
			width: 100%;
		}
	}
</style>
