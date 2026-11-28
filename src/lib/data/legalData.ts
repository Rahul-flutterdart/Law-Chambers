import type { PracticeArea, ServiceArea, BlogPost, FAQItem, ExtendedService } from '../types';

export const PRACTICE_AREAS: PracticeArea[] = [
	{
		id: 'criminal',
		num: '01',
		title: 'Criminal Defence, Bail & FIR Remedies',
		summary: 'Anticipatory & regular bail, FIR quashing, discharge applications, trial defence, revisions, and appeals.',
		details: 'Assistance spans urgent anticipatory bail under Section 438/482 (BNSS / CrPC), regular bail before Sessions Court & Patna High Court, filing applications for quashing unfounded FIRs, defending in complaint cases, cross-examination strategy, criminal revision, and criminal appeals against conviction.',
		remedies: [
			'Anticipatory Bail (Sessions & High Court)',
			'Regular Bail & Interim Protection',
			'Quashing of FIR & Charge-Sheet (Sec 482)',
			'Discharge Applications at framing of charge',
			'Criminal Appeals & Criminal Revisions',
			'Trial Defence & Witness Cross-examination'
		],
		iconName: 'ShieldAlert'
	},
	{
		id: 'family',
		num: '02',
		title: 'Divorce, Matrimonial & Family Proceedings',
		summary: 'Mutual and contested divorce, maintenance, child custody, domestic violence defense, and mediation.',
		details: 'Consultation covers mutual consent divorce (Section 13B), contested divorce grounds, maintenance petitions (Sec 125 CrPC / BNSS), proceedings under Protection of Women from Domestic Violence Act, restitution of conjugal rights, child custody and visitation battles, alongside amicable mediation settlements.',
		remedies: [
			'Mutual Consent & Contested Divorce',
			'Maintenance (Interim & Final)',
			'Child Custody & Visitation Rights',
			'Domestic Violence (DV Act) Proceedings',
			'Section 498A IPC / BNS Defence',
			'Mediation & Settlement Agreement Drafting'
		],
		iconName: 'HeartHandshake'
	},
	{
		id: 'property',
		num: '03',
		title: 'Property, Land, Partition & Title Disputes',
		summary: 'Partition suits, declaration of title, possession, permanent injunctions, mutation, and land registry conflicts.',
		details: 'Handling complex ancestral and real estate litigation across Bihar: ancestral partition suits, suits for declaration of title and recovery of possession, temporary and permanent injunctions, challenging fraudulent sale deeds/gift deeds, revenue mutations, Khatiyan/Jamabandi rectification, and comprehensive title search.',
		remedies: [
			'Partition Suits & Mesne Profits',
			'Declaration of Title & Ownership',
			'Permanent & Temporary Injunctions',
			'Sale Deed Cancellation / Void Deeds',
			'Khatiyan & Jamabandi Verification / Mutation',
			'Due Diligence for Land Purchase in Bihar'
		],
		iconName: 'Landmark'
	},
	{
		id: 'service',
		num: '04',
		title: 'Service Law & Constitutional Writs',
		summary: 'Government service matters, departmental inquiries, suspensions, pension disputes, and Articles 226/227 writs.',
		details: 'Representation of state and central government employees, teachers, police personnel, and public corporation staff before Patna High Court and administrative tribunals concerning unfair suspension, disciplinary termination, seniority seniority fixation, pay anomalies, compassionate appointment, and pension recovery.',
		remedies: [
			'Writ Petitions (Mandamus, Certiorari, Quo-Warranto)',
			'Quashing Departmental Charge-sheets & Punishments',
			'Pension, Gratuity & Arrears Claims',
			'Promotion & Seniority Disputes',
			'Compassionate Appointment Claims',
			'Service Grievance Representations'
		],
		iconName: 'FileText'
	},
	{
		id: 'consumer',
		num: '05',
		title: 'Consumer Grievances & RERA Disputes',
		summary: 'Builder-buyer delayed possession, insurance claim repudiation, defective services, and consumer forum litigation.',
		details: 'Legal remedy for aggrieved consumers before District Consumer Commissions, State Commission (SCDRC), and Bihar RERA Authority against real estate developers for delayed handover, unauthorized layout changes, non-refund of booking advances, unfair banking charges, and wrongful insurance claim rejections.',
		remedies: [
			'Bihar RERA Complaints for Delayed Possession',
			'Refund of Property Booking with Interest',
			'Consumer Forum Complaints for Service Deficiency',
			'Insurance Claim Repudiation Challenges',
			'Banking & Financial Mis-selling Grievances',
			'Execution Petitions for Consumer Awards'
		],
		iconName: 'Scale'
	},
	{
		id: 'cyber',
		num: '06',
		title: 'Cyber Crime & Financial Account Freezes',
		summary: 'Bank account unfreezing (Notice under 91 CrPC), online financial fraud, identity theft, and cyber complaints.',
		details: 'Specialized assistance for individuals and business owners whose bank accounts have been frozen by police / cyber cells across states (P2P crypto transactions, innocent recipient of disputed funds), legal representations to nodal bank officers, filing de-freeze petitions before Magistrate, and cyber defamation.',
		remedies: [
			'Filing Petitions for Bank Account Unfreezing',
			'Responding to Sec 91 / 102 CrPC Police Notices',
			'Online Banking & UPI Fraud Remedies',
			'Crypto P2P Transaction Dispute Rectification',
			'Cyber Harassment & Impersonation Grievances',
			'Liaison with Cyber Police & Nodal Authorities'
		],
		iconName: 'Laptop'
	},
	{
		id: 'drafting',
		num: '07',
		title: 'Legal Drafting & Written Legal Opinions',
		summary: 'High Court petitions, legal notices, special leave representations, settlement deeds, and title opinions.',
		details: 'Meticulous preparation of writ petitions, counter affidavits, rejoinders, plaints, written statements, statutory notices under Section 138 NI Act and Section 80 CPC, commercial agreements, power of attorney, partition agreements, and detailed written legal opinions on complex points of law.',
		remedies: [
			'Statutory Legal Notices (Sec 138, Sec 80 CPC)',
			'High Court Writ Petitions & Counter Affidavits',
			'Plaints, Written Statements & Counter Claims',
			'Written Legal Opinions on Title & Litigation Risk',
			'Family Settlement Deeds & Partition Deeds',
			'Commercial & Tenancy Agreements'
		],
		iconName: 'PenTool'
	},
	{
		id: 'civil',
		num: '08',
		title: 'Civil Litigation & Commercial Recovery',
		summary: 'Money recovery suits, summary suits under Order 37 CPC, specific performance of contract, and injunctions.',
		details: 'Handling civil court proceedings for recovery of commercial dues, breach of contractual obligations, suits for specific performance of sale agreements, damages for civil wrongs, declaratory suits, execution proceedings for decree enforcement, and civil revision petitions.',
		remedies: [
			'Recovery Suits & Order 37 Summary Suits',
			'Suits for Specific Performance of Contract',
			'Injunction Applications (Order 39 CPC)',
			'Execution Petitions for Recovery of Decrees',
			'Breach of Contract & Damages Litigation',
			'Civil Miscellaneous Appeals'
		],
		iconName: 'Briefcase'
	},
	{
		id: 'mact',
		num: '09',
		title: 'Motor Accident Claims (MACT)',
		summary: 'Compensation claims for accidental death and permanent disability before Motor Accident Claims Tribunals.',
		details: 'Statutory claims under the Motor Vehicles Act before MACT tribunals for fair compensation in cases of vehicular fatal accidents, grievous injury, loss of earning capacity, medical reimbursement, and challenging inadequate compensation awards through High Court appeals.',
		remedies: [
			'MACT Claim Petitions for Accidental Death',
			'Permanent Disability & Medical Expense Claims',
			'Third-Party Insurance Liability Enforcement',
			'High Court Appeals for Enhancement of Award',
			'Negotiated Lok Adalat Settlements',
			'Execution of Motor Accident Awards'
		],
		iconName: 'AlertCircle'
	},
	{
		id: 'other',
		num: '10',
		title: 'Succession, Wills, Cheque Bounce & Tenancy',
		summary: 'Section 138 NI Act cheque bounce, succession certificates, probate of wills, and eviction proceedings.',
		details: 'Assistance in criminal cheque bounce prosecutions under Section 138 Negotiable Instruments Act, obtaining succession certificates and letters of administration before District Judge, probate of registered wills, tenant eviction suits, and boundary dispute resolutions.',
		remedies: [
			'Sec 138 NI Act Cheque Dishonour Prosecution',
			'Succession Certificate & Letters of Administration',
			'Probate Petitions for Testator Wills',
			'Eviction Suits on Grounds of Default & Bona Fide Need',
			'Drafting Registered Wills & Codicils',
			'Caveat Petitions before District & High Court'
		],
		iconName: 'BookOpen'
	}
];

