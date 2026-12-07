import { Arrow } from '@/components/ui/arrow'
import { trustIntro } from '@/lib/data/content'

/**
 * Short security section focused on data protection.
 */
export function TrustSection() {
  return (
    <section id="trust" className="section-y bg-amber-50/20">
      <div className="container-page">
        <div className="max-w-[640px]">
          <p
            data-reveal="pending"
            className="mb-5 font-mono text-label text-accent uppercase group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Security
          </p>
          <h2
            data-reveal="pending"
            style={{ animationDelay: '80ms' }}
            className="text-section font-semibold text-balance text-ink group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Trust is engineered, not promised.
          </h2>
          <p
            data-reveal="pending"
            style={{ animationDelay: '160ms' }}
            className="mt-5 max-w-[520px] text-lead text-muted text-pretty group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            {trustIntro} Every read and write is attributable to a named user and a timestamp.
          </p>
          <a
            href="/security"
            data-reveal="pending"
            style={{ animationDelay: '240ms' }}
            className="mt-6 inline-flex items-center gap-1.5 text-caption font-semibold text-link transition-colors hover:text-accent group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Read the security overview <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}
