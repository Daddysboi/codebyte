'use client'

import { useEffect, useState } from 'react'

import { BrandMark } from '@/components/brand/brand-mark'
import { ProductsMenu } from '@/components/layout/products-menu'
import { ButtonLink } from '@/components/ui/button-link'
import { navItems } from '@/lib/data/content'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Backdrop blur when menu is open */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-white/30 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <header className="sticky top-0 z-50 pt-3 pb-1">
        <div
          className={cn(
            'container-page flex h-[58px] items-center justify-between rounded-lg transition-all duration-300',
            scrolled || menuOpen
              ? 'border border-line/80 bg-surface/85 shadow-[0_1px_2px_rgba(10,10,11,0.04),0_10px_30px_-14px_rgba(10,10,11,0.22)] backdrop-blur-xl supports-[backdrop-filter]:bg-surface/70'
              : 'border-transparent bg-transparent shadow-none',
          )}
        >

          <a href="/" aria-label="CodeByte home">
            <BrandMark />
          </a>

          <nav
            aria-label="Main navigation"
            className={cn(
              'ml-auto mr-8 flex items-center gap-7 text-note max-[900px]:mr-4',
              'max-[650px]:absolute max-[650px]:inset-x-0 max-[650px]:top-16 max-[650px]:m-0 max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:gap-0 max-[650px]:border-b max-[650px]:border-line max-[650px]:bg-surface max-[650px]:px-5 max-[650px]:pt-2 max-[650px]:pb-4 max-[650px]:text-note max-[650px]:tracking-normal',
              menuOpen ? 'max-[650px]:flex' : 'max-[650px]:hidden',
            )}
          >
            {navItems.map((item) =>
              item.products ? (
                <ProductsMenu key={item.label} label={item.label} products={item.products} />
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="relative font-semibold text-ink transition-colors hover:text-ink/60 max-[650px]:border-b max-[650px]:border-line max-[650px]:py-3 [&:hover]:after:scale-x-100 after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-life after:transition-transform after:duration-200 max-[650px]:after:hidden"
                >
                  {item.label}
                </a>
              ),
            )}

            {/* The CTA is duplicated rather than moved: at desktop widths it
                belongs in the header bar beside the nav, and inside the panel it
                would be a second amber block competing with the links. Below
                650px the bar has no room for it — the brand mark plus a
                full-width button pushed the toggle off the edge — so the header
                button gives way and the panel carries it instead. */}
            <ButtonLink href="/contact" className="mt-5 hidden w-full max-[650px]:flex">
              Book a Free Demo
            </ButtonLink>
          </nav>

          <div className="flex items-center gap-4 max-[650px]:gap-2">
            <ButtonLink href="/contact" size="sm" className="max-[650px]:hidden">
              Book a Free Demo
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
