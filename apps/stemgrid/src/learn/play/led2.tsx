'use client';

/* The rest of LED Land lesson 1 (Meet the LED): the old bulb against the LED, the hunt for LEDs in everyday things,
   and the two tasks (label the LED, build its symbol). The told scenes and the LED drawing are in led.tsx.

   The physics, kept true at a child's level:
   - an old (filament) bulb turns most of its energy into heat, so its glass gets too hot to touch; an LED turns far
     more of it into light, so it stays cool
   - an old bulb lasts about 1,000 hours and an LED about 25,000: at a few hours a day, about a year against about 25
     years, so one LED outlasts about 25 bulbs
   - a TV remote's LED gives out infrared light: invisible to our eyes, but a phone camera sees it flash */

import { useEffect, useId, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { sfx } from '@/onboard/sound';
import { reduced, type Task } from './kit';
import { LedArt, LedDefs, SymbolArt } from './led';
import p from './play.module.css';
import l from './led2.module.css';

/* ---------------------------------------------------------------- 5. old bulb vs LED */
const YEARS = 25, RUN_MS = 7500;

/** An old bulb and an LED, on the same power. Beat 0: both shine. Beat 1: the thermometers: the bulb's shoots up and
    heat shimmers off its glass, the LED's barely moves. Beat 2: the years fast-forward; every year the bulb burns out
    and a new one goes in (the pile of dead bulbs grows), while the one LED shines on to year 25. */
export function CoolRace({ beat }: { beat: number }) {
  const id = useId().replace(/:/g, '');
  const stage = Math.min(beat, 2);
  const [year, setYear] = useState(0);
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    if (stage === 1) { const t = setTimeout(() => sfx.flame(), 400); return () => clearTimeout(t); }
    if (stage !== 2) return;
    if (reduced()) { setYear(YEARS); return; }
    let raf = 0, last = 0, t0 = 0;
    const ts: ReturnType<typeof setTimeout>[] = [];
    const tick = (now: number) => {
      if (!t0) t0 = now;
      const y = Math.min(YEARS, ((now - t0) / RUN_MS) * YEARS);
      setYear(y);
      const whole = Math.floor(y);
      if (whole > last) {
        last = whole; setFlash(true); sfx.unclick();
        ts.push(setTimeout(() => setFlash(false), 140));
      }
      if (y < YEARS) raf = requestAnimationFrame(tick);
      else ts.push(setTimeout(() => { sfx.match(); sfx.twinkle(); }, 200));
    };
    const start = setTimeout(() => { raf = requestAnimationFrame(tick); }, 600);
    return () => { clearTimeout(start); cancelAnimationFrame(raf); ts.forEach(clearTimeout); };
  }, [stage]);
  const used = Math.floor(year), end = year >= YEARS;
  const bulbOn = !flash;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${l.race}`} data-stage={stage} role="img"
        aria-label={stage === 0 ? 'An old bulb and an LED, both shining' : stage === 1 ? 'The old bulb gets too hot to touch; the LED stays cool'
          : `Year ${used}: ${used} old bulbs have burnt out, and the one LED is still shining`}>
        <LedDefs id={id} />
        <defs>
          <radialGradient id={`${id}warm`}><stop offset=".15" stopColor="#fff6cc" stopOpacity=".95" /><stop offset=".5" stopColor="#ffc24a" stopOpacity=".45" /><stop offset="1" stopColor="#ff9a1c" stopOpacity="0" /></radialGradient>
          <linearGradient id={`${id}screw`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d7386" /><stop offset=".35" stopColor="#e6e9f0" /><stop offset="1" stopColor="#6d7386" /></linearGradient>
        </defs>
        <path d="M200 40V200" className={l.divide} />
        <text x="105" y="18" textAnchor="middle" className={l.title}>Old bulb</text>
        <text x="295" y="18" textAnchor="middle" className={l.title}>LED</text>

        {/* the old bulb */}
        <g className={`${l.bulb} ${bulbOn ? l.bulbOn : ''}`}>
          <circle cx="105" cy="84" r="70" fill={`url(#${id}warm)`} className={l.warm} />
          <path d="M91 114C68 101 71 50 105 50C139 50 142 101 119 114L117 124H93Z" className={l.glass} />
          <path d="M97 114V98L101 90L105 98L109 90L113 98V114" className={l.filament} />
          <path d="M84 70C86 60 93 55 100 54" className={l.glint} />
          {[124, 130, 136].map(y => <rect key={y} x="92" y={y} width="26" height="5" rx="2" fill={`url(#${id}screw)`} />)}
          <path d="M98 142H112L109 148H101Z" fill="#3a3f52" />
          {stage === 1 && [0, 1, 2].map(i => <path key={i} d={`M${88 + i * 17} 46q-5 -6 0 -12`} className={l.heat} style={{ ['--i' as string]: i }} />)}
        </g>
        {/* the LED */}
        <g transform="translate(295 118) scale(1.05)"><LedArt id={id} glow={1} legs={[34, 28]} /></g>

        {/* the thermometers */}
        <g className={l.thermos}>
          {[{ x: 166, hot: true }, { x: 352, hot: false }].map(t => {
            const level = stage === 0 ? .18 : t.hot ? .94 : .24;
            return (
              <g key={t.x} className={t.hot ? l.hot : l.cool}>
                <rect x={t.x - 6} y="52" width="12" height="94" rx="6" className={l.tube} />
                <rect x={t.x - 3} y="56" width="6" height="92" rx="3" className={l.mercury} style={{ transform: `scaleY(${level})` }} />
                <circle cx={t.x} cy="150" r="9" className={l.mercuryBulb} />
                {[0, 1, 2, 3].map(i => <path key={i} d={`M${t.x + 6} ${64 + i * 20}h4`} className={l.notch} />)}
              </g>
            );
          })}
          {stage === 1 && <>
            <text x="105" y="182" textAnchor="middle" className={l.hotTxt}>Too hot to touch!</text>
            <text x="295" y="182" textAnchor="middle" className={l.coolTxt}>Cool to touch</text>
          </>}
        </g>

        {/* the years go by */}
        {stage === 2 && <>
          <text x="105" y="170" textAnchor="middle" className={l.countTxt}>{used === 0 ? 'Bulbs used: 1' : `Bulbs burnt out: ${used}`}</text>
          {Array.from({ length: used }, (_, i) => {
            const x = 44 + (i % 13) * 10, y = 184 + Math.floor(i / 13) * 14;
            return <g key={i} className={l.dead}><circle cx={x} cy={y} r="4" /><rect x={x - 2.4} y={y + 3} width="4.8" height="4" rx="1" /></g>;
          })}
          <text x="295" y="170" textAnchor="middle" className={l.countTxt}>LEDs used: 1</text>
          {end && <text x="295" y="192" textAnchor="middle" className={l.stillTxt}>Still shining!</text>}
          <text x="200" y="226" textAnchor="middle" className={l.year}>Year {used}</text>
          <rect x="120" y="234" width="160" height="6" rx="3" className={l.yearTrack} />
          <rect x="120" y="234" width={160 * (year / YEARS)} height="6" rx="3" className={l.yearFill} />
        </>}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 6. LEDs everywhere */
type HuntId = 'traffic' | 'torch' | 'fairy' | 'phone' | 'remote';
const HUNT: { id: HuntId; name: string; fact: string }[] = [
  { id: 'traffic', name: 'Traffic light', fact: 'Each lamp is a bunch of LEDs. They last for years, so nobody has to climb up and change a bulb.' },
  { id: 'torch', name: 'Torch', fact: 'One bright white LED. It hardly gets warm, so the batteries last much longer.' },
  { id: 'fairy', name: 'Fairy lights', fact: 'A string of tiny LEDs, in every colour.' },
  { id: 'phone', name: 'Phone', fact: 'LEDs light up its screen, and the camera’s flash is an LED too.' },
  { id: 'remote', name: 'TV remote', fact: 'Its LED gives out infrared light, invisible to your eyes! A phone camera can see it flash.' },
];
const FAIRY = ['#ff4f8b', '#ffd23f', '#39e6ff', '#7cff6b', '#a78bff', '#ff8a3d', '#ffffff'];

function HuntArt({ id, on }: { id: HuntId; on: boolean }) {
  switch (id) {
    case 'traffic': return (
      <g>
        <rect x="56" y="88" width="8" height="12" fill="#3a3f55" />
        <rect x="40" y="6" width="40" height="84" rx="9" fill="#262a3e" stroke="#3a3f58" strokeWidth="1.5" />
        {[['#ff3b3b', 24], ['#ffb020', 48], ['#2fe07a', 72]].map(([c, y], i) => (
          <g key={i} className={on ? l.tlOn : ''} style={{ ['--c' as string]: c as string, ['--i' as string]: i }}>
            <circle cx="60" cy={y} r="10" className={l.tlLamp} />
            {[[0, 0], [-4.5, -3], [4.5, -3], [-4.5, 3], [4.5, 3], [0, -6], [0, 6]].map(([dx, dy], j) => <circle key={j} cx={60 + dx} cy={(y as number) + dy} r="1.5" className={l.tlDot} />)}
          </g>
        ))}
      </g>
    );
    case 'torch': return (
      <g>
        {on && <path d="M98 32L124 14V86L98 70Z" className={l.beam} />}
        <rect x="14" y="40" width="62" height="22" rx="7" fill="#3a3f57" />
        <rect x="30" y="36" width="12" height="6" rx="2" fill="#ff4f8b" />
        <path d="M76 34L96 28V74L76 68Z" fill="#50566f" />
        <ellipse cx="96" cy="51" rx="3.5" ry="22" fill={on ? '#fffbe6' : '#2b2f43'} />
        <circle cx="97" cy="51" r="3" fill={on ? '#fff' : '#555b72'} className={on ? l.torchLed : ''} />
      </g>
    );
    case 'fairy': return (
      <g>
        <path d="M4 22Q60 74 116 22" fill="none" stroke="#5a6078" strokeWidth="1.6" />
        {FAIRY.map((c, i) => {
          const t = (i + .5) / FAIRY.length, x = 4 + 112 * t, y = 22 + 52 * 4 * t * (1 - t) * .5 + 4;
          return <g key={i} style={{ ['--c' as string]: c, ['--i' as string]: i }} className={on ? l.fairyOn : ''}>
            <path d={`M${x} ${y - 2}v4`} stroke="#5a6078" strokeWidth="2" />
            <ellipse cx={x} cy={y + 6} rx="3.4" ry="4.6" className={l.fairy} />
          </g>;
        })}
      </g>
    );
    case 'phone': return (
      <g>
        <rect x="38" y="6" width="44" height="88" rx="9" fill="#1d2030" stroke="#3a3f58" strokeWidth="1.5" />
        <rect x="42" y="16" width="36" height="66" rx="3" className={on ? l.screenOn : l.screen} />
        {on && [0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={46 + (i % 3) * 11} y={22 + Math.floor(i / 3) * 12} width="7" height="7" rx="2" className={l.app} style={{ ['--i' as string]: i }} />)}
        <circle cx="60" cy="11" r="1.6" fill="#3a3f58" />
        <circle cx="72" cy="11" r="2.6" className={on ? l.flashOn : l.flashOff} />
      </g>
    );
    case 'remote': return (
      <g>
        <g transform="rotate(-18 60 54)">
          <rect x="46" y="12" width="28" height="84" rx="11" fill="#2a2d40" stroke="#3a3f58" strokeWidth="1.5" />
          {on && <circle cx="60" cy="16" r="11" className={l.irHalo} />}
          <circle cx="60" cy="16" r="3.8" fill={on ? '#e9d4ff' : '#3c2f48'} className={on ? l.irOn : ''} />
          {[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={54 + (i % 2) * 12} cy={34 + Math.floor(i / 2) * 12} r="3.4" fill="#454a62" />)}
          <rect x="53" y="74" width="14" height="5" rx="2.5" fill="#ff4f8b" />
        </g>
        {on && <g className={l.camView}>
          <path d="M14 10H6V18M106 10H114V18M14 92H6V84M106 92H114V84" />
          <text x="60" y="13" textAnchor="middle">camera view</text>
        </g>}
      </g>
    );
  }
}

/** Five everyday things, switched off. Tap each to switch it on and see its LEDs (the remote's only show through a
    camera). Done when all five are on. */
export function LedHunt({ onTask }: { onTask?: Task }) {
  const [on, setOn] = useState<HuntId[]>([]);
  const [last, setLast] = useState<HuntId | null>(null);
  const told = useRef(false);
  const tap = (k: HuntId) => {
    setLast(k);
    if (on.includes(k)) { sfx.pick(); return; }
    sfx.click(); setTimeout(() => sfx.twinkle(), 120);
    const next = [...on, k]; setOn(next);
    if (next.length === HUNT.length && !told.current) { told.current = true; setTimeout(() => onTask?.(true), 900); }
  };
  const now = HUNT.find(x => x.id === last);
  return (
    <div className={`${p.scene} ${l.huntScene}`}>
      <div className={l.hunt}>
        {HUNT.map((h, i) => {
          const lit = on.includes(h.id);
          return (
            <button key={h.id} type="button" data-key={i + 1} aria-pressed={lit} {...(HUNT.find(x => !on.includes(x.id))?.id === h.id ? { 'data-hint': '' } : {})} className={`${l.huntCard} ${lit ? l.huntOn : ''} ${last === h.id ? l.huntLast : ''}`}
              style={{ animationDelay: `${.1 + i * .07}s` }} onClick={() => tap(h.id)} aria-label={lit ? `${h.name}: ${h.fact}` : `Switch on the ${h.name}`}>
              <svg viewBox="0 0 120 104" aria-hidden="true"><HuntArt id={h.id} on={lit} /></svg>
              <span className={l.huntName}>{h.name}{lit && <i aria-hidden="true">✓</i>}</span>
            </button>
          );
        })}
      </div>
      <div className={p.caption} aria-live="polite">
        {now ? <p key={now.id} className={p.fact}><b>{now.name}</b>{now.fact}</p>
          : <p className={p.factHint}>Tap each thing to switch it on</p>}
        <span className={l.found}>{on.length} of {HUNT.length} found</span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- drag, or tap then tap */
/** Pieces dragged (or tapped, then a spot tapped) onto spots. `drop` gets the piece and the spot's id. */
export function useDrop<P extends string>(drop: (piece: P, slot: string) => void) {
  const [held, setHeld] = useState<P | null>(null);
  const [drag, setDrag] = useState<{ piece: P; x: number; y: number } | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const down = useRef<{ piece: P; x: number; y: number; moved: boolean } | null>(null), dragged = useRef(false);
  const slotAt = (x: number, y: number) => (document.elementFromPoint(x, y)?.closest('[data-slot]') as HTMLElement | null)?.dataset.slot ?? null;
  const piece = (k: P) => ({
    onPointerDown: (e: RPointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      down.current = { piece: k, x: e.clientX, y: e.clientY, moved: false };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: RPointerEvent<HTMLElement>) => {
      const d = down.current; if (!d) return;
      if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
      if (!d.moved) { d.moved = true; sfx.pick(); setHeld(null); }
      setDrag({ piece: d.piece, x: e.clientX, y: e.clientY }); setOver(slotAt(e.clientX, e.clientY));
    },
    onPointerUp: (e: RPointerEvent<HTMLElement>) => {
      const d = down.current; down.current = null;
      if (!d?.moved) return;
      dragged.current = true; setDrag(null); setOver(null);
      const s = slotAt(e.clientX, e.clientY);
      if (s) drop(d.piece, s);
    },
    onPointerCancel: () => { down.current = null; setDrag(null); setOver(null); },
    onClick: () => { if (dragged.current) { dragged.current = false; return; } sfx.pick(); setHeld(h => (h === k ? null : k)); },
  });
  const slot = (id: string) => ({ 'data-slot': id, onClick: () => { if (held) { const h = held; setHeld(null); drop(h, id); } } });
  /** The tap hint for "put `next` in its slot (named the same)": the piece, then where it goes; holding one, its slot. */
  const hint = (next: P | undefined) => ({
    piece: (k: P) => (!held && k === next ? { 'data-hint': '' } : {}),
    slot: (id: string) => (held ? (id === held ? { 'data-hint': '' } : {}) : id === next ? { 'data-hint-to': '' } : {}),
  });
  return { held, drag, over, piece, slot, hint };
}

/** The piece following the finger while it is dragged, over everything (in a portal, so it is never clipped). */
export function Ghost({ at, tone, children }: { at: { x: number; y: number } | null; tone: string; children: React.ReactNode }) {
  if (!at || typeof document === 'undefined') return null;
  return createPortal(
    <div className={l.ghost} style={{ left: at.x, top: at.y, ['--tone' as string]: tone }} aria-hidden="true">{children}</div>, document.body);
}
export const toneOf = (el: HTMLElement | null) => (el ? getComputedStyle(el).getPropertyValue('--tone').trim() : '') || '#ff4f8b';

/* ---------------------------------------------------------------- 7. label the LED */
type TagId = 'plus' | 'minus' | 'chip';
const TAGS: { id: TagId; text: string }[] = [
  { id: 'minus', text: '− short leg' },
  { id: 'chip', text: 'Glowing chip' },
  { id: 'plus', text: '+ long leg' },
];
/** the spots, in the board's 400 × 230 drawing: where the tag sits and the point on the LED it labels. The LED is
    mirrored, so its long leg is on the right. */
const SPOTS: Record<TagId, { box: [number, number]; at: [number, number] }> = {
  chip: { box: [314, 60], at: [188, 80] },
  plus: { box: [326, 200], at: [232, 206] },
  minus: { box: [74, 182], at: [168, 190] },
};
const LABEL_HINT: Record<string, string> = {
  'plus:minus': 'That’s the short leg. The + tag goes on the long one.',
  'minus:plus': 'That’s the long leg. The − tag goes on the short one.',
  'chip:plus': 'The chip is up inside the dome, where the light comes from.',
  'chip:minus': 'The chip is up inside the dome, where the light comes from.',
  'plus:chip': 'That’s the chip! The legs are down below.',
  'minus:chip': 'That’s the chip! The legs are down below.',
};

/** An LED, mirrored (long leg on the right) with its legs bent apart, and three empty tags. Drag each tag (or tap it,
    then tap a spot) to where it belongs. A wrong spot shakes and says why. When all three are right, the LED lights. */
export function LedLabel({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const ref = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState<TagId[]>([]);
  const [shake, setShake] = useState<{ slot: string; n: number } | null>(null);
  const [hint, setHint] = useState('');
  const wrongs = useRef(0);
  const done = placed.length === TAGS.length;
  const d = useDrop<TagId>((tag, slot) => {
    if (placed.includes(slot as TagId)) return;
    if (tag === slot) {
      sfx.snap(); setTimeout(() => sfx.match(), 80); setHint('');
      const next = [...placed, tag]; setPlaced(next);
      if (next.length === TAGS.length) setTimeout(() => { sfx.hum(); setTimeout(() => sfx.twinkle(), 400); onTask?.(wrongs.current === 0); }, 500);
    } else {
      wrongs.current += 1; sfx.wrong();
      setShake(s => ({ slot, n: (s?.n ?? 0) + 1 })); setHint(LABEL_HINT[`${tag}:${slot}`] ?? 'Not there. Try another spot.');
    }
  });
  const lh = d.hint(TAGS.find(t => !placed.includes(t.id))?.id);
  return (
    <div ref={ref} className={`${p.scene} ${l.taskScene}`}>
      <div className={l.board}>
        <svg viewBox="0 0 400 230" className={l.boardSvg} role="img" aria-label={done ? 'The LED, labelled and glowing' : 'An LED with its legs bent apart, and three empty labels'}>
          <LedDefs id={id} />
          <ellipse cx="200" cy="222" rx="90" ry="6" className={p.ground} />
          <g transform="translate(200 110) scale(-1.05 1.05)"><LedArt id={id} glow={done ? 1 : .12} legs={[92, 76]} shape="splay" rays={done} /></g>
          {(Object.keys(SPOTS) as TagId[]).map(k => {
            const s = SPOTS[k];
            return <g key={k} className={`${l.leadLine} ${placed.includes(k) ? l.leadDone : ''}`}>
              <path d={`M${s.at[0]} ${s.at[1]}L${s.box[0] + (s.box[0] > 200 ? -56 : 56)} ${s.box[1]}`} /><circle cx={s.at[0]} cy={s.at[1]} r="3.5" />
            </g>;
          })}
        </svg>
        {(Object.keys(SPOTS) as TagId[]).map(k => {
          const s = SPOTS[k], got = placed.includes(k), tag = TAGS.find(t => t.id === k)!;
          return (
            <button key={shake?.slot === k ? `${k}${shake.n}` : k} type="button" {...d.slot(k)} {...lh.slot(k)} disabled={got}
              className={`${l.spot} ${got ? l.spotDone : ''} ${d.over === k ? l.spotOver : ''} ${d.held && !got ? l.spotWait : ''} ${shake?.slot === k ? l.shake : ''}`}
              style={{ left: `${(s.box[0] / 400) * 100}%`, top: `${(s.box[1] / 230) * 100}%` }}
              aria-label={got ? tag.text : `An empty label${d.held ? `: put ${TAGS.find(t => t.id === d.held)!.text} here` : ''}`}>
              {got ? tag.text : '?'}
            </button>
          );
        })}
      </div>
      {!done && <div className={l.tray}>
        {TAGS.map((t, i) => placed.includes(t.id) ? <span key={t.id} className={l.trayGap} /> : (
          <button key={t.id} type="button" data-key={i + 1} aria-pressed={d.held === t.id}
            className={`${l.chipTag} ${d.held === t.id ? l.chipHeld : ''} ${d.drag?.piece === t.id ? l.chipLifted : ''}`} {...d.piece(t.id)} {...lh.piece(t.id)}>{t.text}</button>
        ))}
      </div>}
      <p className={l.hint} role="status" aria-live="polite">{hint}</p>
      <Ghost at={d.drag} tone={toneOf(ref.current)}><span className={l.chipTag}>{TAGS.find(t => t.id === d.drag?.piece)?.text}</span></Ghost>
    </div>
  );
}

/* ---------------------------------------------------------------- 8. build the symbol */
type PieceId = 'tri' | 'bar' | 'arrows' | 'zigzag' | 'bulb';
const PIECES: PieceId[] = ['zigzag', 'arrows', 'tri', 'bulb', 'bar'];
const PIECE_NAME: Record<PieceId, string> = { tri: 'triangle', bar: 'bar', arrows: 'two little arrows', zigzag: 'zigzag', bulb: 'circle with a cross' };
/** the three spots, in the board's 400 × 200 drawing: the box each one covers */
const SLOTS: Record<'tri' | 'bar' | 'arrows', [number, number, number, number]> = {
  tri: [160, 78, 56, 64], bar: [222, 74, 22, 72], arrows: [214, 18, 56, 48],
};
function PieceArt({ id }: { id: PieceId }) {
  switch (id) {
    case 'tri': return <path d="M10 8V56L50 32Z" className={l.pTri} />;
    case 'bar': return <path d="M30 4V60" className={l.pStroke} />;
    case 'arrows': return <g className={l.pRays}><path d="M10 52L28 34M24 58L42 40" /><path d="M19 34H28V43M33 40H42V49" /></g>;
    case 'zigzag': return <path d="M2 32H10L15 18L25 46L35 18L45 46L50 32H58" className={l.pStroke} />;
    case 'bulb': return <g className={l.pStroke}><circle cx="30" cy="32" r="18" /><path d="M17 19L43 45M43 19L17 45" /></g>;
  }
}
const SYMBOL_HINT: Record<string, string> = {
  zigzag: 'That zigzag is a resistor’s symbol. You’ll meet it on Resistor Rock!',
  bulb: 'That’s an old bulb’s symbol: a circle with a cross.',
};

/** The LED's symbol with three empty spots (the triangle, the bar, the light arrows) between its two wires, and five
    pieces to choose from: the three right ones, a resistor's zigzag and a bulb's circle. Drag (or tap, then tap a
    spot) each into place. Finished, charges flow through it and its light arrows glow. */
export function SymbolBuild({ onTask }: { onTask?: Task }) {
  const ref = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState<PieceId[]>([]);
  const [shake, setShake] = useState<{ slot: string; n: number } | null>(null);
  const [hint, setHint] = useState('');
  const wrongs = useRef(0);
  const done = placed.length === 3;
  const d = useDrop<PieceId>((piece, slot) => {
    if (placed.includes(slot as PieceId)) return;
    if (piece === slot) {
      sfx.snap(); setTimeout(() => sfx.match(), 80); setHint('');
      const next = [...placed, piece]; setPlaced(next);
      if (next.length === 3) setTimeout(() => { sfx.fanfare(); onTask?.(wrongs.current === 0); }, 500);
    } else {
      wrongs.current += 1; sfx.wrong();
      setShake(s => ({ slot, n: (s?.n ?? 0) + 1 }));
      setHint(SYMBOL_HINT[piece] ?? 'Good piece, wrong spot! Look at the dashed shapes.');
    }
  });
  const sh = d.hint((Object.keys(SLOTS) as PieceId[]).find(k => !placed.includes(k)));
  return (
    <div ref={ref} className={`${p.scene} ${l.taskScene}`}>
      <div className={`${l.board} ${l.symBoard} ${done ? l.symDone : ''}`}>
        <svg viewBox="0 0 400 200" className={l.boardSvg} role="img" aria-label={done ? 'The finished LED symbol, with charges flowing through it' : 'An LED symbol with three empty spots'}>
          <path d="M56 110H160M233 110H344" className={l.wireLine} />
          <circle cx="56" cy="110" r="5" className={l.wireEnd} /><circle cx="344" cy="110" r="5" className={l.wireEnd} />
          <text x="56" y="92" textAnchor="middle" className={l.plusTxt}>+</text>
          <text x="344" y="92" textAnchor="middle" className={l.minusTxt}>−</text>
          {/* the dashed ghosts of the missing pieces */}
          {!placed.includes('tri') && <path d="M164 82V138L212 110Z" className={l.ghostShape} />}
          {!placed.includes('bar') && <path d="M233 78V142" className={l.ghostShape} />}
          {!placed.includes('arrows') && <path d="M222 58L240 40M236 64L254 46" className={l.ghostShape} />}
          {/* the pieces in place */}
          {placed.includes('tri') && <path d="M164 82V138L212 110Z" className={`${l.pTri} ${l.landed}`} />}
          {placed.includes('bar') && <path d="M233 78V142" className={`${l.pStroke} ${l.landed}`} />}
          {placed.includes('arrows') && <g className={`${l.pRays} ${l.landed} ${done ? l.raysLive : ''}`}><path d="M222 58L240 40M236 64L254 46" /><path d="M231 40H240V49M245 46H254V55" /></g>}
          {placed.includes('tri') && placed.includes('bar') && <path d="M212 110H233" className={l.wireLine} />}
          {done && [0, 1, 2, 3].map(i => <circle key={i} cx="56" cy="110" r="5" className={l.flowDot} style={{ ['--i' as string]: i }} />)}
        </svg>
        {(Object.keys(SLOTS) as (keyof typeof SLOTS)[]).map(k => {
          const [x, y, w, h] = SLOTS[k], got = placed.includes(k);
          return got ? null : (
            <button key={shake?.slot === k ? `${k}${shake.n}` : k} type="button" {...d.slot(k)} {...sh.slot(k)}
              className={`${l.slotHit} ${d.over === k ? l.spotOver : ''} ${d.held ? l.spotWait : ''} ${shake?.slot === k ? l.shake : ''}`}
              style={{ left: `${(x / 400) * 100}%`, top: `${(y / 200) * 100}%`, width: `${(w / 400) * 100}%`, height: `${(h / 200) * 100}%` }}
              aria-label={`An empty spot for the ${k === 'tri' ? 'middle' : k === 'bar' ? 'piece after the middle' : 'piece above'}${d.held ? `: put the ${PIECE_NAME[d.held]} here` : ''}`} />
          );
        })}
      </div>
      {!done && <div className={l.tray}>
        {PIECES.map((k, i) => placed.includes(k) ? <span key={k} className={`${l.trayGap} ${l.pieceGap}`} /> : (
          <button key={k} type="button" data-key={i + 1} aria-pressed={d.held === k} aria-label={`The ${PIECE_NAME[k]}`}
            className={`${l.piece} ${d.held === k ? l.chipHeld : ''} ${d.drag?.piece === k ? l.chipLifted : ''}`} {...d.piece(k)} {...sh.piece(k)}>
            <svg viewBox="0 0 60 64" aria-hidden="true"><PieceArt id={k} /></svg>
          </button>
        ))}
      </div>}
      <p className={l.hint} role="status" aria-live="polite">{done ? '' : hint}</p>
      <Ghost at={d.drag} tone={toneOf(ref.current)}>
        {d.drag && <span className={l.piece}><svg viewBox="0 0 60 64" aria-hidden="true"><PieceArt id={d.drag.piece} /></svg></span>}
      </Ghost>
    </div>
  );
}
