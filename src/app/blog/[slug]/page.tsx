import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/ui/page-header'
import { posts, postsByDate, type Block, type InlineLink } from '@/lib/data/blog'
import { MarketingShell } from '@/components/layout/marketing-shell'
import { ogImage } from '@/lib/seo'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.codebyte.ng'

/**
 * Wraps each link phrase in a real anchor, matched verbatim. Every remaining
 * string is pushed as plain text, so no article copy can inject markup.
 */
function withInlineLinks(
  text: string,
  links: InlineLink[] | undefined,
  keyPrefix: string,
) {
  if (!links?.length) return text

  const parts: { text: string; link?: InlineLink }[] = [{ text }]
  for (const link of links) {
    const next: { text: string; link?: InlineLink }[] = []
    for (const part of parts) {
      if (part.link) {
        next.push(part)
        continue
      }
      const index = part.text.indexOf(link.phrase)
      if (index === -1) {
        next.push(part)
        continue
      }
      if (index > 0) next.push({ text: part.text.slice(0, index) })
      next.push({ text: link.phrase, link })
      if (index + link.phrase.length < part.text.length) {
        next.push({ text: part.text.slice(index + link.phrase.length) })
      }
    }
    parts.length = 0
    parts.push(...next)
  }

  return parts.map((part, index) =>
    part.link ? (
      <Link
        key={`${keyPrefix}-${index}`}
        href={part.link.href}
        className="text-ink underline decoration-accent/45 underline-offset-[3px] transition-colors hover:decoration-accent"
      >
        {part.text}
      </Link>
    ) : (
      <span key={`${keyPrefix}-${index}`}>{part.text}</span>
    ),
  )
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((entry) => entry.slug === slug)
  if (!post) return {}

  return {
    title: post.seoTitle ?? post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      url: `/blog/${post.slug}`,
      title: post.seoTitle ?? post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle ?? post.title,
      description: post.description,
    },
  }
}

function renderBlock(block: Block, index: number) {
  switch (block.type) {
    case 'h2':
      return (
        <h2
          key={index}
          className="mt-12 text-[clamp(24px,2.4vw,32px)] leading-[1.12] font-semibold tracking-[-0.03em] text-ink"
        >
          {block.text}
        </h2>
      )
    case 'h3':
      return (
        <h3
          key={index}
          className="mt-8 text-[20px] leading-tight font-semibold tracking-[-0.02em] text-ink"
        >
          {block.text}
        </h3>
      )
    case 'p':
      return (
        <p key={index} className="mt-5 text-[17px] leading-[1.7] text-muted">
          {withInlineLinks(block.text, block.links, `p${index}`)}
        </p>
      )
    case 'ul':
      return (
        <ul key={index} className="mt-5 space-y-2.5">
          {block.items.map((item, itemIndex) => (
            <li key={item} className="flex gap-3 text-[17px] leading-[1.65] text-muted">
              <span aria-hidden="true" className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>{withInlineLinks(item, block.links, `li${index}-${itemIndex}`)}</span>
            </li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol key={index} className="mt-5 space-y-2.5">
          {block.items.map((item, itemIndex) => (
            <li key={item} className="flex gap-3 text-[17px] leading-[1.65] text-muted">
              <span className="mt-0.5 shrink-0 font-mono text-[13px] text-accent">
                {String(itemIndex + 1).padStart(2, '0')}
              </span>
              <span>{withInlineLinks(item, block.links, `ol${index}-${itemIndex}`)}</span>
            </li>
          ))}
        </ol>
      )
    case 'quote':
      return (
        <figure key={index} className="mt-8 border-l-2 border-accent pl-5">
          <blockquote className="text-[19px] leading-[1.5] font-medium tracking-[-0.01em] text-ink">
            {block.text}
          </blockquote>
          {block.cite && (
            <figcaption className="mt-2 text-[14px] text-faint">
              {block.cite}
            </figcaption>
          )}
        </figure>
      )
    case 'callout':
      return (
        <aside key={index} className="mt-8 rounded-card border border-accent/25 bg-surface p-6">
          <p className="text-[14px] font-semibold text-accent">{block.title}</p>
          <p className="mt-2 text-[16px] leading-[1.65] text-muted">
            {withInlineLinks(block.text, block.links, `callout${index}`)}
          </p>
        </aside>
      )
    case 'table':
      return (
        <div key={index} className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            {block.caption && (
              <caption className="mb-3 text-left text-[14px] text-faint">
                {block.caption}
              </caption>
            )}
            <thead>
              <tr className="border-b border-line">
                {block.head.map((cell) => (
                  <th
                    key={cell}
                    scope="col"
                    className="py-3 pr-4 text-[13px] font-semibold tracking-[0.06em] text-ink uppercase"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-line/60">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="py-3 pr-4 align-top text-[15px] leading-[1.55] text-muted"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = posts.find((entry) => entry.slug === slug)
  if (!post) notFound()

  const more = postsByDate.filter((entry) => entry.slug !== post.slug).slice(0, 3)

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      inLanguage: 'en-NG',
      mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
      author: { '@type': 'Organization', name: post.author },
      publisher: { '@type': 'Organization', name: 'CodeByte', url: siteUrl },
      keywords: post.tags.join(', '),
      articleSection: post.category,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: `${siteUrl}/blog/${post.slug}`,
        },
      ],
    },
  ]

  return (
    <MarketingShell>
      <main>
        {schema.map((entry) => (
          <script
            key={entry['@type']}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
          />
        ))}

        <PageHeader
          eyebrow={post.category}
          title={post.title}
          lede={post.description}
        />

        <article className="bg-canvas">
          <div className="container-page">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line py-5 font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-NG', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>{post.author}</span>
              {post.updated && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Updated {post.updated}</span>
                </>
              )}
            </div>

            <div className="max-w-[720px] pb-16">
              {post.body.map(renderBlock)}
            </div>
          </div>
        </article>

        <section className="bg-surface-2/30">
          <div className="container-page py-14">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
              Keep reading
            </h2>
            <div className="mt-6 grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
              {more.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/blog/${entry.slug}`}
                  className="group rounded-card border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/25"
                >
                  <p className="font-mono text-[11px] tracking-[0.12em] text-accent uppercase">
                    {entry.category}
                  </p>
                  <p className="mt-3 text-[16px] leading-[1.35] font-semibold tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-accent">
                    {entry.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  )
}