export const SERVICE_AREAS: ServiceArea[] = [
	{
		title: 'Patna High Court',
		subtitle: 'Apex Constitutional & Appellate Forum in Bihar',
		description: 'Active daily appearances before Hon’ble Patna High Court across constitutional writ benches, criminal appellate & bail benches, civil review, and company matters.',
		details: [
			'Writ Petitions (Civil, Criminal & Service matters)',
			'Criminal Miscellaneous Applications (Anticipatory Bail, Quashing)',
			'Criminal Appeals, Criminal Revisions & Death References',
			'First Appeals & Second Appeals in Civil Matters',
			'Commercial Division & Contempt Petitions'
		]
	},
	{
		title: 'Civil & Sessions Courts, Patna',
		subtitle: 'Patna District Courts & Specialized Tribunals',
		description: 'Complete trial court litigation in Patna Civil Court, Sessions Court, Special Courts (CBI, Vigilance, POCSO, NDPS), Family Courts, and Rent Tribunals.',
		details: [
			'Patna Civil Court (Pirbahore / Patna Collectorate)',
			'Patna District & Sessions Court',
			'Family Court, Patna (Matrimonial & Custody)',
			'Chief Judicial Magistrate (CJM) & Special Magistrate Courts',
			'Consumer Disputes Redressal Commission (District & State)'
		]
	},
	{
		title: 'District Courts Across Bihar',
		subtitle: 'Selective Trial & Appellate Representation Statewide',
		description: 'Strategic assistance and representation in District and Sessions Courts across Bihar based on the gravity and complexity of the brief.',
		details: [
			'Muzaffarpur, Gaya, Bhagalpur, Darbhanga',
			'Nalanda (Bihar Sharif), Vaishali (Hajipur), Saran (Chhapra)',
			'Begusarai, Samastipur, Purnea, Rohtas (Sasaram)',
			'Coordinated filings with local advocates on record',
			'Virtual and physical hearing appearances'
		]
	},
	{
		title: 'Outstation & NRI Legal Coordination',
		subtitle: 'Seamless Representation for Non-Residents',
		description: 'Dedicated legal counsel for NRIs and outstation citizens who hold ancestral land, property disputes, family matters, or court litigation in Bihar.',
		details: [
			'Remote document verification & title examination',
			'Video consultation over Google Meet / Zoom',
			'Regular electronic updates on case listings and orders',
			'Special Power of Attorney (PoA) guidance for litigation',
			'Coordination with Revenue Authorities & Police Officials'
		]
	}
];

