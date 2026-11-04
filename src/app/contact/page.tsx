import type { Metadata } from 'next'

import { MarketingShell } from '@/components/layout/marketing-shell'
import { LeadForm } from '@/components/forms/lead-form'
import { PageHeader } from '@/components/ui/page-header'
import {
  contactChannels,
  contactChecklist,
  contactJsonLd,
  contactSteps,
} from '@/lib/data/contact'
import { ogImage } from '@/lib/seo'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.codebyte.ng'

export const metadata: Metadata = {
  title: 'Contact us about your facility',
  description:
    'Request a scoped proposal for EMR software, hospital management systems or claims integration for your Nigerian facility. No cost, no obligation.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact us about your facility | CodeByte',
    description:
      'Scoped proposal for EMR and hospital management software, no commitment required.',
    url: '/contact',
    type: 'website',
    images: [ogImage],
  },
}

export default function ContactPage() {
  return (
    <MarketingShell>
      <main>
        <PageHeader
          eyebrow="Contact"
          title="Tell us about your facility."
          lede="The fastest way to get a useful answer is to give us the shape of the problem. There is no cost to an initial conversation, no obligation to proceed, and no demo sequence before we have actually established whether we are a fit."
        />

        <section className="section-y bg-canvas">
          <div className="container-page">
            <div className="grid grid-cols-2 gap-14 max-[900px]:grid-cols-1">
              <div>
                <h2 className="text-[clamp(26px,2.8vw,36px)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
                  Send us the shape of it
                </h2>
                <p className="mt-4 text-[16px] leading-[1.68] text-muted">
                  Not a formal request for proposal. A short description of your
                  setup is enough to start usefully.
                </p>

                <div className="mt-8">
                  <LeadForm />
                </div>

                <div className="mt-12 border-t border-line pt-8">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
                    Direct lines
                  </p>
                  <dl className="mt-5 space-y-4">
                    {contactChannels.map((channel) => (
                      <div key={channel.label}>
                        <dt className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
                          {channel.label}
                        </dt>
                        <dd className="mt-1.5 text-[16px] leading-[1.6] text-ink">
                          {channel.href ? (
                            <a
                              href={channel.href}
                              className="font-semibold text-ink underline decoration-line-strong underline-offset-[4px] transition-colors hover:decoration-muted"
                            >
                              {channel.value}
                            </a>
                          ) : (
                            channel.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div>
                <h2 className="text-[clamp(26px,2.8vw,36px)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
                  What happens next
                </h2>
                <div className="mt-8 space-y-7">
                  {contactSteps.map((step, index) => (
                    <div key={step.title} className="flex gap-5">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-life font-mono text-[12px] font-semibold text-accent-ink">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-[1.65] text-muted">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <h2 className="mt-14 text-[clamp(20px,2vw,26px)] leading-[1.15] font-semibold tracking-[-0.02em] text-ink">
                  Worth including
                </h2>
                <p className="mt-3 max-w-[480px] text-[15px] leading-[1.65] text-muted">
                  All optional. Add whichever of these you know, and skip the
                  rest — we will ask for whatever is missing.
                </p>
                <ul className="mt-6 space-y-3.5">
                  {contactChecklist.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[16px] leading-[1.65] text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactJsonLd(siteUrl)),
        }}
      />
    </MarketingShell>
  )
}
