import { footerColumns, footerLegal } from '@/lib/data/content'
import { contactPhone, contactEmail } from '@/lib/data/contact'
import { Grain } from '@/components/visuals/aurora'

export function SiteFooter() {
  return (
    <footer
      data-chapter="dark"
      className="relative isolate overflow-hidden bg-white text-ink"
    >
      {/* Background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: 'url(/alexandra_koch-flag-7063988_1920.jpg)',
        }}
      />
      <Grain className="mix-blend-overlay opacity-[0.06]" />

      <div className="relative z-[1] container-page pt-[96px] pb-8 max-[650px]:pt-16">
        <div className="grid grid-cols-[1.1fr_1.9fr] gap-[80px] max-[900px]:grid-cols-1 max-[900px]:gap-14">
          <div>
            <p className="mb-4 font-mono text-label text-muted uppercase">
              CodeByte
            </p>
            <h2 className="mb-6 max-w-[440px] text-subtitle leading-snug font-semibold text-balance text-ink">
              Hospital software that survives the outage.
            </h2>
            <p className="mb-8 max-w-[420px] text-note text-muted">
              Encounter-centric EMR software, claims interoperability and hospital
              management systems, engineered for Nigerian providers.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-x-8 gap-y-10 max-[1000px]:grid-cols-2 max-[560px]:grid-cols-1">
            {footerColumns.flatMap((column, columnIndex) =>
              column.map((group) => (
                <div key={`${columnIndex}-${group.heading}`}>
                  <h3 className="mb-5 font-mono text-label text-muted uppercase">
                    {group.heading}
                  </h3>
                  <ul className="space-y-[11px]">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        {link.href ? (
                          <a
                            href={link.href}
                            className="inline-block text-caption text-ink underline decoration-transparent underline-offset-[3px] transition-colors duration-200 hover:text-ink hover:decoration-ink/40"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <span className="inline-flex items-baseline gap-2 text-caption text-ink/30">
                            {link.label}
                            {link.comingSoon && (
                              <span className="font-mono text-tag text-ink/25">
                                Coming soon
                              </span>
                            )}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )),
            )}
          </div>
        </div>

        {/* Watermark — the one expressive moment in the footer. */}
        <div
          aria-hidden="true"
          className="relative mt-16 mb-10 overflow-hidden pb-9 select-none max-[650px]:mt-12"
        >
          <span className="block text-watermark font-bold whitespace-nowrap text-ink/[0.15]">
            codebyte
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line-on-deep pt-6 text-data text-muted">
          <span>© 2026 CodeByte. All rights reserved.</span>
          <span className="flex items-center gap-4">
            <a href={contactPhone.href} className="transition-colors duration-200 hover:text-ink">
              {contactPhone.value}
            </a>
            <span className="text-ink/30">|</span>
            <a href={contactEmail.href} className="transition-colors duration-200 hover:text-ink">
              {contactEmail.value}
            </a>
          </span>
          <span className="flex flex-wrap gap-5">
            {footerLegal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors duration-200 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  )
}
