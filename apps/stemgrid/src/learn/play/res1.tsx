'use client';

/* Resistor Rock lesson 1, Meet the resistor: the rock and its dark lighthouse (told), the resistor and what "resist"
   means (told, a squeeze in the flow), its five parts (told one by one, or tapped to explore), its two symbols (told),
   the flip test (turn the resistor and the LED round in a 9 V loop) and the hunt for resistors in a jumbled parts box.

   Kept true at a child's level (the physics is reskit.tsx's):
   - a carbon-film resistor is a ceramic core coated with a thin film of carbon, cut into a spiral so the charges' path
     is long and narrow; metal caps join it to the two legs; a coat of paint carries the colour bands
   - its legs are the same length and it has no + or −: it works the same both ways round
   - its symbol is a zigzag (in the US, Japan and older drawings) or a plain box (in Europe, India and new drawings) */

import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { AA, DockIcon, NineArt, PartSteps, Shades, press, reduced, type Task } from './kit';
import { ColourLed, FlowBar, VIEW } from './ledkit';
import { BigResistor, Harbour, ResIcon, ResLoop, bandsOf, flowOf, levelOf, useBurn } from './reskit';
import p from './play.module.css';
import r from './res.module.css';

/* ---------------------------------------------------------------- 1. Resistor Rock */
const RINGS = [{ c: '#8a4b1e', rx: 108 }, { c: '#2a2733', rx: 121 }, { c: '#e2332b', rx: 134 }, { c: '#e2b64a', rx: 150 }];
const STARS = Array.from({ length: 26 }, (_, i) => [(i * 97) % 400, (i * 53) % 240 + 4, (i % 3) * .5 + .6]);

/** Beat 0: the planet Resistor Rock, its rings striped like a resistor's bands. Beat 1: down on the rock, its
    lighthouse is dark and two boats wait in the fog. Beat 2: the keeper's 9 V battery: the new lamp flares and burns
    out. Beat 3: a resistor drops in: the holder-back he needs. */
