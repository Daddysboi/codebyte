/**
 * Commercial terms.
 *
 * These figures are supplied directly by CodeByte and are published as given.
 * The earlier version of this file kept every tier at `status: 'pending'` and
 * published nothing, on the reasoning that a wrong number in a SERP snippet
 * costs more credibility than silence. That reasoning still holds — so the
 * numbers below must be the ones you would actually sign at, and the two
 * ambiguous points are flagged in the review notes rather than guessed here.
 *
 * `status: 'pending'` excludes a tier from the public page and the Offer schema.
 */

export type Plan = {
  slug: string
  name: string
  /** Intended buyer, stated the way a hospital describes itself. */
  audience: string
  /** Headline price. Omit for the negotiated tier. */
  price?: string
  /** What the price is per, so nothing has to be inferred. */
  priceUnit?: string
  /** One line on why this tier and not the one below. */
  pitch: string
  included: string[]
  /** Deliberately excluded. Being explicit here is the differentiator. */
  excluded?: string[]
  /** Who this is the wrong choice for. */
  notFor: string
  cta: { label: string; href: string }
  /** True only for the tier a buyer should actually pick. */
  featured?: boolean
  status: 'published' | 'pending'
}

export const plans: Plan[] = [
  {
    slug: 'single-site',
    name: 'Single site',
    audience: 'One clinic, specialist practice or single-department unit',
    price: '₦150,000',
    priceUnit: 'per month',
    pitch:
      'No setup fee, no lock-in minimum. The whole platform switched on from day one.',
    included: [
      'Encounter-centric charting, orders and prescriptions',
      'Registration, billing and daily reports',
      'Offline-first on the devices you already own',
      'HMO and NHIA claim submission',
      'Deployment and staff training included',
      'Bug fixes, security updates and database maintenance included',
    ],
    notFor:
      'Facilities running inpatient beds, a laboratory or more than one site.',
    cta: { label: 'Start a proposal', href: '/contact' },
    featured: true,
    status: 'published',
  },
  {
    slug: 'subscription',
    name: 'Subscription',
    audience: 'General hospitals and multi-department facilities',
    price: '₦250,000',
    priceUnit: 'per month',
    pitch:
      'Everything in Single site, plus the departmental modules, on a 36-month term.',
    included: [
      'Everything in Single site',
      'Laboratory and radiology, including DICOM viewing',
      'Pharmacy, inventory and controlled drugs',
      'Inpatient, bed and theatre management',
      'Multi-facility consolidated reporting',
      'Maintenance included in the monthly fee',
    ],
    excluded: ['Minimum 36-month contract period'],
    notFor:
      'Single departments. You would be paying for capability you will not use.',
    cta: { label: 'Request a proposal', href: '/contact' },
    status: 'published',
  },
  {
    slug: 'enterprise',
    name: 'Enterprise',
    audience: 'Large hospital groups, teaching hospitals and government facilities',
    price: 'Scoped per facility',
    pitch:
      'Priced against your sites, users and integration scope, in writing, before you commit.',
    included: [
      'Everything in Subscription',
      'Cross-facility patient identity and record',
      'Payer-side adjudication and reconciliation',
      'HL7 FHIR R4 APIs for your own systems and partners',
      'Onsite training and go-live support',
      'Named engineering contact',
    ],
    notFor:
      'Single sites. Start at Single site and add facilities as you grow.',
    cta: { label: 'Contact us', href: '/contact' },
    status: 'published',
  },
]

/** Priced separately, and deliberately not a plan: it is an add-on that only
 *  applies once the included support term has run out. */
export const maintenance = {
  name: 'Ongoing maintenance',
  price: '₦153,000',
  priceUnit: 'per quarter',
  note: 'Applies only after the included support term ends, if you want continuous support.',
}

export const publishedPlans = plans.filter((plan) => plan.status === 'published')