export const BLOG_POSTS: BlogPost[] = [
	{
		id: 'bail-consultation-guide',
		title: 'What Essential Documents to Assemble Before a Bail Consultation',
		date: 'November 2026',
		readTime: '4 min read',
		category: 'Criminal Law',
		summary: 'A step-by-step checklist of papers, certified copies, and chronologies required to evaluate anticipatory or regular bail maintainability.',
		content: [
			'When facing an impending arrest or after the incarceration of a family member, time and documentation are of paramount importance.',
			'The first critical document is a readable copy of the First Information Report (FIR) or Complaint Petition. Note down the specific Police Station, Case Number, Date of occurrence, and sections invoked under the BNS / IPC.',
			'If an anticipatory bail was already rejected by the Sessions Court, ensure you obtain the certified copy of the rejection order immediately. The grounds for rejection must be analyzed before approaching the High Court.',
			'Prepare a crisp 1-page chronology of events: date of alleged occurrence, your location, prior disputes or land litigation between parties, and proof of non-involvement.',
			'Keep clean photocopies of any prior cross-FIRs, medical examination reports, CCTV receipts, alibi proof, or civil orders protecting the disputed property.'
		]
	},
	{
		id: 'bihar-land-due-diligence',
		title: 'Property Due Diligence in Bihar: Land Records, Khatiyan & Mutation',
		date: 'October 2026',
		readTime: '6 min read',
		category: 'Property Law',
		summary: 'How to examine the chain of title deeds, revenue khatiyans, jamabandi, and encumbrances before buying land in Bihar.',
		content: [
			'Purchasing land in Bihar without exhaustive documentary due diligence often leads to decades of protracted partition and title litigation.',
			'Always trace the title chain back at least 30 to 50 years. Examine the Cadastral Survey (CS), Revisional Survey (RS), and current Special Survey Khatiyan to verify the ancestral root.',
			'Ensure that the vendor’s Jamabandi (revenue record) is legally opened in the Dakhil-Kharij (Mutation) register. A registered sale deed without updated Jamabandi and revenue rent receipts (Lagaan Rashid) carries significant legal risk.',
			'Verify whether any injunction or partition suit is pending before the local Sub-Judge or Munsif Court through a local civil court search.',
			'For properties involving inherited shares, confirm that all co-sharers have partitioned or consented; otherwise, sale by one coparcener does not confer exclusive physical possession over a specific demarcated plot without formal partition.'
		]
	},
	{
		id: 'frozen-bank-account-remedy',
		title: 'What to Do Immediately After Your Bank Account is Frozen by Cyber Police',
		date: 'September 2026',
		readTime: '5 min read',
		category: 'Cyber & Banking',
		summary: 'Practical legal steps when your account is placed on debit freeze under Section 102 / 91 CrPC due to third-party cyber fraud.',
		content: [
			'Thousands of innocent individuals and P2P crypto traders find their accounts frozen under Section 102 of the CrPC following national cyber fraud complaints.',
			'Step 1: Contact your bank immediately and request the formal freeze notice, including the Acknowledgement Number (NCRB / 1930 portal), investigating police station, and officer contact details.',
			'Step 2: Collect your complete transaction records, KYC, bank statements, and invoices demonstrating that the disputed transaction was legitimate and without criminal intent.',
			'Step 3: Issue a formal legal representation through an advocate to the investigating cyber cell and nodal bank authority requesting de-freezing or lien-marking only of the disputed amount rather than total account block.',
			'Step 4: If the police station fails to lift the freeze within a reasonable timeframe, file an application before the jurisdictional Magistrate under Sections 451/457 CrPC for de-freezing the account upon executing an indemnity bond.'
		]
	},
	{
		id: 'writ-petition-high-court',
		title: 'When Can You Approach Patna High Court for a Writ Petition?',
		date: 'August 2026',
		readTime: '5 min read',
		category: 'Constitutional Law',
		summary: 'Understanding the scope of Article 226, maintainability of Mandamus and Certiorari, and exhaustion of alternative remedies.',
		content: [
			'A writ petition under Article 226 of the Constitution of India is an extraordinary constitutional remedy, not an ordinary civil appeal.',
			'Writs are primarily maintainable against the State, government departments, public authorities, universities, and statutory bodies when there is a violation of fundamental rights or statutory obligations.',
			'A Writ of Mandamus commands a public authority to perform a duty mandated by law that they have arbitrarily failed or refused to perform despite formal demand.',
			'A Writ of Certiorari quashes an illegal, perverse, or jurisdiction-exceeding order passed by a subordinate tribunal or quasi-judicial authority.',
			'Key maintainability requirement: Courts typically require that effective alternative statutory remedies (such as departmental appeals or statutory revisions) have been pursued, unless the impugned action is wholly without jurisdiction or violates natural justice.'
		]
	}
];

