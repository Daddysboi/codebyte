'use client'

import { useState } from 'react'

import { BrandMark } from '@/components/brand/brand-mark'
import { ButtonLink } from '@/components/ui/button-link'
import { navItems } from '@/lib/data/content'
import { type Direction, directionMeta } from '@/lib/design/directions'
import { cn } from '@/lib/utils'

export function SiteHeader({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showBanner, setShowBanner] = useState(true)

  const floating = meta.header === 'floating'
  const blurred = meta.header === 'blur'
  const instrument = direction === 'signal'

  return (
    <>
      {showBanner ? (
        <div className="relative flex min-h-10 items-center justify-center gap-3 bg-deep px-12 text-[13px] text-on-deep max-[650px]:px-10 max-[650px]:py-2 max-[650px]:text-[11.5px]">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
            Now scheduling Q1 2026 engagements.
          </span>
          <a
            href="#contact"
            className="font-semibold text-accent underline decoration-accent/40 underline-offset-2"
          >
            Talk to us
          </a>
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => setShowBanner(false)}
            className="absolute right-4 border-0 bg-transparent text-[18px] leading-none text-on-deep-muted transition-colors hover:text-on-deep"
          >
            ×
          </button>
        </div>
      ) : null}

      <header
        className={cn(
          'sticky top-0 z-50',
          floating
            ? 'pt-3'
            : blurred
              ? 'border-b border-line/70 bg-canvas/60 backdrop-blur-xl'
              : 'border-b border-line bg-canvas/85 backdrop-blur',
        )}
      >
        <div
          className={cn(
            'mx-auto flex w-full items-center justify-between',
            floating
              ? 'max-w-[1220px] rounded-btn border border-line bg-surface px-4 shadow-card'
              : 'max-w-[1260px] px-5',
            instrument ? 'h-16' : 'h-[72px]',
            floating && 'h-14',
          )}
        >
          <a href="#top" aria-label="CodeByte home">
            <BrandMark />
          </a>

          <nav
            aria-label="Main navigation"
            className={cn(
              'ml-auto mr-8 flex items-center text-[15px] max-[900px]:mr-4',
              instrument ? 'gap-7 font-mono text-[12px] tracking-[0.08em]' : 'gap-7',
              'max-[650px]:absolute max-[650px]:inset-x-0 max-[650px]:top-16 max-[650px]:m-0 max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:gap-0 max-[650px]:border-b max-[650px]:border-line max-[650px]:bg-surface max-[650px]:px-5 max-[650px]:pt-2 max-[650px]:pb-4 max-[650px]:text-[15px] max-[650px]:tracking-normal',
              menuOpen ? 'max-[650px]:flex' : 'max-[650px]:hidden',
            )}
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  'text-muted transition-colors hover:text-ink max-[650px]:border-b max-[650px]:border-line max-[650px]:py-3',
                  instrument && 'uppercase',
                )}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#login"
              className="hidden max-[650px]:block max-[650px]:py-3 max-[650px]:text-muted"
            >
              Sign in
            </a>
          </nav>

          <div className="flex items-center gap-4 max-[650px]:gap-2">
            <a
              href="#login"
              className="text-[15px] text-muted transition-colors hover:text-ink max-[650px]:hidden"
            >
              Sign in
            </a>
            <ButtonLink href="#contact" size="sm" className="max-[650px]:px-3">
              Start a project
            </ButtonLink>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="hidden flex-col gap-1 border-0 bg-transparent p-2 max-[650px]:flex"
            >
              <span className="h-0.5 w-5 bg-ink" />
              <span className="h-0.5 w-5 bg-ink" />
              <span className="h-0.5 w-5 bg-ink" />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
