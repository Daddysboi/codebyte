import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { heroOwners, heroProgress, heroTasks } from '@/lib/data/content'
import { type Direction, directionMeta } from '@/lib/design/directions'
import { cn } from '@/lib/utils'

function Pipeline({ tone = 'surface' }: { tone?: 'surface' | 'glass' }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-card border',
        tone === 'glass'
          ? 'border-white/12 bg-white/[0.06] backdrop-blur-xl'
          : 'border-line bg-surface',
      )}
    >
      <div className="flex items-center justify-between border-b border-line/15 px-5 py-3.5">
        <span className="text-[13px] font-semibold tracking-[-0.01em] text-ink">
          Claims pipeline
        </span>
        <span className="font-mono text-[11px] text-muted">live</span>
      </div>
      <div className="grid grid-cols-[1.5fr_0.6fr_1fr] gap-2 border-b border-line/15 px-5 py-2.5 font-mono text-[10.5px] tracking-[0.12em] text-faint uppercase">
        <span>Stage</span>
        <span>Owner</span>
        <span>Progress</span>
      </div>
      {heroTasks.map((task, index) => {
        const done = index === 1 || index === 3
        return (
          <div
            key={task}
            className="grid h-[44px] grid-cols-[1.5fr_0.6fr_1fr] items-center gap-2 border-b border-line/10 px-5 text-[13px] text-ink last:border-b-0"
          >
            <span className="flex items-center gap-2.5 truncate">
              <span
                className={cn(
                  'grid h-[14px] w-[14px] shrink-0 place-items-center rounded-[4px] border text-[9px] leading-none',
                  done
                    ? 'border-accent bg-accent text-accent-ink'
                    : 'border-line-strong',
                )}
              >
                {done ? '✓' : ''}
              </span>
              <span className="truncate">{task}</span>
            </span>
            <span
              className={cn('h-[18px] w-[18px] rounded-full', heroOwners[index])}
            />
            <span>
              <b className={cn('block h-1.5 rounded-full', heroProgress[index])} />
            </span>
          </div>
        )
      })}
    </div>
  )
}

function SignalHero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(var(--c-line)_1px,transparent_1px),linear-gradient(90deg,var(--c-line)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(90%_70%_at_60%_0%,#000_0%,transparent_75%)]"
      />
      <div className="relative grid grid-cols-2 items-center gap-16 pt-24 pb-28 max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[650px]:pt-16 max-[650px]:pb-20">
        <div className="mx-auto w-full max-w-[1260px] px-5 max-[900px]:max-w-none">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-faint uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Healthcare · Education
          </div>
          <h1 className="mt-6 text-[clamp(40px,4.6vw,62px)] leading-[1.04] font-semibold tracking-[-0.035em] text-ink">
            Software that
            <br />
            carries the work.
          </h1>
          <p className="mt-6 max-w-[440px] text-[17px] leading-[1.55] text-muted">
            CodeByte designs and builds clinical and education platforms —
            encounter-centric EMRs, claims middleware, and the systems that
            connect them.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#contact">Start a project</ButtonLink>
            <ButtonLink href="#work" variant="secondary">
              See our work
            </ButtonLink>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] tracking-[0.1em] text-faint uppercase">
            <span>HIPAA-aligned</span>
            <span>HL7 FHIR R4</span>
            <span>Audit-ready</span>
          </div>
        </div>
        <div className="w-full max-w-[1260px] px-5 max-[900px]:mx-auto max-[900px]:max-w-[620px]">
          <Pipeline />
        </div>
      </div>
    </section>
  )
}