export const FAQ_LIST: FAQItem[] = [
	{
		category: 'Consultation & Fees',
		q: 'What is the consultation fee structure?',
		a: 'Consultation is billed at a transparent flat rate of ₹1,000 for every 30-minute consultation window. This allows focused, document-based legal evaluation of your matter without surprises. Payment can be settled in-chamber or via direct bank transfer/UPI upon booking confirmation.'
	},
	{
		category: 'Consultation & Fees',
		q: 'Does paying for consultation mean you accept my case/brief?',
		a: 'No. A legal consultation is strictly an exploratory professional evaluation of facts, maintainability, forum, and merits. Acceptance of a formal brief for representation is a separate mutual engagement subject to professional availability, conflict check, and execution of Vakalatnama.'
	},
	{
		category: 'Consultation & Fees',
		q: 'Do you guarantee a favorable judicial outcome?',
		a: 'Under the Bar Council of India professional ethics and Indian law, no advocate can or should ever guarantee a judicial outcome. We ensure thorough legal research, procedural precision, compelling drafting, and vigorous advocacy before the court.'
	},
	{
		category: 'Practice & Courts',
		q: 'Do you practice only in Patna High Court or in District Courts too?',
		a: 'The practice is headquartered in Patna and primarily focuses on the Patna High Court (writs, bail, appeals, revisions). We also actively represent clients before Patna Civil & Sessions Courts, Family Courts, and selected District Courts across Bihar depending on the gravity and stage of the matter.'
	},
	{
		category: 'Practice & Courts',
		q: 'Can urgent criminal or bail matters be examined on short notice?',
		a: 'Yes. Urgent matters involving immediate arrest risk, police detention, or imminent court deadlines can be prioritized subject to immediate document availability and judicial roster schedule.'
	},
	{
		category: 'Documents & Preparation',
		q: 'What documents should I bring to our first meeting?',
		a: 'Bring all relevant papers in chronological order: FIR copy or complaint, court orders, rejection orders (if any), title deeds/jamabandi (for property matters), official notices, relevant WhatsApp/email correspondence, and a 1-page summary of dates and facts.'
	},
	{
		category: 'NRI & Remote Clients',
		q: 'I live outside Bihar or abroad (NRI). Can I consult remotely?',
		a: 'Yes. We regularly conduct video consultations via Google Meet for NRIs and outstation clients with properties or court matters in Bihar. Scanned papers can be reviewed securely in advance.'
	},
	{
		category: 'Ethics & Safety',
		q: 'How can I verify that communication or payment requests are genuine?',
		a: 'Always verify through our official phone (+91 7543034594) and email (sakshamanand20@gmail.com) listed on this website. Our office never asks for passwords, debit card PINs, OTPs, or suspicious urgent UPI transfers.'
	}
];

