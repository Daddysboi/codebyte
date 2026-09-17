import { Arrow } from '@/components/ui/arrow'
import { teamCards } from '@/lib/data/content'

export function TeamsSection() {
  return (
    <section className="bg-white pb-[112px] max-[650px]:pb-[72px]">
      <div className="mx-auto max-w-[1260px] px-5 text-center">
        <p className="mb-4 text-[13px] font-semibold tracking-[0.12em] text-muted uppercase">
          Built for every team
        </p>
        <h2 className="mb-6 text-[48px] font-semibold leading-[1.1] text-ink max-[650px]:text-[32px]">
          Every team has work that
          <br />
          can handle agents
        </h2>
        <p className="mx-auto mb-12 max-w-[720px] text-[18px] leading-[1.4] text-muted">
          Connect your organization with workflows that adapt to the way your teams
          work.
        </p>

        <div className="grid grid-cols-5 gap-4 text-left max-[900px]:grid-cols-3 max-[900px]:[&>article:nth-child(4)]:hidden max-[900px]:[&>article:nth-child(5)]:hidden max-[650px]:grid-cols-2 max-[650px]:[&>article:nth-child(3)]:hidden max-[420px]:grid-cols-1 max-[420px]:[&>article:nth-child(2)]:hidden">
          {teamCards.map((card) => (
            <article
              key={card.title}
              className="flex min-h-[240px] flex-col overflow-hidden rounded-lg border border-line bg-white p-5 transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(22,33,54,0.1)]"
            >
              <h3 className="mb-2 text-[24px] font-semibold leading-[1.2] text-ink">
                {card.title}
              </h3>
              <p className="mb-4 min-h-[48px] text-[16px] leading-[1.5] text-muted">
                {card.body}
              </p>
              <a href="#solutions" className="text-[16px] font-semibold text-link">
                Explore solution <Arrow />
              </a>
              <img
                src={card.image}
                alt="Team collaborating at work"
                className="mt-auto -mx-5 -mb-5 h-[130px] w-[calc(100%+40px)] object-cover"
              />
            </article>
          ))}
        </div>

        <a href="#solutions" className="mt-10 inline-block text-[16px] font-semibold text-link">
          See all solutions <Arrow />
        </a>
      </div>
    </section>
  )
}
