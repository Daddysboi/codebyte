import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'

/**
 * Commercial teaser. Placed high — a price is a reason to act, and by this point
 * the visitor has seen the record and the claims story, so the number lands as
 * the answer to a question they are already asking.
 *
 * Three facts, no superlatives. The section now sits on a white band with the
 * cards dropped back to warm paper, an inversion that separates it from the
 * canvas around it without adding another dark chapter.
 */
const facts = [
  {
    value: '₦90,000',
    unit: 'per month',
    label: 'Single site, no setup fee',
    body: 'Charting, billing, claims and offline capture.',
  },
  {
    value: '14 days',
    unit: 'no card required',
    label: 'Free trial on your own data',
    body: 'One real department, end to end.',
  },
]

export function PricingTeaser() {
  return (
    <section id="pricing" className="section-y bg-amber-50/20">
      <div className="container-page">
        <div className="max-w-[680px]">
          <p
            data-reveal="pending"
            className="mb-5 font-mono text-label text-accent uppercase group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            What it costs
          </p>
          <h2
            data-reveal="pending"
            style={{ animationDelay: '80ms' }}
            className="text-section font-semibold text-balance text-ink group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Run the ward paperless for ₦90,000 a month.
          </h2>
          <p
            data-reveal="pending"
            style={{ animationDelay: '160ms' }}
            className="mt-5 max-w-[520px] text-lead text-muted text-pretty group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            The invoice is the record the doctor charted in. No setup fee, no
            minimum term.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1 max-[650px]:-mx-5 max-[650px]:mt-10 max-[650px]:flex max-[650px]:snap-x max-[650px]:snap-mandatory max-[650px]:gap-3 max-[650px]:overflow-x-auto max-[650px]:scroll-px-5 max-[650px]:px-5 max-[650px]:pb-2 no-scrollbar">
          {facts.map((fact, index) => (
            <div
              key={fact.label}
              data-reveal="pending"
              style={{ animationDelay: `${index * 100}ms` }}
              className="relative flex flex-col overflow-hidden rounded-xl border border-line bg-white p-7 max-[650px]:w-[82%] max-[650px]:shrink-0 max-[650px]:snap-start max-[650px]:p-6 group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-card-rise"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
              />
              <span className="font-mono text-data tabular-nums text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-figure font-semibold tabular-nums text-ink">
                  {fact.value}
                </span>
                <span className="font-mono text-label text-faint uppercase">
                  {fact.unit}
                </span>
              </div>
              <h3 className="mt-5 text-lead leading-snug font-semibold text-ink">
                {fact.label}
              </h3>
              <p className="mt-2.5 text-caption text-muted">{fact.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 max-[650px]:mt-8">
          <ButtonLink href="/pricing" size="lg">
            See all pricing <Arrow />
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" size="lg">
            Start the 14-day trial
          </ButtonLink>
          <p className="text-caption text-faint">
            Large or government facility?{' '}
            <a
              href="/contact"
              className="text-link underline decoration-accent/40 underline-offset-[3px] transition-colors hover:text-accent"
            >
              Pricing is scoped per site
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
