import type { MetadataRoute } from 'next';
import { HOME_URL } from '@/lib/hosts';
import { GUIDES } from '@/lib/guides';

/* sitemap.xml: the landing page and every guide page, all on stemgrid.in. */
const SITE = HOME_URL || 'https://stemgrid.in';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: 'weekly', priority: 1 },
    ...GUIDES.map(g => ({ url: `${SITE}${g.path}`, lastModified: g.updated, changeFrequency: 'monthly' as const, priority: g.priority })),
  ];
}
