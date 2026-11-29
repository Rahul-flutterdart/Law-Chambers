<script lang="ts">
	import { Calendar, Clock, Video, Building, FileCheck, HelpCircle, ShieldCheck } from '@lucide/svelte';
	import AppointmentBooking from '#lib/components/AppointmentBooking.svelte';
</script>

<svelte:head>
	<title>Book Consultation | Advocate Saksham Anand • Patna High Court</title>
	<meta name="description" content="Schedule a 30-minute legal consultation (Flat ₹1,000) with Advocate Saksham Anand. In-person chamber in Patna or Google Meet video session." />
</svelte:head>

<header class="pagehead">
	<div class="wrap">
		<div class="eyebrow light">
			<Calendar size={14} />
			<span>SCHEDULE PRIOR CONSULTATION</span>
		</div>
		<h1>Request an Appointment</h1>
		<p>
			Book a structured 30-minute consultation window (Flat ₹1,000). Choose between In-Person Chamber meeting in Patna or Video Consultation via Google Meet.
		</p>
	</div>
</header>

<main class="wrap section">
	<div class="appointment-layout">
		<!-- Left: Interactive Booking System -->
		<div class="booking-col">
			<AppointmentBooking />
		</div>

		<!-- Right: Informational Sidebar -->
		<div class="info-col">
			<!-- Fee Transparency Card -->
			<div class="card fee-sidebar-card card-gold-border">
				<div class="eyebrow">CONSULTATION POLICY</div>
				<h3>Flat ₹1,000 / 30 Min</h3>
				<p>
					We maintain an honest, upfront fee structure. There are no hidden processing fees. You pay only for professional evaluation time.
				</p>
				<ul class="sidebar-checklist">
					<li>
						<FileCheck size={16} class="check-icon" />
						<span>Preliminary review of FIR, order, or title chain</span>
					</li>
					<li>
						<Video size={16} class="check-icon" />
						<span>Google Meet link sent directly to your calendar</span>
					</li>
					<li>
						<Building size={16} class="check-icon" />
						<span>In-person meeting at Patna High Court chamber</span>
					</li>
					<li>
						<ShieldCheck size={16} class="check-icon" />
						<span>No payment gateway required — pay via UPI / cash</span>
					</li>
				</ul>
			</div>

			<!-- Preparation Guide -->
			<div class="card prep-card">
				<h4>What to Keep Ready:</h4>
				<ol class="prep-list">
					<li><strong>Case Number & Court:</strong> If proceedings have started.</li>
					<li><strong>Copies of Records:</strong> Scanned FIR, charge-sheet, notice, or sale deeds.</li>
					<li><strong>1-Page Chronology:</strong> Key dates and events in order.</li>
					<li><strong>Specific Questions:</strong> Relief desired (bail, stay, injunction, quashing).</li>
				</ol>
			</div>

			<!-- Google Form Option for Saksham's Calendar Notification Workflow -->
			<div class="card form-opt-card">
				<div class="eyebrow">ALTERNATIVE BOOKING FORM</div>
				<h4>Prefer Google Form?</h4>
				<p>
					If you or the client prefer submitting via a Google Form linked directly to Google Calendar and Sheets:
				</p>
				<a
					href="https://docs.google.com/forms"
					target="_blank"
					rel="noopener noreferrer"
					class="btn btn-outline"
					style="width: 100%; margin-top: 0.5rem;"
				>
					<span>Open Google Form</span>
				</a>
			</div>
		</div>
	</div>
</main>

<style>
	.appointment-layout {
		display: grid;
		grid-template-columns: 1.6fr 1fr;
		gap: 3.5rem;
		align-items: start;
	}

	.info-col {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.fee-sidebar-card {
		padding: 2.25rem;
		background: #ffffff;
	}

	.fee-sidebar-card h3 {
		font-size: 1.8rem;
		color: var(--navy-950);
		margin-bottom: 0.65rem;
	}

	.fee-sidebar-card p {
		font-size: 0.92rem;
		color: #475569;
		line-height: 1.65;
		margin-bottom: 1.5rem;
	}

	.sidebar-checklist {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		font-size: 0.88rem;
		color: #334155;
	}

	.sidebar-checklist li {
		display: flex;
		align-items: flex-start;
		gap: 0.65rem;
	}

	:global(.check-icon) {
		color: var(--gold-600);
		margin-top: 0.15rem;
		flex-shrink: 0;
	}

	.prep-card {
		padding: 2rem;
		background: var(--parchment-100);
		border-left: 3px solid var(--navy-950);
	}

	.prep-card h4 {
		font-size: 1.15rem;
		color: var(--navy-950);
		margin-bottom: 1rem;
	}

	.prep-list {
		padding-left: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		font-size: 0.88rem;
		color: #475569;
	}

	.prep-list strong {
		color: var(--navy-950);
	}

	.form-opt-card {
		padding: 1.75rem;
		background: #ffffff;
	}

	.form-opt-card h4 {
		font-size: 1.1rem;
		margin-bottom: 0.4rem;
	}

	.form-opt-card p {
		font-size: 0.85rem;
		color: #64748b;
		line-height: 1.55;
		margin-bottom: 1rem;
	}

	@media (max-width: 1024px) {
		.appointment-layout {
			grid-template-columns: 1fr;
			gap: 3rem;
		}
	}

	@media (max-width: 640px) {
		.appointment-layout {
			gap: 2rem;
		}

		.fee-sidebar-card, .prep-card, .form-opt-card {
			padding: 1.35rem 1.1rem;
		}
	}
</style>
