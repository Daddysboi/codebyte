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
          <p className="mb-5 font-mono text-label text-accent uppercase">
            Security
          </p>
          <h2 className="text-section font-semibold text-balance text-ink">
            Trust is engineered, not promised.
          </h2>
          <p className="mt-5 max-w-[520px] text-lead text-muted text-pretty">
            {trustIntro} Every read and write is attributable to a named user and a timestamp.
          </p>
          <a
            href="/security"
            className="mt-6 inline-flex items-center gap-1.5 text-caption font-semibold text-link transition-colors hover:text-accent"
          >
            Read the security overview <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}
