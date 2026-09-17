import { Fragment } from 'react'

import { integrationNames } from '@/lib/data/content'
import { type Direction, directionMeta } from '@/lib/design/directions'
import { cn } from '@/lib/utils'

export function IntegrationsSection({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)
  const editorial = meta.features === 'editorial'

  return (
    <section id="integrations" className="section-y bg-canvas">
      <div className="mx-auto max-w-[1260px] px-5">
        <div className="grid grid-cols-[0.9fr_1.1fr] gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-8">
          <div>
            <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-faint uppercase">
              Integrations
            </p>
            <h2
              className={cn(
                'text-[clamp(30px,3.2vw,44px)] leading-[1.08] text-ink',
                meta.headingClass,
              )}
            >
              Connected to the systems you already run.
            </h2>
          </div>
          <div className="max-w-[560px]">
            <p className="text-[17px] leading-[1.6] text-muted">
              We build on open standards and the infrastructure your teams
              already trust — so new software fits the estate instead of
              fighting it.
            </p>
          </div>
        </div>

        {editorial ? (
          <div className="mt-14 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line pt-8">
            {integrationNames.map((name, index) => (
              <Fragment key={name}>
                <span className="text-[19px] text-ink">{name}</span>
                {index < integrationNames.length - 1 ? (
                  <span aria-hidden="true" className="text-line-strong">
                    ·
                  </span>
                ) : null}
              </Fragment>
            ))}
          </div>
        ) : (
          <div className="mt-14 flex flex-wrap gap-2.5 border-t border-line pt-10">
            {integrationNames.map((name) => (
              <span
                key={name}
                className={cn(
                  'rounded-btn border border-line bg-surface px-4 py-2 text-muted transition-colors hover:border-line-strong hover:text-ink',
                  meta.features === 'hairline'
                    ? 'font-mono text-[12px] tracking-[0.06em] uppercase'
                    : 'text-[14px] font-medium',
                )}
              >
                {name}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
