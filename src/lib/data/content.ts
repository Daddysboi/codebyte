/** Icon keys resolved by the header's icon map, so content stays data. */
export type NavProductIcon = 'Stethoscope' | 'ShieldCheck'

export type NavProduct = {
  name: string
  /** Absent on a product that has no destination of its own yet. */
  href?: string
  /** One line, rendered under the name in the panel. */
  description: string
  icon: NavProductIcon
  /** Renders the entry inert and labelled, rather than as a link to nowhere. */
  comingSoon?: boolean
}

export type NavItem = {
  label: string
  /** Absent on a disclosure item, which renders a trigger button instead. */
  href?: string
  /** Present on a disclosure item: the trigger opens a panel of these. */
  products?: NavProduct[]
}

/**
 * Marks that resolve to an inline glyph in the trusted-by marquee, so the
 * client list stays data. Absent on a client whose brand is a wordmark.
 */
export type TrustedMark =
  | 'hospital'
  | 'cap'
  | 'airbnb'
  | 'databricks'
  | 'cloudflare'
  | 'microsoft'
  | 'grammarly'

export type TrustedClient = {
  name: string
  mark?: TrustedMark
}

export type FeatureCard = {
  title: string
  body: string
  link: string
  href: string
}

export type FooterLink = {
  label: string
  /** Absent on an entry that has no destination of its own yet. */
  href?: string
  /** Renders the entry as plain text marked "Coming soon", never as a link. */
  comingSoon?: boolean
}

export type FooterGroup = {
  heading: string
  links: FooterLink[]
}

export type FooterColumn = FooterGroup[]

/**
 * The two products CodeByte sells, in the order a visitor is choosing between
 * them: the clinical record first, because that is what a hospital buys, and
 * the claims pipeline second, because the question it answers ("does this
 * hospital get paid?") only arises once the record exists.
 *
 * The EMR entry is same-tab. It used to open /demo in a new tab, on the
 * argument that a full application surface should leave the marketing
 * narrative behind — but a top-level nav item that silently opens a second tab
 * is a surprise, it broke the back button for the visitor, and it left the
 * header describing its own destination in screen-reader-only text. One tab,
 * one history, for every link in the header.
 *
 * ClaimsByte ships on its own subdomain, so it carries no href at all rather
 * than a placeholder route. A link to a page that does not exist is a dead
 * route (and a crawl-budget leak); the panel marks it "Coming soon" instead,
 * so the product is visible before it is reachable.
 */
export const navProducts: NavProduct[] = [
  {
    name: 'Carebyte',
    href: '/demo',
    description:
      'Hospital system for Nigerian hospitals. Register patients, bill correctly, manage pharmacy and stock — all in one place.',
    icon: 'Stethoscope',
  },
  {
    name: 'ClaimsByte',
    description:
      'HMO and NHIA claims: eligibility, coding, submission and tracked adjudication.',
    icon: 'ShieldCheck',
    comingSoon: true,
  },
]

/**
 * Primary navigation. Kept to what a visitor is actually choosing between —
 * the header is not an index, and not a category label. "Modules" used to sit
 * here pointing at /solutions, which put the same destination in the header
 * and the footer under two different names ("Modules" and "All modules") and
 * made a list of five departments look like a top-level product area. The
 * modules belong in the footer's Modules column, grouped by the department a
 * visitor is trying to reach.
 *
 * "Products" replaced the bare "EMR" entry that pointed at /demo in a new tab.
 * A single product name in the header was really a category label for two
 * products, and the other one had no page of its own to point at.
 *
 * "Contact" is in the data rather than hard-coded into the header, which used
 * to append a second, mobile-only link to the same route — the mobile menu and
 * the desktop nav disagreed about whether /contact was a nav item at all.
 */
