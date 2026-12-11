'use client';

/* For parents: the weekly report is the star (a sample report card that fills in when it comes into view), with
   four short promises beside it. Light and calm, after the dark leagues and before the app section. */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import s from './parents.module.css';

const POINTS: [string, string, string][] = [
  ['mail', 'A report every week', 'Lessons finished, streak, time spent and what was learned, in your inbox every week.'],
  ['shield', 'A safe place to learn', 'No chat with strangers and nothing to worry about. Just Max, the lessons and the parts.'],
  ['clock', 'A few minutes a day', 'Short lessons that fit before school or after dinner, with a streak to keep the habit going.'],
  ['spark', 'Real science, made simple', 'Every circuit follows real physics, so what they learn works on a real bench too.'],
];

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const DONE = [1, 1, 1, 0, 1, 1, 1];
const LEARNED = ['Volts are the push', 'Stacking batteries', 'Close the loop'];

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
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold: 0.3 });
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
                <span><b>{title}</b>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure className={s.report} aria-label="A sample weekly report">
          <div className={s.mailTop}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.from} src="/icons/icon-192.png" alt="" aria-hidden="true" />
            <span><b>Max from StemGrid</b><small>Your weekly report</small></span>
            <em>Sample</em>
          </div>
          <h3>What a week! 🔥</h3>
          <div className={s.stats}>
            <div><b>6</b><small>lessons</small></div>
            <div><b>6</b><small>day streak</small></div>
            <div><b>42</b><small>minutes</small></div>
          </div>
          <ol className={s.week} aria-label="Days learned this week">
            {DAYS.map((d, i) => <li key={i} data-done={DONE[i] || undefined} style={{ '--i': i } as CSSProperties}><i />{d}</li>)}
          </ol>
          <p className={s.learnedH}>Learned this week</p>
          <ul className={s.learned}>
            {LEARNED.map((l, i) => <li key={l} style={{ '--i': i } as CSSProperties}>{l}</li>)}
          </ul>
          <div className={s.next}><span>Up next</span> Wires in real life</div>
        </figure>
      </div>
    </section>
  );
}
