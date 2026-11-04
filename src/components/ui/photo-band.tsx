import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ScrimLayout = 'side' | 'full'

interface PhotoBandProps {
  /** Anchor id, when the section is a link target. */
  id?: string
  src: string
  /** Describes the photograph for a reader who cannot see it. Never empty. */
  alt: string
  width: number
  height: number
  /**
   * `side` darkens from the left, for copy that hugs the leading edge.
   * `full` darkens top to bottom, for copy and columns that span the
   * container — a left-weighted gradient there leaves the trailing columns
   * sitting on bare photograph.
   */
  scrim: ScrimLayout
  /**
   * `strong` is the default band look. `soft` lifts the same scrims so the
   * photograph keeps more of its own colour and contrast — used where the
   * image is the subject rather than the container.
   */
  weight?: 'strong' | 'soft'
  children: ReactNode
  className?: string
}

/**
 * A full-bleed photograph with the section's copy on top of it.
 *
 * Four sections are built this way, and they were four copies of the same
 * twenty lines of absolute positioning and inline gradient. They drifted: two
 * had different min-heights, and one had a scrim weighted for a layout it no
 * longer had. A band is a look, and a look that is copy-pasted stops being one.
 *
 * Brightness and saturation are deliberately *not* dialled down. An earlier
 * version ran `brightness(0.72)` under a 0.9 scrim, which is roughly 15% of the
 * original luminance — the photograph stopped being a photograph and became
 * murk. The scrim alone does the darkening, and it is weighted so the copy end
 * is darkest.
 */
export function PhotoBand({
  id,
  src,
  alt,
  width,
  height,
  scrim,
  weight = 'strong',
  children,
  className,
}: PhotoBandProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative isolate overflow-hidden bg-deep min-h-[600px] max-[900px]:min-h-[640px] min-[900px]:min-h-[760px]',
        className,
      )}
    >
      <div className="absolute inset-0 -z-10 bg-deep">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
          style={{ filter: 'brightness(0.98) contrast(1.02) saturate(1.25)' }}
        />
        {scrim === 'side' ? (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden min-[900px]:block"
              style={{
                background:
                  weight === 'soft'
                    ? 'linear-gradient(to right, rgba(13,13,13,0.9) 0%, rgba(13,13,13,0.78) 40%, rgba(13,13,13,0.2) 100%)'
                    : 'linear-gradient(to right, rgba(13,13,13,0.94) 0%, rgba(13,13,13,0.86) 42%, rgba(13,13,13,0.3) 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 min-[900px]:hidden"
              style={{
                background:
                  weight === 'soft'
                    ? 'linear-gradient(to top, rgba(13,13,13,0.95) 22%, rgba(13,13,13,0.7) 55%, rgba(13,13,13,0.42) 100%)'
                    : 'linear-gradient(to top, rgba(13,13,13,0.97) 22%, rgba(13,13,13,0.78) 55%, rgba(13,13,13,0.5) 100%)',
              }}
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                weight === 'soft'
                  ? 'linear-gradient(to bottom, rgba(13,13,13,0.9) 0%, rgba(13,13,13,0.8) 45%, rgba(13,13,13,0.58) 100%)'
                  : 'linear-gradient(to bottom, rgba(13,13,13,0.93) 0%, rgba(13,13,13,0.88) 45%, rgba(13,13,13,0.78) 100%)',
            }}
          />
        )}
      </div>

      <div className="container-page section-y">{children}</div>
    </section>
  )
}
