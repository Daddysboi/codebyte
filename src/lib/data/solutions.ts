/**
 * Module landing pages.
 *
 * Each entry is a distinct commercial surface with its own search intent —
 * "laboratory information system Nigeria" is a different buyer with a different
 * evaluation than "radiology PACS". They share a layout but never share copy.
 *
 * Copy constraints: no guaranteed turnaround, no regulator sign-off, no invented
 * analyser counts, no outcome percentages. Integration and security language is
 * limited to what the platform actually does.
 */

export type SolutionCapability = {
  title: string
  body: string
}

export type Solution = {
  slug: string
  name: string
  navLabel: string
  eyebrow: string
  seoTitle: string
  title: string
  description: string
  lede: string
  capabilities: SolutionCapability[]
  faqs: { question: string; answer: string }[]
  related: { label: string; href: string }[]
}

export const solutions: Solution[] = [
  {
    slug: 'laboratory-information-system',
    name: 'Laboratory information system',
    navLabel: 'Laboratory',
    eyebrow: 'Laboratory',
    seoTitle: 'Laboratory Information System for Nigeria',
    title: 'Laboratory information system built around the order, not the bench.',
    description:
      'Laboratory information system for Nigerian hospitals: order capture, sample tracking, analyser integration, validated results and auditable reporting.',
    lede: 'Most laboratory software is a standalone database that nobody reconciles with the ward. Ours starts at the order: a clinician requests a test, the sample is tracked from collection to result, and the validated result lands in the patient record against the order that requested it. When a result is disputed six weeks later, the chain is there.',
    capabilities: [
      {
        title: 'Order capture from the encounter',
        body: 'Tests are ordered inside the clinical encounter rather than written on a paper request and re-keyed. Each order carries the requesting clinician, the clinical context and the priority, so the laboratory knows what it is working on before the sample arrives.',
      },
      {
        title: 'Barcode sample tracking',
        body: 'Every sample is labelled and scanned at collection, receipt, processing and result verification. A mislabelled or lost sample is caught at a specific step rather than discovered when a clinician reads a result that belongs to another patient.',
      },
      {
        title: 'Analyser and LIMS integration',
        body: 'Orders reach the analyser or existing LIMS over an interface, and results return automatically against the order they belong to. Bidirectional where the LIMS supports it, with a manual entry path for analysers that cannot be integrated yet.',
      },
      {
        title: 'Validation and delta checks',
        body: 'Results are verified by a named technologist before release, with reference ranges, critical-value flags and delta checks against the patient’s previous results. Auto-release is available for defined stable analytes rather than switched on globally.',
      },
      {
        title: 'Quality control and work registers',
        body: 'Levey-Jennings charts, Westgard rules and reagent lot tracking are built in, because an unexplained shift in control is how a laboratory loses its accreditation. Work registers, rework and rejected samples are logged as part of the record, not in a separate spreadsheet.',
      },
      {
        title: 'Billing that reconciles to the test',
        body: 'Each performed test carries its price against the order, so laboratory revenue is traceable to an individual result. Money that should have been billed is visible as an exception rather than absorbed into a month-end total.',
      },
    ],
    faqs: [
      {
        question: 'Can this run alongside the LIMS we already have?',
        answer:
          'Yes, and in most facilities that is the first step. The laboratory module can be introduced around your existing LIMS with results returning into the clinical record, and the analyser interfaces migrated later. Replacing a working LIMS mid-project is rarely the right call, and we will tell you if yours is worth keeping.',
      },
      {
        question: 'What happens when the network goes down mid-result?',
        answer:
          'Entry and verification are handled on the device and reconcile when connectivity returns, with conflict detection so a concurrent edit does not silently overwrite another. A result verified during an outage is still attributable to the named technologist who verified it.',
      },
      {
        question: 'Do you support multi-site laboratories?',
        answer:
          'Yes. A central reference laboratory can receive and process work for several facilities, with results returning to the ordering site record. Access and work lists are scoped by role so a referring site sees its own patients’ orders rather than the whole network.',
      },
    ],
    related: [
      { label: 'The full EMR', href: '/demo' },
      { label: 'Pharmacy and inventory', href: '/solutions/pharmacy-management' },
      { label: 'Security and data protection', href: '/security' },
    ],
  },
  {
    slug: 'radiology-information-system',
    name: 'Radiology information system',
    navLabel: 'Radiology',
    eyebrow: 'Radiology',
    seoTitle: 'Radiology Information System (RIS) & PACS for Nigeria',
    title: 'Radiology workflow that returns a report, not a lost study.',
    description:
      'A radiology information system for Nigerian hospitals: DICOM imaging, worklists, reporting, critical results and HL7 FHIR R4 imaging standards.',
    lede: 'An imaging study is only clinically useful when the report reaches the clinician who ordered it. The bottleneck in most facilities is not the scanner; it is the request, the worklist, the report and the loop back to the ward. This module covers that loop, and stores the study against the patient rather than in a folder on a radiographer’s laptop.',
    capabilities: [
      {
        title: 'DICOM worklist and study intake',
        body: 'Studies arrive from modality with the correct patient and accession, either through a DICOM worklist or controlled association at the scanner. Incorrect patient association is the most common radiology data error, so it is a controlled step rather than a convenience field.',
      },
      {
        title: 'Prior imaging comparison',
        body: 'Previous studies are surfaced at read time so the reporting radiologist compares against them without a separate archive search. Longitudinal comparison is the reason to keep imaging in the patient record rather than in departmental silos.',
      },
      {
        title: 'Structured and free-text reporting',
        body: 'Reports support templates for common studies alongside free text, with measurements captured in a form the clinical record can query. Recurring findings such as nodule size or response to treatment become trendable instead of trapped in prose.',
      },
      {
        title: 'Critical result communication',
        body: 'A flagged critical result is pushed to the ordering clinician with acknowledgement required, and escalated if nobody acknowledges. The record shows who was told, when, and who confirmed receipt, which is what you need when a result is disputed.',
      },
      {
        title: 'Offline viewing when the link drops',
        body: 'Studies already retrieved remain viewable without a network connection, so a link failure does not stop a reporting session mid-case. The clinical record and report entry reconcile when connectivity returns.',
      },
      {
        title: 'Billing tied to the study',
        body: 'Each study carries its charge against the order, so imaging revenue reconciles to work actually performed. Modality utilisation and repeat studies are visible for equipment and service planning.',
      },
    ],
    faqs: [
      {
        question: 'Do you store the images or only the report?',
        answer:
          'Both, and where your PACS already holds the images we integrate with it rather than moving a large archive. Storing studies in the record alongside the report is what makes prior comparison and longitudinal trending work. We assess your existing archive and storage before recommending a migration.',
      },
      {
        question: 'Will this work with our existing scanners?',
        answer:
          'If the modality emits DICOM, which is the norm, it can be brought onto the worklist. We verify device make, model and DICOM conformance during scoping, and tell you plainly if a specific unit will not integrate cleanly before you commit.',
      },
      {
        question: 'How do radiology reports reach the ward?',
        answer:
          'Verified reports post back to the ordering encounter in the clinical record, with critical results flagged for direct acknowledgement. The referring clinician does not have to chase the radiology department by phone, and the record shows whether the result was seen.',
      },
    ],
    related: [
      { label: 'The full EMR', href: '/demo' },
      { label: 'Laboratory', href: '/solutions/laboratory-information-system' },
      { label: 'Interoperability', href: '/demo' },
    ],
  },
  {
    slug: 'pharmacy-management',
    name: 'Pharmacy management',
    navLabel: 'Pharmacy',
    eyebrow: 'Pharmacy',
    seoTitle: 'Hospital Pharmacy & Inventory Software Nigeria',
    title: 'Pharmacy stock you can trust at the point of dispensing.',
    description:
      'Hospital pharmacy and inventory software for Nigeria: dispensing against prescriptions, batch and expiry control, stock valuation and cost of treatment.',
    lede: 'Pharmacy is where an EMR either proves it is real or does not. If a prescription cannot be dispensed against the patient record, if stock does not move when something is dispensed, and if the cost of treatment is only known at month end, then the clinical and financial records are two systems that disagree. This module makes them one.',
    capabilities: [
      {
        title: 'Dispensing against the prescription',
        body: 'A prescribed item is dispensed from the patient’s record, so dose, route, duration and the prescriber are already known. Dispensing outside a prescription is a deliberate, attributed exception rather than something the system quietly permits.',
      },
      {
        title: 'Batch, expiry and recall control',
        body: 'Stock is tracked by batch with expiry dates, so short-dated and expired stock is identified before it reaches a patient. Quarantined stock is not sellable, and a recall can be traced to every patient who received the affected batch.',
      },
      {
        title: 'Real-time stock movement',
        body: 'Receipts, issues, returns, transfers and adjustments post to stock immediately, each attributable to a named user. Physical stock counts reconcile against system stock with variance explained rather than written off.',
      },
      {
        title: 'Controlled drugs',
        body: 'Schedule 2 items follow a stricter path: designated custodian roles, double-signature where your policy requires it, and a register that is auditable as a record rather than a printed log.',
      },
      {
        title: 'Stock valuation and reorder',
        body: 'Cost is captured per item and updated at receipt, so valuation reflects what was actually paid. Reorder levels account for lead time, and purchase orders can be raised directly from the reorder report.',
      },
      {
        title: 'Cost of treatment per patient',
        body: 'Consumables and dispensed drugs accumulate against the encounter, so the true cost of a case is visible during treatment rather than after discharge. This is what makes a loss-making service line identifiable early.',
      },
    ],
    faqs: [
      {
        question: 'Can we keep our current pharmacy software?',
        answer:
          'Sometimes. If the current system handles dispensing and stock reliably, we can integrate around it and bring dispensing into the clinical record. If it is a bottleneck, we will show you what specifically it is costing you. What we avoid is a rip-and-replace mid-rollout that disrupts dispensing.',
      },
      {
        question: 'Does this work for an outpatient retail pharmacy attached to a hospital?',
        answer:
          'Yes, with the model you would expect for retail: walk-in sales, prescriptions from outside, and point-of-sale checkout alongside the hospital’s own accounts. Stock from both channels draws on the same inventory, so you can see what the pharmacy is actually carrying.',
      },
      {
        question: 'How is shrinkage tracked?',
        answer:
          'Every movement is attributed to a user, and stock counts produce a variance report that has to be explained. Because cost is captured per item, the financial impact of variance is visible immediately rather than showing up as an unexplained margin change at month end.',
      },
    ],
    related: [
      { label: 'The full EMR', href: '/demo' },
      { label: 'Patient billing and accounts', href: '/solutions/patient-registration-billing' },
      { label: 'Laboratory', href: '/solutions/laboratory-information-system' },
    ],
  },
  {
    slug: 'patient-registration-billing',
    name: 'Patient registration and billing',
    navLabel: 'Billing',
    eyebrow: 'Accounts',
    seoTitle: 'Hospital Billing & Registration Software Nigeria',
    title: 'Billing built from the clinical record, not reconstructed from it.',
    description:
      'Hospital patient registration and billing software for Nigeria: encounter-based charges, deposits, HMO claims, debtors ledgers and statutory reporting.',
    lede: 'When billing is a separate department keying what it was told, the numbers are wrong and nobody knows by how much. Charges here are generated by what happened in the encounter — a procedure performed, a drug dispensed, a bed occupied — so the invoice and the clinical record are the same fact counted twice, not two versions of the truth.',
    capabilities: [
      {
        title: 'Encounter-based charge capture',
        body: 'Procedures, diagnostics, consumables and drugs generate charges against the encounter as they occur, with the clinical event as the source. Nothing waits for someone to remember to bill it from a ward sheet.',
      },
      {
        title: 'Registration and patient identity',
        body: 'Registration captures demographics once with duplicate detection, and one patient identity follows them across departments, facilities and subsequent visits. A repeat test or a returning patient is recognised rather than treated as a new record.',
      },
      {
        title: 'Deposits and part-payment',
        body: 'Deposits are allocated against an encounter, and the balance follows the patient rather than sitting on a counter. Part-payment during a long admission is handled without credit notes or manual adjustments.',
      },
      {
        title: 'HMO and NHIA claim handling',
        body: 'For insured patients, the encounter is coded and submitted to the payer, and the claim carries a tracked state through approval, query or rejection with the reason routed back to whoever can resolve it. Cash-pay and insured paths do not require two separate systems.',
      },
      {
        title: 'Debtors and credit control',
        body: 'Outstanding balances are aged by payer and by responsible party, with a statement of account per corporate or HMO sponsor. Collections follow an aging report instead of relying on whoever remembers to follow up.',
      },
      {
        title: 'Statutory and management reporting',
        body: 'Revenue, payer mix, debtors and cost of service report from the same transactions that produced them, so a figure in a board pack ties back to the ledger. Reconciliation is a query, not a spreadsheet exercise.',
      },
    ],
    faqs: [
      {
        question: 'Does this replace our accounts department’s system?',
        answer:
          'It replaces the clinical-to-invoice link, which is where most of the error is introduced. Some facilities keep their existing general ledger and post summarised revenue batches to it, and we can scope it either way. We will recommend the simpler option rather than replacing working accounting software without cause.',
      },
      {
        question: 'How are HMO claims rejected?',
        answer:
          'A rejected claim is a tracked state with a reason, not an invoice that quietly disappears. The reason routes to the person who can act on it — a coding correction, a missing document, a benefit exclusion — and re-submission is a tracked attempt. Most rejections are correctable, and this is how you find out which ones recur.',
      },
      {
        question: 'Can patients pay at the point of care?',
        answer:
          'Yes, with receipts issued at collection and payments allocated to the encounter. Where card or terminal infrastructure is unreliable we design for cash and offline receipt capture, because a payment system that stops working when the network does is not usable in your facility.',
      },
    ],
    related: [
      { label: 'See pricing', href: '/pricing' },
      { label: 'The full EMR', href: '/demo' },
      { label: 'Pharmacy and inventory', href: '/solutions/pharmacy-management' },
    ],
  },
  {
    slug: 'telemedicine',
    name: 'Telemedicine and remote consultation',
    navLabel: 'Telemedicine',
    eyebrow: 'Telemedicine',
    seoTitle: 'Telemedicine & Virtual Clinic Software Nigeria',
    title: 'Virtual consultations that write into the same record as in-person care.',
    description:
      'Telemedicine and virtual clinic software for Nigeria: video consultations, remote prescribing, asynchronous review and patient messaging on HL7 FHIR R4.',
    lede: 'Telemedicine usually arrives as a video call bolted onto a system that was never designed for it, so the consultation never reaches the patient record and the clinician types it twice. The value is not the video; it is that a remote consultation produces the same structured documentation, orders and prescriptions as a physical visit, in the same record.',
    capabilities: [
      {
        title: 'Consultations in the encounter',
        body: 'A virtual consultation is an encounter type, not a separate product. History, notes, observations, diagnoses, orders and prescriptions are captured identically, so the record does not fragment by delivery channel.',
      },
      {
        title: 'Scheduling and patient join',
        body: 'Appointments book against clinician availability with a patient join link that does not require a patient account or an app install. Reminders reduce no-shows, which is where most virtual clinic programmes quietly lose their value.',
      },
      {
        title: 'Asynchronous review and store-and-forward',
        body: 'Where a live call is impractical, images and documents are submitted for later review with a defined turnaround expectation. This suits follow-ups, results discussion and second-opinion work that does not need to be synchronous.',
      },
      {
        title: 'Remote prescribing with control',
        body: 'Prescriptions issued remotely follow your policy: which conditions may be prescribed without examination, what requires review, and what must be collected in person. The system enforces the rule rather than leaving it to memory at the end of a long call.',
      },
      {
        title: 'Secure messaging',
        body: 'Patients message the care team asynchronously for results, advice and follow-up, and messages attach to the record rather than living in a personal phone. This is usually where patients would otherwise call the front desk.',
      },
      {
        title: 'Built for patchy connectivity',
        body: 'Consultation notes capture works on the device and reconciles when the connection returns. A dropped connection mid-consultation should not cost the clinician the documentation, which is the usual failure mode in this category.',
      },
    ],
    faqs: [
      {
        question: 'What does the patient need to install?',
        answer:
          'For video, nothing — they join from a mobile browser through a link sent by SMS or WhatsApp. For asynchronous submission there is a lightweight upload flow that works on an older handset. We avoid requiring an app install because it is where most patient-side drop-off happens.',
      },
      {
        question: 'Is a video consultation appropriate for a first consultation?',
        answer:
          'Usually not for a new undifferentiated presentation, and we tell clients that plainly. Telemedicine fits follow-ups, results discussion, chronic disease management, second opinions and any patient for whom travel is the barrier. Where examination is clinically necessary, the record should say so rather than let the channel decide.',
      },
      {
        question: 'Can this run on poor mobile data?',
        answer:
          'Yes. Video quality adapts to available bandwidth and audio-only is a supported mode, because audio is usually sufficient for a follow-up. Consultation documentation is handled locally and reconciled afterwards, so a dropped connection does not lose the notes.',
      },
    ],
    related: [
      { label: 'The full EMR', href: '/demo' },
      { label: 'Patient billing', href: '/solutions/patient-registration-billing' },
      { label: 'Interoperability', href: '/demo' },
    ],
  },
  {
    slug: 'optometry-practice-management',
    name: 'Optometry practice management',
    navLabel: 'Optometry',
    eyebrow: 'Optometry',
    seoTitle: 'Optometry Practice & Optical Software Nigeria',
    title: 'Optometry practice software built around the optical prescription.',
    description:
      'Optometry practice management software for Nigeria: optical prescriptions, frame and lens inventory, optical dispensing, clinical records and NHIA billing.',
    lede: 'Optical practice software is usually a generic practice management system with an optical bolt-on, which means the prescription, the frame stock and the invoice do not agree with each other. This module treats the optical prescription as the primary clinical document, because that is what an optometrist actually works from, and connects dispensing and stock to it.',
    capabilities: [
      {
        title: 'The optical prescription as the record',
        body: 'Sphere, cylinder, axis, addition, prism, base curve and visual acuity are captured in a structured form rather than a free-text note, so the lens that gets ordered is the lens that was prescribed. Refractions are versioned, so a change over time is a trend.',
      },
      {
        title: 'Frame and lens inventory',
        body: 'Frames, lens types and treatments are stocked with their own codes, cost and reorder levels, and can be dispensed against a prescription. A patient’s chosen frame is recorded on the order, so the lab receives exactly what was selected.',
      },
      {
        title: 'Optical dispensing workflow',
        body: 'The order moves through measurement, lab dispatch, return and fitting, with the patient notified at each stage. Collection is confirmed against the prescription, so a finished pair cannot be handed over against the wrong record.',
      },
      {
        title: 'Contact lens and specialty inventory',
        body: 'Contact lenses and solutions are tracked by power, base curve and diameter with their own expiry handling, which is a different control problem from spectacle frames. This is the detail generic systems usually do not cover.',
      },
      {
        title: 'Recall and review scheduling',
        body: 'Patients on ongoing management get recalls at the interval their clinician set, and reviews are booked from the same schedule. This is routine income that most practice systems leave to memory and a paper diary.',
      },
      {
        title: 'Billing and NHIA claims',
        body: 'Examinations, lenses and frames are charged against the visit with prices captured per item, and insured patients are coded and submitted through the same claims pipeline as the rest of your facility. Optical benefits are handled with the benefit structure your plan actually has.',
      },
    ],
    faqs: [
      {
        question: 'Is this only for standalone optical shops?',
        answer:
          'No. It works for standalone practices and for optical units inside a hospital or clinic, where the same patient identity and claims pipeline should apply. In a hospital setting it shares the record rather than creating a parallel patient list.',
      },
      {
        question: 'Does it handle the frames you already stock?',
        answer:
          'Frame and lens data is yours to load with your own codes and costs, so the system reflects your actual stock and your actual prices rather than a generic catalogue. We import what you have, and a stock count reconciles the opening position.',
      },
      {
        question: 'Can you link it to a spectacle lab?',
        answer:
          'Yes, where the lab accepts electronic orders or provides a structured feed. We verify your specific lab’s capability during scoping, because lab integration varies widely, and we will tell you what can be automated versus what needs a printed job ticket.',
      },
    ],
    related: [
      { label: 'The full EMR', href: '/demo' },
      { label: 'Patient billing and accounts', href: '/solutions/patient-registration-billing' },
      { label: 'See pricing', href: '/pricing' },
    ],
  },
]

export const getSolution = (slug: string) =>
  solutions.find((solution) => solution.slug === slug)
