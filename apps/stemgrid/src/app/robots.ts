import type { MetadataRoute } from 'next';
import { SITE_URL as SITE } from '@/lib/hosts';

/* robots.txt: the landing page and the guides are open to every crawler, search and AI alike.
   The AI crawlers (and Bingbot) get their own groups so the guides are allowed for them by name: a crawler that finds a
   group with its name reads only that group. The app's private and unfinished pages stay out of search. */
const PRIVATE = ['/api/', '/auth/', '/dev/', '/preview/', '/learn', '/profile', '/projects', '/onboarding', '/marketplace', '/start/saved'];
// search engines and AI crawlers named so each finds its own group (Bingbot also feeds Copilot and ChatGPT search)
const AI_BOTS = ['Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot-Extended'];

export default function robots(): MetadataRoute.Robots {
  const rule = { allow: ['/', '/guides', '/guides/', '/llms.txt'], disallow: PRIVATE };
  return {
    rules: [{ userAgent: '*', ...rule }, ...AI_BOTS.map(userAgent => ({ userAgent, ...rule }))],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
