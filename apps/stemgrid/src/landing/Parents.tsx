'use client';

/* For parents: four short promises, and beside them a learner on her tablet with Max (public/landing/parents-max.webp,
   trimmed to its edges) standing on the section's floor. Light and calm, after the dark leagues and before the app section. */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import s from './parents.module.css';

const POINTS: [string, string, string][] = [
  ['mail', 'A report every week', 'Lessons finished, streak, time spent and what was learned, in your inbox every week.'],
  ['shield', 'A safe place to learn', 'No chat with strangers and nothing to worry about. Just Max, the lessons and the parts.'],
  ['clock', 'A few minutes a day', 'Short lessons that fit before school or after dinner, with a streak to keep the habit going.'],
  ['spark', 'Real science, made simple', 'Every circuit follows real physics, so what they learn works on a real bench too.'],
];


function Icon({ name }: { name: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  if (name === 'mail') return <svg viewBox="0 0 24 24" {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>;
  if (name === 'shield') return <svg viewBox="0 0 24 24" {...p}><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z" /><path d="m8.8 12 2.2 2.2 4.4-4.4" /></svg>;
  if (name === 'clock') return <svg viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>;
  return <svg viewBox="0 0 24 24" {...p}><path d="M13.6 2 4.5 13.6h6L9.8 22l9.7-12.4h-6.3z" /></svg>;
}

export default function Parents() {
  const section = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { rootMargin: '0px 0px -15% 0px' });
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={section} className={s.parents} data-snap data-seen={seen || undefined} aria-labelledby="parents-h">
      <div className={s.inner}>
        <div className={s.copy}>
          <p className={s.eyebrow}>For parents</p>
          <h2 id="parents-h">You’ll always know how they’re doing</h2>
          <ul className={s.points}>
            {POINTS.map(([icon, title, text], i) => (
              <li key={title} style={{ '--i': i } as CSSProperties}>
                <span className={s.icon} aria-hidden="true"><Icon name={icon} /></span>
                <span><b>{title}</b><em>{text}</em></span>
              </li>
            ))}
          </ul>
        </div>

        {/* a learner on a tablet with Max's hand on her shoulder; it stands on the section's floor */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.photo} src="/landing/parents-max.webp" alt="A girl smiling at a lesson on her tablet while Max gives a thumbs up" width={1102} height={1015} loading="lazy" draggable={false} data-scene="" />
      </div>
    </section>
  );
}
