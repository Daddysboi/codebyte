/**
 * CodeByte's own products. Kept separate from any customer list so a visitor
 * never reads a product as a third-party client — that ambiguity is what makes
 * a logo strip legally risky.
 */

export type Product = {
  name: string
  sector: string
  /** Short description for cards and the About page. */
  body: string
  /**
   * Where the product's own page lives. ClaimsByte has none yet — it ships on
   * its own subdomain — so it carries no href rather than a dead link.
   */
  href?: string
}

export const products: Product[] = [
  {
    name: 'CareByte by CodeByte',
    sector: 'EMR',
    body: 'Charting, orders, results, prescriptions, pharmacy and lab workflow in one workspace. Offline-first.',
    href: '/demo',
  },
  {
    name: 'ClaimsByte',
    sector: 'Claims middleware',
    body: 'Eligibility, encounter coding, submission and tracked adjudication through to payment.',
    href: '/contact',
  },
]
