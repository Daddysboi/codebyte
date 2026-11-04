import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

/**
 * The site's only link-styled-as-button. Rebuilt for the light page: real
 * elevation instead of a flat fill, a soft amber glow under the primary so the
 * action colour has presence on paper, and a consistent 3-step size ladder.
 *
 * `onDeep` is the dark-chapter twin of `secondary` — same shape, inverted
 * chrome — so a button sitting on a #0b0b0e movement does not have to be
 * special-cased at every call site.
 */
const buttonLinkVariants = cva(
  cn(
    'group/btn relative inline-flex items-center justify-center gap-2 rounded-btn border font-semibold leading-none whitespace-nowrap',
    'transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out outline-none select-none',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
  ),
  {
    variants: {
      variant: {
        /* `[color:var(--c-life-ink)]` rather than `text-life-ink`: tailwind-merge
           misclassifies the hyphenated token as a font-size and drops it when a
           size step like `text-note` is present. */
        primary:
          'border-transparent bg-life [color:var(--c-life-ink)] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_1px_2px_rgba(10,10,11,0.22),0_12px_28px_-14px_color-mix(in_srgb,var(--c-life)_95%,transparent)] hover:-translate-y-[1px] hover:brightness-110 active:translate-y-0 active:brightness-100 active:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_1px_2px_rgba(10,10,11,0.22)]',
        secondary:
          'border-line-strong bg-surface/70 text-ink shadow-xs backdrop-blur-sm hover:-translate-y-[1px] hover:border-ink/25 hover:bg-surface hover:shadow-card active:translate-y-0',
        onDeep:
          'border-white/15 bg-white/[0.06] text-on-deep backdrop-blur-sm hover:-translate-y-[1px] hover:border-white/30 hover:bg-white/[0.12] active:translate-y-0',
        light:
          'border-transparent bg-ink text-canvas shadow-card hover:-translate-y-[1px] hover:bg-ink/90 active:translate-y-0',
        ghost:
          'border-transparent bg-transparent px-0 text-link hover:text-accent-2',
      },
      size: {
        sm: 'px-[14px] py-[9px] text-caption',
        md: 'px-[20px] py-[12px] text-note',
        lg: 'px-[26px] py-[15px] text-read',
        none: 'p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

type ButtonLinkProps = ComponentProps<'a'> &
  VariantProps<typeof buttonLinkVariants>

export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={cn(buttonLinkVariants({ variant, size }), className)} {...props} />
  )
}
