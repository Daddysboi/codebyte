import { logos } from '@/lib/data/content'
import { type Direction, directionMeta } from '@/lib/design/directions'
import { cn } from '@/lib/utils'

function Name({
  name,
  highlight,
  className,
}: {
  name: string
  highlight?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        'whitespace-nowrap tracking-[-0.01em]',
        highlight ? 'text-ink' : 'text-muted',
        className,
      )}
    >
      {name}
    </span>
  )
}

export function LogoStrip({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)

  if (meta.strip === 'minimal') {
    return (
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1040px] px-5 py-14 text-center">
          <p className="mb-7 font-mono text-[11px] tracking-[0.2em] text-faint uppercase">
            Built on the systems you already trust
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {logos.map((logo) => (
              <Name
                key={logo.name}
                name={logo.name}
                highlight={logo.highlight}
                className="text-[17px] font-medium"
              />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (meta.strip === 'marquee') {
    const row = [...logos, ...logos]
    return (
      <section className="overflow-hidden border-y border-line bg-surface-2/50 py-6">
        <div className="flex w-max animate-marquee items-center gap-14">
          {row.map((logo, index) => (
            <Name
              key={`${logo.name}-${index}`}
              name={logo.name}
              highlight={logo.highlight}
              className="text-[18px] font-semibold opacity-70"
            />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="border-b border-line">
      <div className="mx-auto flex max-w-[1260px] flex-wrap items-center gap-x-10 gap-y-4 px-5 py-7">
        <span className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
          Built on
        </span>
        {logos.map((logo) => (
          <Name
            key={logo.name}
            name={logo.name}
            highlight={logo.highlight}
            className="text-[15px] font-medium"
          />
        ))}
      </div>
    </section>
  )
}
