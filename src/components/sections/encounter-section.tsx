import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { EncounterGraphic } from '@/components/visuals/product-visuals'

/**
 * The first product visual on the page, and the plainest statement of the
 * thesis: "encounter-centric" is internal vocabulary, so instead of explaining
 * it in prose the section shows it — a patient, and the notes, orders, results
 * and claim that hang off one encounter.
 *
 * The stock consultation photograph is gone. A picture of a doctor talking to a
 * patient says nothing a competitor's site could not also say; the record's own
 * structure is something only this product can show.
 */
export function EncounterSection() {
  return (
    <section id="encounter" className="section-y">
      <div className="container-page grid grid-cols-2 items-center gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-12">
        <div className="relative min-[900px]:order-first">
          {/* Offset hairline frame: five pixels of depth so the panel reads as
              an object placed on the page rather than a flat rectangle. */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 -z-10 rounded-[22px] border border-line max-[650px]:hidden"
          />
          <EncounterGraphic />
        </div>

        <div>
          <p
            data-reveal="pending"
            className="mb-5 font-mono text-label text-accent uppercase group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            The encounter
          </p>
          <h2
            data-reveal="pending"
            style={{ animationDelay: '80ms' }}
            className="text-section font-semibold text-balance text-ink group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            One patient. One encounter. Everything attached to it.
          </h2>
          <p
            data-reveal="pending"
            style={{ animationDelay: '160ms' }}
            className="mt-6 max-w-[440px] text-lead text-muted text-pretty group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Notes, orders, results, images and the claim for that visit all live
            under the same encounter. Nothing gets re-keyed, and nothing gets
            filed twice.
          </p>
          <div className="mt-9">
            <ButtonLink href="/demo" variant="secondary">
              Explore the EMR <Arrow />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
