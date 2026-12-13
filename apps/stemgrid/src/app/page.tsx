import CanvasGuard from '../landing/CanvasGuard';
import Faq from '../landing/Faq';
import Finale from '../landing/Finale';
import Fly from '../landing/Fly';
import Footer from '../landing/Footer';
import Hero from '../landing/Hero';
import Hop from '../landing/Hop';
import How from '../landing/How';
import Leagues from '../landing/Leagues';
import Meet from '../landing/Meet';
import Parents from '../landing/Parents';
import SmoothScroll from '../landing/SmoothScroll';
import Streak from '../landing/Streak';
import TopBar from '../landing/TopBar';
import Universes from '../landing/Universes';
import type { Metadata } from 'next';
import { SITE_URL as HOME } from '@/lib/hosts';
import { SITE_DESCRIPTION, SITE_TITLE, SOCIAL_PROFILES } from '@/lib/seo';
import s from './landing.module.css';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'StemGrid', title: SITE_TITLE, description: SITE_DESCRIPTION, url: '/', locale: 'en_IN' },
};

/* Tells Google and AI assistants the site's name (shown above the result), its logo (Max's head), what StemGrid is
   and its own social profiles (sameAs, from the footer's env vars; none set means none listed). Linked by @id, so
   the WebSite's publisher is this Organization. */
const SITE = [
  {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': `${HOME}/#organization`,
    name: 'StemGrid', url: HOME, logo: `${HOME}/icons/icon-512.png`, description: SITE_DESCRIPTION,
    ...(SOCIAL_PROFILES.length ? { sameAs: SOCIAL_PROFILES } : {}),
  },
  {
    '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${HOME}/#website`,
    name: 'StemGrid', url: HOME, inLanguage: 'en', publisher: { '@id': `${HOME}/#organization` },
  },
];

export default function Home() {
  return (
    <main className={s.page} id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE) }} />
      <SmoothScroll />
      <CanvasGuard />
      <TopBar />
      <Hero />
      <Meet />
      <Hop />
      <How />
      <Universes />
      <Streak />
      <Leagues />
      <Parents />
      <Fly />
      <Faq />
      <Finale />
      <Footer />
    </main>
  );
}
