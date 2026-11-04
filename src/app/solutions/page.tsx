import type { Metadata } from 'next'
import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { PageHeader } from '@/components/ui/page-header'
import { solutions } from '@/lib/data/solutions'
import { MarketingShell } from '@/components/layout/marketing-shell'
import { ogImage } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Hospital modules for Nigerian providers',
  description:
    'CodeByte modules for Nigerian providers: laboratory, radiology, pharmacy, billing, telemedicine and optometry practice management.',
  alternates: { canonical: '/solutions' },
  openGraph: {
      title: 'Hospital modules: lab, radiology, pharmacy, billing | CodeByte',
    description:
      'Laboratory, radiology, pharmacy, patient billing, telemedicine and optometry modules, built on one encounter-centric record.',
    url: '/solutions',
    type: 'website',
    images: [ogImage],
  },
}

export default function SolutionsPage() {
  return (
    <MarketingShell>
      <main>
        <PageHeader
          eyebrow="Modules"
          title="Each module stands alone. All of them share the same record."
          lede="You do not have to take the whole platform to fix one department. Each module below can be introduced on its own and works against the same patient identity, the same encounter and the same claims pipeline, so adopting a second one later is a configuration decision rather than another integration."
        />

        <section className="section-y bg-canvas">
          <div className="container-page">
            <div className="grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
              {solutions.map((solution) => (
                <a
                  key={solution.slug}
                  href={`/solutions/${solution.slug}`}
                  className="group rounded-card border border-line bg-surface p-7 transition-colors hover:border-accent/40"
                >
                  <h2 className="text-[21px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                    {solution.name}
                  </h2>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-accent uppercase">
                    {solution.eyebrow}
                  </p>
                  <p className="mt-4 max-w-[420px] text-[15px] leading-[1.65] text-muted">
                    {solution.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-accent">
                    Read more
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      <Arrow />
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section-y bg-surface-2/30">
          <div className="container-page">
            <div className="flex flex-wrap items-center justify-between gap-8 rounded-card border border-accent/25 bg-surface p-8">
              <div className="max-w-[560px]">
                <h2 className="text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
                  Start with one department, or scope the whole facility.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-muted">
                  Either way you get a written proposal with scope, timeline and
                  pricing before you commit to anything.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/contact" size="lg">
                  Request a proposal <Arrow />
                </ButtonLink>
                <ButtonLink href="/demo" variant="secondary" size="lg">
                  The full EMR
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  )
}
