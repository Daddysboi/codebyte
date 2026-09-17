import { Arrow } from '@/components/ui/arrow'
import { trustCards } from '@/lib/data/content'
import { type Direction, directionMeta } from '@/lib/design/directions'
import { cn } from '@/lib/utils'

export function TrustSection({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)
  const editorial = meta.features === 'editorial'

  return (
    <section id="security" className="section-y border-y border-line bg-surface-2/50">
      <div className="mx-auto max-w-[1260px] px-5">
        <div className={cn(editorial && 'mx-auto max-w-[900px] text-center')}>
          <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-faint uppercase">
            Why teams choose us
          </p>
          <h2
            className={cn(
              'text-[clamp(32px,3.4vw,48px)] leading-[1.06] text-ink',
              meta.headingClass,
            )}
          >
            Trust is engineered, not promised.
          </h2>
        </div>

        <div
          className={cn(
            'mt-14 grid gap-6',
            editorial ? 'grid-cols-1' : 'grid-cols-2 max-[900px]:grid-cols-1',
          )}
        >
          {trustCards.map((card, index) => (
            <article
              key={card.title}
              className={cn(
                'overflow-hidden rounded-card border border-line bg-surface',
                !editorial && 'shadow-card',
                editorial && index > 0 && 'border-t border-x-0 border-b-0 rounded-none pt-8',
              )}
            >
              <div
                className={cn(
                  'grid gap-8',
                  editorial
                    ? 'grid-cols-[80px_1fr_200px] items-center max-[900px]:grid-cols-1'
                    : 'grid-cols-1',
                )}
              >
                <div
                  className={cn(
                    'bg-cover bg-center',
                    editorial
                      ? 'h-[180px] w-full rounded-card max-[900px]:order-2'
                      : 'h-[220px] w-full',
                  )}
                  style={{ backgroundImage: `url(${card.image})` }}
                />
                <div className={cn(editorial ? 'py-8' : 'p-7')}>
                  <h3 className="text-[22px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-3 max-w-[460px] text-[15px] leading-[1.6] text-muted">
                    {card.body}
                  </p>
                  <a
                    href={card.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-link"
                  >
                    {card.link} <Arrow />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
