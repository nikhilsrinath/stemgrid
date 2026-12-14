/* The site's facts in one place, for metadata, structured data, the sitemap and the llms files. Only what StemGrid
   really is: no address, phone, prices or numbers we can't stand behind. The public address is SITE_URL (hosts.ts). */
import { SITE_URL } from '@/lib/hosts';
import { SITE_DESCRIPTION, SOCIAL_PROFILES } from '@/lib/seo';

export const siteConfig = {
  name: 'StemGrid',
  url: SITE_URL,
  locale: 'en_IN',
  language: 'en-IN',
  tagline: 'Learn electronics the fun and easy way',
  description: SITE_DESCRIPTION,
  /** Max's head on the sun: the app icon. */
  logo: { src: '/icons/icon-512.png', width: 512, height: 512 },
  sameAs: SOCIAL_PROFILES,
  /** Bump when the site's own pages change (not the lessons, which carry their own dates). */
  contentUpdatedAt: '2026-12-14',
};

/** An absolute URL on the site's one public host. */
export const absoluteUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`);

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** 2026-12-10 -> "10 December 2026" (fixed, no locale or time zone surprises). */
export function formatDate(iso: string, short = false): string {
  const [y, m, d] = iso.split('-').map(Number);
  const month = MONTHS[m - 1];
  return `${d} ${short ? month.slice(0, 3) : month} ${y}`;
}
