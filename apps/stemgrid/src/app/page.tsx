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
import s from './landing.module.css';

export default function Home() {
  return (
    <main className={s.page} id="top">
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
