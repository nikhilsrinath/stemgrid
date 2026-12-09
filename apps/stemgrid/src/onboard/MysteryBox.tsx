'use client';

/* The level-up reward: a StemGrid-red 3D mystery box with gold trims (CSS 3D, no WebGL) drops in and waits. Every tap
   changes it and the sky: tap 1 the lid jumps and gold light leaks out, a crack of light opens, the sky warms and rays
   appear; tap 2 it grows, cracks all over, trembles, electric arcs crackle round it and the sky burns orange; tap 3 the
   lid flies off, light pours out, Sparks burst everywhere and the reward rises out of the box. The Sparks are already in the learner's balance (finishLesson); the box only reveals them. */

import { useEffect, useMemo, useRef, useState } from 'react';
import { Spark } from '@/market/icons';
import { sfx } from './sound';
import m from './mysterybox.module.css';

export type BoxStage = 'drop' | 'ready' | 'open';
const TAPS = 3;
type Css = React.CSSProperties & Record<`--${string}`, string | number>;
/* rounded to 3 places so the server's and the browser's numbers match exactly (no hydration warning) */
const seeded = (i: number, n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return Math.round((x - Math.floor(x)) * 1000) / 1000; };
const r1 = (v: number) => Math.round(v * 10) / 10;

/** A chunky, angular question mark with a darker copy behind it for depth */
function Mark() {
  const q = 'M24 36V22L36 10H66L78 22V42L60 56V64H42V50L58 38V28H44V36Z M42 72H60V90H42Z';
  return (
    <svg className={m.mark} viewBox="0 0 100 100" aria-hidden="true">
      <path d={q} fill="#b45309" transform="translate(4 5)" />
      <path d={q} fill="#ffc23a" stroke="#ffe08a" strokeWidth={2} strokeLinejoin="round" />
      <path d="M38 14H64L72 22" fill="none" stroke="#fff6c8" strokeWidth={3} strokeLinecap="round" opacity={.8} />
    </svg>
  );
}

/** Cracks of light that open in a face: the first with tap 1, the rest with tap 2 */
function Cracks() {
  return (
    <svg className={m.cracks} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path className={m.crack1} d="M8 30 L22 36 L18 46 L32 52 L28 60" />
      <path className={m.crack2} d="M92 64 L80 60 L84 72 L70 76 L74 88" />
      <path className={m.crack2} d="M60 6 L56 16 L64 20 L58 30" />
      <path className={m.crack2} d="M14 90 L26 84 L24 94" />
    </svg>
  );
}

/** One outside face: red panel, a gold frame, a rivet in each corner, cracks and (optionally) a question mark */
function Face({ cls, mark = true }: { cls: string; mark?: boolean }) {
  return <div className={`${m.face} ${cls}`}><i className={m.rivets} />{mark && <Mark />}<Cracks /></div>;
}

/** A jagged electric arc, crackling beside the box once it's charged */
function Arc({ style }: { style: Css }) {
  return (
    <svg className={m.arc} style={style} viewBox="0 0 60 30" aria-hidden="true">
      <path d="M2 15 L12 6 L18 20 L28 4 L34 22 L44 8 L50 18 L58 12" />
    </svg>
  );
}

