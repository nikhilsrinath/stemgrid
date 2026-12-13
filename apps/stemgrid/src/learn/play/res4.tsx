'use client';

/* Resistor Rock lesson 4, Read the stripes: the colour code as a ladder of ten colours (told), reading a resistor
   band by band (told: first digit, second digit, how many zeros, and the gold band), the stripe factory (set the
   bands to make the values on the order) and the spilled drawer (read each resistor and drop it in its box).

   The code, kept true: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9. On a
   four-band resistor the first two bands are digits and the third says how many zeros follow; the fourth (gold) is the
   tolerance, ±5 %, and marks the end you read towards. */

import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { press, reduced, type Task } from './kit';
import { Ghost, toneOf, useDrop } from './led2';
import { BAND, BAND_X, BigResistor, GOLD, bandsOf, digitsOf, fmtOhms, longOhms, ohmsOf, readOut, type Digits } from './reskit';
import p from './play.module.css';
import r from './res.module.css';

/* ---------------------------------------------------------------- 1. the colour ladder */
const SW = (i: number) => 29 + i * 38;

/** Ten colour swatches, black to white. Beat 1: 0 to 4 light up one by one with their numbers. Beat 2: 5 to 9.
    Beat 3: the trick: black and brown, then the rainbow from red to violet, then grey and white. */
