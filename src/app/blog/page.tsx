import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { blogCategories, postsByDate } from '@/lib/data/blog'
import { MarketingShell } from '@/components/layout/marketing-shell'
import { ogImage } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'EMR guides for Nigerian healthcare teams',
  description:
    'Guides on EMR software, HMO and NHIA claims, HL7 FHIR interoperability, offline-first design and NDPA 2023 for Nigerian providers.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'EMR guides for Nigerian healthcare teams | CodeByte',
    description:
      'Guides on EMR software, HMO claims, FHIR interoperability and NDPA 2023 for Nigerian providers.',
    url: '/blog',
    type: 'website',
    images: [ogImage],
  },
}

const featured = postsByDate.find((post) => post.featured) ?? postsByDate[0]
const rest = postsByDate.filter((post) => post.slug !== featured.slug)

function Card({ post }: { post: (typeof postsByDate)[number] }) {
  return (
    <article className="group flex h-full flex-col rounded-card border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/25">
      <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
        <span className="text-accent">{post.category}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={post.date}>{post.readingMinutes} min read</time>
      </div>
      <h2 className="mt-4 text-[19px] leading-[1.25] font-semibold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-accent">
        <Link href={`/blog/${post.slug}`}>
          <span className="absolute inset-0" aria-hidden="true" />
          {post.title}
        </Link>
      </h2>
      <p className="mt-3 flex-1 text-[15px] leading-[1.6] text-muted">
        {post.description}
      </p>
    </article>
  )
}

export default function BlogPage() {
  return (
    <MarketingShell>
      <main>
        <PageHeader
          eyebrow="The CodeByte guide"
          title="EMR software, explained without the sales language."
          lede="Written for the people who actually have to choose and run this: medical directors, practice managers, IT leads and clinicians. No vendor comparisons we cannot substantiate, and no pricing hidden behind a form."
        />

        <section className="bg-canvas">
          <div className="container-page py-14 max-[900px]:py-10">
            <article className="relative grid grid-cols-[1fr_auto] items-center gap-10 rounded-card border border-accent/25 bg-surface p-8 max-[900px]:grid-cols-1">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                  Start here
                </p>
                <h2 className="mt-4 max-w-[620px] text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
                  <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
                </h2>
                <p className="mt-4 max-w-[600px] text-[15px] leading-[1.65] text-muted">
                  {featured.description}
                </p>
                <p className="mt-5 font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
                  {featured.readingMinutes} min read · {featured.category}
                </p>
              </div>
              <Link
                href={`/blog/${featured.slug}`}
                className="shrink-0 rounded-btn border border-transparent bg-life px-[28px] py-[15px] text-[16px] font-semibold text-[#000000] transition-[filter] duration-200 hover:brightness-95"
              >
                Read
              </Link>
            </article>
          </div>
        </section>

        <section className="section-y bg-canvas">
          <div className="container-page">
            <h2 className="font-mono text-[11px] tracking-[0.22em] text-faint uppercase">
              All guides
            </h2>
            <div className="mt-8 grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
              {rest.map((post) => (
                <div key={post.slug} className="relative">
                  <Card post={post} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface-2/30">
          <div className="container-page py-14">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
              Browse by topic
            </h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {blogCategories.map((category) => (
                <li
                  key={category}
                  className="rounded-btn border border-line px-4 py-2 text-[14px] text-muted"
                >
                  {category}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </MarketingShell>
  )
}
