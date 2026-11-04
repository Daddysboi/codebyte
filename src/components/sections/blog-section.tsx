import Link from 'next/link'
import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { postsByDate } from '@/lib/data/blog'

/**
 * The guide. A plain ruled list, not cards, and on paper rather than the last of
 * three full-bleed photograph bands. Three dark photographs would have stopped
 * being a rhythm; the guides are a reading section, so they are set as one.
 */
export function BlogSection() {
  const posts = postsByDate.slice(0, 3)

  return (
    <section id="blog" className="section-y">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-5 font-mono text-label text-accent uppercase">
              The guide
            </p>
            <h2 className="max-w-[560px] text-section font-semibold text-balance text-ink">
              Read this before you buy anything.
            </h2>
          </div>
          <p className="max-w-[340px] text-lead text-muted">
            Useful whether or not you work with us.
          </p>
        </div>

        <ul className="mt-12 border-t border-line">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-line">
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-wrap items-baseline gap-x-5 gap-y-2 py-7 transition-colors duration-300"
              >
                <span className="font-mono text-label text-accent uppercase">
                  {post.category}
                </span>
                <span className="font-mono text-label text-faint uppercase">
                  {post.readingMinutes} min
                </span>
                <span className="ml-auto hidden shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:block">
                  <Arrow />
                </span>
                <h3 className="w-full text-subtitle leading-[1.2] font-semibold text-ink transition-colors duration-300 group-hover:text-accent max-[650px]:text-heading">
                  {post.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <ButtonLink href="/blog" variant="secondary">
            All guides <Arrow />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
