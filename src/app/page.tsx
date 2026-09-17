import { Suspense } from 'react'

import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { EventBanner } from '@/components/sections/event-banner'
import { Hero } from '@/components/sections/hero'
import { IntegrationsSection } from '@/components/sections/integrations-section'
import { IntroSection } from '@/components/sections/intro-section'
import { LogoStrip } from '@/components/sections/logo-strip'
import { StoriesSection } from '@/components/sections/stories-section'
import { TeamsSection } from '@/components/sections/teams-section'
import { TrustSection } from '@/components/sections/trust-section'
import { WorkflowSection } from '@/components/sections/workflow-section'
import { DirectionSwitcher } from '@/components/theme/direction-switcher'
import { resolveDirection, resolveMode } from '@/lib/design/directions'

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams
  const direction = resolveDirection(params.d)
  const mode = resolveMode(params.m)

  return (
    <div
      data-direction={direction}
      data-mode={mode}
      className="group/dir min-h-screen bg-canvas font-sans text-ink antialiased"
    >
      <SiteHeader direction={direction} />
      <main className="overflow-hidden">
        <Hero direction={direction} />
        <LogoStrip direction={direction} />
        <IntroSection direction={direction} />
        <WorkflowSection direction={direction} />
        <TeamsSection direction={direction} />
        <EventBanner direction={direction} />
        <IntegrationsSection direction={direction} />
        <TrustSection direction={direction} />
        <StoriesSection direction={direction} />
      </main>
      <SiteFooter direction={direction} />
      <Suspense fallback={null}>
        <DirectionSwitcher />
      </Suspense>
    </div>
  )
}
