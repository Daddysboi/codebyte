import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center gap-1.5 text-[24px] font-extrabold tracking-[-1.4px]',
        className,
      )}
    >
      <span className="translate-y-[-2px] text-[34px] leading-none font-black text-brand">
        ⌄
      </span>
      <span>wrike</span>
    </div>
  )
}
