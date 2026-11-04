import type { Metadata } from 'next'
import { MarketingShell } from '@/components/layout/marketing-shell'
import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { postsByDate } from '@/lib/data/blog'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'That page does not exist. Here is where to go instead.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  const suggestions = [
    { label: 'EMR software', href: '/demo' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Security & NDPA', href: '/security' },
    { label: 'All guides', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <MarketingShell>
      <main className="container-page flex flex-1 flex-col justify-center py-24">
        <p className="mb-5 font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
          404
        </p>
        <h1 className="max-w-[680px] text-[clamp(34px,5vw,64px)] leading-[1.05] font-semibold tracking-[-0.04em] text-ink">
          That page isn&apos;t here.
        </h1>
        <p className="mt-6 max-w-[520px] text-[17px] leading-[1.6] text-muted">
          The link may be out of date. These are the pages people usually want.
        </p>

        <ul className="mt-10 flex flex-wrap gap-3">
          {suggestions.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex items-center gap-2 rounded-btn border border-line px-[18px] py-[11px] text-[15px] font-semibold text-ink transition-colors duration-200 hover:border-accent/60 hover:text-accent"
              >
                {item.label} <Arrow />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-14 border-t border-line pt-8">
          <p className="font-mono text-[11px] tracking-[0.22em] text-faint uppercase">
            Recent guides
          </p>
          <ul className="mt-4 space-y-2.5">
            {postsByDate.slice(0, 3).map((post) => (
              <li key={post.slug}>
                <a
                  href={`/blog/${post.slug}`}
                  className="text-[15px] text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  {post.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <ButtonLink href="/">Back to the home page</ButtonLink>
        </div>
      </main>
    </MarketingShell>
  )
}
