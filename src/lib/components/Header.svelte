<script lang="ts">
	import { page } from '$app/state';
	import { base } from '#lib';
	import { Scale, Menu, X, Phone, Calendar, ShieldCheck } from '@lucide/svelte';

	let isMobileNavOpen = $state(false);

	function toggleNav() {
		isMobileNavOpen = !isMobileNavOpen;
	}

	function closeNav() {
		isMobileNavOpen = false;
	}

	const navItems = [
		{ label: 'Home', href: `${base}/` },
		{ label: 'Practice Areas', href: `${base}/practice` },
		{ label: 'Service Areas', href: `${base}/service-areas` },
		{ label: 'Fees', href: `${base}/fees` },
		{ label: 'FAQ', href: `${base}/faq` },
		{ label: 'Blogs', href: `${base}/blog` },
		{ label: 'NRI', href: `${base}/nri` },
		{ label: 'Verify', href: `${base}/verify` },
		{ label: 'Extended', href: `${base}/extended` },
		{ label: 'Contact', href: `${base}/contact` }
	];
</script>

<!-- Top Announcement Utility Bar -->
<header class="utility-bar">
	<div class="wrap utility-content">
		<div class="utility-left">
			<span class="utility-dot"></span>
			<span>ADVOCATE • PATNA HIGH COURT • BIHAR</span>
			<span class="divider-slash">/</span>
			<span class="fee-pill">Flat ₹1,000 / 30 Min Consultation</span>
		</div>
		<div class="utility-right">
			<span class="utility-tag">By Prior Appointment Only</span>
			<a href="{base}/verify" class="verify-link">
				<ShieldCheck size={13} />
				<span>Official Portal</span>
			</a>
		</div>
	</div>
</header>

