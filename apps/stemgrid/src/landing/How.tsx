'use client';

/* How a lesson works: Watch, Try, Build, each with a 3D picture of the idea (public/landing/how-*.webp, rendered from
   packages/mascot/source/how.js by scripts/how-art.mjs): Max showing the inside of a see-through LED; your hand dropping
   the battery into a circuit; a finished lighthouse project, lit, with Max cheering.
   The cards rise in one after another when the section comes into view. */

import { useEffect, useRef, useState } from 'react';
import s from './how.module.css';

const STEPS = [
  { n: 1, verb: 'Watch', pic: '/landing/how-watch.webp', alt: 'Max points at a giant see-through LED, its chip, anvil and legs labelled',
    text: 'Max shows you how a part really works, with animations that open it up so you can see inside.' },
  { n: 2, verb: 'Try', pic: '/landing/how-try.webp', alt: 'A hand drags a battery into the empty holder of a circuit with an LED on a peg board',
    text: 'Your turn. Tap, drag and flip real circuits until they work. Everything behaves like the real thing.' },
  { n: 3, verb: 'Build', pic: '/landing/how-build.webp', alt: 'A lighthouse built on a peg board, lit and beaming, with Max cheering beside it',
    text: 'Finish each universe with a project, like lighting up a whole lighthouse with the parts you learned.' },
];

export default function How() {
  const section = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { rootMargin: '0px 0px -15% 0px' });
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={section} className={s.how} data-snap data-seen={seen || undefined} aria-labelledby="how-h">
      <div className={s.head}>
        <p className={s.eyebrow}>How it works</p>
        <h2 id="how-h">Watch it. Try it. Build it.</h2>
        <p className={s.lede}>Short lessons that teach before they ask. No kit and no experience needed: it all happens on your screen.</p>
      </div>
      <ol className={s.steps}>
        {STEPS.map((st, i) => (
          <li key={st.verb} className={s.step} style={{ ['--i' as string]: i }}>
            <div className={s.pic}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={st.pic} alt={st.alt} loading="lazy" draggable={false} data-scene="" />
            </div>
            <div className={s.words}>
              <span className={s.n} aria-hidden="true">{st.n}</span>
              <h3>{st.verb}</h3>
              <p>{st.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
