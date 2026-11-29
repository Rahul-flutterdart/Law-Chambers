<script lang="ts">
	import { base } from '#lib';
	import { Scale, Phone, Mail, MapPin, ShieldCheck, ArrowRight } from '@lucide/svelte';
	import VisitorCounter from './VisitorCounter.svelte';
</script>

<footer class="site-footer">
	<div class="wrap footer-main">
		<div class="footer-grid">
			<!-- Col 1: Identity & Court affiliation -->
			<div class="col-identity">
				<div class="brand-row">
					<div class="logo-mark">
						<Scale size={26} />
					</div>
					<div>
						<span class="adv-name font-heading">Saksham Anand</span>
						<span class="adv-sub">ADVOCATE • PATNA HIGH COURT</span>
					</div>
				</div>

				<p class="chamber-intro">
					Independent litigation practice based in Patna, representing clients before the Hon’ble Patna High Court, District & Sessions Courts, and competent forums across Bihar.
				</p>

				<div class="counter-container">
					<VisitorCounter />
				</div>
			</div>

			<!-- Col 2: Core Practice -->
			<div class="col-links">
				<h4 class="col-title font-heading">Core Practice</h4>
				<ul class="link-list">
					<li><a href="{base}/practice#criminal">Criminal Defence & Bail</a></li>
					<li><a href="{base}/practice#family">Divorce & Matrimonial</a></li>
					<li><a href="{base}/practice#property">Property & Land Partition</a></li>
					<li><a href="{base}/practice#service">Service Writs & High Court</a></li>
					<li><a href="{base}/practice#cyber">Cyber Crime & Account Freezes</a></li>
					<li><a href="{base}/practice#drafting">Legal Drafting & Opinions</a></li>
					<li><a href="{base}/practice#consumer">Consumer & RERA Disputes</a></li>
				</ul>
			</div>

			<!-- Col 3: Navigation & Info -->
			<div class="col-links">
				<h4 class="col-title font-heading">Information</h4>
				<ul class="link-list">
					<li><a href="{base}/service-areas">Service Areas (Bihar & Patna)</a></li>
					<li><a href="{base}/fees">Professional Fees (₹1,000 / 30m)</a></li>
					<li><a href="{base}/faq">Frequently Asked Questions</a></li>
					<li><a href="{base}/blog">Legal Insights & Articles</a></li>
					<li><a href="{base}/nri">NRI & Outstation Assistance</a></li>
					<li><a href="{base}/extended">Extended Legal Services</a></li>
					<li><a href="{base}/verify">Fraud Verification & Identity</a></li>
				</ul>
			</div>

			<!-- Col 4: Chamber Contact & Appointment -->
			<div class="col-contact">
				<h4 class="col-title font-heading">Chamber Contact</h4>
				<div class="contact-items">
					<div class="c-item">
						<MapPin size={18} class="c-icon" />
						<div>
							<strong>Chamber Location</strong>
							<p><a href="https://www.google.com/maps/place/Advocate+Saksham+Anand/@25.6383427,85.0566395,17z/data=!3m1!4b1!4m6!3m5!1s0x39ed5797af367d75:0xec17bd099bf4c2e9!8m2!3d25.6383427!4d85.0566395!16s%2Fg%2F11zzqf600h?hl=en&entry=ttu" target="_blank" rel="noopener noreferrer">Advocate Saksham Anand, Patna (Open on Google Maps ↗)</a></p>
						</div>
					</div>

					<div class="c-item">
						<Phone size={18} class="c-icon" />
						<div>
							<strong>Direct Telephone / WhatsApp</strong>
							<p><a href="tel:+917543034594">+91 7543034594</a></p>
						</div>
					</div>

					<div class="c-item">
						<Mail size={18} class="c-icon" />
						<div>
							<strong>Chamber Email</strong>
							<p><a href="mailto:sakshamanand20@gmail.com">sakshamanand20@gmail.com</a></p>
						</div>
					</div>
				</div>

				<div class="cta-box">
					<span class="cta-note">Consultation Fee: Flat ₹1,000 per 30 minutes</span>
					<a href="{base}/appointment" class="btn btn-primary" style="width: 100%; margin-top: 0.6rem;">
						<span>Book Consultation</span>
						<ArrowRight size={16} />
					</a>
				</div>
			</div>
		</div>

		<!-- Statutory Disclaimer Divider -->
		<div class="disclaimer-bar">
			<div class="disclaimer-badge">
				<ShieldCheck size={16} />
				<span>BAR COUNCIL OF INDIA STATUTORY NOTICE</span>
			</div>
			<p>
				In accordance with the rules of the Bar Council of India, this website is intended solely for general informational purposes and does not solicit work or advertise legal services. The information provided does not create an advocate-client relationship and should not be construed as legal advice or an assurance of judicial outcome.
			</p>
		</div>

		<!-- Bottom Copyright Bar -->
		<div class="copyright-bar">
			<span>© 2026 Advocate Saksham Anand. All rights reserved.</span>
			<div class="legal-pills">
				<span>Patna High Court</span>
				<span>•</span>
				<span>Bihar Bar Council</span>
				<span>•</span>
				<a href="{base}/verify" style="color: var(--gold-400); text-decoration: none;">Verify Official Identity</a>
			</div>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		background: radial-gradient(circle at 10% 20%, var(--navy-900) 0%, var(--navy-950) 100%);
		color: #cbd5e1;
		border-top: 2px solid var(--gold-500);
		margin-top: auto;
		position: relative;
	}

	.footer-main {
		padding: 5rem 1.5rem 2rem;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1fr 1.3fr;
		gap: 3rem;
		margin-bottom: 3.5rem;
	}

	.brand-row {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		margin-bottom: 1.25rem;
	}

	.logo-mark {
		width: 44px;
		height: 44px;
		border-radius: var(--radius-sm);
		background: var(--navy-800);
		color: var(--gold-400);
		border: 1px solid var(--gold-500);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.adv-name {
		font-size: 1.25rem;
		font-weight: 700;
		color: #ffffff;
		display: block;
		line-height: 1.15;
	}

	.adv-sub {
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		color: var(--gold-400);
		display: block;
		margin-top: 0.2rem;
	}

	.chamber-intro {
		font-size: 0.88rem;
		color: #94a3b8;
		line-height: 1.6;
		margin-bottom: 1.5rem;
	}

	.counter-container {
		margin-top: 1rem;
	}

	.col-title {
		font-size: 0.95rem;
		color: #ffffff;
		letter-spacing: 0.08em;
		margin-bottom: 1.25rem;
		position: relative;
		padding-bottom: 0.5rem;
	}

	.col-title::after {
		content: "";
		position: absolute;
		bottom: 0;
		left: 0;
		width: 28px;
		height: 2px;
		background: var(--gold-500);
	}

	.link-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.link-list a {
		color: #94a3b8;
		text-decoration: none;
		font-size: 0.88rem;
		transition: color 0.2s, transform 0.2s;
		display: inline-block;
	}

	.link-list a:hover {
		color: var(--gold-300);
		transform: translateX(3px);
	}

	.contact-items {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.c-item {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		font-size: 0.86rem;
	}

	:global(.c-icon) {
		color: var(--gold-400);
		margin-top: 0.2rem;
		flex-shrink: 0;
	}

	.c-item strong {
		color: #ffffff;
		font-size: 0.84rem;
		display: block;
	}

	.c-item p, .c-item a {
		color: #94a3b8;
		text-decoration: none;
	}

	.c-item a:hover {
		color: var(--gold-300);
	}

	.cta-box {
		background: rgba(16, 28, 52, 0.6);
		border: 1px solid rgba(184, 145, 70, 0.25);
		border-radius: var(--radius-sm);
		padding: 1rem;
		text-align: center;
	}

	.cta-note {
		font-size: 0.78rem;
		color: var(--gold-300);
		font-weight: 600;
	}

	.disclaimer-bar {
		background: rgba(6, 11, 24, 0.6);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: var(--radius-md);
		padding: 1.25rem 1.5rem;
		margin-bottom: 2rem;
	}

	.disclaimer-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-family: 'Cinzel', serif;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: var(--gold-400);
		margin-bottom: 0.5rem;
	}

	.disclaimer-bar p {
		font-size: 0.8rem;
		color: #64748b;
		line-height: 1.55;
	}

	.copyright-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1rem;
		padding-top: 1.5rem;
		border-top: 1px solid rgba(255, 255, 255, 0.08);
		font-size: 0.8rem;
		color: #64748b;
	}

	.legal-pills {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	@media (max-width: 1024px) {
		.footer-grid {
			grid-template-columns: 1fr 1fr;
			gap: 2.5rem;
		}
	}

	@media (max-width: 640px) {
		.footer-grid {
			grid-template-columns: 1fr;
			gap: 2rem;
		}

		.disclaimer-bar {
			padding: 1rem 0.85rem;
		}

		.c-item p {
			word-break: break-word;
		}

		.copyright-bar {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.75rem;
		}
	}
</style>
