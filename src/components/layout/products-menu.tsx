'use client'

/**
 * The header's Products disclosure.
 *
 * Three input modalities, one trigger each, so no gesture fights another:
 *
 *   pointer (mouse) — the panel is open while the pointer is inside the trigger
 *     or the panel, via `pointerenter`/`pointerleave` on the wrapper plus a
 *     short close delay so the pointer can cross into the panel.
 *   touch — hover does not exist, so `pointerenter` is ignored for a non-mouse
 *     pointerType and a tap is the only gesture available. The click toggles.
 *   keyboard — Enter/Space toggle, Arrow keys move between the trigger and the
 *     reachable items, Escape closes and returns focus to the trigger. Tab is
 *     deliberately not handled: the panel does not trap focus, and `blur`
 *     closes it once focus leaves.
 *
 * ARIA follows the disclosure-navigation pattern rather than `role="menu"`. The
 * items are page links in a document, not commands in an application menu, so
 * they keep normal link semantics (real href in the status bar, middle-click,
 * the browser's own open-in-new-tab) and only the disclosure relationship is
 * announced: `aria-expanded` plus `aria-controls` on the trigger.
 *
 * Closed, the panel is `invisible` rather than `display: none` so the open
 * transition has a previous computed style to animate from. `visibility: hidden`
 * is also what keeps the closed panel out of the accessibility tree and out of
 * the tab order, so it cannot be tabbed into.
 */

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronDown, ShieldCheck, Stethoscope, type LucideIcon } from 'lucide-react'
import { usePathname } from 'next/navigation'

import type { NavProduct } from '@/lib/data/content'
import { cn } from '@/lib/utils'

const icons: Record<NavProduct['icon'], LucideIcon> = {
  Stethoscope,
  ShieldCheck,
}

/** Grace period for the pointer crossing from the trigger into the panel. */
const CLOSE_DELAY = 150

