'use client';

/* LED Land's project, Glow Badge: the badge kit (told), building the badge (pick a colour, push the LED through the
   felt star, slide the coin cell between its legs the right way round, tape it) and fixing the city's three dark
   signs, each with a fault from one of the lessons. The city lighting up again is NeonCity with `relit` (led.tsx).

   Kept true at a child's level:
   - a coin cell needs no resistor: its insides only let a small flow out. Every colour's hill is 3 V or less, so any
     LED lights on its 3 V
   - the coin slides between the legs: the long leg must touch its + face (the big flat one marked +). Seen from the
     back of the badge, the long leg is on the other side, as in a mirror
   - the signs: an LED in backwards (turn it round), a blue LED on one AA (1.5 V can't get it over its 3 V hill: use the
     coin cell), and an LED burnt out on 9 V (a new LED, and a resistor first, or it pops again) */

import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { DockIcon, PartSteps, Shades, reduced, type Task } from './kit';
import { COLOURS, COLOUR_IDS, ColourLed, LedCircuit, ResistorArt, VIEW, outcome, showOf, type Colour, type Show } from './ledkit';
import p from './play.module.css';
import m from './led6.module.css';

/** A five-pointed star centred on (0, 0). */
const star = (R: number, r: number) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r : R;
  return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`;
}).join('') + 'Z';
const STAR = star(92, 40);

/** The felt star, front or back (darker, with the stitching), centred on (0, 0). */
function Felt({ back }: { back?: boolean }) {
  return (
    <g className={back ? m.feltBack : m.felt}>
      <path d={STAR} className={m.feltBody} />
      <path d={star(80, 34)} className={m.stitch} />
      <path d={STAR} className={m.feltSheen} />
    </g>
  );
}

/** A coin cell face on (the + face), centred on (0, 0). */
function CoinFace({ id, r = 28 }: { id: string; r?: number }) {
  return (
    <g>
      <circle cx="3" cy="2" r={r} fill="#4c5263" />
      <circle r={r} fill={`url(#${id}face)`} />
      <circle r={r * .78} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.3" />
      <text y="-4" textAnchor="middle" className={m.coinPlus}>+</text>
      <text y="13" textAnchor="middle" className={m.coinTxt}>3 V</text>
    </g>
  );
}

/* ---------------------------------------------------------------- 1. the kit */
const KIT = ['Coin cell', 'LED', 'Felt star', 'Tape'];
const KIT_AT: [number, number][] = [[196, 168], [276, 150], [96, 124], [338, 184]];

/** The badge kit on the table. Beats 1 to 4: Max shows the coin cell, the LED, the felt star and the tape, one each.
    Beat 5: what they make, a glowing badge. */
