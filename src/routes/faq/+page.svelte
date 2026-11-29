<script lang="ts">
	import { base } from '#lib';
	import { HelpCircle, Search, Calendar, ArrowRight } from '@lucide/svelte';
	import { FAQ_LIST } from '#lib/data/legalData';
	import type { FAQItem } from '#lib/types';

	let searchQuery = $state('');
	let selectedCategory = $state('All');

	const categories = ['All', 'Consultation & Fees', 'Practice & Courts', 'Documents & Preparation', 'NRI & Remote Clients', 'Ethics & Safety'];

	let filteredFaqs = $derived(
		FAQ_LIST.filter((item: FAQItem) => {
			const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
			const matchesQuery =
				item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
				item.a.toLowerCase().includes(searchQuery.toLowerCase());
			return matchesCategory && matchesQuery;
		})
	);
</script>

<svelte:head>
	<title>Frequently Asked Questions | Advocate Saksham Anand</title>
	<meta name="description" content="Answers to common questions regarding court consultations, fees (₹1,000 / 30m), bail urgency, Patna High Court procedures, property documents, and remote video meetings." />
</svelte:head>

<header class="pagehead">
	<div class="wrap">
		<div class="eyebrow light">
			<HelpCircle size={14} />
			<span>LEGAL ADVISORY FAQ</span>
		</div>
		<h1>Frequently Asked Questions</h1>
		<p>
			Answers to common inquiries regarding procedural steps, consultations, documentation, and court appearances before scheduling an appointment.
		</p>
	</div>
</header>

<main class="wrap wrap-narrow section">
	<!-- Filter & Search Controls -->
	<div class="faq-controls">
		<div class="search-box">
			<Search size={18} class="search-icon" />
			<input
				type="text"
				placeholder="Search questions or keywords..."
				bind:value={searchQuery}
			/>
		</div>

		<div class="category-tabs">
			{#each categories as cat}
				<button
					type="button"
					class="cat-tab {selectedCategory === cat ? 'active' : ''}"
					onclick={() => (selectedCategory = cat)}
				>
					{cat}
				</button>
			{/each}
		</div>
	</div>

	<!-- FAQ Accordion List -->
	<div class="faq-accordion-group">
		{#each filteredFaqs as item}
			<details class="faq-card card">
				<summary class="faq-q">
					<span>{item.q}</span>
					<span class="faq-badge">{item.category}</span>
				</summary>
				<div class="faq-a">
					<p>{item.a}</p>
				</div>
			</details>
		{/each}

		{#if filteredFaqs.length === 0}
			<div class="card text-center" style="padding: 3rem;">
				<p>No questions matched your criteria.</p>
				<button
					type="button"
					class="btn btn-outline"
					style="margin-top: 1rem;"
					onclick={() => {
						searchQuery = '';
						selectedCategory = 'All';
					}}
				>
					Reset Filters
				</button>
			</div>
		{/if}
	</div>

	<!-- Still have questions? -->
	<div class="contact-prompt card card-gold-border text-center">
		<h3>Have a Specific Question About Your Case?</h3>
		<p>
			Book a focused 30-minute consultation (₹1,000) to review your specific legal documents and procedural status.
		</p>
		<div class="prompt-buttons">
			<a href="{base}/appointment" class="btn btn-primary">
				<Calendar size={18} />
				<span>Book 30-Min Consultation</span>
			</a>
			<a href="{base}/contact" class="btn btn-navy">
				<span>Contact Office</span>
			</a>
		</div>
	</div>
</main>

<style>
	.faq-controls {
		margin-bottom: 2.5rem;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.search-box {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: #ffffff;
		padding: 1rem 1.25rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
		box-shadow: var(--shadow-subtle);
	}

	:global(.search-icon) {
		color: var(--gold-600);
	}

	.search-box input {
		width: 100%;
		border: none;
		outline: none;
		font-family: inherit;
		font-size: 0.95rem;
	}

	.category-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.cat-tab {
		background: #ffffff;
		border: 1px solid var(--border-subtle);
		padding: 0.45rem 0.9rem;
		border-radius: 9999px;
		font-size: 0.82rem;
		font-weight: 600;
		color: #475569;
		cursor: pointer;
		transition: all 0.2s;
	}

	.cat-tab:hover {
		border-color: var(--gold-400);
		color: var(--navy-950);
	}

	.cat-tab.active {
		background: var(--navy-950);
		color: var(--gold-300);
		border-color: var(--navy-950);
	}

	.faq-accordion-group {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-bottom: 3.5rem;
	}

	.faq-card {
		background: #ffffff;
		padding: 1.5rem 1.75rem;
		cursor: pointer;
	}

	.faq-q {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 1.1rem;
		font-weight: 600;
		color: var(--navy-950);
		list-style: none;
		gap: 1.25rem;
	}

	.faq-q::-webkit-details-marker {
		display: none;
	}

	.faq-badge {
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		background: var(--parchment-100);
		color: var(--gold-600);
		border: 1px solid var(--border-subtle);
		padding: 0.25rem 0.6rem;
		border-radius: 9999px;
		flex-shrink: 0;
	}

	.faq-a {
		margin-top: 1.25rem;
		padding-top: 1.25rem;
		border-top: 1px dashed var(--border-subtle);
		font-size: 0.95rem;
		color: #475569;
		line-height: 1.7;
	}

	.contact-prompt {
		padding: 2.75rem 2rem;
		background: var(--parchment-100);
	}

	.contact-prompt h3 {
		font-size: 1.6rem;
		margin-bottom: 0.5rem;
	}

	.contact-prompt p {
		font-size: 0.95rem;
		color: #475569;
		margin-bottom: 1.5rem;
		max-width: 520px;
		margin-left: auto;
		margin-right: auto;
	}

	.prompt-buttons {
		display: flex;
		justify-content: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.text-center {
		text-align: center;
	}

	@media (max-width: 640px) {
		.faq-card {
			padding: 1.25rem 1rem;
		}

		.faq-q {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.5rem;
			font-size: 1rem;
		}

		.category-tabs {
			overflow-x: auto;
			padding-bottom: 0.5rem;
			-webkit-overflow-scrolling: touch;
		}

		.cat-tab {
			flex-shrink: 0;
			white-space: nowrap;
		}

		.prompt-buttons {
			flex-direction: column;
			width: 100%;
		}

		.prompt-buttons .btn {
			width: 100%;
		}
	}
</style>
