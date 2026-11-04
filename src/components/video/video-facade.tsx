'use client'

import Image from 'next/image'
import { useState } from 'react'

import { cn } from '@/lib/utils'

type VideoFacadeProps = {
  videoId: string
  title: string
  poster: string
  duration?: string
  start?: number
  end?: number
  className?: string
}

/**
 * YouTube is not contacted until the visitor presses play. The poster is a
 * local asset, so the section is still a single image request on a slow
 * connection and the player script stays off the page until it is wanted.
 */
export function VideoFacade({
  videoId,
  title,
  poster,
  duration,
  start,
  end,
  className,
}: VideoFacadeProps) {
  const [playing, setPlaying] = useState(false)

  const params = new URLSearchParams({
    autoplay: '1',
    rel: '0',
    playsinline: '1',
  })
  if (start !== undefined) params.set('start', String(start))
  if (end !== undefined) params.set('end', String(end))

  return (
    <div
      className={cn(
        'relative aspect-video overflow-hidden rounded-xl border border-line bg-deep shadow-card',
        className,
      )}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 flex h-full w-full items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-accent"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(max-width: 900px) 100vw, 900px"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/20"
          />
          <span
            aria-hidden="true"
            className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full bg-surface text-ink shadow-lift transition-transform duration-300 group-hover:scale-105 max-[650px]:h-16 max-[650px]:w-16"
          >
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          {duration ? (
            <span className="absolute right-4 bottom-4 rounded-full bg-ink/80 px-3 py-1 font-mono text-data text-on-deep">
              {duration}
            </span>
          ) : null}
        </button>
      )}
    </div>
  )
}
