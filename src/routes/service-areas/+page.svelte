<script lang="ts">
	import { base } from '#lib';
	import { Scale, MapPin, Building, Globe, CheckCircle2, Calendar, ArrowRight } from '@lucide/svelte';
	import { SERVICE_AREAS } from '#lib/data/legalData';

	const icons = [Building, Scale, MapPin, Globe];
</script>

<svelte:head>
	<title>Service Areas | Advocate Saksham Anand • Patna High Court</title>
	<meta name="description" content="Geographic jurisdiction and court forums served by Advocate Saksham Anand across Patna High Court, District & Sessions Courts, and outstation/NRI clients." />
</svelte:head>

<header class="pagehead">
	<div class="wrap">
		<div class="eyebrow light">
			<MapPin size={14} />
			<span>JURISDICTION & FORUMS</span>
		</div>
		<h1>Service Areas</h1>
		<p>
			Information concerning the judicial forums, geographic coverage, and remote representation facilities available for clients residing in Patna, across Bihar, and outstation/overseas.
		</p>
	</div>
</header>

<main class="wrap section">
	<div class="service-grid">
		{#each SERVICE_AREAS as area, idx}
			{@const Icon = icons[idx] || Scale}
			<div class="card service-card card-gold-border">
				<div class="service-header">
					<div class="service-icon">
						<Icon size={26} />
					</div>
					<div>
						<h2>{area.title}</h2>
						<span class="service-subtitle">{area.subtitle}</span>
					</div>
				</div>

				<p class="service-desc">{area.description}</p>

				<div class="service-matters">
					<span class="matters-title font-heading">Proceedings Handled:</span>
					<ul class="matters-list">
						{#each area.details as detail}
							<li>
								<CheckCircle2 size={16} class="check-icon" />
								<span>{detail}</span>
							</li>
						{/each}
					</ul>
				</div>

				<div class="service-cta">
					<a href="{base}/appointment" class="btn btn-outline" style="width: 100%;">
						<Calendar size={15} />
						<span>Consult for this Forum (₹1,000 / 30m)</span>
					</a>
				</div>
			</div>
		{/each}
	</div>

	<!-- Outstation & Remote Advisory Banner -->
	<div class="outstation-callout card">
		<div class="callout-grid">
			<div>
				<div class="eyebrow">SEAMLESS REMOTE ENGAGEMENT</div>
				<h3>Need Representation from Outside Bihar?</h3>
				<p>
					We routinely handle matters for NRIs, corporate entities, and outstation families with land disputes, criminal cases, or family proceedings pending in Bihar. Preliminary document review and consultations are efficiently conducted via Google Meet video conference.
				</p>
			</div>
			<div class="callout-actions">
				<a href="{base}/nri" class="btn btn-navy">
					<span>NRI Assistance Guide</span>
					<ArrowRight size={16} />
				</a>
				<a href="{base}/appointment" class="btn btn-primary">
					<Calendar size={16} />
					<span>Book Virtual Consult</span>
				</a>
			</div>
		</div>
	</div>
</main>

<style>
	.service-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 2.5rem;
		margin-bottom: 4rem;
	}

	.service-card {
		padding: 2.5rem;
		background: #ffffff;
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.service-header {
		display: flex;
		align-items: center;
		gap: 1.25rem;
		margin-bottom: 1.5rem;
	}

	.service-icon {
		width: 54px;
		height: 54px;
		border-radius: var(--radius-sm);
		background: var(--navy-950);
		color: var(--gold-400);
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--gold-500);
		flex-shrink: 0;
	}

	.service-header h2 {
		font-size: 1.45rem;
		color: var(--navy-950);
		margin-bottom: 0.2rem;
	}

	.service-subtitle {
		font-size: 0.82rem;
		font-weight: 700;
		color: var(--gold-600);
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}

	.service-desc {
		font-size: 0.95rem;
		color: #475569;
		line-height: 1.65;
		margin-bottom: 1.75rem;
	}

	.service-matters {
		flex: 1;
		margin-bottom: 2rem;
	}

	.matters-title {
		font-size: 0.85rem;
		color: var(--navy-950);
		letter-spacing: 0.05em;
		margin-bottom: 0.85rem;
		display: block;
	}

	.matters-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.matters-list li {
		display: flex;
		align-items: flex-start;
		gap: 0.65rem;
		font-size: 0.88rem;
		color: #334155;
	}

	:global(.check-icon) {
		color: var(--gold-600);
		margin-top: 0.2rem;
		flex-shrink: 0;
	}

	.outstation-callout {
		background: var(--parchment-100);
		border-left: 4px solid var(--gold-500);
		padding: 2.5rem;
	}

	.callout-grid {
		display: grid;
		grid-template-columns: 1.5fr 1fr;
		gap: 3rem;
		align-items: center;
	}

	.callout-grid h3 {
		font-size: 1.6rem;
		margin-bottom: 0.65rem;
	}

	.callout-grid p {
		font-size: 0.95rem;
		color: #475569;
		line-height: 1.65;
	}

	.callout-actions {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	@media (max-width: 900px) {
		.service-grid {
			grid-template-columns: 1fr;
		}

		.callout-grid {
			grid-template-columns: 1fr;
			gap: 2rem;
		}
	}

	@media (max-width: 640px) {
		.service-card {
			padding: 1.35rem 1.1rem;
		}

		.outstation-callout {
			padding: 1.5rem 1.15rem;
		}

		.callout-actions .btn {
			width: 100%;
		}
	}
</style>
