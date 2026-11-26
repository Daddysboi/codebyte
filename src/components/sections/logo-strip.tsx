'use client'

import Image from 'next/image'

/**
 * Static trusted-by strip.
 */
export function LogoStrip() {
  return (
    <section className="relative bg-white py-6">
      <div className="container-page flex flex-col items-center gap-4">
        <p className="font-mono text-tag font-medium uppercase tracking-[0.2em] text-faint">
          Trusted by
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-14">
          <div className="flex items-center gap-3">
            <Image
              src="/southward-logo.png"
              alt="Southward Hospital"
              width={160}
              height={48}
              className="h-6 w-auto object-contain sm:h-7"
              priority={false}
            />
            <span className="text-base font-medium tracking-tight text-ink/90 sm:text-lg">Southward Hospital</span>
          </div>
          <div className="flex items-center gap-3">
            <Image
              src="/dace-logo.svg"
              alt="D-Ace Medical Academy logo"
              width={160}
              height={48}
              className="h-8 w-auto object-contain sm:h-9"
              priority={false}
            />
            <span className="text-base font-medium tracking-tight text-ink/90 sm:text-lg">
              D-Ace Medical Academy
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
