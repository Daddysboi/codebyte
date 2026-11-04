/**
 * Standout capabilities.
 *
 * Unlike `solutions.ts`, this is not a set of departmental modules — it is
 * the list of things a competitor cannot match, which is what earns a click
 * from someone already comparing vendors.
 *
 * The `verified` flag is deliberate. Anything marked false renders with a
 * neutral "confirm before you claim this" treatment in review, and must not
 * be published as a claim until a real deployment can demonstrate it. Set it
 * to true only for capabilities you can show working in a live demo.
 *
 * `proof` is the artefact that supports the claim — a doc, a test, a case
 * note. A feature with no `proof` should not be in this list.
 */

export type Differentiator = {
  slug: string
  name: string
  /** One line for cards and meta. */
  summary: string
  /** Why a competitor does not have it, stated without naming them. */
  edge: string
  /** What the buyer can ask to see in a demo. */
  demonstrable: string
  verified: boolean
  proof?: string
  href?: string
}

export const differentiators: Differentiator[] = [
  {
    slug: 'dicom-viewer',
    name: 'Built-in DICOM viewing',
    summary:
      'Diagnostic image review inside the record, without a second application and a second login.',
    edge: 'Most vendors stop at a worklist and hand you a link to your existing PACS. Reading a study then means leaving the patient record, which is where studies stop getting read against the clinical question that prompted them.',
    demonstrable:
      'Open a study from the order, read it with prior studies alongside, take measurements, and report without leaving the encounter.',
    verified: false,
    href: '/solutions/radiology-information-system',
  },
  {
    slug: 'offline-clinical-record',
    name: 'Offline-first clinical record',
    summary:
      'The record is authored on the device and synchronised later, with conflict detection.',
    edge: 'Most products implement a read-only cache or a form that buffers one field. A clinician mid-consultation with a read-only record is functionally still on paper.',
    demonstrable:
      'Disable the network, complete and close a consultation including orders and prescriptions, restore the network, and show the reconciliation.',
    verified: false,
    href: '/blog/offline-first-hospital-software-nigeria',
  },
  {
    slug: 'claims-engine',
    name: 'Claims built on the clinical record',
    summary:
      'Coding, submission and reconciliation derive from the encounter rather than being keyed in afterwards.',
    edge: 'Claims modules are usually a separate product fed by an export, so the coding and the clinical note can disagree — which is the most common cause of a declined line item.',
    demonstrable:
      'Take a rejected claim and show the encounter data that produced it, correct the coding, and re-submit with a tracked state.',
    verified: false,
    href: '/blog/hmo-claims-rejected-nigeria',
  },
  {
    slug: 'fhir-r4-native',
    name: 'FHIR R4 as the integration surface',
    summary:
      'Resource-level APIs and event streams are the product, not a connector added later.',
    edge: 'Plenty of vendors claim interoperability. Fewer can show you a live read against a record you did not create, which is the only test that distinguishes a real API from a data dump.',
    demonstrable:
      'Ask for a FHIR R4 read against a patient record in the demo, and watch it be answered.',
    verified: false,
    href: '/blog/hl7-fhir-interoperability-explained',
  },
  {
    slug: 'encounter-centric-record',
    name: 'The encounter is the unit of record',
    summary:
      'History, observations, orders, results, prescriptions and consent attach to one visit.',
    edge: 'Record-first products organise around the patient file, so a single visit is scattered across department screens. That is the difference between a clinician charting and a clinician reconstructing.',
    demonstrable:
      'Open one encounter and show the complete visit without switching views.',
    verified: false,
    href: '/demo',
  },
  {
    slug: 'per-department-modules',
    name: 'Adopt one department at a time',
    summary:
      'Laboratory, radiology, pharmacy, billing, telemedicine and optometry stand alone against the same record.',
    edge: 'All-in-one platforms make you buy the whole system to fix one department, which is how a rollout gets deferred for another budget cycle.',
    demonstrable:
      'Scope a single module for a single department and show it working on the shared patient identity.',
    verified: false,
    href: '/solutions',
  },
]

export const getDifferentiator = (slug: string) =>
  differentiators.find((entry) => entry.slug === slug)