function EditorialHero() {
  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto max-w-[1040px] px-5 pt-32 pb-24 text-center max-[650px]:pt-20 max-[650px]:pb-16">
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-line-strong" />
          <span className="font-mono text-[11px] tracking-[0.24em] text-faint uppercase">
            CodeByte — Est. for care & learning
          </span>
          <span className="h-px w-10 bg-line-strong" />
        </div>
        <h1 className="text-[clamp(44px,7.4vw,96px)] leading-[0.98] font-medium tracking-[-0.03em] text-ink">
          Software that carries
          <br />
          the work.
        </h1>
        <p className="mx-auto mt-8 max-w-[620px] text-[19px] leading-[1.55] text-muted">
          We design and build clinical and education platforms for teams that
          can&apos;t afford to guess — from encounter-centric EMRs to claims
          middleware.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <ButtonLink href="#contact">Start a project</ButtonLink>
          <ButtonLink href="#work" variant="ghost" size="none" className="text-[15px]">
            See our work →
          </ButtonLink>
        </div>
        <div className="mt-20 grid grid-cols-3 gap-6 border-t border-line pt-8 text-left max-[650px]:grid-cols-1 max-[650px]:gap-8">
          {[
            ['12 min', 'Median claim adjudication'],
            ['41%', 'Less clinician charting time'],
            ['99.98%', 'Platform uptime'],
          ].map(([value, label]) => (
            <div key={label}>
              <div className="text-[40px] leading-none font-medium tracking-[-0.03em] text-ink">
                {value}
              </div>
              <div className="mt-3 text-[14px] text-muted">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BentoHero() {
  return (
    <section id="top" className="pb-28 max-[650px]:pb-20">
      <div className="mx-auto max-w-[1260px] px-5 pt-24 text-center max-[650px]:pt-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Clinical & education platforms
        </span>
        <h1 className="mx-auto mt-7 max-w-[900px] text-[clamp(40px,5.4vw,76px)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink">
          Software that carries the work.
        </h1>
        <p className="mx-auto mt-6 max-w-[600px] text-[18px] leading-[1.55] text-muted">
          One team, end to end — architecture, build, integration, and the
          support that keeps it running.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="#contact">Start a project</ButtonLink>
          <ButtonLink href="#platform" variant="secondary">
            Explore the platform
          </ButtonLink>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1260px] grid-cols-6 gap-4 px-5 max-[900px]:grid-cols-2 max-[650px]:grid-cols-1">
        <div className="col-span-4 max-[900px]:col-span-2">
          <Pipeline />
        </div>
        <div className="col-span-2 flex flex-col gap-4 max-[900px]:col-span-2 max-[900px]:grid max-[900px]:grid-cols-2">
          <div className="flex flex-1 flex-col justify-between rounded-card border border-line bg-surface p-5 shadow-card">
            <span className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
              Uptime
            </span>
            <div className="mt-6">
              <div className="text-[38px] leading-none font-semibold tracking-[-0.03em] text-ink">
                99.98%
              </div>
              <div className="mt-2 text-[13px] text-muted">Multi-region</div>
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-between rounded-card border border-line bg-accent-soft p-5 shadow-card">
            <span className="font-mono text-[11px] tracking-[0.12em] text-accent uppercase">
              Adjudication
            </span>
            <div className="mt-6">
              <div className="text-[38px] leading-none font-semibold tracking-[-0.03em] text-ink">
                8h → 12m
              </div>
              <div className="mt-2 text-[13px] text-muted">After rollout</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function KineticHero() {
  return (
    <section id="top" className="relative overflow-hidden bg-deep text-on-deep">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-pan opacity-[0.55] [background-size:180%_180%]"
        style={{
          backgroundImage:
            'radial-gradient(120% 120% at 8% 0%, var(--c-accent) 0%, transparent 42%), radial-gradient(110% 110% at 92% 8%, var(--c-accent-2) 0%, transparent 40%), radial-gradient(90% 90% at 60% 100%, var(--c-accent-3) 0%, transparent 45%)',
        }}
      />
      <div className="relative mx-auto max-w-[1260px] px-5 pt-28 pb-24 max-[650px]:pt-20 max-[650px]:pb-16">
        <div className="grid grid-cols-[1.1fr_0.9fr] items-center gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-on-deep uppercase backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
              Now booking 2026
            </span>
            <h1 className="mt-7 text-[clamp(44px,7vw,104px)] leading-[0.94] font-bold tracking-[-0.05em]">
              Software with
              <br />
              <span className="bg-[linear-gradient(100deg,var(--c-accent),var(--c-accent-2),var(--c-accent-3))] bg-clip-text text-transparent">
                momentum.
              </span>
            </h1>
            <p className="mt-7 max-w-[480px] text-[18px] leading-[1.55] text-on-deep-muted">
              Clinical and education platforms built by senior engineers — from
              first architecture decision to production support.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="#contact">Start a project</ButtonLink>
              <ButtonLink
                href="#work"
                variant="secondary"
                className="border-white/20 text-on-deep hover:border-white hover:bg-white/10"
              >
                See our work
              </ButtonLink>
            </div>
          </div>
          <div className="max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[520px]">
            <Pipeline tone="glass" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Hero({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)
  if (meta.hero === 'typographic') return <EditorialHero />
  if (meta.hero === 'bento') return <BentoHero />
  if (meta.hero === 'kinetic') return <KineticHero />
  return <SignalHero />
}

export { Pipeline }
