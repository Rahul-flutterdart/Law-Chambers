<script lang="ts">
	import { base } from '#lib';
	import { Globe, Video, FileSearch, ShieldCheck, Calendar, ArrowRight, CheckCircle2 } from '@lucide/svelte';
</script>

<svelte:head>
	<title>NRI & Outstation Legal Assistance | Advocate Saksham Anand</title>
	<meta name="description" content="Remote legal coordination for NRIs and outstation citizens having property, ancestral land, or court disputes in Bihar: video consultation, land due diligence, and court tracking." />
</svelte:head>

<header class="pagehead">
	<div class="wrap">
		<div class="eyebrow light">
			<Globe size={14} />
			<span>REMOTE LEGAL COUNSEL & BIHAR MATTERS</span>
		</div>
		<h1>NRI & Outstation Assistance</h1>
		<p>
			Tailored legal coordination for Non-Resident Indians (NRIs) and outstation citizens with ancestral property, matrimonial proceedings, or pending litigation in Bihar.
		</p>
	</div>
</header>

<main class="wrap section">
	<div class="nri-intro card card-gold-border">
		<div class="nri-intro-grid">
			<div>
				<div class="badge-gold">REMOTE REPRESENTATION</div>
				<h2>Protecting Your Legal Rights in Bihar From Anywhere in the World</h2>
				<p>
					Managing legal affairs in Bihar from across Indian metropolitan cities (Delhi NCR, Mumbai, Bengaluru) or foreign jurisdictions (USA, UK, Canada, Gulf) is often fraught with miscommunication, delay, and unauthorized encroachments on ancestral land.
				</p>
				<p>
					Advocate Saksham Anand offers structured remote engagement, leveraging digital case management, Google Meet video conferences, scanned document scrutiny, and clear status reporting.
				</p>
			</div>

			<div class="nri-callout-box">
				<div class="callout-icon-wrap">
					<Video size={28} />
				</div>
				<h3>Virtual Consultation</h3>
				<p>
					Book a direct 30-minute video session over Google Meet to review revenue records, FIRs, or family disputes.
				</p>
				<div class="nri-fee-tag">Flat ₹1,000 / 30 Min</div>
				<a href="{base}/appointment" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
					<Calendar size={16} />
					<span>Book Google Meet Consult</span>
				</a>
			</div>
		</div>
	</div>

	<!-- 4 Core Pillars -->
	<div class="grid-2 pillars-grid">
		<!-- Pillar 1 -->
		<div class="card pillar-card">
			<div class="pillar-icon">
				<FileSearch size={24} />
			</div>
			<h3>01. Ancestral Land & Title Verification</h3>
			<p>
				Thorough verification of CS/RS Khatiyan, current survey records, mutation entries (Jamabandi), land revenue rent receipts, and local civil court searches in Bihar before entering into sale deeds, partition agreements, or responding to trespass.
			</p>
		</div>

		<!-- Pillar 2 -->
		<div class="card pillar-card">
			<div class="pillar-icon">
				<ShieldCheck size={24} />
			</div>
			<h3>02. Encroachment & Possession Injunctions</h3>
			<p>
				Prompt legal response against illegal land-grabbing, unauthorized construction on vacant ancestral plots, or fraudulent mutation applications filed behind the back of outstation co-sharers.
			</p>
		</div>

		<!-- Pillar 3 -->
		<div class="card pillar-card">
			<div class="pillar-icon">
				<Globe size={24} />
			</div>
			<h3>03. Matrimonial & Family Proceedings</h3>
			<p>
				Guiding spouses and families living abroad through mutual consent divorce proceedings under Hindu Marriage Act / Special Marriage Act, maintenance calculations, mediation, and defense in false criminal complaints.
			</p>
		</div>

		<!-- Pillar 4 -->
		<div class="card pillar-card">
			<div class="pillar-icon">
				<Video size={24} />
			</div>
			<h3>04. Special Power of Attorney (PoA) Coordination</h3>
			<p>
				Procedural guidance on drafting, apostilling, and consular adjudication of Special Power of Attorney (PoA) documents executed abroad to enable trusted relatives or counsel to represent you before courts in Bihar.
			</p>
		</div>
	</div>

	<!-- Process for NRIs -->
	<div class="nri-process-card card">
		<h3 class="font-heading" style="margin-bottom: 1.5rem; text-align: center;">How Remote Engagement Works</h3>
		<div class="process-steps">
			<div class="p-step">
				<span class="step-badge">1</span>
				<strong>Document Scrutiny</strong>
				<p>Email readable scanned copies of available land deeds, notices, or court orders.</p>
			</div>
			<div class="p-step">
				<span class="step-badge">2</span>
				<strong>Google Meet Session</strong>
				<p>Scheduled 30-min consultation to clarify timeline, limitation, and jurisdiction.</p>
			</div>
			<div class="p-step">
				<span class="step-badge">3</span>
				<strong>Court Representation</strong>
				<p>Execution of Vakalatnama or PoA, drafting, filing, and regular digital status briefs.</p>
			</div>
		</div>
	</div>
