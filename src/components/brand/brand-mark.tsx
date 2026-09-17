import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="h-[26px] w-[26px] shrink-0"
      >
        <rect
          x="1.25"
          y="1.25"
          width="29.5"
          height="29.5"
          rx="8.5"
          className="fill-accent"
        />
        <path
          d="M13 10.5 8.5 16 13 21.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-accent-ink"
        />
        <path
          d="M19 10.5 23.5 16 19 21.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-accent-ink"
          opacity="0.55"
        />
      </svg>
      <span className="text-[19px] font-semibold tracking-[-0.045em] text-ink">
        codebyte
      </span>
    </span>
  )
}
