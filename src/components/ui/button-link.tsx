import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

const buttonLinkVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-btn border font-semibold leading-none transition-[background-color,border-color,color,opacity,transform] duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
  {
    variants: {
      variant: {
        primary:
          'border-transparent bg-accent text-accent-ink hover:opacity-90 active:translate-y-[1px]',
        secondary:
          'border-line-strong bg-transparent text-ink hover:border-ink hover:bg-surface-2 active:translate-y-[1px]',
        light:
          'border-transparent bg-surface text-ink hover:bg-surface-2 active:translate-y-[1px]',
        ghost:
          'border-transparent bg-transparent px-0 text-link hover:opacity-80',
      },
      size: {
        md: 'px-[18px] py-[11px] text-[15px]',
        sm: 'px-[14px] py-[8px] text-[14px]',
        lg: 'px-[24px] py-[14px] text-[16px]',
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
