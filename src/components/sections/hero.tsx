'use client'

import { type ReactNode } from 'react'
import { ButtonLink } from '@/components/ui/button-link'
import {
  EncounterFrame,
  EncounterFrameMobile,
} from '@/components/encounter-frame'
import { cn } from '@/lib/utils'

function DeviceFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'relative flex h-full flex-col overflow-hidden rounded-2xl border border-line-strong/50 bg-white/95 shadow-lift backdrop-blur-xl',
        className,
      )}
    >
      {/* Specular hairline highlight along top rim, emulating polished glass hardware */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
      />
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  )
}

function EncounterProduct() {
  return (
    <>
      <div className="hidden h-full md:block">
        <DeviceFrame>
          <EncounterFrame />
        </DeviceFrame>
      </div>
      <div className="h-full md:hidden">
        <EncounterFrameMobile />
      </div>
    </>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      data-chapter="light"
      className="relative isolate overflow-hidden bg-white pt-20 pb-16 max-[650px]:pt-16"
    >
      {/* Background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/alexandra_koch-wave-7143639_1920.jpg)',
        }}
      />

      <div className="container-page">
        {/* Editorial & Technical Header */}
        <div className="relative mx-auto flex max-w-[1040px] flex-col items-center text-center">
          {/* Eyebrow Label */}
          <p className="font-mono text-tag font-medium uppercase tracking-[0.2em] text-faint">
            Built for Nigerian Hospitals
          </p>

          {/* Statement Headline */}
          <div className="relative mt-7 inline-block max-w-[960px]">
            <h1 className="text-[clamp(2.35rem,5.2vw,4.5rem)] font-extrabold tracking-tight text-ink leading-[1.02] text-balance">
              <span className="block">One system to run your hospital</span>
              <span className="block mt-2">
                and track every{' '}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(to right, #f59e0b, #fbbf24, #d97706)' }}>
                  naira
                </span>
                .
              </span>
            </h1>
            <p className="mt-6 mx-auto max-w-[720px] text-lead text-muted">
              Register patients, bill them correctly, manage your pharmacy and keep your stock in order, all in one place.
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 max-[520px]:flex-col max-[520px]:items-stretch">
            <ButtonLink href="/contact" size="lg">
              Book a Free Demo
            </ButtonLink>
            <ButtonLink href="/demo" variant="secondary" size="lg">
              See how it works
            </ButtonLink>
          </div>
        </div>

        {/* Product Window */}
        <div className="relative mx-auto mt-16 h-[720px] max-w-[1180px] max-md:mt-10 max-md:h-[420px] max-md:max-w-[320px]">
          {/* Ambient Lighting Pool under the device */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[8%] top-[10%] bottom-[-10%] -z-10 rounded-[48px] opacity-70 blur-3xl"
            style={{
              background:
                'radial-gradient(60% 60% at 50% 30%, color-mix(in srgb, var(--c-accent-3) 10%, transparent), transparent 70%)',
            }}
          />

          <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_62%,rgba(0,0,0,0.85)_80%,transparent_100%)] max-md:rounded-[26px]">
            <EncounterProduct />
          </div>
        </div>
      </div>
    </section>
  )
}

