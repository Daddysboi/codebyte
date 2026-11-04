import type { Metadata } from 'next'
import { MarketingShell } from '@/components/layout/marketing-shell'
import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { PageHeader } from '@/components/ui/page-header'
import { differentiators } from '@/lib/data/differentiators'
import { ogImage } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'What we build that others do not',
  description:
    'What separates CodeByte from other Nigerian EMR vendors: built-in DICOM viewing, offline-first charting, a claims engine on the clinical record, native FHIR R4.',
  alternates: { canonical: '/why-codebyte' },
  openGraph: {
    title: 'What we build that others do not | CodeByte',
    description:
      'Built-in DICOM viewing, offline-first charting, a claims engine on the clinical record, and native FHIR R4 interoperability.',
    url: '/why-codebyte',
    type: 'website',
    images: [ogImage],
  },
}

export default function WhyCodeBytePage() {
  return (
    <MarketingShell>
      <main>
        <PageHeader
          eyebrow="Why CodeByte"
          title="Every EMR claims to be integrated, offline-capable and compliant."
          lede="So this page is not a feature list. Each item below is something you can ask to see working in a live demo, and the reason a vendor without it will find a reason to talk about something else instead. If we claim it here and cannot show it, that is on us."
        />

        <section className="section-y bg-canvas">
          <div className="container-page">
            <div className="space-y-5">
              {differentiators.map((item, index) => (
                <article
                  key={item.slug}
                  className="rounded-card border border-line bg-surface p-7 max-[650px]:p-5"
                >
                  <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 max-[900px]:grid-cols-1">
                    <span className="font-mono text-[12px] text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div>
                      <h2 className="text-[clamp(21px,2.2vw,27px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
                        {item.name}
                      </h2>
                      <p className="mt-3 max-w-[640px] text-[17px] leading-[1.6] text-ink">
                        {item.summary}
                      </p>

                      <div className="mt-5 grid grid-cols-2 gap-6 max-[900px]:grid-cols-1">
                        <div>
                          <p className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
                            Why it is different
                          </p>
                          <p className="mt-2 text-[15px] leading-[1.65] text-muted">
                            {item.edge}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                            Ask to see this
                          </p>
                          <p className="mt-2 text-[15px] leading-[1.65] text-muted">
                            {item.demonstrable}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        {item.href && (
                          <ButtonLink href={item.href} variant="secondary" size="sm">
                            Read more <Arrow />
                          </ButtonLink>
                        )}
                        <span
                          className={
                            item.verified
                              ? 'font-mono text-[11px] tracking-[0.14em] text-muted uppercase'
                              : 'font-mono text-[11px] tracking-[0.14em] text-faint uppercase'
                          }
                        >
                          {item.verified
                            ? 'Demonstrable in a live build'
                            : 'Confirm in your demo'}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-y bg-surface-2/30">
          <div className="container-page">
            <div className="flex flex-wrap items-center justify-between gap-8 rounded-card border border-accent/25 bg-surface p-8">
              <div className="max-w-[560px]">
                <h2 className="text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
                  Ask us to prove any of it.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-muted">
                  Bring your hardest requirement. We will show you what it does
                  in our build, or tell you plainly that it is not there yet.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/contact" size="lg">
                  Request a demo <Arrow />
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
