import type { Metadata } from 'next'
import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { PageHeader } from '@/components/ui/page-header'
import { MarketingShell } from '@/components/layout/marketing-shell'
import { maintenance, publishedPlans } from '@/lib/data/plans'
import { cn } from '@/lib/utils'
import { ogImage } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'EMR software pricing in Nigeria',
  description:
    'EMR and hospital management system pricing in Nigeria: the six cost drivers, four commercial models, and how to compare vendor quotes fairly.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'EMR software pricing in Nigeria | CodeByte',
    description:
      'What drives EMR and hospital management system cost in Nigeria, and how to compare vendor quotes fairly.',
    url: '/pricing',
    type: 'website',
    images: [ogImage],
  },
}

const drivers = [
  {
    title: 'Clinical users, not beds',
    body: 'The number of people who create and sign clinical records is the unit that scales cost. A 40-bed unit with 8 clinicians is a very different licence from a 40-bed unit with 90, and quotes that price by bed will either overcharge you or quietly cap your usage.',
  },
  {
    title: 'Which modules you switch on',
    body: 'EMR, pharmacy, laboratory, imaging, claims and telehealth are separate capabilities with separate build and support cost. The cheapest quote is usually the one with the fewest modules enabled, which is why you should compare like with like.',
  },
  {
    title: 'Multi-facility scope',
    body: 'Running one site is a configuration exercise. Running twenty, with consolidated reporting, shared patient identity and role rules that differ by site, is a product. This is where enterprise pricing quietly appears.',
  },
  {
    title: 'Integration work',
    body: 'Connecting an existing laboratory system, billing package, NHIA portal or national ID service is engineering, not configuration. This is the most commonly underestimated line item in EMR quotes, and the one most likely to move your go-live date.',
  },
  {
    title: 'Data migration',
    body: 'Moving historical records from paper or a previous system takes planning, cleaning and verification. If migration is not itemised in the proposal, it is almost certainly being absorbed as risk somewhere in the schedule.',
  },
  {
    title: 'Implementation and training',
    body: 'Software that nobody can use is a liability. Budget for configuration, clinical super-user training, and go-live support. Vendors who cut implementation to a single day are optimising for the signature, not the outcome.',
  },
]

const models = [
  {
    title: 'Per-user subscription',
    body: 'A monthly or annual fee per named clinical or administrative user. Predictable, and the most common model for single-facility deployments.',
    points: ['Scales gradually as you grow', 'Easy to budget per department', 'Watch for admin-user minimums'],
  },
  {
    title: 'Per-facility licence',
    body: 'A fixed fee per site with a bundled user allowance. Predictable across a group, and easier to reconcile across branches.',
    points: ['Good for multi-site groups', 'Forces you to size users upfront', 'Negotiate the user allowance explicitly'],
  },
  {
    title: 'Implementation plus subscription',
    body: 'One-off fees for configuration, migration, integration and training, then a recurring licence. The most honest structure, because it separates the two.',
    points: ['Clear about what is build vs run', 'Easiest to compare between vendors', 'Ask what support is included after year one'],
  },
  {
    title: 'Outcome or usage-based',
    body: 'Pricing tied to encounters, claims processed or labs run. Can align cost with value, but it is hard to forecast and rarely cheaper at low volume.',
    points: ['Low barrier to start', 'Expensive as volume grows', 'Clarify every billable event'],
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does EMR software cost in Nigeria?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cost scales with concurrent clinical users, enabled modules, facility count and integration scope. The most common commercial model is per-user subscription with one-off implementation fees. Vendors that quote a single price without knowing your facility size and module list are guessing.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why do EMR vendors hide pricing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Usually because price is negotiated per deal, and published prices anchor the conversation. Hiding it also prevents comparison. Published cost drivers let you compare scope instead of negotiating from a blank page.',
      },
    },
  ],
}

const offerSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'CareByte by CodeByte',
  description:
    'Encounter-centric EMR software for Nigerian hospitals and clinics. Offline-first, HL7 FHIR R4, HMO and NHIA claims.',
  brand: { '@type': 'Brand', name: 'CodeByte' },
  areaServed: { '@type': 'Country', name: 'Nigeria' },
  offers: publishedPlans
    .filter((plan) => plan.price && plan.price.startsWith('₦'))
    .map((plan) => ({
      '@type': 'Offer',
      name: `${plan.name} plan`,
      description: plan.pitch,
      price: plan.price?.replace(/[^\d]/g, ''),
      priceCurrency: 'NGN',
      availability: 'https://schema.org/InStock',
      url: `https://www.codebyte.ng/pricing#${plan.slug}`,
    })),
}

export default function PricingPage() {
  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main>
        <PageHeader
          eyebrow="Pricing"
          title="What it costs, before you ask."
          lede="Most Nigerian vendors hide pricing behind a discovery form, which means you cannot compare them. Here is what a CodeByte engagement costs, then how to evaluate anyone else, including us."
        />

        <section id="plans" className="section-y bg-canvas">
          <div className="container-page">
            <h2 className="text-[clamp(28px,3vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
              Three ways to buy
            </h2>
            <p className="mt-4 max-w-[640px] text-[17px] leading-[1.6] text-muted">
              One platform underneath all three. What changes is scope, term and
              how much of the departmental stack you switch on.
            </p>

            <div className="mt-12 grid grid-cols-3 gap-5 max-[1000px]:grid-cols-1">
              {publishedPlans.map((plan) => (
                <article
                  key={plan.slug}
                  id={plan.slug}
                  className={cn(
                    'relative flex flex-col rounded-card border bg-surface p-7',
                    plan.featured ? 'border-accent/40' : 'border-line',
                  )}
                >
                  {plan.featured ? (
                    <span className="absolute -top-3 left-7 rounded-full bg-life px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-life-ink uppercase">
                      Most hospitals start here
                    </span>
                  ) : null}

                  <h3 className="text-[22px] leading-tight font-semibold tracking-[-0.025em] text-ink">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-muted">
                    {plan.audience}
                  </p>

                  <div className="mt-6 border-y border-line py-5">
                    {plan.price ? (
                      <>
                        <span className="block font-mono text-[13px] tracking-[0.14em] text-accent uppercase">
                          {plan.priceUnit}
                        </span>
                        <span className="mt-1 block text-[clamp(30px,3vw,40px)] leading-none font-semibold tracking-[-0.04em] text-ink">
                          {plan.price}
                        </span>
                      </>
                    ) : (
                      <span className="text-[clamp(22px,2vw,28px)] leading-tight font-semibold tracking-[-0.03em] text-ink">
                        {plan.price}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-[15px] leading-[1.6] text-muted">
                    {plan.pitch}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {plan.included.map((item) => (
                      <li key={item} className="flex gap-3 text-[14px] leading-[1.55] text-muted">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.excluded?.length ? (
                    <p className="mt-5 border-t border-line pt-4 text-[13px] leading-[1.55] text-faint">
                      <span className="text-ink">Terms. </span>
                      {plan.excluded.join('. ')}.
                    </p>
                  ) : null}

                  <p className="mt-5 border-t border-line pt-4 text-[13px] leading-[1.55] text-faint">
                    <span className="text-ink">Not for. </span>
                    {plan.notFor}
                  </p>

                  <div className="mt-7 pt-1">
                    <ButtonLink
                      href={plan.cta.href}
                      variant={plan.featured ? 'primary' : 'secondary'}
                      className="w-full"
                    >
                      {plan.cta.label} <Arrow />
                    </ButtonLink>
                  </div>
                </article>
              ))}
            </div>

            <aside className="mt-6 flex flex-wrap items-baseline justify-between gap-4 rounded-card border border-line bg-surface-2/40 p-6">
              <div>
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
                  {maintenance.name}
                </h3>
                <p className="mt-1 text-[14px] leading-[1.55] text-muted">
                  {maintenance.note}
                </p>
              </div>
              <p className="font-mono text-[15px] text-accent">
                {maintenance.price}{' '}
                <span className="text-faint">{maintenance.priceUnit}</span>
              </p>
            </aside>

            <p className="mt-6 max-w-[680px] text-[14px] leading-[1.6] text-faint">
              Prices exclude hardware, third-party licences (LIS, PACS, NHIA
              portal) and integration work against systems outside our platform.
              Any integration is quoted as a separate line before you commit.
            </p>
          </div>
        </section>

        <section className="section-y bg-canvas">
          <div className="container-page">
            <h2 className="text-[clamp(28px,3vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
              Six things that determine your quote
            </h2>
            <p className="mt-4 max-w-[640px] text-[17px] leading-[1.6] text-muted">
              If two vendors quote wildly different prices, it is almost always
              because they are answering different questions about scope.
            </p>

            {/* On phones the six drivers become a one-card-per-screen snap row:
                as a grid they stacked to six tall cards and ran long. The next
                card peeks past the edge so the row reads as swipeable. */}
            <div className="mt-12 grid grid-cols-3 gap-5 max-[900px]:grid-cols-1 max-[650px]:-mx-5 max-[650px]:mt-10 max-[650px]:flex max-[650px]:snap-x max-[650px]:snap-mandatory max-[650px]:gap-4 max-[650px]:overflow-x-auto max-[650px]:scroll-px-5 max-[650px]:px-5 max-[650px]:pb-2 no-scrollbar">
              {drivers.map((driver, index) => (
                <article
                  key={driver.title}
                  className="rounded-card border border-line bg-surface p-6 max-[650px]:w-[85%] max-[650px]:shrink-0 max-[650px]:snap-start max-[650px]:p-5"
                >
                  <span className="font-mono text-[12px] text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-[18px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                    {driver.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                    {driver.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="models" className="section-y bg-surface-2/30">
          <div className="container-page">
            <h2 className="text-[clamp(28px,3vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
              The commercial models you will be offered
            </h2>
            <div className="mt-12 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
              {models.map((model) => (
                <article
                  key={model.title}
                  className="rounded-card border border-line bg-surface p-7"
                >
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                    {model.body}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {model.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[14px] leading-[1.6] text-muted">
                        <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-y bg-canvas">
          <div className="container-page">
            <div className="grid grid-cols-2 gap-14 max-[900px]:grid-cols-1">
              <div>
                <h2 className="text-[clamp(28px,3vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
                  How to compare two quotes fairly
                </h2>
                <ol className="mt-8 space-y-4">
                  {[
                    'Normalise the user count. If one quote assumes 10 users and the other 50, the prices are not comparable.',
                    'List the modules explicitly in writing, per quote. "Full system" means whatever the vendor wants to sell you.',
                    'Separate implementation from subscription, and ask what year-two support includes.',
                    'Ask which of your existing systems are in scope for integration, and who is responsible for each side.',
                    'Ask what happens to your data if you leave, in what format, and how long they keep it.',
                    'Check that the vendor has deployed a system of your size before, in a similar setting.',
                  ].map((item, index) => (
                    <li key={item} className="flex gap-4 text-[16px] leading-[1.65] text-muted">
                      <span className="mt-0.5 shrink-0 font-mono text-[13px] text-accent">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <aside className="h-fit rounded-card border border-accent/25 bg-surface p-8">
                <h2 className="text-[22px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                  Get a scoped proposal from us
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-muted">
                  We give you a written proposal with pricing before any
                  commitment, and the reasoning behind it. There is no cost to an
                  initial conversation, and no obligation to proceed.
                </p>
                <p className="mt-5 border-t border-line pt-5 text-[14px] leading-[1.6] text-faint">
                  To make it concrete, send us: your state and facility count,
                  the number of clinical and administrative users, the modules you
                  need, the systems you already run, and your target go-live.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/contact" size="lg">
                    Request a proposal <Arrow />
                  </ButtonLink>
                  <ButtonLink href="/demo" variant="secondary" size="lg">
                    See the EMR
                  </ButtonLink>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  )
}
