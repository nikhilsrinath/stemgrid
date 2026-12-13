import fs from 'node:fs';
import path from 'node:path';
import type { MetadataRoute } from 'next';
import { SITE_URL as SITE } from '@/lib/hosts';

/* sitemap.xml, built from the files that are really there, so a new page needs no list kept by hand:
   - the public pages of the site: the landing and the legal pages
   - every guide page in public/guides (<slug>.html is /guides/<slug>, index.html is /guides), dated by the
     page's own "dateModified" (its structured data); a page marked noindex is left out
   - every lesson in content/learn (<file>.mdx or .md, front matter `slug` and `updated`), at /guides/<slug>,
     ready for the /guides lessons as they are written; `draft: true` leaves one out
   Every address is on the site's one public host (SITE_URL). */
const ROOT = process.cwd();
type Entry = MetadataRoute.Sitemap[number];

function guidePages(): Entry[] {
  const dir = path.join(ROOT, 'public/guides');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => /^[a-z0-9-]+\.html$/.test(f)).flatMap(f => {
    const html = fs.readFileSync(path.join(dir, f), 'utf8');
    if (/<meta name="robots" content="[^"]*noindex/i.test(html)) return [];
    const slug = f.replace(/\.html$/, '');
    const updated = html.match(/"dateModified":\s*"(\d{4}-\d{2}-\d{2})/)?.[1];
    return [{
      url: `${SITE}/guides${slug === 'index' ? '' : `/${slug}`}`,
      lastModified: updated,
      changeFrequency: 'monthly',
      priority: slug === 'index' ? 0.8 : 0.7,
    } satisfies Entry];
  });
}

/** the front matter fields the sitemap needs, read without a YAML parser (plain `key: value` lines) */
function frontMatter(text: string) {
  const block = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const field = (k: string) => block.match(new RegExp(`^${k}:\\s*["']?([^"'\\r\\n]+?)["']?\\s*$`, 'm'))?.[1];
  return { slug: field('slug'), updated: field('updated'), draft: field('draft') === 'true' };
}

function lessons(): Entry[] {
  const dir = path.join(ROOT, 'content/learn');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => /\.mdx?$/.test(f)).flatMap(f => {
    const fm = frontMatter(fs.readFileSync(path.join(dir, f), 'utf8'));
    const slug = fm.slug ?? f.replace(/\.mdx?$/, '');
    if (fm.draft || !/^[a-z0-9-]+$/.test(slug)) return [];
    return [{ url: `${SITE}/guides/${slug}`, lastModified: fm.updated, changeFrequency: 'monthly', priority: 0.7 } satisfies Entry];
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  const all: Entry[] = [
    { url: `${SITE}/`, changeFrequency: 'weekly', priority: 1 },
    ...guidePages(),
    ...lessons(),
    { url: `${SITE}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE}/terms`, changeFrequency: 'yearly', priority: 0.2 },
  ];
  // one entry per address (a lesson that also has an HTML page is listed once)
  return [...new Map(all.map(e => [e.url, e])).values()];
}
