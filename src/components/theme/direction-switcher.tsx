'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import {
  type Direction,
  type Mode,
  directionList,
  isDirection,
  isMode,
  resolveDirection,
  resolveMode,
} from '@/lib/design/directions'
import { cn } from '@/lib/utils'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
      </g>
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
      <path
        d="M20 14.2A8.2 8.2 0 1 1 9.8 4a6.6 6.6 0 0 0 10.2 10.2Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function DirectionSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const restored = useRef(false)
  const [collapsed, setCollapsed] = useState(false)

  const currentDirection = resolveDirection(params.get('d'))
  const currentMode = resolveMode(params.get('m'))

  useEffect(() => {
    if (restored.current) return
    restored.current = true
    if (params.get('d') || params.get('m')) return
    const savedDirection = window.localStorage.getItem('cb-direction')
    const savedMode = window.localStorage.getItem('cb-mode')
    if (!savedDirection && !savedMode) return
    const next = new URLSearchParams(params.toString())
    next.set('d', isDirection(savedDirection) ? savedDirection : currentDirection)
    next.set('m', isMode(savedMode) ? savedMode : currentMode)
    router.replace(`${pathname}?${next.toString()}`, { scroll: false })
  }, [params, pathname, router, currentDirection, currentMode])

  function commit(direction: Direction, mode: Mode) {
    window.localStorage.setItem('cb-direction', direction)
    window.localStorage.setItem('cb-mode', mode)
    const next = new URLSearchParams(params.toString())
    next.set('d', direction)
    next.set('m', mode)
    router.replace(`${pathname}?${next.toString()}`, { scroll: false })
  }

  const active = directionList.find((item) => item.id === currentDirection)

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex justify-center px-4 max-[600px]:bottom-3">
      <div className="pointer-events-auto w-full max-w-[860px]">
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface/90 p-1.5 shadow-pop backdrop-blur-xl">
          <div
            className={cn(
              'flex items-center gap-2 pl-2.5 max-[760px]:hidden',
              collapsed && 'hidden',
            )}
          >
            <span className="font-mono text-[10px] tracking-[0.22em] text-faint uppercase">
              Design
            </span>
          </div>

          <div
            className={cn(
              'flex flex-1 items-center gap-1 overflow-x-auto',
              collapsed && 'hidden',
            )}
          >
            {directionList.map((item) => {
              const selected = item.id === currentDirection
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => commit(item.id, currentMode)}
                  aria-pressed={selected}
                  className={cn(
                    'group/dir flex shrink-0 items-center gap-2 rounded-xl px-3 py-1.5 text-[13px] font-semibold transition-colors duration-200',
                    selected
                      ? 'bg-ink text-canvas'
                      : 'text-muted hover:bg-surface-2 hover:text-ink',
                  )}
                >
                  <span className="flex overflow-hidden rounded-[4px] ring-1 ring-black/10">
                    <span
                      className="h-3 w-1.5"
                      style={{ backgroundColor: item.swatch[0] }}
                    />
                    <span
                      className="h-3 w-1.5"
                      style={{ backgroundColor: item.swatch[1] }}
                    />
                  </span>
                  <span className="max-[760px]:hidden">{item.name}</span>
                </button>
              )
            })}
          </div>

          {collapsed && active ? (
            <span className="ml-auto flex shrink-0 items-center gap-2 pl-2 text-[13px] font-semibold text-ink">
              <span className="flex overflow-hidden rounded-[4px] ring-1 ring-black/10">
                <span
                  className="h-3 w-1.5"
                  style={{ backgroundColor: active.swatch[0] }}
                />
                <span
                  className="h-3 w-1.5"
                  style={{ backgroundColor: active.swatch[1] }}
                />
              </span>
              {active.name}
            </span>
          ) : null}

          <div className="ml-auto flex items-center gap-1 rounded-xl bg-surface-2 p-0.5">
            {(['light', 'dark'] as const).map((mode) => {
              const selected = mode === currentMode
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => commit(currentDirection, mode)}
                  aria-pressed={selected}
                  aria-label={`${mode} mode`}
                  className={cn(
                    'grid h-7 w-8 place-items-center rounded-[9px] transition-colors duration-200',
                    selected
                      ? 'bg-surface text-ink shadow-[0_1px_2px_rgba(0,0,0,0.12)]'
                      : 'text-faint hover:text-ink',
                  )}
                >
                  {mode === 'light' ? <SunIcon /> : <MoonIcon />}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            aria-label={collapsed ? 'Show design switcher' : 'Hide design switcher'}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-xl text-faint transition-colors duration-200 hover:bg-surface-2 hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
              <path
                d={collapsed ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {!collapsed && active ? (
          <p className="mt-2 text-center font-mono text-[10.5px] tracking-[0.08em] text-faint">
            {active.name.toUpperCase()} — {active.essence}
          </p>
        ) : null}
      </div>
    </div>
  )
}
