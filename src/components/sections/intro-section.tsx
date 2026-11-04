import { Arrow } from '@/components/ui/arrow'
import { featureCards, featureIntro, type FeatureCard } from '@/lib/data/content'
import { cn } from '@/lib/utils'

const accents = ['text-amber', 'text-accent-2', 'text-accent-3']

export function IntroSection() {
  return (
    <section id="build" className="section-y">
      <div className="container-page">
        <div className="max-w-[640px]">
          <p className="mb-5 font-mono text-label text-accent uppercase">
            What we build
          </p>
          <h2 className="text-section font-semibold text-balance text-ink">
            {featureIntro.title}
          </h2>
          <p className="mt-5 max-w-[460px] text-lead text-muted">
            {featureIntro.body}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
          {featureCards.map((card: FeatureCard, index: number) => (
            <a
              key={card.title}
              href={card.href}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-colors duration-300 hover:border-accent/25"
            >
              <span
                className={cn(
                  'font-mono text-figure font-bold tabular-nums',
                  accents[index % accents.length],
                )}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 text-subtitle leading-snug font-semibold text-ink">
                {card.title}
              </h3>
              <p className="mt-3 flex-1 text-note text-muted">{card.body}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-caption font-semibold text-ink transition-colors duration-300 group-hover:text-accent">
                {card.link}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(closest-side, color-mix(in srgb, var(--c-amber) 22%, transparent), transparent)',
                }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