</main>

<style>
	.nri-intro {
		padding: 3rem;
		background: #ffffff;
		margin-bottom: 3.5rem;
	}

	.nri-intro-grid {
		display: grid;
		grid-template-columns: 1.4fr 1fr;
		gap: 3.5rem;
		align-items: center;
	}

	.nri-intro-grid h2 {
		font-size: 1.85rem;
		color: var(--navy-950);
		margin: 0.75rem 0 1rem;
		line-height: 1.3;
	}

	.nri-intro-grid p {
		font-size: 0.95rem;
		color: #475569;
		line-height: 1.7;
		margin-bottom: 1rem;
	}

	.nri-callout-box {
		background: radial-gradient(circle at 70% 30%, var(--navy-850), var(--navy-950));
		border: 1px solid var(--gold-400);
		border-radius: var(--radius-md);
		padding: 2.25rem 2rem;
		text-align: center;
		color: #ffffff;
	}

	.callout-icon-wrap {
		width: 56px;
		height: 56px;
		border-radius: 50%;
		background: rgba(184, 145, 70, 0.15);
		color: var(--gold-400);
		border: 1px solid var(--border-gold);
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1.25rem;
	}

	.nri-callout-box h3 {
		font-size: 1.3rem;
		color: #ffffff;
		margin-bottom: 0.5rem;
	}

	.nri-callout-box p {
		font-size: 0.88rem;
		color: #cbd5e1;
		line-height: 1.6;
		margin-bottom: 1.25rem;
	}

	.nri-fee-tag {
		display: inline-block;
		background: rgba(184, 145, 70, 0.2);
		border: 1px solid var(--border-gold);
		color: var(--gold-300);
		padding: 0.3rem 0.85rem;
		border-radius: 9999px;
		font-size: 0.85rem;
		font-weight: 700;
	}

	.pillars-grid {
		gap: 2rem;
		margin-bottom: 3.5rem;
	}

	.pillar-card {
		padding: 2.25rem;
		background: #ffffff;
	}

	.pillar-icon {
		width: 48px;
		height: 48px;
		border-radius: var(--radius-sm);
		background: var(--parchment-100);
		color: var(--navy-950);
		border: 1px solid var(--border-subtle);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 1.25rem;
	}

	.pillar-card h3 {
		font-size: 1.25rem;
		color: var(--navy-950);
		margin-bottom: 0.75rem;
	}

	.pillar-card p {
		font-size: 0.92rem;
		color: #475569;
		line-height: 1.65;
	}

	.nri-process-card {
		background: var(--parchment-100);
		padding: 2.5rem;
	}

	.process-steps {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
		margin-top: 1.5rem;
	}

	.p-step {
		text-align: center;
	}

	.step-badge {
		width: 38px;
		height: 38px;
		border-radius: 50%;
		background: var(--navy-950);
		color: var(--gold-400);
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 700;
		font-family: 'Cinzel', serif;
		margin: 0 auto 0.75rem;
		border: 1px solid var(--gold-500);
	}

	.p-step strong {
		display: block;
		font-size: 1.05rem;
		color: var(--navy-950);
		margin-bottom: 0.35rem;
	}

	.p-step p {
		font-size: 0.88rem;
		color: #64748b;
		line-height: 1.55;
	}

	@media (max-width: 900px) {
		.nri-intro-grid {
			grid-template-columns: 1fr;
		}

		.process-steps {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}
	}

	@media (max-width: 640px) {
		.pillar-card {
			padding: 1.25rem 1rem;
		}

		.p-step {
			padding: 1.25rem 1rem;
		}
	}
</style>
