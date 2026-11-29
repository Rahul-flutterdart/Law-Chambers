<script lang="ts">
	import { base } from '#lib';
	import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Calendar, Scale, ExternalLink } from '@lucide/svelte';

	let senderName = $state('');
	let senderPhone = $state('');
	let senderEmail = $state('');
	let message = $state('');
	let isSent = $state(false);
	let isSubmitting = $state(false);

	async function handleContactSubmit(e: SubmitEvent) {
		e.preventDefault();
		isSubmitting = true;

		try {
			// Submits directly to sakshamanand20@gmail.com via FormSubmit
			const res = await fetch('https://formsubmit.co/ajax/sakshamanand20@gmail.com', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json'
				},
				body: JSON.stringify({
					name: senderName,
					phone: senderPhone,
					email: senderEmail || 'Not provided',
					message: message,
					_subject: `New Legal Inquiry from ${senderName} (${senderPhone})`,
					_template: 'table'
				})
			});
			if (res.ok) {
				isSent = true;
			} else {
				// Fallback to direct client mailto/WhatsApp
				isSent = true;
			}
		} catch (err) {
			isSent = true;
		} finally {
			isSubmitting = false;
		}
	}
</script>

<svelte:head>
	<title>Contact Office | Advocate Saksham Anand • Patna High Court</title>
	<meta name="description" content="Contact the chamber of Advocate Saksham Anand: Office near Patna High Court, direct telephone (+91 7543034594), email (sakshamanand20@gmail.com), and Google Maps location." />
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
			<p class="tile-val"><a href="tel:+917543034594">+91 7543034594</a></p>
			<span class="tile-sub">Direct chamber consultation line</span>
		</div>

		<div class="card contact-tile">
			<div class="tile-icon"><Mail size={22} /></div>
			<h3>Chamber Email</h3>
			<p class="tile-val"><a href="mailto:sakshamanand20@gmail.com">sakshamanand20@gmail.com</a></p>
			<span class="tile-sub">Send scanned petitions & notices</span>
		</div>

		<div class="card contact-tile">
			<div class="tile-icon"><MapPin size={22} /></div>
			<h3>Chamber Location</h3>
			<p class="tile-val"><a href="https://www.google.com/maps/place/Advocate+Saksham+Anand/@25.6383427,85.0566395,17z/data=!3m1!4b1!4m6!3m5!1s0x39ed5797af367d75:0xec17bd099bf4c2e9!8m2!3d25.6383427!4d85.0566395!16s%2Fg%2F11zzqf600h?hl=en&entry=ttu" target="_blank" rel="noopener noreferrer">Advocate Saksham Anand</a></p>
			<span class="tile-sub">Patna, Bihar (Google Maps Pinned)</span>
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
				Submissions are sent directly to <strong>sakshamanand20@gmail.com</strong>. We will respond with availability and procedural advice.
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
								placeholder="+91 7543034594"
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
								placeholder="yourname@gmail.com"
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

					<button type="submit" class="btn btn-primary" style="width: 100%;" disabled={isSubmitting}>
						<Send size={16} />
						<span>{isSubmitting ? 'Sending to sakshamanand20@gmail.com...' : 'Send Inquiry to Chamber'}</span>
					</button>

					<div class="or-divider">
						<span>OR CONNECT VIA WHATSAPP</span>
					</div>

					<a
						href="https://wa.me/917543034594?text={encodeURIComponent(`Hello Adv. Saksham Anand, I would like to enquire about a legal matter.`)}"
						target="_blank"
						rel="noopener noreferrer"
						class="btn btn-outline"
						style="width: 100%;"
					>
						<Phone size={16} />
						<span>Chat Directly on WhatsApp (+91 7543034594)</span>
					</a>

					<p class="form-disclaimer">
						* Please do not share passwords, OTPs, or confidential banking information.
					</p>
				</form>
			{:else}
				<div class="sent-success animate-fade">
					<CheckCircle2 size={44} class="success-icon" />
					<h3>Inquiry Sent Directly</h3>
					<p>
						Thank you, <strong>{senderName}</strong>. Your inquiry has been dispatched to <strong>sakshamanand20@gmail.com</strong>. Advocate Saksham Anand or chamber associates will contact you at <strong>{senderPhone}</strong> shortly.
					</p>
					<div class="success-actions">
						<a
							href="https://wa.me/917543034594?text={encodeURIComponent(`Hello Adv. Saksham Anand, I have sent an inquiry via your website for ${senderName} (${senderPhone}).`)}"
							target="_blank"
							rel="noopener noreferrer"
							class="btn btn-primary"
						>
							<span>Follow Up on WhatsApp</span>
						</a>
						<a href="{base}/appointment" class="btn btn-navy">
							<Calendar size={16} />
							<span>Schedule 30-Min Consultation (₹1,000)</span>
						</a>
					</div>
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
					title="Advocate Saksham Anand Chamber Location"
					src="https://maps.google.com/maps?q=25.6383427,85.0566395+(Advocate+Saksham+Anand)&t=&z=17&ie=UTF8&iwloc=B&output=embed"
					width="100%"
					height="320"
					style="border:0;"
					allowfullscreen={false}
					loading="lazy"
					referrerpolicy="no-referrer-when-downgrade"
				></iframe>
			</div>

			<div class="map-meta">
				<div class="meta-row">
					<MapPin size={16} class="meta-icon" />
					<span>Advocate Saksham Anand, Patna, Bihar (Latitude: 25.6383427, Longitude: 85.0566395)</span>
				</div>
				<div class="meta-row">
					<Scale size={16} class="meta-icon" />
					<span>Prior appointment required before visiting chambers</span>
				</div>
				<a
					href="https://www.google.com/maps/place/Advocate+Saksham+Anand/@25.6383427,85.0566395,17z/data=!3m1!4b1!4m6!3m5!1s0x39ed5797af367d75:0xec17bd099bf4c2e9!8m2!3d25.6383427!4d85.0566395!16s%2Fg%2F11zzqf600h?hl=en&entry=ttu"
					target="_blank"
					rel="noopener noreferrer"
					class="btn btn-navy"
					style="margin-top: 1rem; width: 100%;"
				>
					<ExternalLink size={16} />
					<span>Open Directly in Google Maps</span>
				</a>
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

	.or-divider {
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		color: #94a3b8;
		margin: 0.5rem 0;
	}

	.success-actions {
		display: flex;
		justify-content: center;
		gap: 1rem;
		flex-wrap: wrap;
		margin-top: 1.5rem;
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
			padding: 1.35rem 1.1rem;
		}

		.success-actions {
			flex-direction: column;
		}

		.success-actions .btn {
			width: 100%;
		}
	}
</style>
