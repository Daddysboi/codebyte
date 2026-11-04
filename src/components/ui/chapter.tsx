import type { ReactNode } from 'react'
import { Aurora, Grain } from '@/components/visuals/aurora'
import { cn } from '@/lib/utils'

/**
 * A dark, full-bleed movement in the light page.
 *
 * The homepage is paper with a few near-black chapters cut into it: the moment
 * the narrative turns to the product, the offline story and the closing offer.
 * Each one sets `data-chapter="dark"` so any descendant — the brand mark, a
 * `ButtonLink` — can read its context and invert itself without a prop.
 *
 * Ambient amber light and a film-grain overlay keep the black from reading as a
 * flat rectangle, which is the failure mode of a dark band on a light page.
 */
export function Chapter({
  id,
  children,
  className,
  glow = 'deep',
  tight = false,
}: {
  id?: string
  children: ReactNode
  className?: string
  glow?: 'deep' | 'amber'
  tight?: boolean
}) {
  return (
    <section
      id={id}
      data-chapter="dark"
      className={cn(
        'relative isolate overflow-hidden bg-deep text-on-deep',
        className,
      )}
    >
      <Aurora tone={glow} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hairline-grid opacity-100 [mask-image:radial-gradient(120%_100%_at_50%_50%,#000_10%,transparent_75%)]"
        style={{ '--grid-line': 'rgba(255,255,255,0.05)' } as React.CSSProperties}
      />
      <Grain className="mix-blend-overlay opacity-[0.07]" />
      <div className={cn('container-page relative', tight ? 'section-y-tight' : 'section-y')}>
        {children}
      </div>
    </section>
  )
}
