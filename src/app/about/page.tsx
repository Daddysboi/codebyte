import type { Metadata } from 'next'
import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { PageHeader } from '@/components/ui/page-header'
import { products } from '@/lib/data/products'
import { MarketingShell } from '@/components/layout/marketing-shell'
import { ogImage } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'About CodeByte',
  description:
    'CodeByte builds encounter-centric EMR software and hospital management systems for Nigerian providers. CAC registered, NDPC accredited.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About CodeByte',
    description:
      'Encounter-centric EMR software, hospital management systems and HMO claims middleware, built for Nigerian healthcare providers.',
    url: '/about',
    type: 'website',
    images: [ogImage],
  },
}

const principles = [
  {
    title: 'We build, we do not resell',
    body: 'The clinical platform, the claims pipeline and the integrations are engineered by our own team. That means the thing you demo is the thing you run, and when something breaks you talk to the people who wrote it.',
  },
  {
    title: 'Built for Nigerian conditions',
    body: 'Unstable power, intermittent connectivity, multi-facility groups, NHIA and commercial HMO claims, and the NDPA 2023 regime. These are design inputs, not a localisation pass applied at the end.',
  },
  {
    title: 'Honest about what software cannot do',
    body: 'No system makes a hospital compliant on its own, and no software removes the need for clinical judgement. We will tell you what a product cannot solve rather than implying it can.',
  },
  {
    title: 'Priced in writing',
    body: 'You get a written proposal with scope, timeline and pricing before any commitment, so you can compare us against other vendors on equal terms.',
  },
]

export default function AboutPage() {
  return (
    <MarketingShell>
      <main>
        <PageHeader
          eyebrow="About"
          title="We build the software Nigerian hospitals run on."
          lede="CodeByte is a Nigerian software company building encounter-centric EMR platforms, hospital management systems and claims middleware. We are CAC registered and NDPC accredited, and we work with providers across the country on delivery that is remote-first by default."
        />

        <section className="section-y bg-canvas">
          <div className="container-page">
            <div className="grid grid-cols-2 gap-x-14 gap-y-10 max-[900px]:grid-cols-1">
              {principles.map((item, index) => (
                <article key={item.title}>
                  <span className="font-mono text-[12px] text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 text-[20px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-[16px] leading-[1.68] text-muted">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-y bg-surface-2/30">
          <div className="container-page">
            <h2 className="text-[clamp(26px,2.8vw,36px)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
              Our products
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
              {products.map((product) => (
                <article
                  key={product.name}
                  className="rounded-card border border-line bg-surface p-6"
                >
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">
                    {product.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-accent uppercase">
                    {product.sector}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.65] text-muted">
                    {product.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-y bg-canvas">
          <div className="container-page">
            <div className="flex flex-wrap items-center gap-5 rounded-card border border-line bg-surface p-8">
              <p className="max-w-[520px] text-[17px] leading-[1.6] text-ink">
                If you are evaluating EMR or hospital management software, start
                with a scoping conversation. There is no cost and no obligation.
              </p>
              <ButtonLink href="/contact" size="lg">
                Contact us <Arrow />
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  )
}
