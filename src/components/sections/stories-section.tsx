import { stories } from '@/lib/data/content'

export function StoriesSection() {
  return (
    <section className="bg-white pb-[112px] max-[650px]:pb-[72px]">
      <div className="mx-auto max-w-[1260px] px-5 text-center">
        <p className="mb-4 text-[13px] font-semibold tracking-[0.12em] text-muted uppercase">
          Your work, delivered
        </p>
        <h2 className="mb-6 text-[48px] font-semibold leading-[1.1] text-ink max-[650px]:text-[32px]">
          20,000+ teams over.
        </h2>
        <p className="mx-auto mb-12 max-w-[720px] text-[18px] leading-[1.4] text-muted">
          See how teams around the world are transforming the way they work with
          Wrike.
        </p>
        <div className="grid grid-cols-5 gap-4 max-[900px]:grid-cols-3 max-[900px]:[&>article:nth-child(4)]:hidden max-[900px]:[&>article:nth-child(5)]:hidden max-[650px]:grid-cols-1 max-[650px]:[&>article:nth-child(2)]:hidden max-[650px]:[&>article:nth-child(3)]:hidden max-[650px]:[&>article:nth-child(4)]:hidden max-[650px]:[&>article:nth-child(5)]:hidden">
          {stories.map((story) => (
            <article
              key={story.photo}
              className="relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-lg bg-cover bg-center p-5 text-left text-white"
              style={{
                backgroundImage: `url(https://images.unsplash.com/${story.photo}?auto=format&fit=crop&w=400&q=80)`,
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(transparent_35%,#162136cc)]" />
              <button
                type="button"
                aria-label="Play customer story"
                className="relative z-[1] h-8 w-8 rounded-full border-0 bg-brand text-[12px] text-ink"
              >
                ▶
              </button>
              <p className="relative z-[1] m-0 text-[20px] font-semibold leading-[1.3]">
                {story.quote}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
