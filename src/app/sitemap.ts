import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';

// next.config has trailingSlash: true, so every <loc> must end with "/"
// (otherwise each sitemap URL 308-redirects).
//
// Static pages carry a fixed lastModified: the date the page's own content last
// changed. Update it in the same PR as the content. Never use new Date() here:
// it changes on every deploy, so crawlers learn to ignore it.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://riseridge.io';
  const posts = getAllPosts();

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  // The blog index changes when a post is published or updated.
  const blogLastModified = posts.length
    ? new Date(
        Math.max(...posts.map((p) => new Date(p.updated ?? p.date).getTime())),
      )
    : undefined;

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/features/`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/rank-on-ai/`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ai-seo-agency/`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shopify-seo/`,
      lastModified: new Date('2026-11-12'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/local-seo/`,
      lastModified: new Date('2026-11-05'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/seo-checker/`,
      lastModified: new Date('2026-11-24'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/case-studies/`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/`,
      lastModified: blogLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about/`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy/`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms/`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...blogEntries,
  ];
}
