<script lang="ts">
	import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Calendar, Scale } from '@lucide/svelte';

	let senderName = $state('');
	let senderPhone = $state('');
	let senderEmail = $state('');
	let message = $state('');
	let isSent = $state(false);

	function handleContactSubmit(e: SubmitEvent) {
		e.preventDefault();
		isSent = true;
	}
</script>

<svelte:head>
	<title>Contact Office | Advocate Saksham Anand • Patna High Court</title>
	<meta name="description" content="Contact the chamber of Advocate Saksham Anand: Office near Patna High Court, direct telephone (+91 XXXXX XXXXX), email, and Google Maps location." />
</svelte:head>

<header class="pagehead">
	<div class="wrap">
		<div class="eyebrow light">
			<Phone size={14} />
			<span>OFFICE COORDINATION</span>
		</div>
		<h1>Contact the Office</h1>
		<p>
			Get in touch for consultation coordination, document submissions, urgent listing inquiries, or official verifications.
		</p>
	</div>
</header>

<main class="wrap section">
	<!-- 4 Contact Info Cards -->
	<div class="grid-4 contact-cards-grid">
		<div class="card contact-tile">
			<div class="tile-icon"><Phone size={22} /></div>
			<h3>Phone / WhatsApp</h3>
			<p class="tile-val"><a href="tel:+91XXXXXXXXXX">+91 XXXXX XXXXX</a></p>
			<span class="tile-sub">Consultation coordination & urgent listings</span>
		</div>

		<div class="card contact-tile">
			<div class="tile-icon"><Mail size={22} /></div>
			<h3>Chamber Email</h3>
			<p class="tile-val"><a href="mailto:your@email.com">your@email.com</a></p>
			<span class="tile-sub">Send scanned records & petitions</span>
		</div>

		<div class="card contact-tile">
			<div class="tile-icon"><MapPin size={22} /></div>
			<h3>Chamber Address</h3>
			<p class="tile-val">Patna High Court Vicinity</p>
			<span class="tile-sub">Bailey Road / Collectorate, Patna, Bihar — 800001</span>
		</div>

		<div class="card contact-tile">
			<div class="tile-icon"><Clock size={22} /></div>
			<h3>Chamber Hours</h3>
			<p class="tile-val">By Prior Appointment</p>
			<span class="tile-sub">Mon – Sat: 4:30 PM – 8:00 PM (Post-court)</span>
		</div>
	</div>

	<!-- Form & Google Maps Layout -->
	<div class="contact-main-grid">
		<!-- Left: Quick Message Form -->
		<div class="card form-card card-gold-border">
			<div class="eyebrow">DIRECT INQUIRY</div>
			<h2>Send a Message to the Chamber</h2>
			<p class="form-desc">
				Please describe your query briefly. Our office will respond with availability and next steps.
			</p>

			{#if !isSent}
				<form onsubmit={handleContactSubmit} class="contact-form">
					<div class="form-group">
						<label class="form-label" for="contact-name">Your Full Name</label>
						<input
							id="contact-name"
							type="text"
							class="form-input"
							placeholder="Enter your name"
							bind:value={senderName}
							required
						/>
					</div>

					<div class="grid-2" style="gap: 1rem;">
						<div class="form-group">
							<label class="form-label" for="contact-phone">Phone Number</label>
							<input
								id="contact-phone"
								type="tel"
								class="form-input"
								placeholder="+91 XXXXX XXXXX"
								bind:value={senderPhone}
								required
							/>
						</div>

						<div class="form-group">
							<label class="form-label" for="contact-email">Email Address</label>
							<input
								id="contact-email"
								type="email"
								class="form-input"
								placeholder="your@email.com"
								bind:value={senderEmail}
							/>
						</div>
					</div>

					<div class="form-group">
						<label class="form-label" for="contact-message">Message / Matter Brief</label>
						<textarea
							id="contact-message"
							class="form-textarea"
							rows={5}
							placeholder="Mention the court, FIR/case number (if any), and your immediate question..."
							bind:value={message}
							required
						></textarea>
					</div>

					<button type="submit" class="btn btn-primary" style="width: 100%;">
						<Send size={16} />
						<span>Send Message</span>
					</button>

					<p class="form-disclaimer">
						* Please do not share passwords, OTPs, or confidential banking information.
					</p>
				</form>
			{:else}
				<div class="sent-success animate-fade">
					<CheckCircle2 size={44} class="success-icon" />
					<h3>Message Received</h3>
					<p>
						Thank you, <strong>{senderName}</strong>. Our office has received your query and will contact you via {senderPhone}.
					</p>
					<a href="/appointment" class="btn btn-navy" style="margin-top: 1rem;">
						<Calendar size={16} />
						<span>Schedule 30-Min Consultation (₹1,000)</span>
					</a>
				</div>
			{/if}
		</div>

		<!-- Right: Location & Google Maps Embed -->
		<div class="card map-card">
			<div class="map-header">
				<div class="eyebrow">CHAMBER LOCATION</div>
				<h3>Patna High Court & District Court Location</h3>
				<p class="map-sub">
					Conveniently situated adjacent to the High Court of Judicature at Patna and District Collectorate.
				</p>
			</div>

			<!-- Google Maps Interactive Embed -->
			<div class="google-maps-frame">
				<iframe
					title="Patna High Court Location"
					src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.8860265691456!2d85.1226768!3d25.6087114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed583fe4e2dc37%3A0xe543e2e01df37e2!2sPatna%20High%20Court!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
					width="100%"
					height="360"
					style="border:0;"
					allowfullscreen={false}
					loading="lazy"
					referrerpolicy="no-referrer-when-downgrade"
				></iframe>
			</div>

			<div class="map-meta">
				<div class="meta-row">
					<MapPin size={16} class="meta-icon" />
					<span>Patna High Court, Jawaharlal Nehru Marg (Bailey Road), Patna, Bihar — 800001</span>
				</div>
				<div class="meta-row">
					<Scale size={16} class="meta-icon" />
					<span>Prior appointment mandatory before visiting chambers</span>
				</div>
			</div>
		</div>
	</div>
</main>

<style>
	.contact-cards-grid {
		margin-bottom: 3.5rem;
		gap: 1.5rem;
	}

	.contact-tile {
		padding: 2rem 1.5rem;
		background: #ffffff;
		text-align: center;
	}

	.tile-icon {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		background: var(--parchment-100);
		color: var(--navy-950);
		border: 1px solid var(--border-subtle);
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1.25rem;
	}

	.contact-tile h3 {
		font-size: 1.05rem;
		color: var(--navy-950);
		margin-bottom: 0.5rem;
	}

	.tile-val {
		font-weight: 700;
		font-size: 1.02rem;
		color: var(--navy-950);
		margin-bottom: 0.35rem;
	}

	.tile-val a {
		color: var(--navy-950);
		text-decoration: none;
	}

	.tile-val a:hover {
		color: var(--gold-600);
	}

	.tile-sub {
		font-size: 0.8rem;
		color: #64748b;
	}

	.contact-main-grid {
		display: grid;
		grid-template-columns: 1.15fr 1fr;
		gap: 3rem;
		align-items: start;
	}

	.form-card {
		padding: 2.75rem;
		background: #ffffff;
	}

	.form-card h2 {
		font-size: 1.85rem;
		margin-bottom: 0.5rem;
		color: var(--navy-950);
	}

	.form-desc {
		font-size: 0.92rem;
		color: #64748b;
		margin-bottom: 2rem;
		line-height: 1.6;
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.form-disclaimer {
		font-size: 0.78rem;
		color: #94a3b8;
		text-align: center;
	}

	.sent-success {
		text-align: center;
		padding: 2.5rem 1rem;
	}

	:global(.success-icon) {
		color: #10b981;
		margin: 0 auto 1rem;
	}

	.sent-success h3 {
		font-size: 1.6rem;
		margin-bottom: 0.5rem;
	}

	.sent-success p {
		font-size: 0.95rem;
		color: #475569;
		margin-bottom: 1.5rem;
	}

	.map-card {
		padding: 2rem;
		background: #ffffff;
	}

	.map-header {
		margin-bottom: 1.25rem;
	}

	.map-header h3 {
		font-size: 1.35rem;
		color: var(--navy-950);
		margin-bottom: 0.35rem;
	}

	.map-sub {
		font-size: 0.86rem;
		color: #64748b;
	}

	.google-maps-frame {
		border-radius: var(--radius-sm);
		overflow: hidden;
		border: 1px solid var(--border-subtle);
		margin-bottom: 1.25rem;
	}

	.map-meta {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.meta-row {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		font-size: 0.86rem;
		color: #475569;
	}

	:global(.meta-icon) {
		color: var(--gold-600);
		flex-shrink: 0;
	}

	@media (max-width: 1024px) {
		.contact-main-grid {
			grid-template-columns: 1fr;
			gap: 2.5rem;
		}
	}

	@media (max-width: 640px) {
		.form-card, .map-card {
			padding: 1.75rem 1.25rem;
		}
	}
</style>
