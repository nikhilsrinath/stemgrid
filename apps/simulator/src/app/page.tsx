import Finale from '../landing/Finale';
import Fly from '../landing/Fly';
import Hero from '../landing/Hero';
import Hop from '../landing/Hop';
import Leagues from '../landing/Leagues';
import Meet from '../landing/Meet';
import SmoothScroll from '../landing/SmoothScroll';
import Streak from '../landing/Streak';
import TopBar from '../landing/TopBar';
import s from './landing.module.css';

export default function Home() {
  return (
    <main className={s.page} id="top">
      <SmoothScroll />
      <TopBar />
      <Hero />
      <Meet />
      <Hop />
      <Streak />
      <Leagues />
      <Fly />
      <Finale />
    </main>
  );
}