export function ProductsMenu({
  label,
  products,
}: {
  label: string
  products: NavProduct[]
}) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const panelId = useId()

  const wrapperRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pendingFocus = useRef<number | null>(null)
  const openedByHover = useRef(false)

  // A product with no href is a name, not a destination: it is not a link, it is
  // not in the tab order, and arrow-key traversal skips it. Listing only the
  // href-bearing products is what keeps that true without special cases.
  const reachable = products.filter((product) => product.href)

  const cancelScheduledClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  const show = (viaHover = false) => {
    cancelScheduledClose()
    openedByHover.current = viaHover
    setOpen(true)
  }

  const close = (restoreFocus = false) => {
    cancelScheduledClose()
    openedByHover.current = false
    setOpen(false)
    if (restoreFocus) triggerRef.current?.focus()
  }

  /** The trigger, then every reachable item — the order the arrows walk. */
  const focusTargets = () =>
    [triggerRef.current, ...itemRefs.current.slice(0, reachable.length)].filter(
      (node) => node !== null,
    )

  const focusAt = (index: number) => {
    if (!open) {
      pendingFocus.current = index
      show()
      return
    }
    focusTargets()[index]?.focus()
  }

  const moveFocus = (delta: number) => {
    const targets = focusTargets()
    const from = targets.findIndex((node) => node === document.activeElement)
    const next =
      from === -1
        ? delta > 0
          ? 0
          : targets.length - 1
        : (from + delta + targets.length) % targets.length
    focusAt(next)
  }

  useEffect(() => {
    cancelScheduledClose()
    setOpen(false)
    // A disclosure still open across a navigation is a stale panel describing the
    // page you just left.
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  useEffect(() => {
    // `pendingFocus` is an index into `focusTargets()`, trigger included.
    if (pendingFocus.current === null) return
    focusTargets()[pendingFocus.current]?.focus()
    pendingFocus.current = null
  }, [open])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'Enter':
      case ' ':
        // On an item, Enter and Space belong to the link.
        if (event.target !== triggerRef.current) return
        event.preventDefault()
        setOpen((current) => !current)
        return
      case 'ArrowDown':
        event.preventDefault()
        moveFocus(1)
        return
      case 'ArrowUp':
        event.preventDefault()
        moveFocus(-1)
        return
      case 'Home':
        event.preventDefault()
        focusAt(0)
        return
      case 'End':
        event.preventDefault()
        focusAt(focusTargets().length - 1)
        return
      case 'Escape':
        if (!open) return
        event.preventDefault()
        close(true)
        return
      default:
    }
  }

  return (
    <div
      ref={wrapperRef}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') show(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'mouse') return
        cancelScheduledClose()
        closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY)
      }}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node)) close()
      }}
      className="relative max-[650px]:border-b max-[650px]:border-line"
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          // A mouse click always arrives after the hover gesture has already
          // opened the panel, so toggling here would shut it under the pointer.
          // Read the ref rather than `open`: the hover and the click can land in
          // one batch, before `open` has been committed to a render.
          if (openedByHover.current) return
          setOpen((current) => !current)
        }}
        className={cn(
          'relative flex items-center gap-1.5 font-semibold text-ink transition-colors duration-200 hover:text-ink/60',
          'outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-accent',
          'max-[650px]:w-full max-[650px]:justify-between max-[650px]:py-3',
          'after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-life after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100 max-[650px]:after:hidden',
          open && 'text-ink/60 hover:text-ink/60',
        )}
      >
        {label}
      </button>

      <div
        id={panelId}
        role="group"
        aria-label={label}
        className={cn(
          'absolute top-full left-0 z-50 w-[330px] pt-3',
          // `translate` is where Tailwind v4 puts `-translate-y-1`, so it has to
          // be named here or the lift snaps while the fade runs. `visibility` is
          // deliberately left untransitioned: it has to flip on the same frame
          // the panel opens, because a `visibility: hidden` element cannot take
          // focus — and it is what takes the closed panel out of the tab order.
          'transition-[opacity,translate] duration-150 ease-out motion-reduce:transition-none motion-reduce:transform-none',
          'max-[650px]:static max-[650px]:z-auto max-[650px]:w-full max-[650px]:pt-0 max-[650px]:pb-1',
          open
            ? 'visible translate-y-0 opacity-100'
            : // `visibility: hidden` still holds its box, which is right for the
              // desktop panel (it keeps the fade animatable) and wrong for the
              // mobile one: in normal flow it reserved the panel's full height
              // under the trigger, so a closed menu showed a tall blank gap
              // between "Products" and the next link. Mobile takes it out of
              // flow entirely instead.
              'invisible pointer-events-none -translate-y-1 opacity-0 max-[650px]:hidden',
        )}
      >
        <ul className="rounded-[14px] border border-line bg-surface p-2 shadow-pop">
          {products.map((product) => {
            const Icon = icons[product.icon]
            const reach = reachable.indexOf(product)

            return (
              <li key={product.name}>
                {product.href ? (
                  <a
                    ref={(node) => {
                      itemRefs.current[reach] = node
                    }}
                    href={product.href}
                    className="flex items-start gap-3 rounded-[10px] p-3 outline-none transition-colors duration-150 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-solid focus-visible:outline-accent"
                  >
                    <ProductIcon icon={Icon} />
                    <span>
                      <span className="block text-caption leading-tight font-semibold text-ink">
                        {product.name}
                      </span>
                      <span className="mt-1.5 block text-data text-muted">
                        {product.description}
                      </span>
                    </span>
                  </a>
                ) : (
                  <div
                    aria-disabled="true"
                    className="flex items-start gap-3 rounded-[10px] p-3"
                  >
                    <ProductIcon icon={Icon} muted />
                    <span>
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-caption leading-tight font-semibold text-muted">
                          {product.name}
                        </span>
                        {product.comingSoon && (
                          <span className="rounded-full border border-line px-1.5 py-0.5 font-mono text-tag leading-none text-faint">
                            Coming soon
                          </span>
                        )}
                      </span>
                      <span className="mt-1.5 block text-data text-faint">
                        {product.description}
                      </span>
                    </span>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

function ProductIcon({ icon: Icon, muted = false }: { icon: LucideIcon; muted?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-line bg-surface-2',
        muted ? 'text-faint' : 'text-accent',
      )}
    >
      <Icon className="h-[18px] w-[18px]" />
    </span>
  )
}
