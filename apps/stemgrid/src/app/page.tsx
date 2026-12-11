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
import s from './landing.module.css';

const HOME = 'https://stemgrid.in';

export const metadata: Metadata = { alternates: { canonical: '/' } };

/* Tells Google the site's name (shown above the result) and its logo, Max's head. */
const SITE = [
  { '@context': 'https://schema.org', '@type': 'WebSite', name: 'StemGrid', url: HOME },
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'StemGrid', url: HOME, logo: `${HOME}/icons/icon-512.png` },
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
