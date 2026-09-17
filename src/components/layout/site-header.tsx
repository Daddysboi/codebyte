'use client'

import { useState } from 'react'

import { BrandMark } from '@/components/brand/brand-mark'
import { ButtonLink } from '@/components/ui/button-link'
import { navItems } from '@/lib/data/content'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showBanner, setShowBanner] = useState(true)

  return (
    <>
      {showBanner && (
        <div className="relative flex min-h-11 items-center justify-center gap-3 bg-announce px-[52px] text-[14px] font-semibold text-ink max-[650px]:py-2 max-[650px]:pr-10 max-[650px]:pl-4 max-[650px]:text-center max-[650px]:text-[12px] max-[650px]:leading-[1.3]">
          <span>Wrike&apos;s collaborative work management platform is here.</span>
          <a href="#ai" className="underline">
            Learn more
          </a>
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => setShowBanner(false)}
            className="absolute right-5 border-0 bg-transparent text-[20px] leading-none text-ink"
          >
            ×
          </button>
        </div>
      )}
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="mx-auto flex h-[72px] max-w-[1260px] items-center justify-between px-5 max-[650px]:h-16">
          <a href="#top">
            <BrandMark />
          </a>
          <nav
            aria-label="Main navigation"
            className={cn(
              'ml-auto mr-8 flex items-center gap-7 text-[16px] max-[900px]:mr-4 max-[900px]:gap-4 max-[650px]:absolute max-[650px]:inset-x-0 max-[650px]:top-16 max-[650px]:m-0 max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:gap-0 max-[650px]:border-b max-[650px]:border-line max-[650px]:bg-white max-[650px]:px-5 max-[650px]:pt-2 max-[650px]:pb-4 max-[650px]:shadow-[0_12px_22px_#1621361a]',
              menuOpen ? 'max-[650px]:flex' : 'max-[650px]:hidden',
            )}
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-link max-[650px]:border-b max-[650px]:border-line max-[650px]:py-3"
              >
                {item.label}
                {item.chevron && <span className="pl-1 text-muted">⌄</span>}
              </a>
            ))}
            <a href="#login" className="hidden max-[650px]:block max-[650px]:py-3">
              Log in
            </a>
          </nav>
          <div className="flex items-center gap-5 text-[16px] max-[650px]:gap-2">
            <a
              href="#login"
              className="transition-colors hover:text-link max-[650px]:hidden"
            >
              Log in
            </a>
            <ButtonLink href="#trial" variant="small">
              Get started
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
