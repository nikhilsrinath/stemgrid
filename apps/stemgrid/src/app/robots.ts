import type { MetadataRoute } from 'next';
import { HOME_URL } from '@/lib/hosts';

/* robots.txt: the landing page and the guides are open to every crawler, search and AI alike.
   The AI crawlers get their own groups so the guides are allowed for them by name: a crawler that finds a
   group with its name reads only that group. The app's private and unfinished pages stay out of search. */
const SITE = HOME_URL || 'https://stemgrid.in';
const PRIVATE = ['/api/', '/auth/', '/dev/', '/preview/', '/learn', '/profile', '/projects', '/onboarding', '/marketplace', '/start/saved'];
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot-Extended'];

export default function robots(): MetadataRoute.Robots {
  const rule = { allow: ['/', '/guides', '/guides/', '/llms.txt'], disallow: PRIVATE };
  return {
    rules: [{ userAgent: '*', ...rule }, ...AI_BOTS.map(userAgent => ({ userAgent, ...rule }))],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