export const navItems: NavItem[] = [
  { label: 'Products', products: navProducts },
  { label: 'Why us', href: '/why-codebyte' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

/**
 * Who the trusted-by marquee names, in order.
 *
 * This band replaced the compliance strip: the four registration and standards
 * badges it used to carry were repeated eight times across the belt and read as
 * badge spam rather than proof. The compliance language itself lives in the
 * prose that has room to carry it — /security, the blog, the page metadata —
 * not in a ticker.
 *
 * Marks are optional because a logo wall is naturally uneven: some brands are
 * a glyph plus a name, others are a wordmark on their own.
 */
export const trustedBy: TrustedClient[] = [
  { name: 'Dace Academy', mark: 'cap' },
  { name: 'Airbnb', mark: 'airbnb' },
  { name: 'Databricks', mark: 'databricks' },
  { name: 'Cloudflare', mark: 'cloudflare' },
  { name: 'Scale AI' },
  { name: 'Microsoft', mark: 'microsoft' },
  { name: 'Grammarly', mark: 'grammarly' },
  { name: 'BambooHR' },
  { name: 'Shutterstock' },
]

export const heroTasks = [
  'Patient intake',
  'Eligibility check',
  'Claims adjudication',
  'Settlement batch',
]

export const heroOwners = [
  'bg-life/80',
  'bg-life',
  'bg-life/50',
  'bg-life/65',
]

export const heroProgress = [
  'w-[75%] bg-life/70',
  'w-[52%] bg-life',
  'w-[84%] bg-life/50',
  'w-[40%] bg-life/80',
]

export const featureIntro = {
  title: 'Lab, pharmacy, radiology. One record.',
  body: 'And the claim that pays for it.',
}

/**
 * Four, not five. The NDPA security card used to sit here as a fifth tile, but
 * it restated the trust section's own copy almost word for word ("least-privilege
 * access", "tamper-evident audit", "every read and write of a patient record"),
 * so one of the two was always going to read as filler. Security is now owned
 * by the trust section, which proves it with specifics instead of a tile.
 */
/**
 * Three, not four. "Encounter-centric EMR" was card 01 and it said the same
 * thing as the section directly above it — the encounter holds the notes,
 * orders and results — one screen apart. A card that repeats the headline you
 * just read is a card that makes the reader doubt they read it right.
 *
 * The departmental coverage it took with it (laboratory, pharmacy, radiology,
 * telemedicine, optometry) moved into the standfirst, which is where a buyer
 * actually looks for it. Those pages still live under /solutions.
 *
 * One line each. The link is the argument.
 */
export const featureCards: FeatureCard[] = [
  {
    title: 'HMO & NHIA claims',
    body: 'Eligibility checked before treatment, then tracked to approval.',
    link: 'See the claims engine',
    href: '/demo',
  },
  {
    title: 'HL7 FHIR R4 interoperability',
    body: 'Your lab, imaging and payer systems connect as they are.',
    link: 'Read the API guide',
    href: '/blog/hl7-fhir-interoperability-explained',
  },
]

export const trustIntro =
  'Not a line in a brochure. A property of how the record is built, and something you can test before you sign.'

/**
 * Four columns, one job each, ordered by how a buyer actually evaluates:
 * what the product is, what it does, what to learn, who they are talking to.
 * Every entry is a distinct destination — no repeated hrefs in one column,
 * and no group whose links all land on the same anchor.
 *
 * The Company column owns /security outright, so the legal row below it does
 * not link there as well. It used to, which put "Security & NDPA" in the
 * column and "Security" in the legal row on the same screen, thirty pixels
 * apart, for the same page.
 */
export const footerColumns: FooterColumn[] = [
  [
    {
      heading: 'Platform',
      links: [
        { label: 'CodeByte EMR', href: 'https://codebyte.ng/' },
        { label: 'ClaimsByte', comingSoon: true },
        { label: 'Watch the walkthrough', href: '/watch' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ],
  [
    {
      heading: 'Learn',
      links: [
        { label: 'All articles', href: '/blog' },
        { label: 'EMR vs EHR vs HMS', href: '/blog/emr-ehr-or-hms-nigeria' },
        { label: 'HMO claim rejections', href: '/blog/hmo-claims-rejected-nigeria' },
        { label: 'Offline-first software', href: '/blog/offline-first-hospital-software-nigeria' },
      ],
    },
  ],
  [
    {
      heading: 'Company',
      links: [
        { label: 'About us', href: '/about' },
        { label: 'Security & NDPA', href: '/security' },
      ],
    },
  ],
]

/**
 * Deliberately not a terms link, and deliberately not a second link to
 * /security. There is no terms page, and pointing "Terms" at /contact meant the
 * footer offered the same destination twice under two different labels — a
 * visitor looking for terms got a contact form, which is not what they asked
 * for. "Security" was the same mistake in the legal row: the Company column
 * already owns that page. What is left is the one link that has no column,
 * because it is a section of /security rather than the page itself. Publish a
 * real terms page, then link it here.
 */
export const footerLegal: (FooterLink & { href: string })[] = [
  { label: 'Privacy', href: '/security#processor' },
]
