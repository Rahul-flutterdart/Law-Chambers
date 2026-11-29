<script lang="ts">
	import { Calendar, Clock, Video, Phone, Building, CheckCircle2, AlertCircle, ArrowRight, Download, Send } from '@lucide/svelte';

	let fullName = $state('');
	let phone = $state('');
	let email = $state('');
	let matter = $state('Criminal Defence / Bail');
	let mode = $state<'chamber' | 'meet' | 'phone'>('meet');
	let selectedDate = $state(getDefaultDate());
	let selectedSlot = $state('04:30 PM - 05:00 PM');
	let caseNotes = $state('');

	let isSubmitted = $state(false);
	let isSubmitting = $state(false);
	let bookingRef = $state('');
	let calendarUrl = $state('');

	function getDefaultDate() {
		const tomorrow = new Date();
		tomorrow.setDate(tomorrow.getDate() + 1);
		return tomorrow.toISOString().split('T')[0];
	}

	const timeSlots = [
		'10:00 AM - 10:30 AM',
		'10:30 AM - 11:00 AM',
		'11:00 AM - 11:30 AM',
		'04:00 PM - 04:30 PM',
		'04:30 PM - 05:00 PM',
		'05:00 PM - 05:30 PM',
		'05:30 PM - 06:00 PM',
		'06:00 PM - 06:30 PM'
	];

	function generateGoogleCalendarLink() {
		// Construct Google Calendar Event URL
		const [startTimeStr, endTimeStr] = selectedSlot.split(' - ');
		const eventTitle = encodeURIComponent(`Legal Consultation: ${fullName || 'Client'} & Adv. Saksham Anand`);
		const details = encodeURIComponent(
			`Matter: ${matter}\nClient: ${fullName}\nPhone: ${phone}\nEmail: ${email}\nMode: ${mode.toUpperCase()}\nConsultation Fee: ₹1,000 (30 mins)\nNotes: ${caseNotes}\nChamber Email: sakshamanand20@gmail.com\nChamber Phone: +91 7543034594`
		);
		const location = encodeURIComponent(
			mode === 'chamber'
				? 'Chamber of Advocate Saksham Anand, Patna (https://www.google.com/maps/place/Advocate+Saksham+Anand/@25.6383427,85.0566395,17z/data=!3m1!4b1!4m6!3m5!1s0x39ed5797af367d75:0xec17bd099bf4c2e9!8m2!3d25.6383427!4d85.0566395!16s%2Fg%2F11zzqf600h)'
				: mode === 'meet'
				? 'Google Meet Video Call'
				: 'Telephonic Consultation (+91 7543034594)'
		);

		return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&details=${details}&location=${location}&add=sakshamanand20@gmail.com`;
	}

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		isSubmitting = true;
		const randomNum = Math.floor(1000 + Math.random() * 9000);
		bookingRef = `SA-26-${randomNum}`;
		calendarUrl = generateGoogleCalendarLink();

		try {
			await fetch('https://formsubmit.co/ajax/sakshamanand20@gmail.com', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json'
				},
				body: JSON.stringify({
					_subject: `New Consultation Booking: ${fullName} (${selectedDate} - ${selectedSlot})`,
					booking_reference: bookingRef,
					client_name: fullName,
					client_phone: phone,
					client_email: email,
					consultation_mode: mode.toUpperCase(),
					matter_category: matter,
					appointment_date: selectedDate,
					time_slot: selectedSlot,
					consultation_fee: '₹1,000 / 30 mins',
					case_notes: caseNotes,
					_template: 'table'
				})
			});
		} catch (err) {
			console.error('Email dispatch notice:', err);
		} finally {
			isSubmitting = false;
			isSubmitted = true;
		}
	}

	function handleReset() {
		isSubmitted = false;
	}

	function downloadIcs() {
		const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Advocate Saksham Anand//Legal Consultation//EN
BEGIN:VEVENT
SUMMARY:Legal Consultation - Adv. Saksham Anand
DESCRIPTION:Matter: ${matter}\\nClient: ${fullName}\\nMode: ${mode}\\nFee: Rs. 1000 for 30 min
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

		const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `Consultation-${bookingRef}.ics`;
		a.click();
		URL.revokeObjectURL(url);
	}
</script>

<div class="booking-widget card card-gold-border">
	{#if !isSubmitted}
		<div class="booking-header">
			<div class="fee-badge">
				<span class="fee-currency">₹1,000</span>
				<span class="fee-time">/ 30 MIN CONSULTATION</span>
			</div>
			<h3 class="font-heading">Schedule Consultation</h3>
			<p class="booking-desc">
				Book a focused 30-minute legal evaluation with Advocate Saksham Anand. No payment gateway needed — fee is settled in-chamber or via UPI before the session.
			</p>
		</div>

		<form onsubmit={handleSubmit} class="booking-form">
			<!-- Consultation Mode -->
			<div class="form-group">
				<label class="form-label" for="consultation-mode">1. Select Consultation Mode</label>
				<div class="mode-selector" id="consultation-mode">
					<button
						type="button"
						class="mode-btn {mode === 'meet' ? 'active' : ''}"
						onclick={() => (mode = 'meet')}
					>
						<Video size={18} />
						<span>Google Meet (Video)</span>
					</button>

					<button
						type="button"
						class="mode-btn {mode === 'chamber' ? 'active' : ''}"
						onclick={() => (mode = 'chamber')}
					>
						<Building size={18} />
						<span>Chamber (Patna)</span>
					</button>

					<button
						type="button"
						class="mode-btn {mode === 'phone' ? 'active' : ''}"
						onclick={() => (mode = 'phone')}
					>
						<Phone size={18} />
						<span>Phone Call</span>
					</button>
				</div>
			</div>

			<!-- Date & Slot Grid -->
			<div class="grid-2 form-row">
				<div class="form-group">
					<label class="form-label" for="date-input">
						<Calendar size={15} style="display: inline; vertical-align: middle; margin-right: 4px;" />
						2. Preferred Date
					</label>
					<input
						id="date-input"
						type="date"
						class="form-input"
						bind:value={selectedDate}
						min={getDefaultDate()}
						required
					/>
				</div>

				<div class="form-group">
					<label class="form-label" for="slot-select">
						<Clock size={15} style="display: inline; vertical-align: middle; margin-right: 4px;" />
						3. 30-Minute Time Slot
					</label>
					<select id="slot-select" class="form-select" bind:value={selectedSlot} required>
						{#each timeSlots as slot}
							<option value={slot}>{slot}</option>
						{/each}
					</select>
				</div>
			</div>

			<!-- Matter Category -->
			<div class="form-group">
				<label class="form-label" for="matter-select">4. Nature of Legal Matter</label>
				<select id="matter-select" class="form-select" bind:value={matter} required>
					<option value="Criminal Defence / Bail">Criminal Defence / Anticipatory or Regular Bail</option>
					<option value="Divorce / Matrimonial">Divorce / Maintenance / Family Court</option>
					<option value="Property / Land Dispute">Property Title / Land Partition / Revenue</option>
					<option value="Patna High Court Writ">Patna High Court Writ Petition / Service Matter</option>
					<option value="Cyber Fraud / Account Freeze">Cyber Fraud / Bank Account Freeze (Sec 102 CrPC)</option>
					<option value="Civil Suit / Money Recovery">Civil Litigation / Money Recovery</option>
					<option value="Legal Drafting / Opinion">Legal Notice / Drafting / Title Opinion</option>
					<option value="NRI / Outstation Property">NRI / Outstation Legal Coordination</option>
					<option value="Other Legal Matters">Other Legal Issue</option>
				</select>
			</div>

			<!-- Contact Info -->
			<div class="grid-2 form-row">
				<div class="form-group">
					<label class="form-label" for="name-input">Full Name</label>
					<input
						id="name-input"
						type="text"
						class="form-input"
						placeholder="Your name"
						bind:value={fullName}
						required
					/>
				</div>

				<div class="form-group">
					<label class="form-label" for="phone-input">Phone / WhatsApp</label>
					<input
						id="phone-input"
						type="tel"
						class="form-input"
						placeholder="+91 7543034594"
						bind:value={phone}
						required
					/>
				</div>
			</div>

			<div class="form-group">
				<label class="form-label" for="email-input">Email Address (for Calendar invitation)</label>
				<input
					id="email-input"
					type="email"
					class="form-input"
					placeholder="yourname@gmail.com"
					bind:value={email}
					required
				/>
			</div>

			<div class="form-group">
				<label class="form-label" for="notes-input">Brief Case Summary / Existing Orders or FIR Number</label>
				<textarea
					id="notes-input"
					class="form-textarea"
					rows={4}
					placeholder="Please summarize the facts, dates, court involved, and immediate relief sought. Do not share banking passwords or OTPs."
					bind:value={caseNotes}
					required
				></textarea>
			</div>

			<!-- Transparency notice -->
			<div class="safety-box">
				<AlertCircle size={18} class="safety-icon" />
				<div>
					<strong>Fee & Engagement Policy</strong>
					<p>
						Consultation fee is fixed at <strong>₹1,000 for 30 minutes</strong>. No advance payment gateway is necessary; payment details (UPI/Cash) are settled prior to the consultation. Booking a consultation does not create an advocate-client relationship until formal engagement.
					</p>
				</div>
			</div>

			<button type="submit" class="btn btn-primary submit-btn" disabled={isSubmitting}>
				<span>{isSubmitting ? 'Sending Request to Chamber...' : 'Submit & Lock Appointment Slot'}</span>
				<ArrowRight size={18} />
			</button>
		</form>
	{:else}
		<!-- Confirmation State -->
		<div class="confirmation-view animate-fade">
			<div class="success-icon-wrap">
				<CheckCircle2 size={42} />
			</div>

			<div class="badge-gold" style="margin-bottom: 0.75rem;">REQUEST RECEIVED</div>
			<h3 class="font-heading">Appointment Slot Provisionally Reserved</h3>
			<p class="ref-pill">Booking Ref: <strong>{bookingRef}</strong></p>

			<div class="summary-card">
				<div class="summary-row">
					<span class="s-label">Advocate:</span>
					<span class="s-val">Advocate Saksham Anand (Patna High Court)</span>
				</div>
				<div class="summary-row">
					<span class="s-label">Date & Slot:</span>
					<span class="s-val"><strong>{selectedDate} ({selectedSlot})</strong></span>
				</div>
				<div class="summary-row">
					<span class="s-label">Consultation Mode:</span>
					<span class="s-val text-capitalize">{mode === 'meet' ? 'Google Meet Video Call' : mode === 'chamber' ? 'In-Person Chamber (Patna)' : 'Phone Call'}</span>
				</div>
				<div class="summary-row">
					<span class="s-label">Matter Category:</span>
					<span class="s-val">{matter}</span>
				</div>
				<div class="summary-row">
					<span class="s-label">Client Name:</span>
					<span class="s-val">{fullName} ({phone})</span>
				</div>
				<div class="summary-row fee-row">
					<span class="s-label">Professional Fee:</span>
					<span class="s-val fee-highlight">₹1,000 for 30 minutes</span>
				</div>
			</div>

			<div class="calendar-action-box">
				<p class="cal-prompt">
					Sync directly to your schedule and notify Advocate Saksham Anand's calendar:
				</p>
				<div class="cal-buttons">
					<a
						href={calendarUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="btn btn-primary"
					>
						<Calendar size={18} />
						<span>Sync to Google Calendar</span>
					</a>
					<button type="button" class="btn btn-navy" onclick={downloadIcs}>
						<Download size={18} />
						<span>Download .ICS Invite</span>
					</button>
				</div>
			</div>

			<div class="direct-contact-hint">
				<p>
					For immediate confirmation or urgent bail listing, contact chamber directly:
				</p>
				<div class="action-links">
					<a
						href="https://wa.me/917543034594?text={encodeURIComponent(`Hello Adv. Saksham Anand, I have booked a 30-min consultation (Ref: ${bookingRef}) for ${matter} on ${selectedDate} at ${selectedSlot}.`)}"
						target="_blank"
						rel="noopener noreferrer"
						class="btn btn-outline"
					>
						<Send size={16} />
						<span>WhatsApp Chamber</span>
					</a>
					<button type="button" class="btn-text" onclick={handleReset}>
						Book Another Slot
					</button>
				</div>
			</div>
		</div>
	{/if}
</div>

<style>
	.booking-widget {
		background: #ffffff;
		padding: 2.5rem;
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-card);
	}

	.booking-header {
		margin-bottom: 2rem;
		position: relative;
	}

	.fee-badge {
		display: inline-flex;
		align-items: baseline;
		gap: 0.4rem;
		background: var(--gold-100);
		border: 1px solid var(--border-gold);
		padding: 0.4rem 1rem;
		border-radius: 9999px;
		margin-bottom: 1rem;
	}

	.fee-currency {
		font-family: 'Cinzel', serif;
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--navy-950);
	}

	.fee-time {
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: var(--gold-600);
	}

	.booking-header h3 {
		font-size: 1.85rem;
		margin-bottom: 0.5rem;
	}

	.booking-desc {
		font-size: 0.95rem;
		color: var(--text-muted);
		line-height: 1.6;
	}

	.booking-form {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.mode-selector {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.75rem;
	}

	.mode-btn {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 1rem 0.5rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
		background: var(--parchment-50);
		color: var(--text-main);
		font-weight: 600;
		font-size: 0.85rem;
		cursor: pointer;
		transition: all 0.2s;
	}

	.mode-btn:hover {
		border-color: var(--gold-400);
		background: white;
	}

	.mode-btn.active {
		background: var(--navy-950);
		color: var(--gold-300);
		border-color: var(--navy-950);
		box-shadow: 0 4px 12px rgba(6, 11, 24, 0.2);
	}

	.form-row {
		gap: 1.25rem;
	}

	.safety-box {
		background: var(--parchment-100);
		border: 1px solid var(--border-subtle);
		border-left: 3px solid var(--gold-500);
		padding: 1rem 1.25rem;
		border-radius: var(--radius-sm);
		display: flex;
		align-items: flex-start;
		gap: 0.85rem;
		font-size: 0.85rem;
	}

	:global(.safety-icon) {
		color: var(--gold-600);
		margin-top: 0.15rem;
		flex-shrink: 0;
	}

	.safety-box strong {
		color: var(--navy-950);
		display: block;
		margin-bottom: 0.2rem;
	}

	.safety-box p {
		color: #475569;
		line-height: 1.5;
	}

	.submit-btn {
		padding: 1rem;
		font-size: 1.05rem;
		width: 100%;
	}

	/* Confirmation View */
	.confirmation-view {
		text-align: center;
		padding: 1rem 0;
	}

	.success-icon-wrap {
		width: 72px;
		height: 72px;
		border-radius: 50%;
		background: rgba(16, 185, 129, 0.12);
		color: #059669;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1.25rem;
	}

	.ref-pill {
		font-size: 0.95rem;
		color: #475569;
		margin-bottom: 2rem;
	}

	.summary-card {
		background: var(--parchment-100);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		padding: 1.5rem;
		max-width: 540px;
		margin: 0 auto 2rem;
		text-align: left;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.summary-row {
		display: flex;
		justify-content: space-between;
		font-size: 0.9rem;
		border-bottom: 1px dashed rgba(0, 0, 0, 0.08);
		padding-bottom: 0.5rem;
	}

	.summary-row:last-child {
		border-bottom: none;
		padding-bottom: 0;
	}

	.s-label {
		color: #64748b;
	}

	.s-val {
		color: var(--navy-950);
		text-align: right;
	}

	.fee-row {
		margin-top: 0.25rem;
		padding-top: 0.5rem;
		border-top: 1px solid var(--border-gold);
	}

	.fee-highlight {
		font-family: 'Cinzel', serif;
		font-weight: 700;
		color: var(--gold-600);
		font-size: 1.05rem;
	}

	.calendar-action-box {
		background: var(--navy-950);
		border-radius: var(--radius-md);
		padding: 1.5rem;
		max-width: 540px;
		margin: 0 auto 1.5rem;
	}

	.cal-prompt {
		color: #e2e8f0;
		font-size: 0.9rem;
		margin-bottom: 1rem;
	}

	.cal-buttons {
		display: flex;
		justify-content: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.direct-contact-hint {
		font-size: 0.88rem;
		color: #64748b;
	}

	.action-links {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1.5rem;
		margin-top: 1rem;
	}

	.btn-text {
		background: transparent;
		border: none;
		color: var(--navy-950);
		text-decoration: underline;
		cursor: pointer;
		font-weight: 600;
	}

	@media (max-width: 640px) {
		.booking-widget {
			padding: 1.25rem 1rem;
		}

		.booking-header h3 {
			font-size: 1.45rem;
		}

		.mode-selector {
			grid-template-columns: 1fr;
			gap: 0.6rem;
		}

		.mode-btn {
			flex-direction: row;
			justify-content: flex-start;
			padding: 0.85rem 1rem;
			gap: 0.75rem;
		}

		.summary-card {
			padding: 1rem;
		}

		.summary-row {
			flex-direction: column;
			gap: 0.2rem;
		}

		.s-val {
			text-align: left;
		}

		.calendar-action-box {
			padding: 1.25rem 1rem;
		}

		.cal-buttons {
			flex-direction: column;
		}

		.cal-buttons .btn {
			width: 100%;
		}

		.action-links {
			flex-direction: column;
			gap: 0.75rem;
		}

		.action-links .btn {
			width: 100%;
		}
	}
</style>
