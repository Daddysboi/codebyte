import { logos } from '@/lib/data/content'
import { cn } from '@/lib/utils'

export function LogoStrip() {
  return (
    <section className="border-y border-line bg-white py-12">
      <div className="mx-auto max-w-[1260px] px-5 text-center">
        <p className="mb-8 text-[16px] text-muted">
          Trusted by teams at the world&apos;s leading organizations
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-[22px] font-semibold text-muted opacity-70 grayscale max-[900px]:justify-center max-[900px]:gap-x-6 max-[650px]:text-[18px]">
          {logos.map((logo) => (
            <span key={logo.name} className={cn(logo.highlight && 'text-ink')}>
              {logo.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
