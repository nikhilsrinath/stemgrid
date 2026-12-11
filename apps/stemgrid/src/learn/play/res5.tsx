'use client';

/* Resistor Rock's project, Light the Lighthouse: the dark harbour and the keeper's kit (told, one part per beat), the
   two builds (the beam: a white LED on 9 V, put in the right way round, with a resistor picked by its stripes alone;
   the harbour light: a red LED that should only glow gently), and the harbour relit, the boats coming home.

   Kept true: a white LED needs about 3 V, so on 9 V its resistor takes 6 V: 470 Ω gives about 13 mA, bright and safe;
   10 Ω would let 600 mA through (pop); 10 kΩ only 0.6 mA (a faint glow); 1 MΩ almost nothing. The red harbour light
   on 4.7 kΩ gets about 1.5 mA: a gentle glow. The physics is reskit.tsx's `flowOf`. */

import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { DockIcon, NineArt, Shades, reduced, type Task } from './kit';
import { ResistorArt, VIEW } from './ledkit';
import { BAND, BigResistor, Harbour, KitLed, ResLoop, bandsOf, digitsOf, flowOf, fmtOhms, readOut, useBurn, type Verdict } from './reskit';
import p from './play.module.css';
import r from './res.module.css';

/* ---------------------------------------------------------------- 1. the harbour */
const KIT = ['9 V battery', 'white LED', 'resistors', 'red LED'];
const BURSTS: [number, number, string][] = [[70, 46, '#e2b64a'], [160, 30, '#a77bf3'], [236, 58, '#ff8a1c'], [118, 86, '#e2332b']];

/** Resistor Rock's harbour at night. Told: beat 0, the lighthouse dark and the boats lost in the fog; beats 1 to 4,
    the keeper's kit, one card each (the 9 V battery, the white LED, the drawer of resistors, the red LED). `relit`
    (the finale): beat 0, the beam sweeps out, the harbour light glows and the fog lifts; beat 1, the boats sail home
    under fireworks. */
