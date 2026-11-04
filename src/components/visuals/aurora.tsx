import { cn } from '@/lib/utils'

/**
 * Ambient light behind a section. Two or three soft radial blobs that drift
 * very slowly, plus a hairline engineering grid that fades out at the edges.
 *
 * This is the single element doing the most to separate "flat fill" from
 * "designed": a light page gets a warm amber wash that lifts the paper, a dark
 * chapter gets an amber glow that reads as the product emitting light. Kept
 * decorative and transform-only so it costs nothing on the main thread.
 */
export function Aurora({
  tone = 'paper',
  className,
}: {
  tone?: 'paper' | 'deep' | 'amber'
  className?: string
}) {
  if (tone === 'deep') {
    return (
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
      >
        <div
          className="absolute -top-[28%] right-[-8%] h-[760px] w-[760px] animate-drift-slow rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, color-mix(in srgb, var(--c-amber) 30%, transparent), color-mix(in srgb, var(--c-amber) 6%, transparent) 55%, transparent)',
          }}
        />
        <div
          className="absolute bottom-[-32%] left-[-10%] h-[680px] w-[680px] animate-drift rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, color-mix(in srgb, var(--c-accent-2) 22%, transparent), color-mix(in srgb, var(--c-accent-2) 4%, transparent) 55%, transparent)',
          }}
        />
      </div>
    )
  }

  if (tone === 'amber') {
    return (
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
      >
        <div
          className="absolute top-[-20%] left-1/2 h-[720px] w-[1100px] -translate-x-1/2 animate-drift-slow rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, color-mix(in srgb, var(--c-amber) 22%, transparent), color-mix(in srgb, var(--c-amber) 4%, transparent) 60%, transparent)',
          }}
        />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
    >
      <div
        className="absolute -top-[24%] right-[-6%] h-[680px] w-[680px] animate-drift-slow rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in srgb, var(--c-amber) 22%, transparent), color-mix(in srgb, var(--c-amber) 3%, transparent) 58%, transparent)',
        }}
      />
      <div
        className="absolute top-[36%] left-[-14%] h-[520px] w-[520px] animate-drift rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in srgb, var(--c-accent-2) 15%, transparent), color-mix(in srgb, var(--c-accent-2) 2%, transparent) 58%, transparent)',
        }}
      />
    </div>
  )
}

/**
 * A mesh gradient: several large, soft radial fields of the identity hues laid
 * over one another, lit by a single bright focus, so the hero reads as a lit
 * surface rather than a flat fill. All colour comes from the theme tokens, so
 * it re-tints with the palette. The focus sits off the reading column so the
 * headline keeps its contrast.
 */
export function Mesh({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
    >
      <div
        className="absolute -inset-[25%]"
        style={{
          backgroundImage: [
            'radial-gradient(44% 48% at 14% 10%, color-mix(in srgb, var(--c-amber) 62%, transparent) 0%, transparent 62%)',
            'radial-gradient(48% 54% at 84% 20%, color-mix(in srgb, var(--c-amber) 40%, transparent) 0%, transparent 64%)',
            'radial-gradient(60% 62% at 76% 84%, color-mix(in srgb, var(--c-accent) 32%, transparent) 0%, transparent 66%)',
            'radial-gradient(42% 46% at 24% 90%, color-mix(in srgb, var(--c-accent-3) 26%, transparent) 0%, transparent 62%)',
            'radial-gradient(34% 38% at 58% 34%, color-mix(in srgb, var(--c-accent-2) 15%, transparent) 0%, transparent 60%)',
          ].join(','),
          filter: 'saturate(112%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(32% 38% at 74% 60%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
        }}
      />
      <Grain />
    </div>
  )
}

/**
 * Hairline grid, faded to the edges with a mask. `dark` swaps the line colour
 * for the near-black chapters.
 */
export function Grid({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 hairline-grid',
        '[mask-image:radial-gradient(120%_90%_at_50%_0%,#000_20%,transparent_78%)]',
        className,
      )}
      style={
        { '--grid-line': dark ? 'rgba(255,255,255,0.05)' : 'rgba(10,10,11,0.045)' } as React.CSSProperties
      }
    />
  )
}

/**
 * Film grain overlay. Sits above the background wash, below content.
 */
export function Grain({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 grain opacity-[0.05] mix-blend-multiply',
        className,
      )}
    />
  )
}
