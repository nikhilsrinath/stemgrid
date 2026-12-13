import { LINKS } from '@/lib/links';

/* The site's name, default title and description for search results and link previews (the root layout's metadata,
   and the home page's own Open Graph), plus StemGrid's social profiles for structured data. */
export const SITE_TITLE = 'StemGrid | Learn Electronics the Fun and Easy Way';
export const SITE_DESCRIPTION = 'Learn electronics with short, animated lessons and Max the robot. Light up LEDs, build real circuits and keep your streak going. No kit or experience needed. Free to start.';

/** StemGrid's own profiles (the footer's env vars, see links.ts): the Organization's `sameAs`. Blank ones are left out. */
export const SOCIAL_PROFILES = [LINKS.x, LINKS.linkedin, LINKS.instagram, LINKS.youtube, LINKS.facebook].filter(u => /^https:\/\//.test(u));
