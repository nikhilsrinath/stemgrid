'use client';

/* The Universes: how StemGrid teaches electronics, one part at a time. Deep space in the universe's colours (the
   app's /learn look): its planet (the app's own Planet) with a ring lighting up for each of its four lessons, the
   lessons ticking off beside it, then its project, then Max moves on to the next universe. Below, the whole road of
   30 universes, Battery to Arduino: the live ones are bright and tappable, the rest wait in their colours.
   The tour plays slowly while the section is on screen; a tap on a universe takes you there and holds a while.
   With reduced motion every ring is lit and nothing moves on its own.
   The words are the published course (packages/course/content and the course_content migration): keep them in step
   when a universe goes live. */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Planet from '../learn/Planet';
import s from './universes.module.css';

type Live = { n: number; world: string; hook: string; theme: { c: string; dk: string; c2: string; ink: string }; lessons: string[]; project: string };

const LIVE: Live[] = [
  { n: 1, world: 'Battery Planet', hook: 'Where the push comes from', theme: { c: '#f7c948', dk: '#c9921a', c2: '#ff9f1c', ink: '#2b1d00' },
    lessons: ['What’s inside a battery', 'Volts are the push', 'Stacking batteries', 'Flat, dead and dangerous'], project: 'Power the Station' },
  { n: 2, world: 'Wire World', hook: 'Charges only flow round a whole loop', theme: { c: '#e8833a', dk: '#bb5b16', c2: '#f3462f', ink: '#201004' },
    lessons: ['Conductors and insulators', 'Close the loop', 'The short cut', 'Wires in real life'], project: 'Bridge the Canyon' },
  { n: 3, world: 'LED Land', hook: 'Light that only flows one way', theme: { c: '#ff4f8b', dk: '#c2185b', c2: '#8b5cff', ink: '#2a0414' },
    lessons: ['Meet the LED', 'Long leg to plus', 'Every colour needs its own push', 'Too much push: pop!'], project: 'Glow Badge' },
  { n: 4, world: 'Resistor Rock', hook: 'Holding the flow back', theme: { c: '#a77bf3', dk: '#681dea', c2: '#7d74fa', ink: '#0e0321' },
    lessons: ['Meet the resistor', 'More ohms, dimmer light', 'Bright but safe', 'Read the stripes'], project: 'Light the Lighthouse' },
];

const SOON: [string, string][] = [
  ['Switch Station', '#2ec4b6'], ['Button Bay', '#5ab8f0'], ['Breadboard City', '#cfd8e3'], ['Series Street', '#ff7a59'],
  ['Parallel Park', '#4cc38a'], ['Meter Lab', '#b4bccb'], ['Ohm’s Law Island', '#d9a441'], ['Knob Hill', '#f29e6d'],
  ['RGB Rainbow', '#7ae0ff'], ['Buzzer Beach', '#3f8cff'], ['Motor Moon', '#8fa3bf'], ['Solar City', '#ffb627'],
  ['Capacitor Cave', '#33a1fd'], ['Diode Desert', '#c4f05a'], ['Relay Ridge', '#b26bff'], ['Transistor Tower', '#ff6b6b'],
  ['Light Sensor Lake', '#8f7dff'], ['Heat Valley', '#ff8a5b'], ['Tilt Town', '#5fd3a8'], ['Water World', '#2bc0e4'],
  ['Digit Dome', '#ff4040'], ['Timer Town', '#d2a96d'], ['Logic Maze', '#7bd389'], ['Binary Base', '#4dd0e1'],
  ['Code Academy', '#ffcf5c'], ['Arduino HQ', '#00a8a8'],
];

const RING_MS = 1900;      // one lesson's ring
const HOLD_MS = 2600;      // the finished planet, before Max moves on
const PAUSE_MS = 9000;     // how long a tap holds the tour

export default function Universes() {
  const section = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);         // which live universe
  const [lit, setLit] = useState(0);       // rings lit, 0..4; 5 = the project done too
  const [onScreen, setOnScreen] = useState(false);
  const [calm, setCalm] = useState(false);
  const held = useRef(0);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCalm(reduce);
    if (reduce) setLit(5);
    const io = new IntersectionObserver(es => setOnScreen(es.some(e => e.isIntersecting)), { threshold: 0.35 });
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  // the tour: light the rings one by one, tick the project, hold, then the next universe
  useEffect(() => {
    if (!onScreen || calm) return;
    const wait = Math.max(0, held.current - Date.now());
    const t = setTimeout(() => {
      if (lit < 5) setLit(l => l + 1);
      else { setAt(a => (a + 1) % LIVE.length); setLit(0); }
    }, wait + (lit === 5 ? HOLD_MS : lit === 0 ? 900 : RING_MS));
    return () => clearTimeout(t);
  }, [onScreen, calm, lit, at]);

  const pick = (i: number) => {
    held.current = Date.now() + PAUSE_MS;
    setAt(i);
    setLit(calm ? 5 : 4);
  };

  const u = LIVE[at];
  const tone = { '--c': u.theme.c, '--dk': u.theme.dk, '--c2': u.theme.c2 } as CSSProperties;

  return (
    <section ref={section} className={s.universes} data-snap style={tone} aria-labelledby="uni-h">
      <div className={s.sky} aria-hidden="true" />
      <div className={s.inner}>
        <div className={s.copy}>
          <p className={s.eyebrow}>The Universes</p>
          <h2 id="uni-h">Every part of electronics is a universe to explore</h2>
          <p className={s.lede}>
            Learn one part at a time. Each universe has four short lessons, and every lesson lights a ring on its planet.
            Light all four, finish its project, and Max rides you on to the next one.
          </p>
          <p className={s.count}><b>4</b> universes to explore now <span>·</span> <b>26</b> more on the way, all the way to Arduino</p>
        </div>

        <div className={s.stage} aria-live="polite">
          {/* a fresh mount per ring, so each one plays its own lighting show (the comet and sparks run from mount) */}
          <div className={s.planetWrap} key={at}>
            <Planet key={Math.min(4, lit)} theme={u.theme} size={460} lit={Math.min(4, lit)} fresh={!calm && lit >= 1 && lit <= 4 ? lit - 1 : undefined} alive={!calm} className={s.planet} />
          </div>
          <div className={s.card} key={`c${at}`}>
            <small>Universe {u.n} of 30</small>
            <h3>{u.world}</h3>
            <p className={s.hook}>{u.hook}</p>
            <ol className={s.lessons}>
              {u.lessons.map((l, i) => (
                <li key={l} data-done={i < lit || undefined} data-now={i === lit || undefined}><i aria-hidden="true">{i + 1}</i>{l}</li>
              ))}
              <li className={s.project} data-done={lit >= 5 || undefined} data-now={lit === 4 || undefined}><i aria-hidden="true">★</i>Project: {u.project}</li>
            </ol>
          </div>
        </div>
      </div>

      <div className={s.road}>
        <ol className={s.stops} aria-label="All 30 universes, in order">
          {LIVE.map((v, i) => (
            <li key={v.world} className={s.live} style={{ '--c': v.theme.c } as CSSProperties}>
              <button type="button" aria-pressed={i === at} onClick={() => pick(i)}><i aria-hidden="true" /><span>{v.world}</span></button>
            </li>
          ))}
          {SOON.map(([name, c], i) => (
            <li key={name} className={s.soon} style={{ '--c': c, '--j': i } as CSSProperties} title={`${name}: coming soon`}>
              <i aria-hidden="true" /><span>{name}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
