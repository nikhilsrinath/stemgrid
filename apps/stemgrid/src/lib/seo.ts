import { LINKS } from '@/lib/links';

/* The site's name, default title and description for search results and link previews (the root layout's metadata,
   and the home page's own Open Graph), plus StemGrid's social profiles for structured data. */
export const SITE_TITLE = 'StemGrid | Learn Electronics the Fun and Easy Way';
export const SITE_DESCRIPTION = 'Learn electronics with short, animated lessons and Max the robot. Light up LEDs, build real circuits and keep your streak going. No kit or experience needed. Free to start.';

/** StemGrid's own profiles (the footer's env vars, see links.ts): the Organization's `sameAs`. Blank ones are left out. */
export const SOCIAL_PROFILES = [LINKS.x, LINKS.linkedin, LINKS.instagram, LINKS.youtube, LINKS.facebook].filter(u => /^https:\/\//.test(u));

/* Search-result friendly titles and descriptions. Google shows about 60 characters of a title and 155 to 160 of a
   description, then cuts the rest with "…". */
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;
const SUFFIX = ' | StemGrid';

/** The page title: the first candidate that fits in 60 characters with " | StemGrid", else the shortest on its own.
    Absolute, so the root layout's template doesn't add the suffix a second time. */
export function pageTitle(...candidates: string[]): { absolute: string } {
  for (const t of candidates) if ((t + SUFFIX).length <= TITLE_MAX) return { absolute: t + SUFFIX };
  const shortest = [...candidates].sort((a, b) => a.length - b.length)[0];
  return { absolute: shortest };
}

/** A meta description of at most 160 characters: cut at the last full sentence that fits (if that keeps 100 or more),
    else at the last whole word, with "…". */
export function metaDescription(text: string): string {
  const s = text.replace(/\s+/g, ' ').trim();
  if (s.length <= DESCRIPTION_MAX) return s;
  const head = s.slice(0, DESCRIPTION_MAX);
  const end = Math.max(head.lastIndexOf('. '), head.endsWith('.') ? head.length - 1 : -1);
  if (end >= 100) return s.slice(0, end + 1);
  const cut = s.slice(0, DESCRIPTION_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:-]+$/, '')}…`;
}

/** The site's share picture (src/app/opengraph-image.jpg), for pages without a picture of their own. */
export const defaultShareImage = { url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Max the robot in sunglasses points at the words: Learn Electronics in the most Fun and Easiest way! StemGrid, stemgrid.in' };

/** openGraph + twitter for a page, so a share never falls back to the home page's text. */
export function shareMeta(url: string, title: string, description: string, image = defaultShareImage) {
  return {
    openGraph: { type: 'website' as const, siteName: 'StemGrid', locale: 'en_IN', url, title, description, images: [image] },
    twitter: { card: 'summary_large_image' as const, title, description, images: [image.url] },
  };
}
