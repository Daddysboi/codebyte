import { Arrow } from '@/components/ui/arrow'
import { trustCards } from '@/lib/data/content'

export function TrustSection() {
  return (
    <section className="bg-white pb-[112px] max-[650px]:pb-[72px]">
      <div className="mx-auto max-w-[1260px] px-5 text-center">
        <p className="mb-4 text-[13px] font-semibold tracking-[0.12em] text-muted uppercase">
          The trusted platform for people and AI
        </p>
        <h2 className="mb-6 text-[48px] font-semibold leading-[1.1] text-ink max-[650px]:text-[32px]">
          The trusted platform for people
          <br />
          and AI
        </h2>
        <p className="mx-auto mb-12 max-w-[720px] text-[18px] leading-[1.4] text-muted">
          With robust security, privacy, and governance controls, Wrike helps your
          organization innovate confidently.
        </p>
        <div className="grid grid-cols-2 gap-4 text-left max-[650px]:grid-cols-1">
          {trustCards.map((card) => (
            <article
              key={card.title}
              className="grid min-h-[220px] grid-cols-2 overflow-hidden rounded-lg border border-line bg-pale transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(22,33,54,0.1)]"
            >
              <div className="flex flex-col p-6">
                <h3 className="mb-3 text-[24px] font-semibold leading-[1.2] text-ink">
                  {card.title}
                </h3>
                <p className="mb-4 text-[16px] leading-[1.5] text-muted">{card.body}</p>
                <a
                  href={card.href}
                  className="mt-auto text-[16px] font-semibold text-link"
                >
                  {card.link} <Arrow />
                </a>
              </div>
              <div
                className="min-h-[180px] bg-cover bg-center"
                style={{ backgroundImage: `url(${card.image})` }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