export const EXTENDED_SERVICES: ExtendedService[] = [
	{
		title: 'Court Marriage & Marriage Registration in Bihar',
		description: 'Complete legal facilitation for Special Marriage Act registrations, inter-caste/inter-religion marriages, and registration of already solemnized Hindu/Muslim marriages with police protection applications if required.',
		checklist: [
			'Special Marriage Act 30-day notice filing',
			'Age, identity, and residence proof verification',
			'Three witness coordination and affidavit preparation',
			'Protection petitions before High Court in cases of threat',
			'Issuance of official Marriage Certificate'
		]
	},
	{
		title: 'Succession Certificates & Probate of Wills',
		description: 'Obtaining court-certified Succession Certificates from District Courts for release of bank deposits, shares, provident funds, insurance, alongside formal Probate petitions for testaments.',
		checklist: [
			'Petition drafting before District Judge',
			'Public notice publication in leading newspapers',
			'Citation to legal heirs and no-objection verification',
			'Valuation report from Collector / Revenue authority',
			'Court grant of Letters of Administration or Probate'
		]
	},
	{
		title: 'Tenancy Disputes & Commercial Lease Eviction',
		description: 'Drafting robust lease agreements, handling tenant defaults, rent recovery, unauthorized alterations, and eviction suits before House Rent Control Courts and Civil Judges.',
		checklist: [
			'Drafting registered lease agreements & dispute clauses',
			'Statutory notice to quit and default notices',
			'Eviction suits for bona fide personal necessity or non-payment',
			'Recovery of rent arrears and damages for unlawful stay',
			'Execution petitions for physical delivery of possession'
		]
	},
	{
		title: 'Defamation & Section 138 Cheque Bounce',
		description: 'Protecting reputation and financial integrity through civil and criminal defamation proceedings, alongside statutory cheque dishonour prosecution.',
		checklist: [
			'Section 138 NI Act 30-day statutory demand notice',
			'Criminal complaint filing within statutory limitation',
			'Bailable / non-bailable warrants execution',
			'Legal notices for public, media, or social-media defamation',
			'Civil suits for damages and mandatory apology injunctions'
		]
	},
	{
		title: 'Medical Negligence & Consumer Compensation',
		description: 'Specialized legal appraisal for claims arising out of gross medical negligence, hospital deficient service, misdiagnosis, or surgical negligence before Consumer Commissions.',
		checklist: [
			'Acquisition and analysis of complete bed-head tickets & records',
			'Expert medical opinion corroboration',
			'Filing compensation complaint before State / National Commission',
			'Cross-examination of medical practitioners on duty standard',
			'Challenging hospital indemnity defenses'
		]
	}
];
