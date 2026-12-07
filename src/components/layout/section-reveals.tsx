'use client'

import { useEffect } from 'react'

export function SectionReveals() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (typeof IntersectionObserver === 'undefined') return

    const root = document.querySelector<HTMLElement>('[data-reveal-root]')
    if (!root) return

    const targets = [...root.querySelectorAll<HTMLElement>('[data-reveal="pending"]')]
    if (targets.length === 0) return

    root.dataset.motion = 'ready'

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const target = entry.target as HTMLElement
          target.dataset.reveal = 'done'
          observer.unobserve(target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    for (const target of targets) observer.observe(target)

    return () => {
      observer.disconnect()
      root.removeAttribute('data-motion')
    }
  }, [])

  return null
}
