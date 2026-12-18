'use client';

/* The landing's top bar. It slides up out of the way while you scroll down and comes back as soon as you scroll up
   (and always at the very top). It follows the smooth wheel's own frames ('sg:scroll', SmoothScroll.tsx) as well as
   native scrolling, and stays put while a link or button in it has keyboard focus. */

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { appHref } from '@/lib/hosts';
import { MascotHead as Head } from '@/ui/BrandLogo';
import HomeLogo from './HomeLogo';
import s from './hero.module.css';

const SLACK = 6;             // px of travel before a change of direction counts, so a tremble doesn't flicker it

export default function TopBar() {
  const [away, setAway] = useState(false);
  useEffect(() => {
    let last = scrollY, raf = 0;
    const check = () => {
      raf = 0;
      const y = Math.max(0, scrollY), d = y - last;
      if (y < 80) { setAway(false); last = y; return; }
      if (Math.abs(d) < SLACK) return;
      if (!document.querySelector(`.${s.bar}:focus-within`)) setAway(d > 0);
      last = y;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    addEventListener('scroll', on, { passive: true }); addEventListener('sg:scroll', on);
    return () => { removeEventListener('scroll', on); removeEventListener('sg:scroll', on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className={s.bar} data-away={away || undefined}>
      <nav className={s.barIn} aria-label="Main">
        <HomeLogo className={s.logo}><Head />stemgrid</HomeLogo>
        <div className={s.barGo}>
          <Link href={appHref('/login?next=/learn')} className={s.login}>Log in</Link>
          <Link href={appHref('/start')} className={s.start}>Get started</Link>
        </div>
      </nav>
    </div>
  );
}
