'use client';
/* The lesson page's moving parts that aren't lesson content: the reading progress bar, the top bar that slips away as
   you read down and comes back when you scroll up, the stop numbers and side nav following the reader. */
import { useEffect } from 'react';

export default function LessonChrome() {
  useEffect(() => {
    const prog = document.getElementById('prog');
    const bar = document.querySelector<HTMLElement>('.topbar');
    let lastY = scrollY, ticking = false;
    const onScroll = () => {
      const h = document.documentElement;
      if (prog) prog.style.width = `${(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100}%`;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = scrollY, d = y - lastY;
        if (Math.abs(d) < 6) return;
        const away = d > 0 && y > 120 && !!bar && !bar.contains(document.activeElement);
        bar?.classList.toggle('away', away);
        document.body.classList.toggle('bar-away', away);
        lastY = y;
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const stops = [...document.querySelectorAll<HTMLAnchorElement>('.stops a')];
    const stopIo = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = (e.target as HTMLElement).id;
      stops.forEach((a) => a.classList.toggle('here', a.getAttribute('href') === `#${id}`));
    }), { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('section.stop').forEach((s) => stopIo.observe(s));

    const toc = [...document.querySelectorAll<HTMLAnchorElement>('.toc a')];
    const marks = toc.map((a) => document.getElementById(a.getAttribute('href')!.slice(1))).filter((x): x is HTMLElement => !!x);
    const tocIo = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const on = toc.find((a) => a.getAttribute('href') === `#${e.target.id}`);
      toc.forEach((a) => a.classList.toggle('on', a === on));
    }), { rootMargin: '-25% 0px -65% 0px' });
    marks.forEach((m) => tocIo.observe(m));

    return () => { removeEventListener('scroll', onScroll); stopIo.disconnect(); tocIo.disconnect(); document.body.classList.remove('bar-away'); };
  }, []);
  return null;
}
