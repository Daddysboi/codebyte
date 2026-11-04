import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { PageHeader } from '@/components/ui/page-header'
import { getSolution, solutions } from '@/lib/data/solutions'
import { MarketingShell } from '@/components/layout/marketing-shell'
import { ogImage } from '@/lib/seo'

export const dynamicParams = false

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.codebyte.ng'

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const solution = getSolution(slug)

  if (!solution) {
    return {}
  }

  return {
    title: solution.seoTitle,
    description: solution.description,
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: {
      title: `${solution.seoTitle} | CodeByte`,
      description: solution.description,
      url: `/solutions/${solution.slug}`,
      type: 'website',
      images: [ogImage],
    },
  }
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const solution = getSolution(slug)

  if (!solution) {
    notFound()
  }

  const organizationId = `${siteUrl}/#organization`

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: solution.seoTitle,
        description: solution.description,
        url: `${siteUrl}/solutions/${solution.slug}`,
        inLanguage: 'en-NG',
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': organizationId },
      },
      {
        '@type': 'SoftwareApplication',
        name: `CodeByte ${solution.name}`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: 'en-NG',
        description: solution.description,
        areaServed: { '@type': 'Country', name: 'Nigeria' },
        featureList: solution.capabilities.map((capability) => capability.title),
        provider: { '@id': organizationId },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'NGN',
          availability: 'https://schema.org/InStock',
        },
      },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: solution.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main>
        <PageHeader
          eyebrow={solution.eyebrow}
          title={solution.title}
          lede={solution.lede}
        />

        <section className="section-y bg-canvas">
          <div className="container-page">
            <div className="grid grid-cols-2 gap-x-14 gap-y-10 max-[900px]:grid-cols-1">
              {solution.capabilities.map((capability, index) => (
                <article key={capability.title}>
                  <span className="font-mono text-[12px] text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 text-[20px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                    {capability.title}
                  </h2>
                  <p className="mt-3 text-[16px] leading-[1.68] text-muted">
                    {capability.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-y bg-surface-2/30">
          <div className="container-page">
            <h2 className="text-[clamp(28px,3vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
              Common questions
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-x-10 max-[900px]:grid-cols-1">
              {solution.faqs.map((faq) => (
                <div key={faq.question} className="border-b border-line py-5">
                  <h3 className="text-[17px] leading-[1.4] font-semibold tracking-[-0.01em] text-ink">
                    {faq.question}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-y bg-canvas">
          <div className="container-page">
            <h2 className="text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
              Where this fits in the wider system
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {solution.related.map((item) => (
                <ButtonLink key={item.href} href={item.href} variant="secondary">
                  {item.label}
                </ButtonLink>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-8 rounded-card border border-accent/25 bg-surface p-8">
              <div className="max-w-[560px]">
                <p className="text-[17px] leading-[1.6] text-ink">
                  Tell us which module you need and what you run today. You will
                  get a written, scoped proposal with pricing.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/contact" size="lg">
                  Request a proposal <Arrow />
                </ButtonLink>
                <ButtonLink href="/pricing" variant="secondary" size="lg">
                  See pricing
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  )
}
