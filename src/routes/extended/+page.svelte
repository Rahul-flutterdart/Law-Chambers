<script lang="ts">
	import { base } from '#lib';
	import { Layers, Calendar, ArrowRight, CheckCircle2 } from '@lucide/svelte';
	import { EXTENDED_SERVICES } from '#lib/data/legalData';
</script>

<svelte:head>
	<title>Extended Legal Services | Advocate Saksham Anand • Patna</title>
	<meta name="description" content="Extended and specialized legal proceedings: Court marriage & registration in Bihar, succession certificates, probate of wills, tenancy eviction, defamation, NI Act 138, and medical negligence." />
</svelte:head>

<header class="pagehead">
	<div class="wrap">
		<div class="eyebrow light">
			<Layers size={14} />
			<span>ADDITIONAL LEGAL SPECIALIZATIONS</span>
		</div>
		<h1>Extended Legal Services</h1>
		<p>
			Supplemental areas of legal counsel, court documentation, and representation handled based on record complexity and jurisdiction.
		</p>
	</div>
</header>

<main class="wrap section">
	<div class="extended-list">
		{#each EXTENDED_SERVICES as service, idx}
			<section class="card extended-card card-gold-border">
				<div class="ext-header">
					<div class="ext-num font-heading">{(idx + 1).toString().padStart(2, '0')}</div>
					<div>
						<h2>{service.title}</h2>
						<p class="ext-desc">{service.description}</p>
					</div>
				</div>

				<div class="ext-body">
					<span class="checklist-title font-heading">Key Procedural Steps & Assistance:</span>
					<div class="checklist-grid">
						{#each service.checklist as item}
							<div class="check-box">
								<CheckCircle2 size={16} class="check-icon" />
								<span>{item}</span>
							</div>
						{/each}
					</div>
				</div>

				<div class="ext-footer">
					<span class="ext-rate-note">Consultation: ₹1,000 / 30 Min</span>
					<a href="{base}/appointment" class="btn btn-navy">
						<Calendar size={16} />
						<span>Consult on This Matter</span>
					</a>
				</div>
			</section>
		{/each}
	</div>
</main>

<style>
	.extended-list {
		display: flex;
		flex-direction: column;
		gap: 3rem;
	}

	.extended-card {
		padding: 2.75rem;
		background: #ffffff;
	}

	.ext-header {
		display: flex;
		align-items: flex-start;
		gap: 1.5rem;
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 1.75rem;
		margin-bottom: 2rem;
	}

	.ext-num {
		font-size: 1.8rem;
		font-weight: 700;
		color: var(--gold-500);
		background: var(--parchment-100);
		padding: 0.35rem 0.85rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
		line-height: 1;
		flex-shrink: 0;
	}

	.ext-header h2 {
		font-size: 1.65rem;
		color: var(--navy-950);
		margin-bottom: 0.5rem;
	}

	.ext-desc {
		font-size: 0.95rem;
		color: #475569;
		line-height: 1.7;
	}

	.ext-body {
		margin-bottom: 2rem;
	}

	.checklist-title {
		font-size: 0.85rem;
		color: var(--navy-950);
		letter-spacing: 0.05em;
		display: block;
		margin-bottom: 1rem;
	}

	.checklist-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0.85rem;
	}

	.check-box {
		display: flex;
		align-items: flex-start;
		gap: 0.65rem;
		background: var(--parchment-50);
		border: 1px solid var(--border-subtle);
		padding: 0.75rem 1rem;
		border-radius: var(--radius-sm);
		font-size: 0.88rem;
		color: #334155;
	}

	:global(.check-icon) {
		color: var(--gold-600);
		margin-top: 0.15rem;
		flex-shrink: 0;
	}

	.ext-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1.25rem;
		padding-top: 1.5rem;
		border-top: 1px dashed var(--border-subtle);
	}

	.ext-rate-note {
		font-size: 0.88rem;
		font-weight: 700;
		color: var(--gold-600);
	}

	@media (max-width: 800px) {
		.extended-card {
			padding: 1.75rem;
		}

		.ext-header {
			flex-direction: column;
		}

		.checklist-grid {
			grid-template-columns: 1fr;
		}

		.ext-footer {
			flex-direction: column;
			align-items: flex-start;
		}
	}

	@media (max-width: 640px) {
		.extended-card {
			padding: 1.25rem 1rem;
		}

		.ext-footer .btn {
			width: 100%;
		}
	}
</style>