<!-- Main Navigation -->
<nav class="main-nav">
	<div class="wrap nav-container">
		<a href="{base}/" class="brand-logo" onclick={closeNav}>
			<div class="logo-mark">
				<Scale size={24} />
			</div>
			<div class="brand-text">
				<span class="adv-name font-heading">Saksham Anand</span>
				<span class="adv-title">ADVOCATE • PATNA HIGH COURT</span>
			</div>
		</a>

		<!-- Desktop Navigation Links -->
		<div class="desktop-links">
			{#each navItems as item}
				<a
					href={item.href}
					class="nav-link {page.url.pathname === item.href ? 'active' : ''}"
				>
					{item.label}
				</a>
			{/each}
		</div>

		<!-- Action CTA -->
		<div class="nav-actions">
			<a href="{base}/appointment" class="btn btn-primary nav-cta">
				<Calendar size={16} />
				<span>Book ₹1,000</span>
			</a>

			<button
				type="button"
				class="mobile-toggle-btn"
				onclick={toggleNav}
				aria-label="Toggle navigation menu"
			>
				{#if isMobileNavOpen}
					<X size={26} />
				{:else}
					<Menu size={26} />
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Menu Drawer -->
	{#if isMobileNavOpen}
		<div class="mobile-drawer">
			<div class="mobile-links">
				{#each navItems as item}
					<a
						href={item.href}
						class="mobile-link {page.url.pathname === item.href ? 'active' : ''}"
						onclick={closeNav}
					>
						{item.label}
					</a>
				{/each}
				<div class="mobile-cta-wrap">
					<a href="{base}/appointment" class="btn btn-primary" onclick={closeNav} style="width: 100%;">
						<Calendar size={18} />
						<span>Book Consultation (₹1,000)</span>
					</a>
					<a href="tel:+917543034594" class="btn btn-navy" style="width: 100%;">
						<Phone size={18} />
						<span>Call Chamber (+91 7543034594)</span>
					</a>
				</div>
			</div>
		</div>
	{/if}
</nav>

<style>
	.utility-bar {
		background: var(--navy-950);
		color: #94a3b8;
		font-size: 0.74rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		border-bottom: 1px solid rgba(184, 145, 70, 0.2);
		padding: 0.5rem 0;
	}

	.utility-content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.utility-left {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		color: #e2e8f0;
	}

	.utility-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background-color: var(--gold-400);
	}

	.divider-slash {
		color: rgba(255, 255, 255, 0.2);
	}

	.fee-pill {
		color: var(--gold-300);
		background: rgba(184, 145, 70, 0.15);
		padding: 0.15rem 0.5rem;
		border-radius: 4px;
		border: 1px solid rgba(184, 145, 70, 0.3);
		font-weight: 700;
	}

	.utility-right {
		display: flex;
		align-items: center;
		gap: 1.25rem;
	}

	.utility-tag {
		color: #94a3b8;
	}

	.verify-link {
		color: var(--gold-400);
		text-decoration: none;
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		transition: color 0.2s;
	}

	.verify-link:hover {
		color: #ffffff;
	}

	.main-nav {
		background: #ffffff;
		border-bottom: 1px solid var(--border-subtle);
		position: sticky;
		top: 0;
		z-index: 100;
		box-shadow: 0 4px 20px -2px rgba(12, 21, 39, 0.05);
	}

	.nav-container {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 76px;
	}

	.brand-logo {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		text-decoration: none;
	}

	.logo-mark {
		width: 44px;
		height: 44px;
		border-radius: var(--radius-sm);
		background: var(--navy-950);
		color: var(--gold-400);
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--gold-500);
		transition: transform 0.25s;
	}

	.brand-logo:hover .logo-mark {
		transform: scale(1.05);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
	}

	.adv-name {
		font-size: 1.22rem;
		font-weight: 700;
		color: var(--navy-950);
		line-height: 1.15;
	}

	.adv-title {
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		color: var(--gold-600);
		margin-top: 0.2rem;
	}

	.desktop-links {
		display: none;
		align-items: center;
		gap: 1.15rem;
	}

	.nav-link {
		text-decoration: none;
		font-size: 0.88rem;
		font-weight: 600;
		color: #334155;
		padding: 0.4rem 0.2rem;
		position: relative;
		transition: color 0.2s;
	}

	.nav-link:hover, .nav-link.active {
		color: var(--navy-950);
	}

	.nav-link.active::after {
		content: "";
		position: absolute;
		bottom: -2px;
		left: 0;
		right: 0;
		height: 2px;
		background: var(--gold-500);
		border-radius: 2px;
	}

	.nav-actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.nav-cta {
		padding: 0.65rem 1.15rem;
		font-size: 0.88rem;
	}

	.mobile-toggle-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		background: transparent;
		border: 1px solid var(--border-subtle);
		padding: 0.5rem;
		border-radius: var(--radius-sm);
		color: var(--navy-950);
		cursor: pointer;
	}

	.mobile-drawer {
		background: #ffffff;
		border-top: 1px solid var(--border-subtle);
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
	}

	.mobile-links {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.mobile-link {
		text-decoration: none;
		font-size: 1.05rem;
		font-weight: 600;
		color: var(--navy-950);
		padding: 0.6rem 0.5rem;
		border-radius: var(--radius-sm);
		transition: background 0.2s;
	}

	.mobile-link:hover, .mobile-link.active {
		background: var(--parchment-100);
		color: var(--gold-600);
	}

	.mobile-cta-wrap {
		margin-top: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	@media (min-width: 1100px) {
		.desktop-links {
			display: flex;
		}

		.mobile-toggle-btn {
			display: none;
		}
	}

	@media (max-width: 640px) {
		.utility-right {
			display: none;
		}

		.utility-content {
			justify-content: center;
			text-align: center;
		}

		.divider-slash {
			display: none;
		}

		.utility-left {
			flex-wrap: wrap;
			justify-content: center;
			gap: 0.4rem;
			font-size: 0.68rem;
		}

		.nav-container {
			height: 68px;
		}

		.logo-mark {
			width: 38px;
			height: 38px;
		}

		.adv-name {
			font-size: 1.08rem;
		}

		.adv-title {
			font-size: 0.56rem;
		}

		.nav-cta {
			padding: 0.5rem 0.85rem;
			font-size: 0.8rem;
		}

		.mobile-drawer {
			max-height: calc(100dvh - 68px);
			max-height: calc(100vh - 68px);
			overflow-y: auto;
			-webkit-overflow-scrolling: touch;
			padding: 1.25rem 1rem;
		}
	}

	@media (max-width: 420px) {
		.nav-cta {
			display: none;
		}
	}
</style>
