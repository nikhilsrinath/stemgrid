'use client';

/* The landing's back-to-top button, bottom right: it pops in once you have scrolled past the first screen and glides
   you back up with the page's own smooth scroll (smoothTo). Hidden again at the top. */

import { useEffect, useState } from 'react';
import { smoothTo } from './SmoothScroll';
import s from './top.module.css';

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => { raf = 0; setShow(scrollY > innerHeight * 0.8); };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    addEventListener('scroll', on, { passive: true }); addEventListener('sg:scroll', on);
    return () => { removeEventListener('scroll', on); removeEventListener('sg:scroll', on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <button type="button" className={s.top} data-show={show || undefined} tabIndex={show ? 0 : -1} aria-hidden={!show}
      aria-label="Back to top" onClick={() => smoothTo(0)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" /></svg>
    </button>
  );
}
