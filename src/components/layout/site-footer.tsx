import { Fragment } from 'react'

import { ButtonLink } from '@/components/ui/button-link'
import { footerColumns, footerLegal, footerSocials } from '@/lib/data/content'
import { type Direction, directionMeta } from '@/lib/design/directions'
import { cn } from '@/lib/utils'

const socialSymbols: Record<string, string> = {
  LinkedIn: 'in',
  GitHub: 'gh',
  X: 'x',
}

export function SiteFooter({ direction }: { direction: Direction }) {
  const meta = directionMeta(direction)
  const stage = direction === 'editorial' || direction === 'kinetic'

  return (
    <footer
      className={cn(
        'relative overflow-hidden text-on-deep',
        stage ? 'bg-stage' : 'bg-deep',
      )}
    >
      <div
        className={cn(
          'pointer-events-none absolute -top-24 -left-32 h-[320px] w-[320px] rounded-full blur-[90px]',
          stage ? 'bg-grad-1 opacity-[0.18]' : 'bg-accent opacity-[0.1]',
        )}
      />
      <div
        className={cn(
          'pointer-events-none absolute -right-24 bottom-10 h-[280px] w-[280px] rounded-full blur-[90px]',
          stage ? 'bg-grad-2 opacity-[0.16]' : 'bg-accent-2 opacity-[0.08]',
        )}
      />

      <div className="relative z-[1] container-page pt-[88px] pb-8 max-[650px]:pt-14">
        <div className="grid grid-cols-[1.05fr_1.35fr] gap-[80px] max-[900px]:grid-cols-1 max-[900px]:gap-12">
          <div>
            <p
              className={cn(
                'mb-4 font-mono text-[11px] tracking-[0.2em] uppercase',
                stage ? 'text-grad-1' : 'text-accent-on-deep',
              )}
            >
              CodeByte
            </p>
            <h2
              className={cn(
                'mb-7 max-w-[420px] text-[clamp(34px,3.4vw,50px)] leading-[1.08] text-on-deep',
                meta.headingClass,
              )}
            >
              Software that carries the work.
            </h2>
            <p className="mb-8 max-w-[420px] text-[15px] leading-[1.6] text-on-deep-muted">
              Clinical and education platforms, engineered for the teams that
              can&apos;t afford to guess.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#contact">Start a project</ButtonLink>
              <ButtonLink
                href="#work"
                variant="secondary"
                className="border-on-deep/25 text-on-deep hover:border-on-deep hover:bg-on-deep/10"
              >
                View our work
              </ButtonLink>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-9 max-[650px]:grid-cols-2 max-[650px]:gap-7">
            {footerColumns.map((column, columnIndex) => (
              <div key={columnIndex}>
                {column.map((group) => (
                  <Fragment key={group.heading}>
                    <h3 className="mb-[16px] font-mono text-[11px] tracking-[0.14em] text-on-deep-muted uppercase [&:not(:first-child)]:mt-[38px]">
                      {group.heading}
                    </h3>
                    {group.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="mb-[13px] block max-w-[190px] text-[14px] text-on-deep/80 transition-colors hover:text-accent"
                      >
                        {link.label}
                      </a>
                    ))}
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mt-16 mb-10 overflow-hidden select-none max-[650px]:mt-12"
        >
          <span
            className={cn(
              'block text-[clamp(64px,15vw,220px)] leading-[0.8] font-bold tracking-[-0.06em] whitespace-nowrap',
              stage
                ? 'animate-pan bg-[linear-gradient(100deg,var(--c-grad-1),var(--c-grad-2),var(--c-grad-3))] bg-clip-text text-transparent opacity-90 [background-size:220%_220%]'
                : 'text-on-deep/[0.07]',
            )}
          >
            codebyte
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-on-deep/10 pt-6 text-[12.5px] text-on-deep-muted">
          <span>© 2026 CodeByte. All rights reserved.</span>
          <span className="flex flex-wrap gap-5">
            {footerLegal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-on-deep"
              >
                {link.label}
              </a>
            ))}
          </span>
          <span className="flex gap-3">
            {footerSocials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="grid h-8 w-8 place-items-center rounded-full border border-on-deep/15 font-mono text-[11px] uppercase transition-colors hover:border-accent hover:text-accent"
              >
                {socialSymbols[social.label]}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  )
}
