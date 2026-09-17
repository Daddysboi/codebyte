import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

const buttonLinkVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg border-2 border-transparent text-[16px] font-semibold leading-5 transition-colors duration-200',
  {
    variants: {
      variant: {
        primary:
          'bg-brand-bright px-[14px] py-2 text-ink hover:bg-[#00c853]',
        small:
          'bg-brand-bright px-[14px] py-2 text-ink hover:bg-[#00c853] max-[650px]:px-3 max-[650px]:py-[6px] max-[650px]:text-[13px] max-[420px]:hidden',
        secondary:
          'border-ink bg-transparent px-[14px] py-2 text-ink hover:bg-ink hover:text-white',
        light:
          'mt-2 bg-white px-[14px] py-2 text-ink',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
)

type ButtonLinkProps = ComponentProps<'a'> & VariantProps<typeof buttonLinkVariants>

export function ButtonLink({ className, variant, ...props }: ButtonLinkProps) {
  return <a className={cn(buttonLinkVariants({ variant }), className)} {...props} />
}
