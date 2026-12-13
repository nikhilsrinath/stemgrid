'use client';

/* LED Land lesson 3, Every colour needs its own push: a row of LEDs in every colour (told: the colour comes from the
   chip, not the plastic; white is a blue chip under a yellow coat), the hill every colour's charges must be pushed
   over (told), an RGB LED to mix light with, and the colour lab: find the push each colour needs.

   The physics, kept true at a child's level:
   - an LED's colour comes from the crystal its chip is made of; the plastic only spreads the light, so a clear LED
     glows in its colour too
   - a white LED is a blue chip under a yellow coat: some blue light gets through, the coat turns the rest yellow,
     and blue and yellow light together look white
   - light mixes by adding: red + green = yellow, red + blue = purple (magenta), green + blue = cyan, all three = white
   - each colour needs about this much push before any charges get through (its "hill"): red and yellow 2 V, green,
     blue and white 3 V. Bluer light carries more energy, so it needs more push. One AA (1.5 V) lights none of them
   - in the lab a small resistor sits in the loop, as it would on a real bench, so turning the dial past the hill
     only makes the LED brighter, never pops it (the next lesson is about why) */

import { useEffect, useId, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { Shades, reduced, type Task } from './kit';
import { CellArt } from './volts';
import { COLOURS, COLOUR_IDS, ColourLed, LedCircuit, VIEW, type Colour } from './ledkit';
import p from './play.module.css';
import m from './led4.module.css';

/* ---------------------------------------------------------------- 1. every colour */
const ROW = [56, 128, 200, 272, 344];
/** each chip's crystal: a little lattice, different for each colour */
const LATTICE: Record<Colour, string> = { red: '1010', yellow: '1100', green: '1001', blue: '0110', white: '0110' };

/** Five LEDs in a row. Beat 0: they light one by one, in every colour. Beat 1: off, and the domes turn water-clear:
    they light again in the same colours, so the colour isn't the plastic. Beat 2: each chip, magnified: a different
    crystal for each colour. Beat 3: the white one up close: a blue chip under a yellow coat, blue and yellow light
    together look white. */
export function LedRainbow({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  const [lit, setLit] = useState(0);
  useEffect(() => {
    if (stage > 1) { setLit(5); if (stage === 2) sfx.zoom(); else sfx.twinkle(); return; }
    if (reduced()) { setLit(5); return; }
    setLit(0);
    const ts = [0, 1, 2, 3, 4].map(i => setTimeout(() => { setLit(i + 1); sfx.blip(i * 2); }, (stage ? 900 : 500) + i * 280));
    if (stage === 1) sfx.unclick();
    return () => ts.forEach(clearTimeout);
  }, [stage]);
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${m.big}`} data-stage={stage} role="img"
        aria-label={['Five LEDs light up: red, yellow, green, blue and white', 'With clear plastic domes they still glow in their colours',
          'Each chip, magnified, is a different crystal', 'A white LED is a blue chip under a yellow coat'][stage]}>
        {COLOUR_IDS.map((c, i) => (
          <g key={c} className={`${m.slot} ${stage === 3 && c !== 'white' ? m.dimmed : ''}`}>
            <g transform={`translate(${ROW[i]} 150) scale(.82)`}>
              <ColourLed colour={c} glow={i < lit ? 1 : 0} legs={[52, 44]} clear={stage >= 1} see={stage === 2} />
            </g>
            <text x={ROW[i]} y="226" textAnchor="middle" className={m.name} style={{ ['--c' as string]: COLOURS[c].c }}>{COLOURS[c].name}</text>
          </g>
        ))}
        {stage === 1 && <text x="200" y="22" textAnchor="middle" className={m.note}>Clear plastic… still coloured!</text>}
        {stage === 2 && COLOUR_IDS.map((c, i) => (
          <g key={c} className={m.tile} style={{ ['--i' as string]: i, ['--c' as string]: COLOURS[c].c }}>
            <path d={`M${ROW[i] + 9} 124L${ROW[i]} 70`} className={m.tileLead} />
            <rect x={ROW[i] - 25} y="20" width="50" height="50" rx="9" className={m.tileBox} />
            {Array.from({ length: 16 }, (_, j) => {
              const x = j % 4, y = Math.floor(j / 4), big = LATTICE[c][(x + y) % 4] === '1';
              return <circle key={j} cx={ROW[i] - 16 + x * 10.7} cy={29 + y * 10.7} r={big ? 3.6 : 2.2} className={big ? m.atomA : m.atomB} />;
            })}
          </g>
        ))}
        {stage === 3 && (
          <g className={m.white}>
            <rect x="60" y="6" width="290" height="112" rx="16" className={m.whiteBox} />
            {/* the blue chip's light: blue below the coat, white once it is through */}
            {[-1, 0, 1].map(i => <path key={i} d={`M${250 + i * 7} 94L${250 + i * 20} 76`} className={m.blueRay} style={{ ['--i' as string]: i + 1 }} />)}
            <ellipse cx="250" cy="72" rx="44" ry="15" className={m.coat} />
            {[-2, -1, 0, 1, 2].map(i => <path key={i} d={`M${250 + i * 13} 54L${250 + i * 27} 20`} className={m.whiteRay} style={{ ['--i' as string]: i + 2 }} />)}
            <rect x="240" y="93" width="20" height="9" rx="2" className={m.blueChip} />
            <path d="M150 34H200M150 74H204M150 98H238" className={m.whiteLead} />
            <text x="76" y="38" className={m.whiteBig}>white light!</text>
            <text x="76" y="78" className={m.whiteTxt}>yellow coat</text>
            <text x="76" y="102" className={m.whiteTxt}>blue chip</text>
            <path d="M344 118V124" className={m.tileLead} />
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. the hill */
const BASE = 196, K = 30;   // the ground, and px of height per volt
const hillPath = (h: number) => `M48 ${BASE}H150C186 ${BASE} 190 ${BASE - h} 220 ${BASE - h}C250 ${BASE - h} 254 ${BASE} 290 ${BASE}H388`;
const HILL_STAGES: { colour: Colour; cell: 'aa' | 'coin' }[] = [
  { colour: 'red', cell: 'aa' }, { colour: 'red', cell: 'coin' }, { colour: 'blue', cell: 'coin' }, { colour: 'blue', cell: 'coin' },
];

/** Tweens a number towards its target. */
function useTween(target: number, ms = 900) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (reduced()) { setV(target); from.current = target; return; }
    const a = from.current, t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2, x = a + (target - a) * e;
      setV(x); from.current = x;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

/** Charges as balls the battery kicks at the LED's hill: a hill as high as the volts that colour needs, and a dashed
    line as high as the battery's push. Beat 0: a red LED (2 V) and one AA (1.5 V): every ball rolls part way up and
    back; it stays dark. Beat 1: a coin cell (3 V): they roll over and it lights. Beat 2: a blue LED's hill is 3 V:
    the coin cell only just gets them over. Beat 3: every colour's hill, side by side, against an AA and a coin cell. */
export function ColourHill({ beat }: { beat: number }) {
  const id = useId().replace(/:/g, '');
  const stage = Math.min(beat, 3);
  const { colour, cell } = HILL_STAGES[stage];
  const need = COLOURS[colour].need, push = cell === 'aa' ? 1.5 : 3;
  const h = useTween(need * K);
  const path = useRef<SVGPathElement>(null);
  const balls = useRef<(SVGCircleElement | null)[]>([]);
  const live = useRef({ push, h }); live.current = { push, h };
  const over = push >= need;
  useEffect(() => {
    if (stage === 3) return;
    const t = setTimeout(() => (over ? sfx.hum() : sfx.wrong()), 1400);
    return () => clearTimeout(t);
  }, [stage, over]);
  useEffect(() => {
    if (stage === 3) return;
    let raf = 0; const t0 = performance.now();
    const tick = (now: number) => {
      const el = path.current; if (!el) { raf = requestAnimationFrame(tick); return; }
      const L = el.getTotalLength(), t = (now - t0) / 1000, { push: v, h: hh } = live.current;
      // how far along a ball with this push gets: until the track rises above the push line
      let reach = L;
      if (v * K < hh - 1) for (let s = 0; s < L; s += 3) if (el.getPointAtLength(s).y < BASE - v * K) { reach = s; break; }
      balls.current.forEach((b, i) => {
        if (!b) return;
        const ph = t * .42 + i / 4;
        const s = reach >= L ? ((ph % 1) * L) : reach * Math.sin(Math.PI * (ph % 1));
        const q = el.getPointAtLength(reduced() ? Math.min(reach, L * .3) * (i + 1) / 4 : s);
        b.setAttribute('cx', q.x.toFixed(1)); b.setAttribute('cy', (q.y - 6).toFixed(1));
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [stage]);
  const top = BASE - h;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${m.big}`} role="img"
        aria-label={stage === 3 ? 'Every colour’s hill: red and yellow 2 V, green, blue and white 3 V; an AA’s 1.5 V gets over none, a coin cell’s 3 V gets over them all'
          : `A ${COLOURS[colour].name.toLowerCase()} LED’s hill is ${need} V; the ${cell === 'aa' ? 'AA’s 1.5 V' : 'coin cell’s 3 V'} push ${over ? 'gets the charges over, and it lights' : 'can’t get them over, so it stays dark'}`}>
        <Shades id={id} />
        {stage < 3 ? (
          <g key="hill" className={m.fade}>
            <path ref={path} d={hillPath(h)} className={m.track} />
            <path d={`${hillPath(h)}V236H48Z`} className={m.hillFill} style={{ ['--c' as string]: COLOURS[colour].c }} />
            {/* the battery's push, and the hill's height */}
            <path d={`M30 ${BASE - push * K}H388`} className={`${m.pushLine} ${over ? m.pushOver : ''}`} />
            <text x="386" y={BASE - push * K - 7} textAnchor="end" className={m.pushTxt}>push {push} V</text>
            <text x="220" y={top - 64} textAnchor="middle" className={m.needTxt} style={{ ['--c' as string]: COLOURS[colour].c }}>{COLOURS[colour].name} needs {need} V</text>
            <g transform={`translate(220 ${top - 10}) scale(.42)`}><ColourLed colour={colour} glow={over ? 1 : 0} legs={[16, 14]} /></g>
            {[0, 1, 2, 3].map(i => <circle key={i} ref={c => { balls.current[i] = c; }} cx="60" cy={BASE - 6} r="6" className={over ? m.ball : m.ballStuck} />)}
            <g transform={`translate(30 ${BASE + 2}) scale(.5)`} key={cell} className={m.cellIn}><CellArt id={id} cell={cell} /></g>
          </g>
        ) : (
          <g key="chart" className={m.fade}>
            <text x="20" y="24" className={m.axis}>push each colour needs</text>
            {COLOUR_IDS.map((c, i) => {
              const x = 60 + i * 54, hh = COLOURS[c].need * 44;
              return (
                <g key={c} className={m.bar} style={{ ['--i' as string]: i, ['--c' as string]: COLOURS[c].c }}>
                  <rect x={x - 18} y={206 - hh} width="36" height={hh} rx="6" />
                  <text x={x} y={200 - hh} textAnchor="middle" className={m.barNum}>{COLOURS[c].need} V</text>
                  <text x={x} y="224" textAnchor="middle" className={m.name} style={{ ['--c' as string]: COLOURS[c].c }}>{COLOURS[c].name}</text>
                </g>
              );
            })}
            <path d={`M30 ${206 - 1.5 * 44}H300`} className={m.pushLine} /><text x="306" y={210 - 1.5 * 44} className={m.pushTxt}>1 AA: 1.5 V</text>
            <path d={`M30 ${206 - 3 * 44}H300`} className={`${m.pushLine} ${m.pushOver}`} /><text x="306" y={210 - 3 * 44} className={m.pushTxt}>coin: 3 V</text>
            <path d="M30 206H300" className={m.base} />
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the RGB LED */
type Rgb = [boolean, boolean, boolean];
const MIX: Record<string, { name: string; c: string }> = {
  '000': { name: 'Off', c: '#2a2647' }, '100': { name: 'Red', c: '#ff3d4f' }, '010': { name: 'Green', c: '#2fe07a' },
  '001': { name: 'Blue', c: '#3f6dff' }, '110': { name: 'Yellow', c: '#ffe43a' }, '101': { name: 'Purple', c: '#e04bff' },
  '011': { name: 'Cyan', c: '#3ae8ff' }, '111': { name: 'White', c: '#ffffff' },
};
const TARGETS = ['110', '101', '111'];
const CHIP: { name: string; c: string }[] = [{ name: 'Red', c: '#ff3d4f' }, { name: 'Green', c: '#2fe07a' }, { name: 'Blue', c: '#3f6dff' }];
const bits = (x: Rgb) => x.map(b => (b ? '1' : '0')).join('');

/** An RGB LED: three chips (red, green, blue) in one dome, with a leg each and one shared leg. Switch the chips on and
    off; the light on the wall is their mix. Make yellow, purple and white. */
export function RgbMix({ onTask }: { onTask?: Task }) {
  const [on, setOn] = useState<Rgb>([false, false, false]);
  const [made, setMade] = useState<string[]>([]);
  const told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const now = bits(on), mix = MIX[now], any = on.some(Boolean);
  useEffect(() => {
    if (!TARGETS.includes(now) || made.includes(now)) return;
    const t = setTimeout(() => {
      sfx.match(); setTimeout(() => sfx.twinkle(), 120);
      const next = [...made, now]; setMade(next);
      if (next.length === TARGETS.length && !told.current) { told.current = true; setTimeout(() => task.current?.(true), 900); }
    }, 350);
    return () => clearTimeout(t);
  }, [now, made]);
  const flip = (i: number) => { sfx.click(); setOn(o => o.map((b, j) => (j === i ? !b : b)) as Rgb); };
  const goal = TARGETS.find(t => !made.includes(t));
  const hintAt = goal ? [0, 1, 2].find(i => (goal[i] === '1') !== on[i]) : undefined;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 230" className={p.svg} role="img" aria-label={any ? `The RGB LED shines ${mix.name.toLowerCase()}` : 'The RGB LED is off'}>
        {/* the wall it shines on */}
        <rect x="214" y="18" width="170" height="180" rx="18" className={m.wall} />
        <circle cx="299" cy="98" r="64" className={m.splash} style={{ fill: mix.c, opacity: any ? .95 : 0 }} />
        <circle cx="299" cy="98" r="40" className={m.splashCore} style={{ opacity: any ? .8 : 0 }} />
        <text x="299" y="186" textAnchor="middle" className={m.mixName} style={{ fill: any ? mix.c : undefined }} key={now}>{any ? mix.name : 'Off'}</text>
        <path d="M160 92L214 70M160 112L214 130" className={m.beam} style={{ stroke: mix.c, opacity: any ? .5 : 0 }} />
        {/* the LED: four legs, the shared one longest */}
        <g transform="translate(110 132) scale(1.6)">
          <circle cx="0" cy="-34" r="40" className={m.halo} style={{ fill: mix.c, opacity: any ? .55 : 0 }} />
          {[-13.5, -4.5, 4.5, 13.5].map((x, i) => <path key={x} d={`M${x * .7} 4V${i === 1 ? 54 : i === 0 ? 46 : 42}`} className={m.leg} />)}
          <path d="M-21 -4V-44A21 21 0 0 1 21 -44V-4Z" className={m.rgbDome} style={{ fill: any ? mix.c : '#e6ecf7' }} />
          {CHIP.map((c, i) => <rect key={c.name} x={-10 + i * 7} y="-30" width="5" height="5" rx="1" fill={on[i] ? c.c : '#3a3550'} className={on[i] ? m.chipOn : ''} style={{ ['--c' as string]: c.c }} />)}
          <path d="M-25 -4H21V4H-25A3 3 0 0 1 -28 1V-1A3 3 0 0 1 -25 -4Z" className={m.rgbRim} />
          <ellipse cx="-10" cy="-50" rx="4" ry="9" fill="#fff" opacity=".5" transform="rotate(18 -10 -50)" />
        </g>
      </svg>
      <div className={m.targets} aria-live="polite">
        {TARGETS.map(t => (
          <span key={t} className={made.includes(t) ? m.targetOn : ''}>
            <i style={{ background: MIX[t].c }} />{made.includes(t) ? `✓ ${MIX[t].name}` : `Make ${MIX[t].name.toLowerCase()}`}
          </span>
        ))}
      </div>
      <div className={p.dock} role="group" aria-label="The three chips">
        {CHIP.map((c, i) => (
          <button key={c.name} type="button" aria-pressed={on[i]} className={`${p.dockBtn} ${on[i] ? p.dockOn : ''}`} onClick={() => flip(i)}
            {...(hintAt === i ? { 'data-hint': '' } : {})}>
            <span className={m.chipDot} style={{ ['--c' as string]: c.c, opacity: on[i] ? 1 : .35 }} aria-hidden="true" />
            <span><b>{c.name}</b>{on[i] ? 'on' : 'off'}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. the colour lab */
const STEP = .5, MAXV = 3;

/** An LED on a push dial (with a small resistor in the loop, as on a real bench). Pick a colour, then turn the push up
    from 0 until it just lights: the chart in the middle records the push each colour needs. Done when all five are
    found. Picking another LED starts its test from 0. */
export function ColourLab({ onTask }: { onTask?: Task }) {
  const [colour, setColour] = useState<Colour>('red');
  const [push, setPush] = useState(0);
  const [found, setFound] = useState<Partial<Record<Colour, number>>>({});
  const told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const need = COLOURS[colour].need, lit = push >= need, over = push - need;
  useEffect(() => {
    if (push !== need || found[colour] != null) return;
    const t = setTimeout(() => {
      sfx.match();
      const next = { ...found, [colour]: need }; setFound(next);
      if (Object.keys(next).length === COLOUR_IDS.length && !told.current) { told.current = true; setTimeout(() => { sfx.fanfare(); task.current?.(true); }, 900); }
    }, 450);
    return () => clearTimeout(t);
  }, [push, need, colour, found]);
  const choose = (c: Colour) => { if (c === colour) return; sfx.snap(); setColour(c); setPush(0); };
  const turn = (d: number) => {
    const v = Math.min(MAXV, Math.max(0, push + d * STEP));
    if (v === push) return;
    sfx.turn(); setPush(v);
    if (v >= need && push < need) setTimeout(() => sfx.hum(), 120);
  };
  const nextColour = COLOUR_IDS.find(c => found[c] == null);
  const needsNew = found[colour] != null && nextColour;
  const status = !lit ? (push === 0 ? 'Turn up the push' : `${push.toFixed(1)} V: still dark`) : over === 0 ? `Lights at ${need} V!` : `${push.toFixed(1)} V: brighter`;
  return (
    <div className={p.scene}>
      <svg viewBox={VIEW} className={p.svg} role="img" aria-label={`A ${COLOURS[colour].name.toLowerCase()} LED on ${push.toFixed(1)} volts: ${lit ? 'it shines' : 'dark'}`}>
        <LedCircuit cell="lab" push={push} colour={colour} resistor show={lit ? 'ok' : 'low'} glow={lit ? Math.min(1, .5 + over * .5) : 0} speed={lit ? 30 + over * 34 : 0}>
          {/* the chart: the push each colour needed */}
          <g className={m.chart}>
            <rect x="88" y="100" width="184" height="60" rx="12" className={m.chartBox} />
            <text x="100" y="113" className={m.chartName}>PUSH NEEDED</text>
            {COLOUR_IDS.map((c, i) => {
              const x = 112 + i * 34, v = found[c], hh = (v ?? 0) * 9;
              return (
                <g key={c} style={{ ['--c' as string]: COLOURS[c].c }} className={c === colour ? m.chartNow : ''}>
                  <rect x={x - 8} y={146 - 27} width="16" height="27" rx="4" className={m.chartTrack} />
                  {v != null && <rect x={x - 8} y={146 - hh} width="16" height={hh} rx="4" className={m.chartBar} />}
                  <text x={x} y={v != null ? 143 - hh + 12 : 137} textAnchor="middle" className={m.chartNum}>{v != null ? `${v}` : '?'}</text>
                  <circle cx={x} cy="152" r="3" fill={COLOURS[c].c} />
                </g>
              );
            })}
          </g>
        </LedCircuit>
      </svg>
      <p className={m.status} aria-live="polite">{status}</p>
      <div className={m.controls}>
        <div className={m.picker} role="group" aria-label="LEDs">
          {COLOUR_IDS.map((c, i) => (
            <button key={c} type="button" data-key={i + 1} aria-pressed={c === colour} aria-label={`${COLOURS[c].name} LED${found[c] != null ? `, needs ${found[c]} V` : ''}`}
              className={`${m.pick} ${c === colour ? m.pickOn : ''} ${found[c] != null ? m.pickDone : ''}`} style={{ ['--c' as string]: COLOURS[c].c }}
              onClick={() => choose(c)} {...(needsNew && c === nextColour ? { 'data-hint': '' } : {})}>
              <i />{found[c] != null && <b>✓</b>}
            </button>
          ))}
        </div>
        <div className={m.dial} role="group" aria-label="The push dial">
          <button type="button" className={m.dialBtn} onClick={() => turn(-1)} disabled={push <= 0} aria-label="Less push">−</button>
          <span>push</span>
          <button type="button" className={m.dialBtn} onClick={() => turn(1)} disabled={push >= MAXV} aria-label="More push"
            {...(!needsNew && found[colour] == null ? { 'data-hint': '' } : {})}>+</button>
        </div>
      </div>
    </div>
  );
}
