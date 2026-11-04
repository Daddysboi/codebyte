import type { MetadataRoute } from 'next'
import { posts } from '@/lib/data/blog'
import { solutions } from '@/lib/data/solutions'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.codebyte.ng'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes = [
    { path: '/', priority: 1 },
    { path: '/demo', priority: 0.7 },
    { path: '/watch', priority: 0.8 },
    { path: '/why-codebyte', priority: 0.85 },
    { path: '/solutions', priority: 0.85 },
    { path: '/pricing', priority: 0.9 },
    { path: '/about', priority: 0.6 },
    { path: '/security', priority: 0.8 },
    { path: '/contact', priority: 0.7 },
    { path: '/blog', priority: 0.8 },
  ].map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: route.priority,
  }))

  const solutionRoutes = solutions.map((solution) => ({
    url: `${siteUrl}/solutions/${solution.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const postRoutes = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...solutionRoutes, ...postRoutes]
}