/** onOpen fires the moment the lid flies off; onDone once the show has settled */
export function MysteryBox({ onOpen, onDone, onHit, children }: { onOpen?: () => void; onDone?: () => void; onHit?: (taps: number) => void; children: React.ReactNode }) {
  const [stage, setStage] = useState<BoxStage>('drop');
  const [hits, setHits] = useState(0);
  const [kick, setKick] = useState(0);            // restarts the rattle animation on every tap
  const fire = useRef({ onOpen, onDone, onHit }); fire.current = { onOpen, onDone, onHit };

  useEffect(() => {
    const t = setTimeout(() => { setStage('ready'); sfx.land(); }, 750);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (stage !== 'open') return;
    sfx.pop(); fire.current.onOpen?.();
    const a = setTimeout(() => sfx.level(), 180), b = setTimeout(() => sfx.twinkle(), 650);
    const c = setTimeout(() => fire.current.onDone?.(), 1300);
    return () => { clearTimeout(a); clearTimeout(b); clearTimeout(c); };
  }, [stage]);

  const tap = () => {
    if (stage === 'drop') { setStage('ready'); return; }
    if (stage !== 'ready') return;
    const h = hits + 1;
    setHits(h); setKick(k => k + 1); fire.current.onHit?.(h);
    if (h >= TAPS) setStage('open');
    else sfx.charge(h);
  };

  const coins = useMemo(() => Array.from({ length: 16 }, (_, i) => {
    const a = (-90 + (seeded(i, 1) - 0.5) * 150) * (Math.PI / 180), d = 140 + seeded(i, 2) * 170;
    return { x: r1(Math.cos(a) * d), y: r1(Math.sin(a) * d * 0.9 - 40), rot: r1((seeded(i, 3) - 0.5) * 900), delay: r1(seeded(i, 4) * 0.18), size: Math.round(22 + seeded(i, 5) * 18) };
  }), []);

  const arcs = useMemo(() => [
    { left: '6%', top: '42%', rotate: '-30deg', delay: '0s' }, { left: '72%', top: '36%', rotate: '24deg', delay: '.17s' },
    { left: '10%', top: '70%', rotate: '160deg', delay: '.31s' }, { left: '70%', top: '74%', rotate: '200deg', delay: '.09s' },
    { left: '38%', top: '20%', rotate: '-80deg', delay: '.24s' },
  ].map(a => ({ left: a.left, top: a.top, '--r': a.rotate, animationDelay: a.delay } as Css)), []);

  return (
    <div className={m.wrap} data-stage={stage} data-hits={hits}>
      <button type="button" className={m.stageBtn} onClick={tap} disabled={stage === 'open'} data-primary={stage !== 'open' ? '' : undefined}
        aria-label={stage === 'open' ? 'Opened' : `Tap the mystery box to open it (${TAPS - hits} more)`}>
        <span className={m.halo} aria-hidden="true" />
        <span className={m.beams} aria-hidden="true" />
        {kick > 0 && <span key={`ring${kick}`} className={m.ring} aria-hidden="true" />}
        <span className={m.arcs} aria-hidden="true">{arcs.map((a, i) => <Arc key={i} style={a} />)}</span>
        <span className={m.shadow} aria-hidden="true" />
        <span className={m.drop} aria-hidden="true">
          <span key={kick} className={m.rattle}>
            <span className={m.scene}>
              <span className={m.cube}>
                {/* the inside, lit up once the lid is off */}
                <i className={`${m.inner} ${m.inBack}`} /><i className={`${m.inner} ${m.inFront}`} />
                <i className={`${m.inner} ${m.inLeft}`} /><i className={`${m.inner} ${m.inRight}`} />
                <i className={`${m.inner} ${m.inFloor}`} />
                <Face cls={m.front} /><Face cls={m.right} /><Face cls={m.left} /><Face cls={m.back} mark={false} />
                <i className={`${m.face} ${m.bottom}`} />
                <span className={m.lid}>
                  <Face cls={m.lidTop} />
                  <i className={`${m.lidRim} ${m.rimFront}`} /><i className={`${m.lidRim} ${m.rimBack}`} />
                  <i className={`${m.lidRim} ${m.rimLeft}`} /><i className={`${m.lidRim} ${m.rimRight}`} />
                  <i className={m.lidUnder} />
                </span>
                {/* gold light leaking from under the lid when it jumps */}
                <i className={m.leak} />
              </span>
            </span>
          </span>
        </span>
        <span className={m.flash} aria-hidden="true" />
      </button>

      <div className={m.burst} aria-hidden="true">
        {coins.map((c, i) => (
          <i key={i} style={{ '--x': `${c.x}px`, '--y': `${c.y}px`, '--rot': `${c.rot}deg`, animationDelay: `${c.delay}s` } as Css}><Spark size={c.size} /></i>
        ))}
      </div>

      <div className={m.prize}>{children}</div>
      <p className={m.hint} aria-hidden="true">{hits === 0 ? 'Tap to open!' : hits === 1 ? 'Again!' : 'One more!'}</p>
    </div>
  );
}

/** The ember-dark sky behind the box (Frame's backdrop slot). It warms with every tap (hits) and flares gold when the
    lid pops (open): a glow, turning rays and a flash on each tap. */
export function BoxSky({ hits = 0, open }: { hits?: number; open: boolean }) {
  const stars = useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    left: r1(seeded(i, 6) * 100), top: r1(seeded(i, 7) * 100), size: Math.round(2 + seeded(i, 8) * 3), delay: r1(seeded(i, 9) * 3), dur: r1(1.8 + seeded(i, 10) * 2),
  })), []);
  return (
    <div className={m.sky} data-hits={open ? 3 : hits} aria-hidden="true">
      <i className={m.skyWarm} /><i className={m.skyRays} />
      {hits > 0 && <i key={`pulse${hits}`} className={m.skyPulse} />}
      {stars.map((s, i) => <i key={i} className={m.star} style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }} />)}
    </div>
  );
}

/** The prize that rises out of the box: Sparks counting up, or (for a level with no Sparks) the Maker badge */
export function SparksPrize({ amount, run }: { amount: number; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0, last = -1; const t0 = performance.now() + 350;
    const go = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - t0) / 800)), v = Math.round(amount * (1 - (1 - k) ** 3));
      if (v !== last) { if (v > 0) sfx.count(); last = v; setN(v); }
      if (k < 1) raf = requestAnimationFrame(go);
    };
    raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
  }, [amount, run]);
  return <div className={m.sparks} aria-label={`${amount} Sparks`}><Spark size={44} /><b>+{n}</b></div>;
}
