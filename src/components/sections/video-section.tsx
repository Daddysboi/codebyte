import { Arrow } from '@/components/ui/arrow'
import { VideoFacade } from '@/components/video/video-facade'
import { walkthrough } from '@/lib/data/video'

export function VideoSection() {
  return (
    <section id="walkthrough" className="section-y bg-surface-2/30">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <p className="mb-5 font-mono text-label text-accent uppercase">
              See it working
            </p>
            <h2 className="text-section font-semibold text-balance text-ink">
              Watch CareByte run a hospital day.
            </h2>
            <p className="mt-5 max-w-[520px] text-lead text-muted text-pretty">
              A short clip from the full walkthrough: register a patient, raise
              the bill, dispense the drug, and follow the claim without leaving
              the record.
            </p>
          </div>

          <a
            href="/watch"
            className="group inline-flex items-center gap-2 text-caption font-semibold text-accent transition-colors hover:text-accent/70"
          >
            Watch the full walkthrough
            <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-10">
          <VideoFacade
            videoId={walkthrough.videoId}
            title={`${walkthrough.title} — highlight`}
            poster={walkthrough.poster}
            start={walkthrough.highlight.start}
            end={walkthrough.highlight.end}
            duration="90 sec"
          />
        </div>
      </div>
    </section>
  )
}