export function ColourLadder({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  useEffect(() => {
    if (stage === 1 || stage === 2) {
      const ts = [0, 1, 2, 3, 4].map(i => setTimeout(() => sfx.blip(i + (stage === 2 ? 5 : 0)), 200 + i * 350));
      return () => ts.forEach(clearTimeout);
    }
    if (stage === 3) sfx.twinkle();
  }, [stage]);
  const lit = (i: number) => (i < 5 ? stage >= 1 : stage >= 2);
  const now = (i: number) => (stage === 1 && i < 5) || (stage === 2 && i >= 5);
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 230" className={`${p.svg} ${r.wide}`} role="img"
        aria-label={['Ten colours, each one a number', 'Black 0, brown 1, red 2, orange 3, yellow 4', 'Green 5, blue 6, violet 7, grey 8, white 9',
          'Black and brown, then the rainbow from red to violet, then grey and white'][stage]}>
        <g transform="translate(200 44) scale(.6)"><BigResistor bands={bandsOf(220)} lead={140} /></g>
        {BAND.map((b, i) => (
          <g key={i} className={`${r.swatch} ${lit(i) ? r.swatchOn : ''} ${now(i) ? r.swatchNow : ''}`} style={{ ['--i' as string]: i % 5 }}>
            <rect x={SW(i) - 15} y="96" width="30" height="46" rx="8" fill={b.c} className={r.swatchBox} />
            <text x={SW(i)} y="170" textAnchor="middle" className={r.swatchNum}>{lit(i) ? i : '?'}</text>
            <text x={SW(i)} y="186" textAnchor="middle" className={r.swatchName}>{b.name}</text>
          </g>
        ))}
        {stage === 3 && (
          <g className={r.rise}>
            <path d={`M${SW(2) - 15} 204Q${(SW(2) + SW(7)) / 2} 226 ${SW(7) + 15} 204`} className={r.rainbowArc} />
            <text x={(SW(2) + SW(7)) / 2} y="200" textAnchor="middle" className={r.okTxt}>the rainbow!</text>
            <path d={`M${SW(0) - 15} 82H${SW(1) + 15}M${SW(8) - 15} 82H${SW(9) + 15}`} className={r.bracket} />
            <text x={(SW(0) + SW(1)) / 2} y="76" textAnchor="middle" className={r.small}>first</text>
            <text x={(SW(8) + SW(9)) / 2} y="76" textAnchor="middle" className={r.small}>last</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. read one */
const RB = { x: 200, y: 74, s: 1.5 };
const bandX = (i: number) => RB.x + BAND_X[4][i] * RB.s;
const BOX_X = [116, 200, 284];

/** A big resistor, read band by band (`example` r220: red, red, brown; r1k: brown, black, red). Beat 1: start at the
    end away from gold: the first band is the first digit. Beat 2: the second band, the second digit. Beat 3: the
    third band, how many zeros: the value. Beat 4: the gold band, within 5 %. */
export function ReadBands({ beat, example }: { beat: number; example: 'r220' | 'r1k' }) {
  const ohms = example === 'r1k' ? 1000 : 220;
  const d = digitsOf(ohms);
  const stage = Math.min(beat, 4);
  useEffect(() => {
    if (stage >= 1 && stage <= 2) sfx.pick();
    if (stage === 3) { sfx.pick(); const t = setTimeout(() => sfx.match(), 700); return () => clearTimeout(t); }
    if (stage === 4) sfx.twinkle();
  }, [stage]);
  const hot = stage >= 1 && stage <= 3 ? stage - 1 : stage === 4 ? 3 : undefined;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${r.wide}`} role="img"
        aria-label={[`A resistor: ${BAND[d[0]].name}, ${BAND[d[1]].name}, ${BAND[d[2]].name} and gold`, `First band, ${BAND[d[0]].name}: the first digit, ${d[0]}`,
          `Second band, ${BAND[d[1]].name}: the second digit, ${d[1]}`, `Third band, ${BAND[d[2]].name}: ${d[2]} zeros. ${longOhms(ohms)}`,
          'The gold band means it is within 5 percent of that'][stage]}>
        <g transform={`translate(${RB.x} ${RB.y}) scale(${RB.s})`}><BigResistor bands={bandsOf(ohms)} lead={124} hot={hot} /></g>
        {stage >= 1 && <g className={r.fadeIn}><text x="40" y="30" className={r.small}>start here</text><path d="M72 36C86 36 96 41 102 50M93 49L102 52L101 43" className={r.kArrow} /></g>}
        {hot !== undefined && <circle key={hot} cx={hot === 3 ? bandX(3) : bandX(hot)} cy={RB.y} r="22" className={p.spot} />}
        {[0, 1, 2].map(i => {
          const on = stage >= i + 1;
          return (
            <g key={i} className={r.digitBox}>
              {on && <path d={`M${bandX(i)} ${RB.y + 32}L${BOX_X[i]} 146`} className={r.leader} />}
              <rect x={BOX_X[i] - 34} y="146" width="68" height="48" rx="12" className={`${r.slotBox} ${on ? r.slotBoxOn : ''}`} />
              {on && <rect x={BOX_X[i] - 34} y="146" width="68" height="8" rx="4" fill={BAND[d[i]].c} className={r.popIn} />}
              <text x={BOX_X[i]} y="182" textAnchor="middle" className={`${r.digit} ${on ? r.popIn : ''}`}>{on ? (i < 2 ? d[i] : `+${'0'.repeat(d[i]) || ' none'}`) : '?'}</text>
              <text x={BOX_X[i]} y="210" textAnchor="middle" className={r.small}>{['1st digit', '2nd digit', 'zeros'][i]}</text>
            </g>
          );
        })}
        {stage >= 3 && (
          <text x="200" y="240" textAnchor="middle" className={`${r.result} ${r.popIn}`}>
            = {longOhms(ohms)}{ohms >= 1000 ? ` = ${fmtOhms(ohms)}` : ''}
          </text>
        )}
        {stage === 4 && (
          <g className={r.rise}>
            <rect x={bandX(3) - 50} y="18" width="100" height="24" rx="12" className={r.chipBox} />
            <text x={bandX(3)} y="34" textAnchor="middle" className={r.chipTxt}>within 5 %</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the stripe factory */
const ORDERS = [220, 1000, 47000];
const START: Digits = [1, 0, 0];

/** A big resistor whose three bands can be set: tap a band, then a colour. The order asks for three values in turn
    (220 Ω, 1 kΩ, 47 kΩ); the value reads out live. Done when all three are made. */
export function RingBuilder({ onTask }: { onTask?: Task }) {
  const [dg, setDg] = useState<Digits>(START);
  const [sel, setSel] = useState(0);
  const [at, setAt] = useState(0);
  const [made, setMade] = useState(false);
  const task = useRef(onTask); task.current = onTask;
  const target = ORDERS[Math.min(at, ORDERS.length - 1)];
  const want = digitsOf(target);
  const value = ohmsOf(dg);
  const match = value === target;
  useEffect(() => {
    if (!match || made) return;
    setMade(true); sfx.match(); setTimeout(() => sfx.twinkle(), 150);
  }, [match, made]);
  useEffect(() => {
    if (!made) return;
    const t = setTimeout(() => {
      if (at + 1 >= ORDERS.length) { sfx.fanfare(); task.current?.(true); return; }
      setAt(a => a + 1); setMade(false); setSel(0);
    }, reduced() ? 300 : 1300);
    return () => clearTimeout(t);
  }, [made, at]);
  const choose = (i: number) => { if (made) return; sfx.tap(); setSel(i); };
  const paint = (n: number) => {
    if (made) return;
    sfx.pick();
    setDg(x => x.map((v, j) => (j === sel ? n : v)) as Digits);
    setSel(s => Math.min(2, s + 1));
  };
  // the hand: the selected band's right colour, or else the first band that is still wrong
  const wrongBand = [0, 1, 2].find(i => dg[i] !== want[i]);
  const hintSwatch = !made && wrongBand !== undefined && dg[sel] !== want[sel] ? want[sel] : null;
  const hintBand = !made && hintSwatch === null && wrongBand !== undefined ? wrongBand : null;
  return (
    <div className={p.scene}>
      <div className={r.order}>
        <span>Make</span><b key={at} className={r.orderVal}>{fmtOhms(target)}</b>
        <span className={r.orderDots} aria-label={`Order ${Math.min(at + 1, 3)} of 3`}>
          {ORDERS.map((o, i) => <i key={o} className={i < at || (i === at && made) ? r.dotDone : i === at ? r.dotNow : ''} />)}
        </span>
      </div>
      <svg viewBox="0 0 400 150" className={`${p.svg} ${r.factory}`} role="img" aria-label={`A resistor reading ${fmtOhms(value)}`}>
        <g transform="translate(200 62) scale(1.6)">
          <BigResistor bands={[...dg.map(v => BAND[v].c), GOLD]} lead={120} />
          {[0, 1, 2].map(i => (
            <rect key={i} x={BAND_X[4][i] - 8} y="-26" width="16" height="52" rx="5" className={`${r.bandHit} ${sel === i ? r.bandSel : ''}`}
              {...press(() => choose(i))} {...(hintBand === i ? { 'data-hint': '' } : {})}
              aria-label={`Band ${i + 1}: ${BAND[dg[i]].name}${sel === i ? ', selected' : ''}`} aria-pressed={sel === i} />
          ))}
        </g>
        <text x="200" y="140" textAnchor="middle" className={`${r.readout} ${match ? r.readoutOk : ''}`}>= {fmtOhms(value)}{match ? ' ✓' : ''}</text>
      </svg>
      <div className={r.palette} role="group" aria-label={`Colours for band ${sel + 1}`}>
        {BAND.map((b, n) => (
          <button key={n} type="button" className={`${r.paint} ${dg[sel] === n ? r.paintOn : ''}`} onClick={() => paint(n)}
            style={{ ['--c' as string]: b.c }} aria-label={`${b.name}, ${n}`} {...(hintSwatch === n ? { 'data-hint': '' } : {})}>
            <i /><b>{n}</b>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. the spilled drawer */
const BOXES = [220, 470, 1000, 10000];
const SPILLED = [1000, 220, 10000, 470];

/** Four resistors spilled out of their drawer, with only their stripes to go by, and four labelled boxes. Drag each
    (or tap it, then a box) into its box; a wrong box reads its stripes out. Done when all four are put away. */
export function DrawerSort({ onTask }: { onTask?: Task }) {
  const ref = useRef<HTMLDivElement>(null);
  const [put, setPut] = useState<number[]>([]);
  const [shake, setShake] = useState<{ box: number; n: number } | null>(null);
  const [msg, setMsg] = useState('');
  const wrongs = useRef(0), told = useRef(false);
  const d = useDrop<string>((piece, slot) => {
    const got = Number(piece), want = Number(slot);
    if (put.includes(want) || put.includes(got) || told.current) return;
    if (got === want) {
      sfx.snap(); setTimeout(() => sfx.match(), 80); setMsg('');
      const next = [...put, got]; setPut(next);
      if (next.length === BOXES.length) { told.current = true; setTimeout(() => { sfx.fanfare(); onTask?.(wrongs.current === 0); }, 700); }
      return;
    }
    wrongs.current += 1; sfx.wrong(); setShake(s => ({ box: want, n: (s?.n ?? 0) + 1 }));
    setMsg(`${readOut(got)}. That’s ${fmtOhms(got)}, not ${fmtOhms(want)}.`);
  });
  const lh = d.hint(SPILLED.map(String).find(o => !put.includes(Number(o))));
  return (
    <div ref={ref} className={p.scene}>
      <div className={r.drawer}>
        {BOXES.map(o => {
          const got = put.includes(o);
          return (
            <button key={shake?.box === o ? `${o}${shake.n}` : o} type="button" {...d.slot(String(o))} {...lh.slot(String(o))} disabled={got}
              className={`${r.bin} ${got ? r.binOn : ''} ${d.over === String(o) ? r.binOver : ''} ${d.held && !got ? r.binWait : ''} ${shake?.box === o ? r.shake : ''}`}
              aria-label={`The ${fmtOhms(o)} box${got ? ': done' : ''}`}>
              <b>{fmtOhms(o)}</b>
              {got && <svg viewBox="-80 -24 160 48" aria-hidden="true" className={r.binRes}><g transform="scale(.9)"><BigResistor bands={bandsOf(o)} lead={84} /></g></svg>}
            </button>
          );
        })}
      </div>
      <div className={r.spill}>
        {SPILLED.map((o, i) => put.includes(o) ? <span key={o} className={r.spillGap} /> : (
          <button key={o} type="button" data-key={i + 1} aria-pressed={d.held === String(o)} aria-label={`A resistor: ${BAND[digitsOf(o)[0]].name}, ${BAND[digitsOf(o)[1]].name}, ${BAND[digitsOf(o)[2]].name}`}
            className={`${r.loose} ${d.held === String(o) ? r.looseHeld : ''} ${d.drag?.piece === String(o) ? r.looseLifted : ''}`}
            style={{ ['--t' as string]: `${(i % 2 ? 1 : -1) * (2 + i)}deg` }} {...d.piece(String(o))} {...lh.piece(String(o))}>
            <svg viewBox="-90 -26 180 52" aria-hidden="true"><BigResistor bands={bandsOf(o)} lead={88} /></svg>
          </button>
        ))}
      </div>
      <p className={p.hintText} role="status" aria-live="polite">{msg}</p>
      <Ghost at={d.drag} tone={toneOf(ref.current)}>
        {d.drag && <span className={r.loose}><svg viewBox="-90 -26 180 52" aria-hidden="true"><BigResistor bands={bandsOf(Number(d.drag.piece))} lead={88} /></svg></span>}
      </Ghost>
    </div>
  );
}
