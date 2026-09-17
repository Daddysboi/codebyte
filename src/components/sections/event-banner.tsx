import { ButtonLink } from '@/components/ui/button-link'
import { type Direction, directionMeta } from '@/lib/design/directions'

export function EventBanner({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)
  const kinetic = meta.hero === 'kinetic'

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-y border-line bg-deep text-on-deep"
    >
      {kinetic ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-pan opacity-50 [background-size:180%_180%]"
          style={{
            backgroundImage:
              'radial-gradient(110% 110% at 10% 0%, var(--c-accent) 0%, transparent 45%), radial-gradient(110% 110% at 90% 100%, var(--c-accent-2) 0%, transparent 45%)',
          }}
        />
      ) : null}
      <div className="relative mx-auto grid max-w-[1260px] grid-cols-[1.2fr_auto] items-center gap-10 px-5 py-16 max-[900px]:grid-cols-1 max-[900px]:gap-8">
        <div>
          <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-on-deep-muted uppercase">
            Availability
          </p>
          <h2 className="max-w-[620px] text-[clamp(28px,3vw,40px)] leading-[1.1] font-semibold tracking-[-0.03em]">
            Now scheduling Q1 2026 engagements.
          </h2>
          <p className="mt-4 max-w-[520px] text-[16px] leading-[1.6] text-on-deep-muted">
            We take on a small number of builds each quarter so the same senior
            people stay on yours from start to finish.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#contact">Start a project</ButtonLink>
          <ButtonLink
            href="#work"
            variant="secondary"
            className="border-white/25 text-on-deep hover:border-white hover:bg-white/10"
          >
            See our work
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
