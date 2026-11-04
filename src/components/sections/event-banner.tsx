import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { Grain } from '@/components/visuals/aurora'

/**
 * The closing offer. The panel is a solid near-black card — no amber wash, no
 * gradient — so the CTA reads as a printed object rather than a lit one. Grain
 * keeps it from going flat.
 */
export function EventBanner() {
  return (
    <section id="contact" className="section-y bg-surface">
      <div className="container-page">
        <div
          data-chapter="dark"
          className="relative isolate overflow-hidden rounded-xl bg-deep px-10 py-16 text-on-deep shadow-pop max-[650px]:px-6 max-[650px]:py-12"
        >
          {/* Background image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center rounded-xl"
            style={{
              backgroundImage: 'url(/geralt-computer-1373684_1920.jpg)',
            }}
          />
          {/* Dark overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-black/70"
          />
          <Grain className="mix-blend-overlay opacity-[0.07]" />

          <div className="relative grid grid-cols-[1.4fr_auto] items-center gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-8">
            <div>
              <p className="mb-5 font-mono text-label text-accent-on-deep uppercase">
                Availability
              </p>
              <h2 className="max-w-[620px] text-section font-semibold text-balance text-on-deep">
                Get a scoped proposal.
              </h2>
              <p className="mt-5 max-w-[540px] text-read text-pretty">
                We take on a limited number of builds each quarter, so the same
                senior engineers stay on yours from scoping through go-live. Tell
                us your facility, users and modules, and we will come back with
                pricing in writing.
              </p>
            </div>
            <div className="max-[900px]:justify-self-start">
              <ButtonLink href="/contact" size="lg">
                Start a project <Arrow />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
