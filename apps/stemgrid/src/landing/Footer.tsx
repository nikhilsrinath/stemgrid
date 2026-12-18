/* Landing page footer: the final screen's night carried on. On the left, the logo, one line about StemGrid and the social icons; on the
   right, small-capped link columns; a last line with the legal links and the copyright; then a giant glowing wordmark sinking off the bottom.
   Social, contact, app and legal addresses come from the environment (src/lib/links.ts): a link with no address
   isn't shown, and nor is a column left with no links. The Apps column stays hidden until their store links are set.
   The Terms of Use and Privacy Policy are the exception: they are this app's own pages, /terms and /privacy, and always shown. */

import Link from 'next/link';
import type { ReactNode } from 'react';
import { appHref, APP_URL, HOME_HREF, HOME_URL } from '@/lib/hosts';
import { LINKS } from '@/lib/links';
import { isParked } from '@/lib/parked';
import { MaxHead } from '@/ui/MaxLogo';
import Contact from './Contact';
import HomeLogo from './HomeLogo';
import f from './footer.module.css';

// `page`: a plain page of this site that isn't a Next.js route, so a normal link (the guides, opened in a new tab).
// `contact`: opens the contact panel over this page (Contact.tsx) instead of going anywhere.
type Item = { label: ReactNode; href?: string; soon?: boolean; page?: boolean; contact?: boolean };
type Group = { title: string; items: Item[] };

/* `plain`: every link is a plain <a> (no client-side navigation), for the /guides pages, whose global stylesheet
   must never follow the reader onto another page. */

const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`;

/* Social icons, 24-unit glyphs drawn in currentColor */
const ICONS: Record<string, ReactNode> = {
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.4" cy="6.6" r="1.3" /></>,
  YouTube: <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8zM10 15.1V8.9l5.2 3.1z" />,
  LinkedIn: <path d="M4.5 3A1.5 1.5 0 0 0 3 4.5v15A1.5 1.5 0 0 0 4.5 21h15a1.5 1.5 0 0 0 1.5-1.5v-15A1.5 1.5 0 0 0 19.5 3zm3.1 4.3a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2zM6.2 11.5h2.8V18H6.2zm4.6 0h2.7v.9c.4-.7 1.3-1.1 2.3-1.1 2 0 2.6 1.3 2.6 3.2V18h-2.8v-3c0-.9-.2-1.6-1.1-1.6s-1.3.7-1.3 1.6v3h-2.4z" />,
  'X (Twitter)': <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />,
  Facebook: <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z" />,
};

function Entry({ label, href, soon, page, contact, plain }: Item & { plain?: boolean }) {
  if (soon) return <li><span className={f.soon}>{label}<small>Soon</small></span></li>;
  if (contact) return <li><Contact /></li>;
  if (page) return <li><a href={href} target="_blank" rel="noopener">{label}</a></li>;
  const inApp = !plain && (href!.startsWith('/') || (!!APP_URL && href!.startsWith(APP_URL)));
  if (inApp) return <li><Link href={href!}>{label}</Link></li>;
  const away = /^https?:/.test(href!);
  return <li><a href={href} {...(away ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a></li>;
}

function Column({ title, items, plain }: Group & { plain?: boolean }) {
  const shown = items.filter(i => i.href || i.soon || i.contact);
  if (!shown.length) return null;
  const id = `ft-${title.toLowerCase().replace(/\W+/g, '-')}`;
  return (
    <nav aria-labelledby={id} className={f.group}>
      <h3 id={id}>{title}</h3>
      <ul>{shown.map((i, n) => <Entry key={n} {...i} plain={plain} />)}</ul>
    </nav>
  );
}

/** `guides: false` leaves out the Guides link (the /guides pages themselves); `plain` as above. */
export default function Footer({ guides = true, plain = false }: { guides?: boolean; plain?: boolean } = {}) {
  const L = LINKS;
  const about: Group = { title: 'About us', items: [
    ...(guides ? [{ label: 'Guides', href: `${HOME_URL}/guides`, page: true }] : []),
    ...(isParked('/course') ? [] : [{ label: 'Courses', href: appHref('/course') }]),
    { label: 'Careers', href: L.careers },
    { label: 'Contact us', contact: true },
  ] };
  const products: Group = { title: 'Products', items: [
    ...(isParked('/simulator') ? [] : [{ label: 'StemGrid Simulator', href: appHref('/simulator') }]),
    ...(isParked('/tinkerai') ? [] : [{ label: 'TinkerAI tutorials', href: appHref('/tinkerai') }]),
    { label: 'StemGrid for Schools', href: appHref('/signup?as=institution') },
    { label: 'Lab on Wheels', href: L.site },
  ] };
  // hidden until the store links are set (NEXT_PUBLIC_ANDROID_APP_URL, NEXT_PUBLIC_IOS_APP_URL)
  const apps: Group = { title: 'Apps', items: [
    { label: 'StemGrid for Android', href: L.android },
    { label: 'StemGrid for iOS', href: L.ios },
  ] };
  const help: Group = { title: 'Support', items: [
    { label: 'FAQs', href: L.faq },
    { label: 'Email us', href: L.email && `mailto:${L.email}` },
    { label: 'Call us', href: L.phone && tel(L.phone) },
    { label: 'WhatsApp', href: L.whatsapp },
  ] };
  // Terms and Privacy sit in the last bar, always shown: this app's own pages (src/app/terms, src/app/privacy); Google's
  // OAuth review needs the privacy link on the homepage. The blog joins About us; the rest of social are icons.
  if (L.blog) about.items.splice(1, 0, { label: 'Blog', href: L.blog });
  const social = [
    { label: 'Instagram', href: L.instagram },
    { label: 'YouTube', href: L.youtube },
    { label: 'LinkedIn', href: L.linkedin },
    { label: 'X (Twitter)', href: L.x },
    { label: 'Facebook', href: L.facebook },
  ].filter(i => i.href);

  return (
    <footer className={f.foot} data-snap>
      <div className={f.in}>
        <div className={f.top}>
          <div className={f.brand}>
            {plain
              ? <a href={HOME_HREF} className={f.logo} aria-label="StemGrid home"><MaxHead />stemgrid</a>
              : <HomeLogo className={f.logo}><MaxHead />stemgrid</HomeLogo>}
            <p>StemGrid, the most fun and easiest way to learn electronics.</p>
            {social.length > 0 && (
              <ul className={f.social} aria-label="StemGrid on social media">
                {social.map(i => (
                  <li key={i.label}>
                    <a href={i.href} target="_blank" rel="noopener noreferrer" aria-label={i.label} title={i.label}>
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">{ICONS[i.label]}</svg>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className={f.cols}>
            <Column {...about} plain={plain} />
            <Column {...products} plain={plain} />
            <Column {...apps} plain={plain} />
            <Column {...help} plain={plain} />
          </div>
        </div>
        <div className={f.last}>
          {plain ? <a href={`${HOME_URL}/terms`}>Terms of Use</a> : <Link href="/terms">Terms of Use</Link>}
          <i aria-hidden="true" />
          {plain ? <a href={`${HOME_URL}/privacy`}>Privacy Policy</a> : <Link href="/privacy">Privacy Policy</Link>}
          <i aria-hidden="true" />
          <span>© {new Date().getFullYear()} StemGrid</span>
        </div>
        <div className={f.giant} aria-hidden="true">stemgrid</div>
      </div>
    </footer>
  );
}
