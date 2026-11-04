import { cn } from '@/lib/utils'

/**
 * Shared treatment for every photograph on the site.
 *
 * The seven source images are obviously different shoots — mismatched colour
 * temperature, lighting and grain. Side by side that reads as stock, which is
 * what makes a clinical product look decorative. One shared treatment is what
 * makes them read as one commissioned set.
 *
 * The treatment is neutral monochrome rather than a duotone. A brand-tinted
 * duotone was tried first and pulled: on a healthcare site an amber cast over
 * clinical photography reads as a filter rather than as art direction, and it
 * costs the credibility the page is trying to build. Grayscale removes the
 * colour-temperature mismatch — the actual problem — without inventing a hue,
 * so the palette stays where it belongs: on the eyebrows, links and CTAs.
 *
 * `tone="natural"` leaves a photograph in its own colour and only darkens it,
 * used where people are the subject and documentary realism is the point.
 */
export function PhotoFrame({
  src,
  alt,
  width,
  height,
  tone = 'mono',
  position = 'object-center',
  veil,
  className,
  imgClassName,
  priority,
}: {
  src: string
  alt: string
  width: number
  height: number
  tone?: 'mono' | 'soft' | 'natural'
  position?: string
  veil?: string
  className?: string
  imgClassName?: string
  priority?: boolean
}) {
  const veilDefault =
    tone === 'natural' ? 'bg-canvas/35' : tone === 'soft' ? 'bg-canvas/45' : 'bg-canvas/40'

  return (
    <div className={cn('relative isolate overflow-hidden bg-deep', className)}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className={cn(
          'absolute inset-0 h-full w-full object-cover',
          tone === 'natural'
            ? 'saturate-[0.92] contrast-[1.04]'
            : tone === 'soft'
              ? 'grayscale-[0.6] contrast-[1.06]'
              : 'grayscale contrast-[1.06]',
          position,
          imgClassName,
        )}
      />
      <div aria-hidden="true" className={cn('absolute inset-0', veil ?? veilDefault)} />
    </div>
  )
}