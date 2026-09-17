import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { ganttBars, ganttRows } from '@/lib/data/content'
import { type Direction, directionMeta } from '@/lib/design/directions'
import { cn } from '@/lib/utils'

const phases = [
  {
    title: ganttRows[0],
    body: 'We map the domain, the constraints, and the decisions that are expensive to reverse later.',
  },
  {
    title: ganttRows[1],
    body: 'Senior engineers build in short cycles, shipping working software you can review.',
  },
  {
    title: ganttRows[2],
    body: 'We wire up existing systems and prove it with the tests that matter to your team.',
  },
  {
    title: ganttRows[3],
    body: 'We hand over documented, supported software — and stay on for what comes next.',
  },
]

function PhasePanel() {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <span className="text-[13px] font-semibold tracking-[-0.01em] text-ink">
          Engagement timeline
        </span>
        <span className="font-mono text-[11px] text-faint">weeks 1–16</span>
      </div>
      {phases.map((phase, index) => (
        <div
          key={phase.title}
          className="grid grid-cols-[110px_1fr] items-center gap-5 border-b border-line/60 px-6 py-4 last:border-b-0"
        >
          <span className="font-mono text-[11px] tracking-[0.1em] text-faint">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span>
            <span className="block text-[14px] font-medium text-ink">
              {phase.title}
            </span>
            <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-surface-2">
              <b className={cn('block h-full rounded-full', ganttBars[index])} />
            </span>
          </span>
        </div>
      ))}
    </div>
  )
}

function EditorialPhases() {
  return (
    <div className="mt-16">
      {phases.map((phase, index) => (
        <article
          key={phase.title}
          className="grid grid-cols-[80px_1fr] gap-8 border-t border-line py-8 max-[650px]:grid-cols-1 max-[650px]:gap-3"
        >
          <span className="font-mono text-[12px] tracking-[0.1em] text-faint">
            Phase {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="text-[24px] leading-tight font-medium tracking-[-0.02em] text-ink">
              {phase.title}
            </h3>
            <p className="mt-3 max-w-[560px] text-[16px] leading-[1.6] text-muted">
              {phase.body}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}

export function WorkflowSection({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)
  const editorial = meta.features === 'editorial'

  return (
    <section id="delivery" className="section-y border-y border-line bg-surface-2/50">
      <div className="mx-auto max-w-[1260px] px-5">
        <div className={cn(editorial && 'mx-auto max-w-[900px] text-center')}>
          <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-faint uppercase">
            How we work
          </p>
          <h2
            className={cn(
              'text-[clamp(32px,3.4vw,48px)] leading-[1.06] text-ink',
              meta.headingClass,
              !editorial && 'max-w-[560px]',
            )}
          >
            A delivery process that removes surprises.
          </h2>
          <p
            className={cn(
              'mt-5 text-[17px] leading-[1.6] text-muted',
              editorial ? 'mx-auto max-w-[600px]' : 'max-w-[520px]',
            )}
          >
            One senior team, one plan, and a rhythm you can see — from the first
            architecture decision to the support that keeps it running.
          </p>
        </div>

        {editorial ? (
          <EditorialPhases />
        ) : (
          <div className="mt-14 grid grid-cols-2 items-center gap-14 max-[900px]:grid-cols-1">
            <div className="flex flex-col gap-8">
              {phases.map((phase, index) => (
                <div key={phase.title} className="flex gap-5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-btn border border-line bg-surface font-mono text-[12px] text-accent">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 max-w-[420px] text-[15px] leading-[1.6] text-muted">
                      {phase.body}
                    </p>
                  </div>
                </div>
              ))}
              <ButtonLink href="#contact" className="mt-2 self-start">
                Start a project <Arrow />
              </ButtonLink>
            </div>
            <PhasePanel />
          </div>
        )}
      </div>
    </section>
  )
}
