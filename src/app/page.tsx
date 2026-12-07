import { MarketingShell } from '@/components/layout/marketing-shell'
import { SectionReveals } from '@/components/layout/section-reveals'
import { EncounterSection } from '@/components/sections/encounter-section'
import { FaqSection } from '@/components/sections/faq-section'
import { FinalCta } from '@/components/sections/final-cta'
import { Hero } from '@/components/sections/hero'
import { HospitalSection } from '@/components/sections/hospital-section'
import { LogoStrip } from '@/components/sections/logo-strip'
import { PricingTeaser } from '@/components/sections/pricing-teaser'
import { ProductsSectionMerged } from '@/components/sections/products-section-merged'
import { ReferralSection } from '@/components/sections/referral-section'
import { TrustSection } from '@/components/sections/trust-section'
import { VideoSection } from '@/components/sections/video-section'

/**
 * Section order: Hero → Trusted by → The encounter → Walkthrough → Products → Power cuts → Pricing → Referral → Security → FAQ → CTA
 */
export default function HomePage() {
  return (
    <MarketingShell topGlow>
      <main data-reveal-root className="group overflow-hidden">
        <SectionReveals />
        <Hero />
        <LogoStrip />
        <EncounterSection />
        <VideoSection />
        <ProductsSectionMerged />
        <HospitalSection />
        <PricingTeaser />
        <ReferralSection />
        <TrustSection />
        <FaqSection />
        <FinalCta />
      </main>
    </MarketingShell>
  )
}