export function Lighthouse({ beat, relit = false }: { beat: number; relit?: boolean }) {
  const stage = Math.min(beat, relit ? 1 : 4);
  useEffect(() => {
    if (relit) {
      if (stage === 0) { const ts = [setTimeout(() => sfx.click(), 300), setTimeout(() => sfx.hum(), 420), setTimeout(() => sfx.twinkle(), 1100)]; return () => ts.forEach(clearTimeout); }
      const ts = [setTimeout(() => sfx.fanfare(), 600), ...BURSTS.map((_, i) => setTimeout(() => sfx.pop(), 900 + i * 420))];
      return () => ts.forEach(clearTimeout);
    }
    if (stage >= 1) sfx.pick();
  }, [stage, relit]);
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${r.wide}`} role="img"
        aria-label={relit ? (stage === 0 ? 'The lighthouse beam sweeps across the sea and the harbour light glows' : 'The boats sail home under fireworks')
          : stage === 0 ? 'The lighthouse is dark and the boats are lost in the fog' : `The keeper’s kit: ${KIT.slice(0, stage).join(', ')}`}>
        <Harbour lamp={relit ? 'on' : 'off'} harbour={relit} fog={!relit} home={relit && stage === 1}>
          {!relit && stage >= 1 && (
            <g className={r.kit}>
              <rect x="12" y="10" width="252" height="80" rx="14" className={r.kitPanel} />
              {KIT.map((name, i) => stage > i && (
                <g key={name} className={r.popIn}>
                  <rect x={22 + i * 60} y="18" width="52" height="52" rx="10" className={`${r.kitCard} ${stage === i + 1 ? r.kitNow : ''}`} />
                  <g transform={`translate(${48 + i * 60} 44)`}>
                    {i === 0 && <g transform="translate(-22 -20) scale(.26)"><Shades id="lhNine" /><NineArt id="lhNine" /></g>}
                    {i === 1 && <g transform="translate(0 12) scale(.36)"><KitLed colour="white" glow={.6} /></g>}
                    {i === 2 && [-12, 0, 12].map((x, j) => <ResistorArt key={j} x={x} y={0} s={.62} bands={bandsOf([470, 4700, 10][j])} />)}
                    {i === 3 && <g transform="translate(0 12) scale(.36)"><KitLed colour="red" glow={.4} /></g>}
                  </g>
                  <text x={48 + i * 60} y="82" textAnchor="middle" className={r.kitName}>{name}</text>
                </g>
              ))}
            </g>
          )}
          {relit && stage === 1 && BURSTS.map(([x, y, c], b) => (
            <g key={b} className={r.burst} style={{ ['--d' as string]: b }}>
              {Array.from({ length: 10 }, (_, i) => {
                const a = (i / 10) * Math.PI * 2;
                return <circle key={i} cx={x} cy={y} r="2.4" fill={c} style={{ ['--dx' as string]: `${Math.cos(a) * 26}px`, ['--dy' as string]: `${Math.sin(a) * 26}px` }} />;
              })}
            </g>
          ))}
        </Harbour>
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. the builds */
type Light = 'tower' | 'harbour';
const BUILD: Record<Light, { colour: 'white' | 'red'; drawer: number[]; want: number; goal: string; flipped: boolean }> = {
  tower: { colour: 'white', drawer: [10, 1000000, 470, 10000], want: 470, goal: 'Goal: a bright beam', flipped: true },
  harbour: { colour: 'red', drawer: [470, 10, 1000000, 4700], want: 4700, goal: 'Goal: a gentle glow', flipped: false },
};

/** Why a result isn't what the light needs, read from its stripes. */
function why(light: Light, ohms: number, v: Verdict): string {
  const said = `${readOut(ohms)}: ${fmtOhms(ohms)}.`;
  if (v === 'blocked') return 'Dark! The LED’s in backwards. Long leg to +!';
  if (v === 'pop') return `${said} Far too few ohms: pop!`;
  if (v === 'dark') return `${said} Hardly any flow, so it stays dark.`;
  if (light === 'tower') return `${said} Safe, but far too dim for the boats to see!`;
  return v === 'bright' ? `${said} Too bright: the boats would think it’s another lighthouse!` : `${said} Too dim: the boats can’t see it.`;
}

/** A 9 V loop for one of the harbour's lights, with an empty resistor spot and a drawer of four resistors that show
    only their stripes. The beam (`tower`): its white LED starts in backwards; turn it, pick the resistor that makes it
    bright but safe (470 Ω), switch on. The harbour light: a red LED that should glow gently (4.7 kΩ). A wrong result
    shows what really happens (dark, pop, too dim, too bright) and says why from the stripes, then switches off for
    another try. Done when the light is right. */
export function LighthouseBuild({ light, onTask }: { light: Light; onTask?: Task }) {
  const b = BUILD[light];
  const [ohms, setOhms] = useState<number | null>(null);
  const [flip, setFlip] = useState(b.flipped);
  const [on, setOn] = useState(false);
  const [tries, setTries] = useState(0);
  const [msg, setMsg] = useState('');
  const [done, setDone] = useState(false);
  const wrongs = useRef(0);
  const task = useRef(onTask); task.current = onTask;
  const f = flowOf({ ohms: ohms ?? 0, colour: b.colour, ledFlip: flip });
  const burn = useBurn(on && ohms !== null && f.verdict === 'pop', tries);
  useEffect(() => {
    if (!on || done || ohms === null) return;
    const right = !flip && ohms === b.want;
    if (right) {
      setDone(true); setMsg('');
      const t = setTimeout(() => { sfx.fanfare(); task.current?.(wrongs.current === 0); }, 1100);
      return () => clearTimeout(t);
    }
    wrongs.current += 1;
    const ts = [
      setTimeout(() => { sfx.wrong(); setMsg(why(light, ohms, f.verdict)); }, f.verdict === 'pop' ? (reduced() ? 300 : 1000) : 500),
      setTimeout(() => { setOn(false); setTries(n => n + 1); sfx.snap(); }, reduced() ? 1400 : 2600),
    ];
    return () => ts.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);
  const pick = (o: number) => { if (on || done) return; sfx.snap(); setOhms(o); setMsg(''); };
  const turn = () => { if (on || done) return; sfx.turn(); setFlip(x => !x); setMsg(''); };
  const switchOn = () => {
    if (on || done || ohms === null) return;
    sfx.click(); setOn(true);
    if (!flip && f.verdict !== 'pop' && f.verdict !== 'dark') setTimeout(() => sfx.hum(), 120);
  };
  const ready = ohms !== null && !(light === 'tower' && flip);
  return (
    <div className={p.scene}>
      <div className={r.bench}>
      <svg viewBox={VIEW} className={`${p.svg} ${r.benchSvg}`} role="img"
        aria-label={`${light === 'tower' ? 'The lighthouse beam' : 'The harbour light'}: a ${b.colour} LED on 9 V${ohms === null ? ', no resistor yet' : `, with ${BAND[digitsOf(ohms)[0]].name}, ${BAND[digitsOf(ohms)[1]].name}, ${BAND[digitsOf(ohms)[2]].name} stripes`}${flip ? ', the LED in backwards' : ''}`}>
        <ResLoop key={tries} ohms={ohms ?? 'gap'} colour={b.colour} ledFlip={flip} on={on} burn={burn}>
          <g><rect x="8" y="10" width="128" height="26" rx="13" className={done ? r.okBox : r.chipBox} /><text x="72" y="27" textAnchor="middle" className={done ? r.okTxt : r.chipTxt}>{done ? '✓ just right' : b.goal}</text></g>
        </ResLoop>
      </svg>
      <div className={r.drawerRow} role="group" aria-label="The keeper’s drawer: stripes only">
        {b.drawer.map(o => (
          <button key={o} type="button" aria-pressed={ohms === o} className={`${r.drawBtn} ${ohms === o ? r.drawOn : ''}`} onClick={() => pick(o)} disabled={on || done}
            aria-label={`A resistor: ${BAND[digitsOf(o)[0]].name}, ${BAND[digitsOf(o)[1]].name}, ${BAND[digitsOf(o)[2]].name}`}
            {...(o === b.want && ohms !== o && !(light === 'tower' && flip) ? { 'data-hint': '', 'data-hint-late': '' } : {})}>
            <svg viewBox="-86 -24 172 48" aria-hidden="true"><BigResistor bands={bandsOf(o)} lead={84} /></svg>
          </button>
        ))}
      </div>
      </div>
      <p className={p.hintText} role="status" aria-live="polite">{msg}</p>
      <div className={p.dock}>
        {light === 'tower' && (
          <button type="button" className={p.dockBtn} onClick={turn} disabled={on || done} {...(flip ? { 'data-hint': '' } : {})}>
            <DockIcon name="back" /><span><b>Turn LED</b>round</span>
          </button>
        )}
        <button type="button" className={`${p.dockBtn} ${p.switchOn}`} onClick={switchOn} disabled={on || done || ohms === null}
          {...(ready && ohms === b.want ? { 'data-hint': '' } : {})}>
          <DockIcon name="bolt" /><span><b>Switch on</b>{light === 'tower' ? 'the beam' : 'the light'}</span>
        </button>
      </div>
    </div>
  );
}
