import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

/* robots.txt. The landing page and the lessons on /guides are open to every crawler; the app's private and unfinished
   pages stay out of search. AI crawlers are named so the policy is deliberate, not inherited from "*":
   - search and answer crawlers fetch a page to cite it in ChatGPT, Claude, Perplexity, Gemini, Copilot and AI Overviews
   - training crawlers collect text for model training; allowing them helps future models know StemGrid and Max.
     To opt out of training only, give the second list `disallow: '/'`.
   Vercel preview deployments are kept out of search altogether. */
const PRIVATE = ['/api/', '/auth/', '/dev/', '/preview/', '/learn', '/profile', '/projects', '/onboarding', '/marketplace', '/start/saved', '/mail/', '/parent/'];

const aiSearchCrawlers = [
  'OAI-SearchBot', // ChatGPT search
  'ChatGPT-User', // ChatGPT fetching a page a user asked about
  'Claude-SearchBot', // Claude search
  'Claude-User', // Claude fetching a page a user asked about
  'PerplexityBot', // Perplexity search
  'Perplexity-User',
  'Applebot', // Siri, Spotlight and Apple Intelligence answers
  'DuckAssistBot', // DuckDuckGo AI answers
  'Bingbot', // Bing, Copilot and ChatGPT search results
  'Googlebot', // Google Search and AI Overviews
];

const aiTrainingCrawlers = [
  'GPTBot', // OpenAI
  'ClaudeBot', // Anthropic
  'Google-Extended', // Gemini
  'Applebot-Extended', // Apple
  'Meta-ExternalAgent', // Meta AI
  'CCBot', // Common Crawl, used by many models
];

export default function robots(): MetadataRoute.Robots {
  const preview = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production';
  if (preview) return { rules: { userAgent: '*', disallow: '/' } };

  const rule = { allow: ['/', '/guides', '/guides/', '/llms.txt', '/llms-full.txt'], disallow: PRIVATE };
  return {
    rules: [
      { userAgent: aiSearchCrawlers, ...rule },
      { userAgent: aiTrainingCrawlers, ...rule },
      { userAgent: '*', ...rule },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
