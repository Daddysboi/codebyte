import { Arrow } from '@/components/ui/arrow'
import { featureCards, type FeatureCard } from '@/lib/data/content'
import { type Direction, directionMeta } from '@/lib/design/directions'
import { cn } from '@/lib/utils'

function Head({
  direction,
  align,
  eyebrow,
  title,
  body,
}: {
  direction: Direction
  align: 'left' | 'center'
  eyebrow: string
  title: string
  body: string
}) {
  const meta = directionMeta(direction)
  return (
    <div className={cn(align === 'center' && 'mx-auto max-w-[760px] text-center')}>
      <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-faint uppercase">
        {eyebrow}
      </p>
      <h2
        className={cn(
          'text-[clamp(32px,3.4vw,48px)] leading-[1.06] text-ink',
          meta.headingClass,
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          'mt-5 text-[17px] leading-[1.6] text-muted',
          align === 'center' && 'mx-auto max-w-[600px]',
        )}
      >
        {body}
      </p>
    </div>
  )
}

function EditorialList() {
  return (
    <div className="mt-16 grid grid-cols-2 gap-x-16 max-[900px]:grid-cols-1">
      {featureCards.map((card, index) => (
        <article
          key={card.title}
          className="flex gap-6 border-t border-line py-8"
        >
          <span className="pt-1 font-mono text-[12px] text-faint">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="text-[22px] leading-tight font-medium tracking-[-0.02em] text-ink">
              {card.title}
            </h3>
            <p className="mt-2.5 max-w-[460px] text-[15px] leading-[1.6] text-muted">
              {card.body}
            </p>
            <a
              href={card.href}
              className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-link"
            >
              {card.link} <Arrow />
            </a>
          </div>
        </article>
      ))}
    </div>
  )
}

function HairlineCards() {
  return (
    <div className="mt-14 grid grid-cols-3 gap-px overflow-hidden rounded-card border border-line bg-line max-[900px]:grid-cols-2 max-[650px]:grid-cols-1">
      {featureCards.map((card) => (
        <article
          key={card.title}
          className="flex min-h-[280px] flex-col bg-surface p-7"
        >
          <h3 className="text-[20px] leading-tight font-semibold tracking-[-0.02em] text-ink">
            {card.title}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.6] text-muted">{card.body}</p>
          <a
            href={card.href}
            className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-link"
          >
            {card.link} <Arrow />
          </a>
          <div
            className="mt-auto -mx-7 -mb-7 mt-7 h-[110px] bg-cover bg-center opacity-90"
            style={{ backgroundImage: `url(${card.image})` }}
          />
        </article>
      ))}
    </div>
  )
}

function BentoGrid() {
  const spans = [
    'col-span-3 max-[900px]:col-span-2',
    'col-span-3 max-[900px]:col-span-2',
    'col-span-2 max-[900px]:col-span-2',
    'col-span-2 max-[900px]:col-span-2',
    'col-span-2 max-[900px]:col-span-2',
  ]
  return (
    <div className="mt-16 grid grid-cols-6 gap-4 max-[900px]:grid-cols-2">
      {featureCards.map((card: FeatureCard, index: number) => (
        <article
          key={card.title}
          className={cn(
            'group/tile flex min-h-[240px] flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-shadow duration-300 hover:shadow-pop',
            spans[index],
          )}
        >
          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-[20px] leading-tight font-semibold tracking-[-0.02em] text-ink">
              {card.title}
            </h3>
            <p className="mt-2.5 max-w-[420px] text-[15px] leading-[1.6] text-muted">
              {card.body}
            </p>
            <a
              href={card.href}
              className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-link"
            >
              {card.link} <Arrow />
            </a>
          </div>
          <div
            className="h-[130px] w-full bg-cover bg-center transition-transform duration-500 group-hover/tile:scale-[1.03]"
            style={{ backgroundImage: `url(${card.image})` }}
          />
        </article>
      ))}
    </div>
  )
}

function GlassCards() {
  return (
    <div className="mt-14 grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[650px]:grid-cols-1">
      {featureCards.map((card) => (
        <article
          key={card.title}
          className="relative overflow-hidden rounded-card border border-line bg-surface p-6 shadow-card"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,var(--c-accent),var(--c-accent-2),var(--c-accent-3))]"
          />
          <h3 className="mt-3 text-[20px] leading-tight font-semibold tracking-[-0.02em] text-ink">
            {card.title}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.6] text-muted">{card.body}</p>
          <a
            href={card.href}
            className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-link"
          >
            {card.link} <Arrow />
          </a>
        </article>
      ))}
    </div>
  )
}

export function IntroSection({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)

  const header = (
    <Head
      direction={direction}
      align={meta.features === 'editorial' ? 'center' : 'center'}
      eyebrow="What we build"
      title="One team, from first decision to production."
      body="CodeByte builds the software that clinical and education teams depend on — designed, engineered, integrated, and supported by the same senior people."
    />
  )

  return (
    <section className="section-y bg-canvas">
      <div className="mx-auto max-w-[1260px] px-5">
        {header}
        {meta.features === 'editorial' ? (
          <EditorialList />
        ) : meta.features === 'bento' ? (
          <BentoGrid />
        ) : meta.features === 'glass' ? (
          <GlassCards />
        ) : (
          <HairlineCards />
        )}
      </div>
    </section>
  )
}
