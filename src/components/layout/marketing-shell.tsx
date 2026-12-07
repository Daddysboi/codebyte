import type { ReactNode } from 'react'
import { FloatingWhatsApp } from '@/components/ui/floating-whatsapp'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'

/**
 * Shared marketing chrome. SiteHeader and SiteFooter render the page background
 * and text tokens themselves, so pages must not also wrap `main` in a
 * background-colour container or the footer will read as a separate band.
 *
 * `topGlow` carries the hero's warm gradient up behind the sticky header, so
 * the wash starts at the very top of the page instead of at the hero's edge.
 * The solid 74px matches the header height, so the strip behind the header is
 * the same colour the hero's own wash opens with and the seam is invisible.
 * It is opt-in: only the home page opens on the gradient hero.
 */
export function MarketingShell({
  children,
  topGlow = false,
}: {
  children: ReactNode
  topGlow?: boolean
}) {
  return (
    <div
      data-surface="marketing"
      className="relative min-h-screen bg-white font-sans text-ink antialiased"
    >
      {topGlow ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[152px]"
          style={{
            background:
              'linear-gradient(to bottom, white 0px, white 74px, white 152px)',
          }}
        />
      ) : null}
      <SiteHeader />
      {children}
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  )
}
