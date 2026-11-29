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
		Calendar,
		ArrowRight,
		CheckCircle2,
		Search
	} from '@lucide/svelte';
	import { PRACTICE_AREAS } from '#lib/data/legalData';
	import type { PracticeArea } from '#lib/types';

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

	let searchQuery = $state('');

	let filteredAreas = $derived(
		PRACTICE_AREAS.filter(
			(a: PracticeArea) =>
				a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				a.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
				a.remedies.some((r: string) => r.toLowerCase().includes(searchQuery.toLowerCase()))
		)
	);
</script>

<svelte:head>
	<title>Practice Areas | Advocate Saksham Anand • Patna High Court</title>
	<meta name="description" content="Explore legal practice areas handled by Advocate Saksham Anand before the Patna High Court and District Courts: Criminal Defence, Bail, Property, Family, Writs, Cyber, and Drafting." />
</svelte:head>

<header class="pagehead">
	<div class="wrap">
		<div class="eyebrow light">
			<Scale size={14} />
			<span>LEGAL PRACTICE & REMEDIES</span>
		</div>
		<h1>Practice Areas</h1>
		<p>
			Detailed information regarding the principal areas of litigation, advisory, drafting, and court representation undertaken before the Patna High Court and competent forums across Bihar.
		</p>
	</div>
</header>

<main class="wrap section">
	<!-- Filter & Search Bar -->
	<div class="filter-bar">
		<div class="search-input-wrap">
			<Search size={18} class="search-icon" />
			<input
				type="text"
				class="search-input"
				placeholder="Search by legal issue (e.g. bail, FIR, partition, writ, cyber)..."
				bind:value={searchQuery}
			/>
		</div>
		<div class="fee-pill-inline">
			<span>Consultation Fee: Flat ₹1,000 / 30 Min</span>
		</div>
	</div>

	<!-- Practice Areas List -->
	<div class="practice-details-list">
		{#each filteredAreas as area}
			{@const Icon = iconMap[area.iconName] || Scale}
			<section id={area.id} class="card practice-detail-card card-gold-border">
				<div class="detail-header">
					<div class="header-left">
						<span class="area-badge font-heading">{area.num}</span>
						<div>
							<h2>{area.title}</h2>
							<p class="area-summary">{area.summary}</p>
						</div>
					</div>
					<div class="area-icon-wrap">
						<Icon size={26} />
					</div>
				</div>

				<div class="detail-body">
					<div class="text-block">
						<h3>Scope of Legal Assistance</h3>
						<p>{area.details}</p>
					</div>

					<div class="remedies-block">
						<h3>Key Remedies & Procedures Pursued</h3>
						<ul class="remedies-grid">
							{#each area.remedies as remedy}
								<li class="remedy-item">
									<CheckCircle2 size={16} class="remedy-check" />
									<span>{remedy}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>

				<div class="detail-footer">
					<div class="ethics-note">
						<span>* Scope and maintainability of relief depend upon factual record, jurisdiction, limitation, and judicial roster.</span>
					</div>
					<a href="{base}/appointment" class="btn btn-navy">
						<Calendar size={16} />
						<span>Schedule 30-Min Consultation (₹1,000)</span>
					</a>
				</div>
			</section>
		{/each}

		{#if filteredAreas.length === 0}
			<div class="empty-state card text-center">
				<p>No practice area matched your query "{searchQuery}".</p>
				<button type="button" class="btn btn-outline" onclick={() => (searchQuery = '')}>
					Clear Search Filter
				</button>
			</div>
		{/if}
	</div>
</main>

<style>
	.filter-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1.25rem;
		margin-bottom: 3rem;
		background: #ffffff;
		padding: 1.25rem 1.5rem;
		border-radius: var(--radius-md);
		border: 1px solid var(--border-subtle);
		box-shadow: var(--shadow-subtle);
	}

	.search-input-wrap {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex: 1;
		min-width: 280px;
	}

	:global(.search-icon) {
		color: var(--gold-600);
	}

	.search-input {
		width: 100%;
		border: none;
		outline: none;
		font-family: inherit;
		font-size: 0.95rem;
		color: var(--text-main);
	}

	.fee-pill-inline {
		background: var(--gold-100);
		border: 1px solid var(--border-gold);
		color: var(--gold-600);
		font-size: 0.82rem;
		font-weight: 700;
		padding: 0.4rem 0.9rem;
		border-radius: 9999px;
		letter-spacing: 0.03em;
	}

	.practice-details-list {
		display: flex;
		flex-direction: column;
		gap: 3rem;
	}

	.practice-detail-card {
		padding: 2.5rem;
		background: #ffffff;
	}

	.detail-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 2rem;
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 1.75rem;
		margin-bottom: 2rem;
	}

	.header-left {
		display: flex;
		align-items: flex-start;
		gap: 1.5rem;
	}

	.area-badge {
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--gold-500);
		background: var(--parchment-100);
		padding: 0.4rem 0.85rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
		line-height: 1;
	}

	.header-left h2 {
		font-size: 1.65rem;
		color: var(--navy-950);
		margin-bottom: 0.4rem;
	}

	.area-summary {
		font-size: 1rem;
		color: #64748b;
		line-height: 1.5;
	}

	.area-icon-wrap {
		width: 52px;
		height: 52px;
		border-radius: var(--radius-md);
		background: var(--navy-950);
		color: var(--gold-400);
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--gold-500);
		flex-shrink: 0;
	}

	.detail-body {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: 3rem;
		margin-bottom: 2rem;
	}

	.detail-body h3 {
		font-size: 1.15rem;
		color: var(--navy-950);
		margin-bottom: 0.85rem;
		font-family: 'Cinzel', serif;
		letter-spacing: 0.03em;
	}

	.text-block p {
		font-size: 0.95rem;
		color: #475569;
		line-height: 1.75;
	}

	.remedies-grid {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.remedy-item {
		display: flex;
		align-items: flex-start;
		gap: 0.65rem;
		font-size: 0.88rem;
		color: #334155;
		background: var(--parchment-50);
		padding: 0.55rem 0.85rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
	}

	:global(.remedy-check) {
		color: var(--gold-600);
		margin-top: 0.15rem;
		flex-shrink: 0;
	}

	.detail-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1.5rem;
		padding-top: 1.5rem;
		border-top: 1px dashed var(--border-subtle);
	}

	.ethics-note {
		font-size: 0.78rem;
		color: #94a3b8;
		max-width: 520px;
	}

	.empty-state {
		padding: 3rem;
	}

	@media (max-width: 1024px) {
		.detail-body {
			grid-template-columns: 1fr;
			gap: 2rem;
		}
	}

	@media (max-width: 640px) {
		.practice-detail-card {
			padding: 1.25rem 1rem;
		}

		.detail-header {
			flex-direction: column;
			gap: 1rem;
		}

		.header-left {
			flex-direction: column;
			gap: 0.75rem;
		}

		.detail-footer {
			flex-direction: column;
			align-items: flex-start;
			gap: 1rem;
		}

		.detail-footer .btn {
			width: 100%;
		}
	}
</style>
