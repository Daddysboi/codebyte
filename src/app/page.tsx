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

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-white">
      <SiteHeader />
      <Hero />
      <LogoStrip />
      <IntroSection />
      <WorkflowSection />
      <TeamsSection />
      <EventBanner />
      <IntegrationsSection />
      <TrustSection />
      <StoriesSection />
      <SiteFooter />
    </main>
  )
}
