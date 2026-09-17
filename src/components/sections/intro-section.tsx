import { Arrow } from '@/components/ui/arrow'
import { featureCards } from '@/lib/data/content'
import { cn } from '@/lib/utils'

export function IntroSection() {
  return (
    <section className="bg-white pt-[112px] pb-[112px] max-[650px]:pt-[72px] max-[650px]:pb-[72px]">
      <div className="mx-auto max-w-[1260px] px-5 text-center">
        <p className="mb-4 text-[13px] font-semibold tracking-[0.12em] text-muted uppercase">
          One platform. Endless possibilities.
        </p>
        <h2 className="mb-6 text-[48px] font-semibold leading-[1.1] text-ink max-[650px]:text-[32px]">
          Do 10x more. Burn out less.
        </h2>
        <p className="mx-auto mb-12 max-w-[720px] text-[18px] leading-[1.4] text-muted">
          Bring your people, projects, and AI agents together in one flexible
          platform built for how work really gets done.
        </p>

        <div className="grid grid-cols-3 gap-4 text-left max-[900px]:grid-cols-2 max-[650px]:grid-cols-1">
          {featureCards.map((card) => (
            <article
              key={card.title}
              className={cn(
                'flex flex-col justify-between overflow-hidden rounded-lg border border-line bg-pale p-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(22,33,54,0.1)]',
                card.wide ? 'min-h-[220px]' : 'min-h-[200px]',
              )}
            >
              <div>
                <h3 className="mb-2 text-[24px] font-semibold leading-[1.2] text-ink">
                  {card.title}
                </h3>
                <p className="mb-4 max-w-[280px] text-[16px] leading-[1.5] text-muted">
                  {card.body}
                </p>
                <a href={card.href} className="text-[16px] font-semibold text-link">
                  {card.link} <Arrow />
                </a>
              </div>
              <div
                className="mt-5 -mx-6 -mb-6 h-[120px] bg-cover bg-center"
                style={{ backgroundImage: `url(${card.image})` }}
              />
            </article>
          ))}
        </div>

        <a href="#features" className="mt-10 inline-block text-[16px] font-semibold text-link">
          See all Wrike features <Arrow />
        </a>
      </div>
    </section>
  )
}
