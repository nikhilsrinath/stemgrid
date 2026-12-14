import type { MetadataRoute } from 'next';
import { liveGuides } from '@/content/guides';
import { absoluteUrl, siteConfig } from '@/lib/site';

/* sitemap.xml, built from the lesson files (src/content/guides), so a new lesson needs no list kept by hand. Fixed
   dates (never `new Date()`): the site's own pages use siteConfig.contentUpdatedAt, a lesson its dateModified.
   A scheduled lesson joins at 00:00 IST on its datePublished: this regenerates at most once a minute. */
export const revalidate = 60;

export default function sitemap(): MetadataRoute.Sitemap {
  const guides = liveGuides();
  const lastModified = siteConfig.contentUpdatedAt;
  return [
    { url: absoluteUrl('/'), lastModified, changeFrequency: 'weekly', priority: 1 },
    {
      url: absoluteUrl('/guides'),
      lastModified: [lastModified, ...guides.map((g) => g.dateModified)].sort().at(-1),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    ...guides.map((g) => ({
      url: absoluteUrl(`/guides/${g.slug}`),
      lastModified: g.dateModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      images: [absoluteUrl(g.image.src)],
    })),
    { url: absoluteUrl('/privacy'), lastModified, changeFrequency: 'yearly', priority: 0.2 },
    { url: absoluteUrl('/terms'), lastModified, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
