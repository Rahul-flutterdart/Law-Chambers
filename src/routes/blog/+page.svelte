<script lang="ts">
	import { base } from '#lib';
	import { BookOpen, Calendar, Clock, ArrowRight, X } from '@lucide/svelte';
	import { BLOG_POSTS } from '#lib/data/legalData';
	import type { BlogPost } from '#lib/types';

	let activePost = $state<BlogPost | null>(null);

	function openPost(post: BlogPost) {
		activePost = post;
	}

	function closePost() {
		activePost = null;
	}
</script>

<svelte:head>
	<title>Legal Insights & Blog | Advocate Saksham Anand • Patna High Court</title>
	<meta name="description" content="Plain-language legal explainers by Advocate Saksham Anand on bail preparation, land due diligence in Bihar, unfreezing bank accounts, and Patna High Court writ petitions." />
</svelte:head>

<header class="pagehead">
	<div class="wrap">
		<div class="eyebrow light">
			<BookOpen size={14} />
			<span>LEGAL ESSAYS & COMMENTARY</span>
		</div>
		<h1>Legal Insights & Explainers</h1>
		<p>
			Informational articles authored to demystify complex procedural aspects of criminal law, land revenue in Bihar, constitutional remedies, and cyber law for clients and citizens.
		</p>
	</div>
</header>

<main class="wrap section">
	<div class="blog-grid">
		{#each BLOG_POSTS as post}
			<article class="card blog-card card-gold-border">
				<div class="blog-meta">
					<span class="badge-gold">{post.category}</span>
					<div class="meta-right">
						<span><Calendar size={13} style="display:inline; vertical-align:middle;" /> {post.date}</span>
						<span>•</span>
						<span><Clock size={13} style="display:inline; vertical-align:middle;" /> {post.readTime}</span>
					</div>
				</div>

				<h2 class="blog-title">{post.title}</h2>
				<p class="blog-summary">{post.summary}</p>

				<button type="button" class="btn btn-outline read-btn" onclick={() => openPost(post)}>
					<span>Read Complete Article</span>
					<ArrowRight size={15} />
				</button>
			</article>
		{/each}
	</div>

	<!-- Reading Modal -->
	{#if activePost}
		<div
			class="modal-backdrop"
			onclick={closePost}
			onkeydown={(e) => e.key === 'Escape' && closePost()}
			role="button"
			tabindex="0"
			aria-label="Close modal background"
		>
			<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
			<div
				class="modal-card"
				onclick={(e) => e.stopPropagation()}
				onkeydown={(e) => e.stopPropagation()}
				role="document"
			>
				<button type="button" class="close-btn" onclick={closePost} aria-label="Close article">
					<X size={22} />
				</button>

				<div class="modal-header">
					<div class="badge-gold" style="margin-bottom: 0.75rem;">{activePost.category}</div>
					<h2>{activePost.title}</h2>
					<div class="modal-meta">
						<span>Published: {activePost.date}</span>
						<span>•</span>
						<span>{activePost.readTime}</span>
						<span>•</span>
						<span>By Adv. Saksham Anand</span>
					</div>
				</div>

				<div class="modal-content">
					{#each activePost.content as paragraph}
						<p>{paragraph}</p>
					{/each}
				</div>

				<div class="modal-footer">
					<div class="footer-note">
						* This article is published for educational/informational awareness and does not substitute for tailored legal advice on your specific matter.
					</div>
					<a href="{base}/appointment" class="btn btn-primary" onclick={closePost}>
						<span>Discuss Your Matter (₹1,000 / 30m)</span>
						<ArrowRight size={16} />
					</a>
				</div>
			</div>
		</div>
	{/if}
</main>

<style>
	.blog-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 2.5rem;
	}

	.blog-card {
		padding: 2.25rem;
		background: #ffffff;
		display: flex;
		flex-direction: column;
	}

	.blog-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.25rem;
	}

	.meta-right {
		font-size: 0.78rem;
		color: #64748b;
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}

	.blog-title {
		font-size: 1.4rem;
		color: var(--navy-950);
		line-height: 1.35;
		margin-bottom: 0.85rem;
	}

	.blog-summary {
		font-size: 0.92rem;
		color: #475569;
		line-height: 1.65;
		margin-bottom: 1.75rem;
		flex: 1;
	}

	.read-btn {
		align-self: flex-start;
		font-size: 0.88rem;
	}

	/* Modal Styles */
	.modal-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(6, 11, 24, 0.85);
		backdrop-filter: blur(8px);
		z-index: 1000;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		animation: fadeIn 0.25s ease;
		cursor: default;
	}

	.modal-card {
		background: #ffffff;
		border: 1px solid var(--gold-400);
		border-radius: var(--radius-lg);
		max-width: 760px;
		width: 100%;
		max-height: 85vh;
		overflow-y: auto;
		padding: 3rem 2.5rem;
		position: relative;
		box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5);
		cursor: auto;
	}

	.close-btn {
		position: absolute;
		top: 1.5rem;
		right: 1.5rem;
		background: var(--parchment-100);
		border: 1px solid var(--border-subtle);
		border-radius: 50%;
		width: 38px;
		height: 38px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		color: var(--navy-950);
	}

	.close-btn:hover {
		background: var(--gold-100);
		color: var(--gold-600);
	}

	.modal-header {
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 1.5rem;
		margin-bottom: 2rem;
	}

	.modal-header h2 {
		font-size: 1.85rem;
		color: var(--navy-950);
		line-height: 1.3;
		margin-bottom: 0.65rem;
	}

	.modal-meta {
		font-size: 0.82rem;
		color: #64748b;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		flex-wrap: wrap;
	}

	.modal-content {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		font-size: 1rem;
		color: #334155;
		line-height: 1.8;
		margin-bottom: 2.5rem;
	}

	.modal-footer {
		border-top: 1px dashed var(--border-subtle);
		padding-top: 1.5rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1.25rem;
	}

	.footer-note {
		font-size: 0.78rem;
		color: #94a3b8;
		max-width: 420px;
	}

	@media (max-width: 900px) {
		.blog-grid {
			grid-template-columns: 1fr;
		}

		.modal-card {
			padding: 2rem 1.5rem;
		}

		.modal-footer {
			flex-direction: column;
			align-items: flex-start;
		}
	}

	@media (max-width: 640px) {
		.modal-backdrop {
			padding: 0.5rem;
		}

		.modal-card {
			padding: 1.5rem 1.15rem 1.25rem;
			max-height: calc(100dvh - 1rem);
			max-height: calc(100vh - 1rem);
		}

		.close-btn {
			top: 1rem;
			right: 1rem;
			width: 32px;
			height: 32px;
		}

		.modal-header h2 {
			font-size: 1.35rem;
		}

		.modal-content {
			font-size: 0.92rem;
			line-height: 1.65;
		}

		.modal-footer .btn {
			width: 100%;
		}
	}
</style>
