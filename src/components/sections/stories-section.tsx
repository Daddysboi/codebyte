import { stories } from '@/lib/data/content'
import { type Direction, directionMeta } from '@/lib/design/directions'
import { cn } from '@/lib/utils'

const photoUrl = (photo: string, width = 600) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=80`

export function StoriesSection({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)
  const editorial = meta.features === 'editorial'

  return (
    <section id="work" className="section-y bg-canvas">
      <div className="mx-auto max-w-[1260px] px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-faint uppercase">
              Outcomes
            </p>
            <h2
              className={cn(
                'max-w-[560px] text-[clamp(32px,3.4vw,48px)] leading-[1.06] text-ink',
                meta.headingClass,
              )}
            >
              Results our clients can measure.
            </h2>
          </div>
          <p className="max-w-[380px] text-[15px] leading-[1.6] text-muted">
            A selection of outcomes from clinical and education platforms we
            have delivered.
          </p>
        </div>

        {editorial ? (
          <div className="mt-16 grid grid-cols-2 gap-x-16 max-[900px]:grid-cols-1">
            {stories.map((story) => (
              <figure
                key={story.quote}
                className="flex gap-5 border-t border-line py-8"
              >
                <img
                  src={photoUrl(story.photo, 200)}
                  alt=""
                  loading="lazy"
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
                <blockquote className="text-[22px] leading-[1.35] font-medium tracking-[-0.02em] text-ink">
                  {story.quote}
                </blockquote>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-5 gap-4 max-[900px]:grid-cols-2 max-[650px]:grid-cols-1">
            {stories.map((story) => (
              <figure
                key={story.quote}
                className="group/tile flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card"
              >
                <img
                  src={photoUrl(story.photo, 400)}
                  alt=""
                  loading="lazy"
                  className="h-[150px] w-full object-cover transition-transform duration-500 group-hover/tile:scale-[1.04]"
                />
                <blockquote className="flex-1 p-5 text-[15px] leading-[1.5] font-medium tracking-[-0.01em] text-ink">
                  {story.quote}
                </blockquote>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
