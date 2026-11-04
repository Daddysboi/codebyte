import { ButtonLink } from '@/components/ui/button-link'

/**
 * Final call to action section.
 */
export function FinalCta() {
  return (
    <section className="section-y bg-amber-50/20">
      <div className="container-page text-center">
        <h2 className="max-w-[640px] mx-auto text-section font-semibold text-balance text-ink">
          Start your 14-day free trial.
        </h2>
        <p className="mt-5 max-w-[520px] mx-auto text-lead text-muted text-pretty">
          One real department, end to end. No card required.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact" size="lg">
            Start the trial
          </ButtonLink>
          <ButtonLink href="/demo" variant="secondary" size="lg">
            See the demo
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
