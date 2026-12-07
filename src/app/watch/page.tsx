import type { Metadata } from 'next'

import { MarketingShell } from '@/components/layout/marketing-shell'
import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { PageHeader } from '@/components/ui/page-header'
import { VideoFacade } from '@/components/video/video-facade'
import { ogImage } from '@/lib/seo'
import { walkthrough, walkthroughChapters } from '@/lib/data/video'

export const metadata: Metadata = {
  title: 'The CareByte by CodeByte walkthrough',
  description:
    'Watch the full CareByte by CodeByte walkthrough: patient registration, the clinical record, consultations, billing, pharmacy and stock, and radiology with DICOM.',
  alternates: { canonical: '/watch' },
  openGraph: {
    title: 'The CareByte by CodeByte walkthrough | CodeByte',
    description:
      'The full CareByte by CodeByte walkthrough, from patient registration to billing, pharmacy and radiology.',
    url: '/watch',
    type: 'website',
    images: [ogImage],
  },
}

export default function WatchPage() {
  return (
    <MarketingShell>
      <main>
        <PageHeader
          eyebrow="Walkthrough"
          title="See the whole system, not a slide deck."
          lede={`The full CareByte by CodeByte walkthrough runs ${walkthrough.duration}. It follows one patient from registration through the clinical record, billing, pharmacy and radiology. Start at the beginning, or go straight to the part your team is deciding on.`}
        />

        <section className="section-y bg-canvas">
          <div className="container-page grid grid-cols-[1.65fr_1fr] gap-12 max-[900px]:grid-cols-1 max-[900px]:gap-10">
            <div>
              <VideoFacade
                videoId={walkthrough.videoId}
                title={walkthrough.title}
                poster={walkthrough.poster}
                duration={walkthrough.duration}
              />
              <p className="mt-5 max-w-[560px] text-caption text-faint">
                Recorded in CareByte by CodeByte. The player loads only after you press
                play, so the page stays light on mobile data.
              </p>
            </div>

            <aside className="max-[900px]:max-w-[560px]">
              <p className="font-mono text-label text-accent uppercase">
                Chapters
              </p>
              <h2 className="mt-3 text-subtitle font-semibold text-ink">
                Inside the walkthrough
              </h2>

              <ol className="mt-6 border-t border-line">
                {walkthroughChapters.map((chapter, index) => (
                  <li
                    key={chapter.label}
                    className="flex items-baseline gap-4 border-b border-line py-3.5"
                  >
                    <span className="font-mono text-data text-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-note text-ink">{chapter.label}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 rounded-card border border-line bg-surface p-6">
                <p className="text-note font-semibold text-ink">
                  Want this run against your own workflow?
                </p>
                <p className="mt-2 text-caption text-muted">
                  The recording is the overview. A live demo is where we follow
                  your registration, billing and pharmacy process step by step.
                </p>
                <div className="mt-5">
                  <ButtonLink href="/contact" variant="secondary" size="sm">
                    Book a live demo <Arrow />
                  </ButtonLink>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </MarketingShell>
  )
}
