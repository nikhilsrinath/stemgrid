/* Social, contact, app-store and legal links, from the environment (see apps/stemgrid/.env and .env.example).
   Anything left blank is simply not shown: the footer hides a link with no address, and a column with no links.
   Each variable is written out in full so Next.js can inline it into the page. StemGrid's own social profiles have
   their address built in (the env var still wins), so the footer and the Organization's sameAs never lose them. */
const v = (x?: string) => (x ?? '').trim();

export const LINKS = {
  site: v(process.env.NEXT_PUBLIC_SITE_URL) || (process.env.NODE_ENV === 'production' ? 'https://lab.stemgrid.in' : 'http://localhost:4321'),
  careers: v(process.env.NEXT_PUBLIC_CAREERS_URL),
  faq: v(process.env.NEXT_PUBLIC_FAQ_URL),
  email: v(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phone: v(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  whatsapp: v(process.env.NEXT_PUBLIC_WHATSAPP_URL),
  android: v(process.env.NEXT_PUBLIC_ANDROID_APP_URL),
  ios: v(process.env.NEXT_PUBLIC_IOS_APP_URL),
  terms: v(process.env.NEXT_PUBLIC_TERMS_URL),
  privacy: v(process.env.NEXT_PUBLIC_PRIVACY_URL),
  blog: v(process.env.NEXT_PUBLIC_BLOG_URL),
  instagram: v(process.env.NEXT_PUBLIC_INSTAGRAM_URL) || 'https://www.instagram.com/stemgrid.in/',
  youtube: v(process.env.NEXT_PUBLIC_YOUTUBE_URL) || 'https://www.youtube.com/@stemgrid',
  linkedin: v(process.env.NEXT_PUBLIC_LINKEDIN_URL) || 'https://www.linkedin.com/company/stemgrideducation',
  x: v(process.env.NEXT_PUBLIC_X_URL) || 'https://x.com/stemgrid',
  facebook: v(process.env.NEXT_PUBLIC_FACEBOOK_URL),
};
