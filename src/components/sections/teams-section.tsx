import { Arrow } from '@/components/ui/arrow'
import { teamCards } from '@/lib/data/content'
import { type Direction, directionMeta } from '@/lib/design/directions'
import { cn } from '@/lib/utils'

function EditorialTeams() {
  return (
    <div className="mt-16 grid grid-cols-2 gap-x-16 max-[900px]:grid-cols-1">
      {teamCards.map((team, index) => (
        <article
          key={team.title}
          className="flex items-baseline justify-between gap-6 border-t border-line py-7"
        >
          <div className="flex items-baseline gap-6">
            <span className="font-mono text-[12px] text-faint">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="text-[22px] leading-tight font-medium tracking-[-0.02em] text-ink">
                {team.title}
              </h3>
              <p className="mt-2 max-w-[380px] text-[15px] leading-[1.6] text-muted">
                {team.body}
              </p>
            </div>
          </div>
          <Arrow className="shrink-0 text-faint" />
        </article>
      ))}
    </div>
  )
}

function TeamTiles({ bento }: { bento: boolean }) {
  const spans = bento
    ? [
        'col-span-3 max-[900px]:col-span-2',
        'col-span-3 max-[900px]:col-span-2',
        'col-span-2 max-[900px]:col-span-2',
        'col-span-2 max-[900px]:col-span-2',
        'col-span-2 max-[900px]:col-span-2',
      ]
    : undefined

  return (
    <div
      className={cn(
        'mt-14',
        bento
          ? 'grid grid-cols-6 gap-4 max-[900px]:grid-cols-2'
          : 'grid grid-cols-5 gap-4 max-[900px]:grid-cols-2 max-[650px]:grid-cols-1',
      )}
    >
      {teamCards.map((team, index) => (
        <article
          key={team.title}
          className={cn(
            'group/tile flex flex-col overflow-hidden rounded-card border border-line bg-surface',
            bento ? cn('shadow-card', spans?.[index]) : '',
          )}
        >
          <div
            className="h-[180px] w-full bg-cover bg-center transition-transform duration-500 group-hover/tile:scale-[1.04]"
            style={{ backgroundImage: `url(${team.image})` }}
          />
          <div className="flex flex-1 flex-col p-5">
            <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
              {team.title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.55] text-muted">
              {team.body}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}

export function TeamsSection({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)
  const editorial = meta.features === 'editorial'
  const bento = meta.features === 'bento'

  return (
    <section id="solutions" className="section-y bg-canvas">
      <div className="mx-auto max-w-[1260px] px-5">
        <div className={cn(editorial && 'mx-auto max-w-[900px] text-center')}>
          <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-faint uppercase">
            Who we build for
          </p>
          <h2
            className={cn(
              'text-[clamp(32px,3.4vw,48px)] leading-[1.06] text-ink',
              meta.headingClass,
            )}
          >
            Built for the people who carry the risk.
          </h2>
          <p
            className={cn(
              'mt-5 text-[17px] leading-[1.6] text-muted',
              editorial && 'mx-auto max-w-[600px]',
            )}
          >
            From single-site clinics to national health systems, CodeByte adapts
            to the constraints you actually work under.
          </p>
        </div>

        {editorial ? <EditorialTeams /> : <TeamTiles bento={bento} />}
      </div>
    </section>
  )
}
