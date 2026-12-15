/* Landing page footer: StemGrid orange, link columns in the manner of a big learning app, then the last line.
   Social, contact, app and legal addresses come from the environment (src/lib/links.ts): a link with no address
   isn't shown, and nor is a column left with no links. The apps show "Soon" until their store links are set.
   The Terms of Use and Privacy Policy are the exception: they are this app's own pages, /terms and /privacy, and always shown. */

import Link from 'next/link';
import type { ReactNode } from 'react';
import { appHref, APP_URL, HOME_URL } from '@/lib/hosts';
import { LINKS } from '@/lib/links';
import { isParked } from '@/lib/parked';
import f from './footer.module.css';

// `page`: a plain page of this site that isn't a Next.js route (the guides are static HTML), so a normal link
type Item = { label: ReactNode; href?: string; soon?: boolean; page?: boolean };
type Group = { title: string; items: Item[] };

const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`;

function Entry({ label, href, soon, page }: Item) {
  if (soon) return <li><span className={f.soon}>{label}<small>Soon</small></span></li>;
  if (page) return <li><a href={href}>{label}</a></li>;
  const inApp = href!.startsWith('/') || (!!APP_URL && href!.startsWith(APP_URL));
  if (inApp) return <li><Link href={href!}>{label}</Link></li>;
  const away = /^https?:/.test(href!);
  return <li><a href={href} {...(away ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a></li>;
}

function Column({ title, items }: Group) {
  const shown = items.filter(i => i.href || i.soon);
  if (!shown.length) return null;
  const id = `ft-${title.toLowerCase().replace(/\W+/g, '-')}`;
  return (
    <nav aria-labelledby={id} className={f.group}>
      <h3 id={id}>{title}</h3>
      <ul>{shown.map((i, n) => <Entry key={n} {...i} />)}</ul>
    </nav>
  );
}

export default function Footer() {
  const L = LINKS;
  const about: Group = { title: 'About us', items: [
    { label: 'Guides', href: `${HOME_URL}/guides`, page: true },
    ...(isParked('/course') ? [] : [{ label: 'Courses', href: appHref('/course') }]),
    { label: 'Lab on Wheels', href: L.site },
    { label: 'Careers', href: L.careers },
    { label: 'Contact us', href: `${L.site}/#contact` },
  ] };
  const products: Group = { title: 'Products', items: [
    ...(isParked('/simulator') ? [] : [{ label: 'StemGrid Simulator', href: appHref('/simulator') }]),
    ...(isParked('/tinkerai') ? [] : [{ label: 'TinkerAI tutorials', href: appHref('/tinkerai') }]),
    { label: 'StemGrid for Schools', href: appHref('/signup?as=institution') },
  ] };
  const apps: Group = { title: 'Apps', items: [
    { label: 'StemGrid for Android', href: L.android, soon: !L.android },
    { label: 'StemGrid for iOS', href: L.ios, soon: !L.ios },
  ] };
  const help: Group = { title: 'Help and support', items: [
    { label: 'FAQs', href: L.faq },
    { label: 'Email us', href: L.email && `mailto:${L.email}` },
    { label: 'Call us', href: L.phone && tel(L.phone) },
    { label: 'WhatsApp', href: L.whatsapp },
  ] };
  const legal: Group = { title: 'Privacy and terms', items: [
    // always shown: this app's own pages (src/app/terms, src/app/privacy); Google's OAuth review needs the privacy link on the homepage
    { label: 'Terms of Use', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
  ] };
  const social: Group = { title: 'Social', items: [
    { label: 'Blog', href: L.blog },
    { label: 'Instagram', href: L.instagram },
    { label: 'YouTube', href: L.youtube },
    { label: 'LinkedIn', href: L.linkedin },
    { label: 'X (Twitter)', href: L.x },
    { label: 'Facebook', href: L.facebook },
  ] };

  return (
    <footer className={f.foot} data-snap>
      <div className={f.in}>
        <div className={f.cols}>
          <Column {...about} />
          <Column {...products} />
          <Column {...apps} />
          <Column {...help} />
          <div className={f.stack}><Column {...legal} /><Column {...social} /></div>
        </div>
        <div className={f.last}>
          <Link href="/" className={f.word} aria-label="StemGrid home">stemgrid</Link>
          <p>© {new Date().getFullYear()} StemGrid. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
