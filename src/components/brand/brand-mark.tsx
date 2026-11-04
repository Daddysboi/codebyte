import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      {/* Two bulb assets at the same framing: the near-black strokes that read
          on paper (`brand-bulb-light`) and the white-stroke original for the
          dark chapters. The wordmark rides the `ink` ramp, so the whole mark
          inverts with its context rather than one half of it. */}
      <img
        src="/brand-bulb-light.png"
        alt=""
        width={192}
        height={192}
        className="h-[26px] w-[26px] shrink-0 [[data-chapter=dark]_&]:hidden"
      />
      <img
        src="/brand-bulb.png"
        alt=""
        width={128}
        height={128}
        className="hidden h-[26px] w-[26px] shrink-0 [[data-chapter=dark]_&]:block"
      />
      <span className="text-heading font-semibold tracking-tight text-ink">
        codebyte
      </span>
    </span>
  )
}