export function BadgeKit({ beat }: { beat: number }) {
  const id = 'badgeKit';
  const stage = Math.min(beat, 5);
  const now = stage >= 1 && stage <= 4 ? stage - 1 : -1;
  useEffect(() => {
    if (stage >= 1 && stage <= 4) sfx.pick();
    if (stage === 5) { sfx.whoosh(); const t = setTimeout(() => sfx.twinkle(), 600); return () => clearTimeout(t); }
  }, [stage]);
  const done = stage === 5;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${m.big}`} role="img"
        aria-label={done ? 'The finished glow badge: a felt star with a glowing LED' : `The badge kit: a coin cell, an LED, a felt star and tape${now >= 0 ? `. This is the ${KIT[now].toLowerCase()}` : ''}`}>
        <Shades id={id} />
        <ellipse cx="200" cy="226" rx="178" ry="14" className={m.table} />
        <g className={`${m.kit} ${done ? m.kitAway : ''}`}>
          <g transform="translate(96 124) scale(.62)" className={`${m.item} ${now === 2 ? m.itemOn : ''}`} style={{ ['--i' as string]: 0 }}><Felt /></g>
          <g transform="translate(196 168)" className={`${m.item} ${now === 0 ? m.itemOn : ''}`} style={{ ['--i' as string]: 1 }}><CoinFace id={id} /></g>
          <g transform="translate(276 150) scale(.8)" className={`${m.item} ${now === 1 ? m.itemOn : ''}`} style={{ ['--i' as string]: 2 }}><ColourLed colour="yellow" glow={now === 1 ? .6 : 0} legs={[60, 50]} /></g>
          <g transform="translate(338 184)" className={`${m.item} ${now === 3 ? m.itemOn : ''}`} style={{ ['--i' as string]: 3 }}>
            <ellipse rx="26" ry="26" className={m.tapeRoll} /><ellipse rx="12" ry="12" className={m.tapeHole} /><path d="M18 18L40 34" className={m.tapeEnd} />
          </g>
          {now >= 0 && <circle cx={KIT_AT[now][0]} cy={KIT_AT[now][1] - (now === 1 ? 26 : 0)} r={now === 2 ? 62 : 40} className={p.spot} key={now} />}
        </g>
        {done && (
          <g className={m.made} transform="translate(200 116)">
            <circle r="110" className={m.madeGlow} />
            <Felt />
            <g transform="translate(0 4) scale(.7)"><ColourLed colour="yellow" glow={1} legs={[2, 2]} rays /></g>
          </g>
        )}
      </svg>
      <div className={p.caption}><PartSteps names={KIT} at={done ? KIT.length : now} /></div>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. build the badge */
type Phase = 'colour' | 'poke' | 'cell' | 'tape' | 'done';

/** Build the badge: pick the LED's colour, tap the star to push the LED through, then (on the back) turn the coin
    cell till its + face is towards the long leg and slide it in, then tape it. The badge turns round and glows.
    Sliding the coin in the wrong way round (it stays dark) is a wrong move: turn it and try again. */
export function BadgeBuild({ onTask }: { onTask?: Task }) {
  const id = 'badgeBuild';
  const [phase, setPhase] = useState<Phase>('colour');
  const [colour, setColour] = useState<Colour | null>(null);
  const [plusRight, setPlusRight] = useState(false);   // the coin's + face, seen from the back: towards the right?
  const [inPlace, setIn] = useState(false);
  const [poked, setPoked] = useState(false);
  const [msg, setMsg] = useState('');
  const wrongs = useRef(0), told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (ms: number, f: () => void) => { timers.current.push(setTimeout(f, reduced() ? Math.min(ms, 200) : ms)); };
  const back = phase === 'cell' || phase === 'tape';
  // seen from the back, the long leg is on the right
  const right = inPlace && plusRight;
  const pick = (c: Colour) => { if (phase !== 'colour') return; sfx.pick(); setColour(c); later(500, () => setPhase('poke')); };
  const poke = () => { if (phase !== 'poke' || poked) return; sfx.snap(); setPoked(true); later(900, () => { sfx.whoosh(); setPhase('cell'); }); };
  const slide = () => {
    if (phase !== 'cell' || inPlace) return;
    sfx.snap(); setIn(true);
    if (plusRight) { later(500, () => { sfx.hum(); setMsg(''); setPhase('tape'); }); }
    else { wrongs.current += 1; later(600, () => { sfx.wrong(); setMsg('Dark! Not broken, just backwards: the + face goes on the long leg.'); setIn(false); }); }
  };
  const turnCoin = () => { if (phase !== 'cell' || inPlace) return; sfx.turn(); setPlusRight(x => !x); setMsg(''); };
  const tape = () => {
    if (phase !== 'tape') return;
    sfx.snap(); setPhase('done');
    later(700, () => { sfx.whoosh(); });
    later(1400, () => { sfx.fanfare(); if (!told.current) { told.current = true; task.current?.(wrongs.current === 0); } });
  };
  const c = colour ?? 'yellow';
  const glowing = right || phase === 'done';
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 260" className={p.svg} role="img"
        aria-label={phase === 'colour' ? 'A felt star and an LED: pick its colour' : phase === 'poke' ? 'Push the LED through the middle of the star'
          : phase === 'cell' ? 'The back of the badge: the LED’s legs, long on the right, and a coin cell to slide between them' : phase === 'tape' ? 'The coin cell is in: tape it' : 'The finished badge, glowing'}>
        <Shades id={id} />
        <g key={back ? 'back' : 'front'} className={`${m.badge} ${back ? m.badgeBack : ''}`}>
          {!back ? (
            <g transform="translate(200 128)">
              {phase === 'done' && <circle r="120" className={m.madeGlow} style={{ ['--c' as string]: COLOURS[c].c }} />}
              <Felt />
              {poked || phase === 'done' ? (
                <g transform="translate(0 4) scale(.7)" className={m.through}><ColourLed colour={c} glow={phase === 'done' ? 1 : 0} legs={[2, 2]} rays={phase === 'done'} /></g>
              ) : colour && (
                <g className={m.hover} transform="translate(0 -40) scale(.8)"><ColourLed colour={c} legs={[50, 42]} /></g>
              )}
              {phase === 'poke' && !poked && (
                <g {...{ role: 'button', tabIndex: 0, 'aria-label': 'Push the LED through the star', 'data-hint': '' }} onClick={poke}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); } }} className={m.pokeSpot}>
                  <circle r="26" /><text y="44" textAnchor="middle">push it through</text>
                </g>
              )}
            </g>
          ) : (
            <g transform="translate(200 120)">
              <Felt back />
              {/* the legs out of the back: the long one is on the right now (a mirror) */}
              <path d="M-6 0L-24 22V88" className={m.leg} /><path d="M6 0L24 22V108" className={m.leg} />
              <text x="-38" y="96" textAnchor="end" className={m.legTxt}>short leg</text>
              <text x="38" y="112" className={m.legTxt}>long leg</text>
              {/* the coin cell, edge on: its + face red, its − face blue */}
              <g className={m.coinEdge} style={{ transform: inPlace ? 'translate(0px, 0px)' : 'translate(-128px, 0px)' }}>
                <rect x="-9" y="30" width="18" height="56" rx="3" fill={`url(#${id}st)`} />
                <rect x={plusRight ? 6 : -9} y="30" width="3" height="56" className={m.facePlus} />
                <rect x={plusRight ? -9 : 6} y="30" width="3" height="56" className={m.faceMinus} />
                <text x={plusRight ? 16 : -16} y="62" textAnchor="middle" className={m.plusTxt}>+</text>
                <text x={plusRight ? -16 : 16} y="62" textAnchor="middle" className={m.minusTxt}>−</text>
                {!inPlace && <text y="104" textAnchor="middle" className={m.legTxt}>coin cell</text>}
              </g>
              {phase === 'tape' && <rect x="-42" y="44" width="84" height="26" rx="3" className={m.tape} />}
              {right && <circle cx="0" cy="-2" r="60" className={m.leak} style={{ ['--c' as string]: COLOURS[c].c }} />}
            </g>
          )}
        </g>
        {phase === 'done' && [0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={200 + Math.cos(i) * 130} cy={128 + Math.sin(i * 2) * 90} r="3" className={m.sparkle} style={{ ['--i' as string]: i }} />)}
      </svg>
      <p className={p.hintText} role="status" aria-live="polite">{msg}</p>
      {phase === 'colour' && (
        <div className={m.picker} role="group" aria-label="The LED’s colour">
          {COLOUR_IDS.map((k, i) => (
            <button key={k} type="button" data-key={i + 1} className={m.pick} style={{ ['--c' as string]: COLOURS[k].c }} onClick={() => pick(k)}
              aria-label={`${COLOURS[k].name} LED`} {...(i === 0 ? { 'data-hint': '' } : {})}><i /></button>
          ))}
        </div>
      )}
      {(phase === 'cell' || phase === 'tape') && (
        <div className={p.dock}>
          {phase === 'cell' && <>
            <button type="button" className={p.dockBtn} onClick={turnCoin} disabled={inPlace} {...(!plusRight ? { 'data-hint': '' } : {})}>
              <DockIcon name="back" /><span><b>Turn coin</b>over</span>
            </button>
            <button type="button" className={p.dockBtn} onClick={slide} disabled={inPlace} {...(plusRight ? { 'data-hint': '' } : {})}>
              <DockIcon name="hand" /><span><b>Slide it in</b>between the legs</span>
            </button>
          </>}
          {phase === 'tape' && (
            <button type="button" className={p.dockBtn} onClick={tape} data-hint="">
              <DockIcon name="check" /><span><b>Tape it</b>and turn it round</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- 3. fix the city's signs */
type Fix = 'turn' | 'coin' | 'res' | 'new';
type SignState = { colour: Colour; cell: 'coin' | 'aa' | 'nine'; flip: boolean; res: boolean; burnt: boolean };
const SIGN_ROWS: Record<string, string[]> = {
  heart: ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'],
  arrow: ['0001000', '0001100', '1111110', '0001100', '0001000'],
  bolt: ['00011', '00110', '01100', '11111', '00110', '01100', '11000'],
};
const START: (SignState & { shape: string; name: string })[] = [
  { shape: 'heart', name: 'Heart sign', colour: 'red', cell: 'coin', flip: true, res: false, burnt: false },
  { shape: 'arrow', name: 'Arrow sign', colour: 'blue', cell: 'aa', flip: false, res: false, burnt: false },
  { shape: 'bolt', name: 'Bolt sign', colour: 'yellow', cell: 'nine', flip: false, res: false, burnt: true },
];
const FIXES: { id: Fix; label: string; sub: string }[] = [
  { id: 'turn', label: 'Turn LED', sub: 'round' }, { id: 'coin', label: 'Coin cell', sub: '3 V' },
  { id: 'res', label: 'Resistor', sub: 'add one' }, { id: 'new', label: 'New LED', sub: 'swap in' },
];
const lightOf = (s: SignState) => (s.burnt ? 'popped' : outcome({ cell: s.cell, colour: s.colour, ledFlip: s.flip, resistor: s.res }));

/** What's wrong with a sign, for the hint: the fix that helps next. */
function needs(s: SignState): Fix | null {
  if (s.burnt) return s.cell === 'nine' && !s.res ? 'res' : 'new';
  const o = lightOf(s);
  return o === 'blocked' ? 'turn' : o === 'low' ? 'coin' : o === 'pop' ? 'res' : null;
}

/** A dot sign (each dot one LED), lit or dark. */
function SignArt({ shape, colour, lit }: { shape: string; colour: Colour; lit: boolean }) {
  const rows = SIGN_ROWS[shape], w = rows[0].length, h = rows.length, pitch = 9;
  return (
    <svg viewBox={`${-pitch} ${-pitch} ${(w + 1) * pitch} ${(h + 1) * pitch}`} className={`${m.sign} ${lit ? m.signLit : ''}`} style={{ ['--c' as string]: COLOURS[colour].c }} aria-hidden="true">
      {rows.flatMap((r, j) => [...r].map((b, i) => (b === '1' ? <circle key={`${i},${j}`} cx={i * pitch} cy={j * pitch} r="3.4" style={{ ['--j' as string]: i + j }} /> : null)))}
    </svg>
  );
}

/** LED Land's three dark signs. Tap a sign to see its circuit, then pick the fix: turn the LED round (it's in
    backwards), a coin cell (one AA can't push a blue LED over its 3 V hill), a resistor and a new LED (it burnt out on
    9 V; a new one without a resistor pops again). A fix that isn't needed is a wrong move. Done when all three glow. */
export function CityFix({ onTask }: { onTask?: Task }) {
  const [signs, setSigns] = useState<SignState[]>(START.map(({ shape: _s, name: _n, ...x }) => x));
  const [at, setAt] = useState(0);
  const [surge, setSurge] = useState(false);
  const [msg, setMsg] = useState('');
  const wrongs = useRef(0), told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const lit = signs.map(s => { const o = lightOf(s); return o === 'ok' || o === 'dim'; });
  const all = lit.every(Boolean);
  useEffect(() => {
    if (!all || told.current) return;
    told.current = true;
    const t = setTimeout(() => { sfx.fanfare(); task.current?.(wrongs.current === 0); }, 900);
    return () => clearTimeout(t);
  }, [all]);
  const s = signs[at];
  const apply = (f: Fix) => {
    if (surge || lit[at]) return;
    const wrong = f === 'turn' ? lightOf(s) !== 'blocked' : f === 'coin' ? s.cell === 'coin' : f === 'res' ? s.cell !== 'nine' || s.res : !s.burnt;
    if (wrong) {
      wrongs.current += 1; sfx.wrong();
      setMsg(f === 'turn' ? 'This LED is already the right way round.' : f === 'coin' ? 'It’s on a coin cell already.'
        : f === 'res' ? (s.res ? 'It has a resistor already.' : 'This battery doesn’t need one: the flow is small.') : 'This LED isn’t burnt out.');
      return;
    }
    sfx.snap(); setMsg('');
    const next: SignState = f === 'turn' ? { ...s, flip: !s.flip } : f === 'coin' ? { ...s, cell: 'coin' } : f === 'res' ? { ...s, res: true } : { ...s, burnt: false };
    const o = lightOf(next);
    setSigns(x => x.map((v, i) => (i === at ? next : v)));
    if (o === 'pop') {
      wrongs.current += 1; setSurge(true); sfx.charge(2);
      setTimeout(() => {
        setSurge(false); sfx.pop(); setMsg('Pop! On 9 V it needs a resistor first.');
        setSigns(x => x.map((v, i) => (i === at ? { ...v, burnt: true } : v)));
      }, reduced() ? 200 : 900);
      return;
    }
    if (o === 'ok' || o === 'dim') {
      setTimeout(() => sfx.hum(), 100); setTimeout(() => sfx.twinkle(), 500);
      const nextDark = signs.findIndex((v, i) => i !== at && !lit[i]);
      if (nextDark >= 0) setTimeout(() => setAt(nextDark), 1300);
    }
  };
  const o = lightOf(s);
  const show: Show = surge ? 'surge' : o === 'popped' ? 'popped' : o === 'pop' ? 'off' : showOf(o);
  const want = needs(s);
  return (
    <div className={p.scene}>
      <div className={m.signs} role="group" aria-label="The city’s signs">
        {START.map((x, i) => (
          <button key={x.shape} type="button" data-key={i + 1} aria-pressed={i === at} onClick={() => { sfx.pick(); setAt(i); setMsg(''); }}
            className={`${m.signBtn} ${i === at ? m.signOn : ''} ${lit[i] ? m.signDone : ''}`} aria-label={`${x.name}: ${lit[i] ? 'fixed' : 'dark'}`}>
            <SignArt shape={x.shape} colour={x.colour} lit={lit[i]} />
            {lit[i] && <b>✓</b>}
          </button>
        ))}
      </div>
      <svg viewBox={VIEW} className={p.svg} role="img"
        aria-label={`${START[at].name}: ${show === 'ok' ? 'glowing' : o === 'blocked' ? 'its LED is in backwards' : o === 'low' ? 'one AA can’t push a blue LED' : 'its LED has burnt out on 9 V'}`}>
        <LedCircuit key={`${at}`} cell={s.cell} colour={s.colour} ledFlip={s.flip} resistor={s.res} show={show} />
      </svg>
      <p className={p.hintText} role="status" aria-live="polite">{msg}</p>
      <div className={p.dock} role="group" aria-label="Fixes">
        {FIXES.map(f => (
          <button key={f.id} type="button" className={p.dockBtn} onClick={() => apply(f.id)} disabled={lit[at] || surge}
            {...(want === f.id && !lit[at] ? { 'data-hint': '', 'data-hint-late': '' } : {})}>
            {f.id === 'res' ? <span className={p.dockIcon} aria-hidden="true"><svg viewBox="-12 -32 24 64" className={m.resIcon}><ResistorArt x={0} y={0} /></svg></span>
              : f.id === 'coin' ? <span className={p.dockIcon} aria-hidden="true">3V</span>
              : f.id === 'new' ? <span className={p.dockIcon} aria-hidden="true"><svg viewBox="-24 -70 48 80" className={m.ledIcon}><ColourLed colour={s.colour} legs={[6, 6]} /></svg></span>
              : <DockIcon name="back" />}
            <span><b>{f.label}</b>{f.sub}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