export function RockIntro({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  const burn = useBurn(stage === 2);
  useEffect(() => {
    if (stage === 1) sfx.whoosh();
    if (stage === 3) { const t = setTimeout(() => { sfx.snap(); sfx.twinkle(); }, 650); return () => clearTimeout(t); }
  }, [stage]);
  const lamp = stage === 2 ? (burn === 'popped' ? 'popped' : 'flare') : 'off';
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${r.wide}`} role="img"
        aria-label={['Resistor Rock: a planet whose rings are striped like a resistor', 'On the rock, the lighthouse is dark and boats wait in the fog',
          'On the 9 V battery the lighthouse lamp flares and burns out', 'A resistor: the holder-back the lighthouse needs'][stage]}>
        <defs>
          <radialGradient id="rockPlanet" cx=".38" cy=".32" r=".8">
            <stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".18" stopColor="var(--tone)" />
            <stop offset=".7" stopColor="var(--tone-dk)" /><stop offset="1" stopColor="#12051f" />
          </radialGradient>
          <clipPath id="rockBack"><rect x="-100" y="-100" width="600" height="225" /></clipPath>
          <clipPath id="rockFront"><rect x="-100" y="125" width="600" height="300" /></clipPath>
        </defs>
        {STARS.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} className={r.star} style={{ ['--i' as string]: i % 7 }} />)}

        <g className={`${r.planet} ${stage >= 1 ? r.planetOut : ''}`}>
          <g transform="rotate(-14 200 125)">
            <g clipPath="url(#rockBack)">{RINGS.map(x => <ellipse key={x.rx} cx="200" cy="125" rx={x.rx} ry={x.rx * .24} stroke={x.c} className={r.ring} />)}</g>
            <circle cx="200" cy="125" r="58" fill="url(#rockPlanet)" />
            {[[178, 104, 9], [222, 140, 12], [196, 156, 6], [232, 106, 5]].map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} className={r.crater} />)}
            <g clipPath="url(#rockFront)">{RINGS.map(x => <ellipse key={x.rx} cx="200" cy="125" rx={x.rx} ry={x.rx * .24} stroke={x.c} className={r.ring} />)}</g>
          </g>
        </g>

        {stage >= 1 && (
          <g className={r.harbourIn}>
            <Harbour lamp={lamp} fog>
              {stage === 2 && (
                <g className={r.rise}>
                  <g transform="translate(330 150) scale(.26)"><Shades id="rockNine" /><NineArt id="rockNine" /></g>
                  <rect x="334" y="122" width="38" height="20" rx="10" className={r.chipBox} /><text x="353" y="136" textAnchor="middle" className={r.chipTxt}>9 V</text>
                </g>
              )}
              {stage === 3 && (
                <g className={r.drop}>
                  <circle cx="150" cy="96" r="58" className={r.halo} />
                  <g transform="translate(150 96) scale(.62)"><BigResistor bands={bandsOf(330)} lead={110} /></g>
                  <rect x="104" y="124" width="92" height="24" rx="12" className={r.chipBox} /><text x="150" y="140" textAnchor="middle" className={r.chipTxt}>resistor</text>
                </g>
              )}
            </Harbour>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. meet the resistor */
const BALLS = 15, PIPE_L = 30, PIPE_R = 370, NECK: [number, number] = [168, 232];

/** Beat 0: a big resistor floats in. Beat 1: no resistor: in a pipe full of charges they rush round in a flood.
    Beat 2: a resistor is a narrow squeeze: every charge squishes through it, and the whole flow slows down. Beat 3:
    how much it holds back is in ohms, Ω. Beat 4: two resistors that look alike, 100 Ω and 100,000 Ω: the stripes
    tell them apart. */
export function ResistorHero({ beat }: { beat: number }) {
  const stage = Math.min(beat, 4);
  const piped = stage === 1 || stage === 2;
  const balls = useRef<(SVGEllipseElement | null)[]>([]);
  const speed = useRef(0); speed.current = stage === 1 ? 230 : stage === 2 ? 52 : 0;
  useEffect(() => {
    if (stage === 1) sfx.whoosh();
    if (stage === 2) sfx.snap();
    if (stage === 3) sfx.pick();
    if (stage === 4) sfx.twinkle();
  }, [stage]);
  useEffect(() => {
    if (!piped) return;
    const span = PIPE_R - PIPE_L, still = reduced();
    let off = 0, cur = speed.current, last = performance.now(), raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      cur += (speed.current - cur) * Math.min(1, dt * 5);
      if (!still) off = (off + cur * dt) % span;
      balls.current.forEach((b, i) => {
        if (!b) return;
        const x = PIPE_L + ((off + (i * span) / BALLS) % span);
        // in the narrow neck (with a resistor) each charge squishes to get through
        const inNeck = speed.current < 100 && x > NECK[0] - 6 && x < NECK[1] + 6;
        b.setAttribute('cx', x.toFixed(1));
        b.setAttribute('rx', inNeck ? '10' : '8');
        b.setAttribute('ry', inNeck ? '4.6' : '8');
        b.style.opacity = x < PIPE_L + 8 || x > PIPE_R - 8 ? '0' : '1';
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [piped]);
  const resAt = stage === 0 ? 'translate(200px, 118px) scale(1.25)' : piped ? 'translate(200px, 62px) scale(.7)' : stage === 3 ? 'translate(200px, 80px) scale(1)' : 'translate(200px, 300px) scale(.6)';
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${r.wide}`} role="img"
        aria-label={['A resistor: a small striped part with a leg at each end', 'Without a resistor, charges rush round the loop in a flood',
          'A resistor is a narrow squeeze: the charges squish through and the whole flow slows', 'Resistance is measured in ohms, written Ω',
          'Two resistors that look alike: 100 ohms and 100,000 ohms. The stripes tell them apart'][stage]}>
        {stage === 0 && <ellipse cx="200" cy="200" rx="110" ry="7" className={p.ground} />}
        <g className={r.mover} style={{ transform: resAt }}>
          <g className={stage === 0 ? p.floaty : ''}><BigResistor bands={bandsOf(330)} lead={120} /></g>
        </g>

        {piped && (
          <g className={r.rise}>
            <path d={stage === 2
              ? `M${PIPE_L} 152H${NECK[0] - 14}C${NECK[0] - 4} 152 ${NECK[0]} 160 ${NECK[0] + 8} 160H${NECK[1] - 8}C${NECK[1]} 160 ${NECK[1] + 4} 152 ${NECK[1] + 14} 152H${PIPE_R}V188H${NECK[1] + 14}C${NECK[1] + 4} 188 ${NECK[1]} 180 ${NECK[1] - 8} 180H${NECK[0] + 8}C${NECK[0]} 180 ${NECK[0] - 4} 188 ${NECK[0] - 14} 188H${PIPE_L}Z`
              : `M${PIPE_L} 152H${PIPE_R}V188H${PIPE_L}Z`} className={r.pipe} />
            {Array.from({ length: BALLS }, (_, i) => (
              <ellipse key={i} ref={e => { balls.current[i] = e; }} cx={PIPE_L + i * 24} cy="170" rx="8" ry="8" className={stage === 1 ? r.ballFast : r.ball} />
            ))}
            {stage === 2 && <path d={`M${NECK[0] + 8} 146H${NECK[1] - 8}`} className={r.neckMark} />}
            <g className={r.speedTag} key={stage}>
              <rect x="110" y="204" width="180" height="26" rx="13" className={stage === 1 ? r.badBox : r.okBox} />
              <text x="200" y="221" textAnchor="middle" className={stage === 1 ? r.badTxt : r.okTxt}>
                {stage === 1 ? 'no resistor: a rushing flood' : 'a narrow squeeze: all slower'}
              </text>
            </g>
          </g>
        )}

        {stage === 3 && (
          <g className={r.rise}>
            <text x="200" y="196" textAnchor="middle" className={r.omega}>Ω</text>
            <text x="200" y="226" textAnchor="middle" className={r.omegaName}>ohms</text>
          </g>
        )}

        {stage === 4 && [100, 100000].map((o, i) => (
          <g key={o} className={r.pair} style={{ ['--i' as string]: i }}>
            <g transform={`translate(${108 + i * 184} 96) scale(.62)`}><BigResistor bands={bandsOf(o)} lead={96} /></g>
            <rect x={56 + i * 184} y="134" width="104" height="26" rx="13" className={r.chipBox} />
            <text x={108 + i * 184} y="151" textAnchor="middle" className={r.chipTxt}>{o.toLocaleString('en-GB')} Ω</text>
            <text x={108 + i * 184} y="182" textAnchor="middle" className={r.small}>{i ? 'holds back a lot' : 'holds back a little'}</text>
          </g>
        ))}
        {stage === 4 && <text x="200" y="226" textAnchor="middle" className={`${r.okTxt} ${r.late}`}>the stripes tell you the ohms</text>}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the resistor, up close */
type PartId = 'legs' | 'body' | 'track' | 'caps' | 'bands';
const PARTS: { id: PartId; name: string; fact: string; at: [number, number]; tag: [number, number] }[] = [
  { id: 'legs', name: 'Two legs', fact: 'The same length: no long leg, no short leg, so no + or −.', at: [-96, 0], tag: [62, 186] },
  { id: 'body', name: 'Ceramic body', fact: 'A tiny tube of hard clay. Charges can’t get through it.', at: [26, 14], tag: [262, 196] },
  { id: 'track', name: 'Carbon spiral', fact: 'A thin carbon path wound round the body. Charges squeeze along it: that’s what holds them back.', at: [-6, -4], tag: [200, 30] },
  { id: 'caps', name: 'Metal caps', fact: 'One at each end. They join the legs to the carbon spiral.', at: [55, -10], tag: [338, 54] },
  { id: 'bands', name: 'Colour stripes', fact: 'A code that tells you how many ohms it has.', at: [-32, -14], tag: [74, 46] },
];
const TOLD_ORDER: PartId[] = ['legs', 'body', 'track', 'caps', 'bands'];
const PX = 200, PY = 112, PK = 1.6;

/** A big resistor. Told: one part per beat (spotlight, tag, dots), the coat turning see-through for the spiral and
    the caps, then all five. Without beats, tap each part (or its tag) to read about it; done once all five are found. */
export function ResistorParts({ onTask, told }: { onTask?: Task; told?: number }) {
  const [picked, setPick] = useState<PartId | null>(null);
  const [seenTaps, setSeen] = useState<PartId[]>([]);
  const paid = useRef(false);
  const telling = told !== undefined;
  const pick = telling ? TOLD_ORDER[told - 1] ?? null : picked;
  const seen = telling ? TOLD_ORDER.slice(0, told) : seenTaps;
  useEffect(() => {
    if (!telling || told < 1) return;
    if (told > TOLD_ORDER.length) { sfx.twinkle(); return; }
    sfx.pick();
  }, [telling, told]);
  const choose = (k: PartId) => {
    if (telling) return;
    sfx.pick(); setPick(k);
    const next = seen.includes(k) ? seen : [...seen, k];
    setSeen(next);
    if (next.length === PARTS.length && !paid.current) { paid.current = true; setTimeout(() => { sfx.twinkle(); onTask?.(true); }, 500); }
  };
  const pos = ([x, y]: [number, number]) => [PX + x * PK, PY + y * PK] as const;
  const see = pick === 'track' || pick === 'caps';
  const now = PARTS.find(x => x.id === pick);
  const hit = (k: PartId, el: React.ReactNode) => (
    <g className={r.hit} {...(telling ? {} : press(() => choose(k)))} aria-label={PARTS.find(x => x.id === k)!.name}>{el}</g>
  );
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 230" className={`${p.svg} ${r.wide}`} data-pick={pick ?? undefined} role="img"
        aria-label="A resistor up close: two legs, a ceramic body, a carbon spiral, metal caps and colour stripes">
        <ellipse cx={PX} cy="214" rx="120" ry="6" className={p.ground} />
        <g transform={`translate(${PX} ${PY}) scale(${PK})`}>
          <BigResistor bands={bandsOf(330)} see={see} lead={118} />
          {/* big, easy targets over each part */}
          {hit('legs', <><rect x="-118" y="-9" width="58" height="18" rx="6" /><rect x="60" y="-9" width="58" height="18" rx="6" /></>)}
          {hit('body', <rect x="-6" y="2" width="38" height="18" rx="5" />)}
          {hit('track', <rect x="-24" y="-16" width="16" height="16" rx="5" />)}
          {hit('caps', <><rect x="-64" y="-21" width="12" height="42" rx="4" /><rect x="50" y="-21" width="12" height="42" rx="4" /></>)}
          {hit('bands', <rect x="-56" y="-21" width="46" height="12" rx="4" />)}
        </g>
        {now && telling && <circle key={now.id} cx={pos(now.at)[0]} cy={pos(now.at)[1]} r="14" className={p.spot} />}
        {(!telling || told >= 1) && PARTS.map((x, i) => {
          const [ax, ay] = pos(x.at), [tx, ty] = x.tag, w = x.name.length * 7.2 + 26, found = seen.includes(x.id) && !telling;
          return (
            <g key={x.id} className={`${p.label} ${pick === x.id ? p.labelOn : ''}`} style={{ ['--d' as string]: telling && pick ? 0 : i }}
              {...(telling ? {} : press(() => choose(x.id)))} aria-label={`${x.name}: ${x.fact}`}>
              <g className={p.lead}><path d={`M${ax} ${ay}L${tx} ${ty}`} /><circle cx={ax} cy={ay} r="3.5" className={p.hot} /></g>
              <rect x={tx - w / 2} y={ty - 12} width={w} height="24" rx="12" />
              <text x={tx + (found ? 6 : 0)} y={ty + 4.5} textAnchor="middle">{x.name}</text>
              {found && <text x={tx - w / 2 + 12} y={ty + 4.5} textAnchor="middle" className={r.tick}>✓</text>}
            </g>
          );
        })}
      </svg>
      {telling && <div className={p.caption}><PartSteps names={TOLD_ORDER.map(k => PARTS.find(x => x.id === k)!.name)} at={told - 1} /></div>}
      {!telling && (
        <div className={p.caption} aria-live="polite">
          {now ? <p key={now.id} className={p.fact}><b>{now.name}</b>{now.fact}</p> : <p className={p.factHint}>Tap a part to look closer</p>}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- 4. the symbols */
/** Beat 0: a real resistor. Beat 1: it shrinks into the corner and the zigzag draws itself. Beat 2: the box draws
    itself below it: both mean a resistor. Beat 3: charges flow through both, one each way: no arrow, no + or −. */
export function ResistorSymbol({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  useEffect(() => {
    if (stage === 1 || stage === 2) { sfx.whoosh(); const t = setTimeout(() => sfx.snap(), 1100); return () => clearTimeout(t); }
    if (stage === 3) sfx.hum();
  }, [stage]);
  const small = stage >= 1;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${r.wide}`} role="img"
        aria-label={['A real resistor', 'Its symbol: a zigzag between two wires', 'Its other symbol: a plain box. Both mean a resistor',
          'Charges flow through either symbol, either way: a resistor has no + or −'][stage]}>
        <g className={r.mover} style={{ transform: small ? 'translate(62px, 46px) scale(.32)' : 'translate(200px, 122px) scale(1.15)' }}>
          <BigResistor bands={bandsOf(330)} lead={110} />
        </g>
        {small && <text x="62" y="84" textAnchor="middle" className={r.small}>the real thing</text>}
        {small && (
          <g>
            <path d="M126 112H186L192 96L204 128L216 96L228 128L240 96L246 112H370" pathLength={1} className={`${r.symStroke} ${r.draw}`} />
            <text x="216" y="84" textAnchor="middle" className={`${r.symName} ${r.late}`}>zigzag</text>
          </g>
        )}
        {stage >= 2 && (
          <g>
            <path d="M126 196H184M248 196H370" pathLength={1} className={`${r.symStroke} ${r.draw}`} />
            <rect x="184" y="182" width="64" height="28" rx="2" pathLength={1} className={`${r.symStroke} ${r.draw}`} />
            <text x="216" y="170" textAnchor="middle" className={`${r.symName} ${r.late}`}>box</text>
            <text x="98" y="160" textAnchor="middle" className={`${r.okTxt} ${r.late}`}>both = resistor</text>
          </g>
        )}
        {stage === 3 && (
          <g>
            {[0, 1, 2].map(i => <circle key={`a${i}`} cx="126" cy="112" r="5" className={r.goRight} style={{ ['--i' as string]: i }} />)}
            {[0, 1, 2].map(i => <circle key={`b${i}`} cx="370" cy="196" r="5" className={r.goLeft} style={{ ['--i' as string]: i }} />)}
            <text x="356" y="140" textAnchor="end" className={r.okTxt}>✓ this way</text>
            <text x="140" y="232" className={r.okTxt}>✓ and this way: no + or −</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 5. the flip test */
type Found = 'res' | 'led';
const FOUND: { id: Found; text: string; ask: string }[] = [
  { id: 'res', text: '✓ Resistor turned: still glows', ask: 'Resistor turned: ?' },
  { id: 'led', text: '✓ LED turned: dark', ask: 'LED turned: ?' },
];

/** A 9 V loop with a red LED and a 470 Ω resistor. Turn the resistor round: it still glows. Turn the LED round: it
    goes dark (and is fine). Done when both are found. */
export function FlipTest({ onTask }: { onTask?: Task }) {
  const [resFlip, setRes] = useState(false);
  const [ledFlip, setLed] = useState(false);
  const [found, setFound] = useState<Found[]>([]);
  const told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const f = flowOf({ ohms: 470, ledFlip });
  useEffect(() => {
    const k: Found | null = ledFlip ? 'led' : resFlip ? 'res' : null;
    if (!k || found.includes(k)) return;
    const t = setTimeout(() => {
      sfx.match();
      setFound(x => {
        const next = x.includes(k) ? x : [...x, k];
        if (next.length === FOUND.length && !told.current) { told.current = true; setTimeout(() => { sfx.fanfare(); task.current?.(true); }, 800); }
        return next;
      });
    }, reduced() ? 0 : 900);
    return () => clearTimeout(t);
  }, [resFlip, ledFlip, found]);
  const turn = (what: Found) => {
    sfx.turn();
    if (what === 'res') { setRes(x => !x); setTimeout(() => sfx.hum(), 700); }
    else { const back = ledFlip; setLed(x => !x); setTimeout(() => (back ? sfx.hum() : sfx.unclick()), 700); }
  };
  // the hand points at the next thing to try: the resistor first, then the LED (turned back first, if needed)
  const next: Found | null = !found.includes('res') ? (ledFlip ? 'led' : 'res') : !found.includes('led') ? 'led' : null;
  return (
    <div className={p.scene}>
      <svg viewBox={VIEW} className={p.svg} role="img" aria-label={ledFlip ? 'The LED is turned round: the loop is dark' : 'The LED glows'}>
        <ResLoop ohms={470} ledFlip={ledFlip} resFlip={resFlip}>
          <FlowBar x={114} y={124} level={levelOf(f.ma)} />
        </ResLoop>
      </svg>
      <div className={r.chips} aria-live="polite">
        {FOUND.map(x => <span key={x.id} className={found.includes(x.id) ? (x.id === 'led' ? r.chipWarn : r.chipOn) : ''}>{found.includes(x.id) ? x.text : x.ask}</span>)}
      </div>
      <div className={p.dock} role="group" aria-label="Turn things round">
        <button type="button" className={p.dockBtn} onClick={() => turn('res')} {...(next === 'res' ? { 'data-hint': '' } : {})}>
          <span className={p.dockIcon}><ResIcon ohms={470} /></span><span><b>Turn resistor</b>round</span>
        </button>
        <button type="button" className={p.dockBtn} onClick={() => turn('led')} {...(next === 'led' ? { 'data-hint': '' } : {})}>
          <DockIcon name="back" /><span><b>Turn LED</b>round</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 6. the parts box */
type ItemId = 'r330' | 'led' | 'aa' | 'coin' | 'rBlue' | 'wire' | 'nine' | 'r1k' | 'ledG';
const ITEMS: { id: ItemId; name: string; res: boolean; why?: string }[] = [
  { id: 'r330', name: 'beige resistor', res: true },
  { id: 'led', name: 'red LED', res: false, why: 'That’s an LED: see its long leg and short leg?' },
  { id: 'aa', name: 'AA battery', res: false, why: 'That’s an AA battery. It gives the push!' },
  { id: 'coin', name: 'coin cell', res: false, why: 'That’s a coin cell, a flat little battery.' },
  { id: 'rBlue', name: 'blue resistor', res: true },
  { id: 'wire', name: 'jumper wire', res: false, why: 'That’s a jumper wire. No stripes on it!' },
  { id: 'nine', name: '9 V battery', res: false, why: 'That’s a 9 V battery, with its two snaps.' },
  { id: 'r1k', name: 'small resistor', res: true },
  { id: 'ledG', name: 'green LED', res: false, why: 'That’s an LED: one leg is longer than the other.' },
];
const NEED = ITEMS.filter(x => x.res).length;

function ItemArt({ id }: { id: ItemId }) {
  const sid = `hunt${id}`;
  switch (id) {
    case 'r330': return <g transform="translate(60 45) scale(.5)"><BigResistor bands={bandsOf(330)} lead={96} /></g>;
    case 'r1k': return <g transform="translate(60 45) scale(.4) rotate(-24)"><BigResistor bands={bandsOf(1000)} lead={92} /></g>;
    case 'rBlue': return <g transform="translate(60 45) scale(.46) rotate(12)"><BigResistor blue bands={['#8a4b1e', '#1f1d26', '#1f1d26', '#e2332b', '#8a4b1e']} lead={96} /></g>;
    case 'led': return <g transform="translate(60 60) scale(.5)"><ColourLed colour="red" legs={[44, 34]} /></g>;
    case 'ledG': return <g transform="translate(60 60) scale(.5) rotate(-18)"><ColourLed colour="green" legs={[44, 34]} /></g>;
    case 'aa': return <g><Shades id={sid} /><g transform="translate(2 45)"><AA id={sid} x0={20} len={78} r={14} /></g></g>;
    case 'nine': return <g transform="translate(19 10) scale(.48)"><Shades id={sid} /><NineArt id={sid} /></g>;
    case 'coin': return (
      <g><Shades id={sid} />
        <circle cx="62" cy="47" r="25" fill="#4c5263" /><circle cx="60" cy="45" r="25" fill={`url(#${sid}face)`} />
        <circle cx="60" cy="45" r="19" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.2" />
        <text x="60" y="50" textAnchor="middle" className={r.coinV}>3 V</text>
      </g>
    );
    case 'wire': return (
      <g>
        <path d="M22 56C34 18 70 70 98 30" className={r.jumper} />
        <path d="M22 56C34 18 70 70 98 30" className={r.jumperShine} />
        <rect x="14" y="54" width="14" height="10" rx="2" className={r.pinHead} transform="rotate(-20 21 59)" />
        <rect x="92" y="22" width="14" height="10" rx="2" className={r.pinHead} transform="rotate(-30 99 27)" />
      </g>
    );
  }
}

/** Max's jumbled parts box: nine parts, three of them resistors (two beige, one blue, of different sizes). Tap every
    resistor; a wrong part says what it really is. Done when all three are found. */
export function ResistorHunt({ onTask }: { onTask?: Task }) {
  const [found, setFound] = useState<ItemId[]>([]);
  const [bad, setBad] = useState<{ id: ItemId; n: number } | null>(null);
  const [msg, setMsg] = useState('');
  const wrongs = useRef(0), told = useRef(false);
  const tap = (x: (typeof ITEMS)[number]) => {
    if (found.includes(x.id) || told.current) return;
    if (!x.res) { wrongs.current += 1; sfx.wrong(); setBad(b => ({ id: x.id, n: (b?.n ?? 0) + 1 })); setMsg(x.why!); return; }
    sfx.snap(); setTimeout(() => sfx.match(), 80); setMsg('');
    const next = [...found, x.id]; setFound(next);
    if (next.length === NEED) { told.current = true; setTimeout(() => { sfx.fanfare(); onTask?.(wrongs.current === 0); }, 700); }
  };
  const first = ITEMS.find(x => x.res && !found.includes(x.id))?.id;
  return (
    <div className={p.scene}>
      <div className={r.box}>
        {ITEMS.map((x, i) => {
          const got = found.includes(x.id);
          return (
            <button key={bad?.id === x.id ? `${x.id}${bad.n}` : x.id} type="button" data-key={i + 1} onClick={() => tap(x)}
              className={`${r.item} ${got ? r.itemOn : ''} ${bad?.id === x.id ? r.shake : ''}`} aria-pressed={got}
              {...(x.id === first ? { 'data-hint': '', 'data-hint-late': '' } : {})} aria-label={got ? `${x.name}: a resistor!` : 'A part from the box'}>
              <svg viewBox="0 0 120 90" aria-hidden="true"><ItemArt id={x.id} /></svg>
              {got && <span className={r.itemTick} aria-hidden="true">✓</span>}
            </button>
          );
        })}
      </div>
      <p className={p.hintText} role="status" aria-live="polite">{msg || `${found.length} of ${NEED} resistors found`}</p>
    </div>
  );
}
