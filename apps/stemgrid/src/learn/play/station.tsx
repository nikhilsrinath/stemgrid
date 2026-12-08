'use client';

/* Battery Planet's station: the gadgets the learner powers (lesson 3's robot, the project's lamp tower, radio dish and
   beacon), and the project's panorama of the whole station, dark at first and switched on at the end. */

import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { press, reduced, type Task } from './kit';
import { volts } from './volts';
import p from './play.module.css';

export type GadgetId = 'robot' | 'lamp' | 'dish' | 'beacon';
export const GADGETS: Record<GadgetId, { name: string; needs: number }> = {
  robot: { name: 'robot', needs: 4.5 },
  lamp: { name: 'lamp tower', needs: 3 },
  dish: { name: 'radio dish', needs: 4.5 },
  beacon: { name: 'beacon', needs: 9 },
};

/** A gadget drawn in a 160 × 150 box, standing on y = 150. `alive` when it's powered; `fault` is how it complains
    about the wrong push (low: it sputters, high: it sparks). */
export function Gadget({ id, alive, fault }: { id: GadgetId; alive: boolean; fault?: 'low' | 'high' | null }) {
  const cls = `${p.gadget} ${fault === 'low' ? p.gSputter : fault === 'high' ? p.gZap : ''} ${alive ? p.gAlive : ''}`;
  return (
    <g className={cls}>
      <ellipse cx="80" cy="150" rx="56" ry="6" fill="#000" opacity=".35" />
      {id === 'robot' && <Robot alive={alive} />}
      {id === 'lamp' && <Lamp alive={alive} />}
      {id === 'dish' && <Dish alive={alive} />}
      {id === 'beacon' && <Beacon alive={alive} />}
      {fault === 'high' && (
        <g className={p.gSparks} aria-hidden="true">
          {[[40, 40], [120, 52], [60, 100], [112, 112], [82, 20]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y}l6-10 2 7 7-8`} style={{ ['--i' as string]: i }} />
          ))}
        </g>
      )}
    </g>
  );
}

const SHEEN = 'url(#gSheen)';
/** The shared sheen the gadgets are shaded with: put it once in any SVG that draws a gadget. */
export const GadgetDefs = () => (
  <defs>
    <linearGradient id="gSheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#000" stopOpacity=".28" /><stop offset=".3" stopColor="#fff" stopOpacity=".3" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".35" />
    </linearGradient>
    <linearGradient id="gCone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff3b0" stopOpacity=".85" /><stop offset="1" stopColor="#ffd54a" stopOpacity="0" />
    </linearGradient>
    <linearGradient id="gBeam" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".4" stopColor="var(--tone)" stopOpacity=".7" /><stop offset="1" stopColor="var(--tone)" stopOpacity="0" />
    </linearGradient>
    <radialGradient id="gHalo"><stop offset="0" stopColor="#fff6c8" stopOpacity=".9" /><stop offset="1" stopColor="var(--tone)" stopOpacity="0" /></radialGradient>
  </defs>
);

function Robot({ alive }: { alive: boolean }) {
  const eye = alive ? '#fff3a0' : '#2b2840';
  return (
    <g className={alive ? p.robotDance : undefined}>
      {/* legs and feet */}
      <rect x="58" y="126" width="14" height="18" rx="4" fill="var(--chip-rim)" /><rect x="88" y="126" width="14" height="18" rx="4" fill="var(--chip-rim)" />
      <rect x="50" y="140" width="26" height="9" rx="4.5" fill="#5ab8f0" /><rect x="84" y="140" width="26" height="9" rx="4.5" fill="#5ab8f0" />
      {/* arms: they wave when he's on */}
      <g className={alive ? p.armL : undefined}><rect x="26" y="74" width="16" height="44" rx="8" fill="#3f9ad8" /><circle cx="34" cy="120" r="8" fill="#8fd0f7" /></g>
      <g className={alive ? p.armR : undefined}><rect x="118" y="74" width="16" height="44" rx="8" fill="#3f9ad8" /><circle cx="126" cy="120" r="8" fill="#8fd0f7" /></g>
      {/* body, with a chest light that shows the push */}
      <rect x="40" y="66" width="80" height="64" rx="16" fill="#5ab8f0" />
      <rect x="40" y="66" width="80" height="64" rx="16" fill={SHEEN} />
      <rect x="58" y="82" width="44" height="30" rx="8" fill="#17142b" />
      {[0, 1, 2].map(i => <rect key={i} x={64 + i * 12} y="90" width="8" height="14" rx="2" fill={alive ? 'var(--tone)' : '#2e2952'} className={alive ? p.robotBar : undefined} style={{ ['--i' as string]: i }} />)}
      {/* head */}
      <rect x="76" y="56" width="8" height="12" fill="var(--chip-rim)" />
      <rect x="46" y="16" width="68" height="44" rx="14" fill="#8fd0f7" />
      <rect x="46" y="16" width="68" height="44" rx="14" fill={SHEEN} />
      <rect x="54" y="24" width="52" height="28" rx="10" fill="#17142b" />
      <circle cx="68" cy="37" r="6.5" fill={eye} className={alive ? p.robotEye : undefined} />
      <circle cx="92" cy="37" r="6.5" fill={eye} className={alive ? p.robotEye : undefined} />
      {alive && <path d="M72 46q8 6 16 0" fill="none" stroke="#fff3a0" strokeWidth="2.6" strokeLinecap="round" />}
      {/* antenna */}
      <path d="M80 16V4" stroke="#cfd3e6" strokeWidth="3" strokeLinecap="round" />
      <circle cx="80" cy="4" r="5" fill={alive ? '#ff5d5d' : '#5d6375'} className={alive ? p.blinkRed : undefined} />
    </g>
  );
}

function Lamp({ alive }: { alive: boolean }) {
  return (
    <g>
      {alive && <path d="M56 34L24 148H136L104 34Z" fill="url(#gCone)" className={p.lampCone} />}
      <rect x="60" y="140" width="40" height="10" rx="3" fill="var(--chip-rim)" />
      <rect x="74" y="36" width="12" height="106" fill="#8f88b8" />
      <rect x="74" y="36" width="12" height="106" fill={SHEEN} />
      {[60, 84, 108].map(y => <rect key={y} x="70" y={y} width="20" height="4" rx="2" fill="var(--tick)" />)}
      <path d="M48 32Q80 6 112 32Z" fill="#5d5885" />
      <path d="M48 32Q80 6 112 32Z" fill={SHEEN} />
      <ellipse cx="80" cy="33" rx="22" ry="6" fill={alive ? '#fff6c8' : 'var(--off)'} />
      {alive && <circle cx="80" cy="34" r="30" fill="url(#gHalo)" />}
    </g>
  );
}

function Dish({ alive }: { alive: boolean }) {
  return (
    <g>
      <path d="M60 150L74 96H86L100 150Z" fill="var(--tick)" />
      <path d="M60 150L74 96H86L100 150Z" fill={SHEEN} />
      <g>
        {alive && !reduced() && <animateTransform attributeName="transform" type="rotate" values="0 80 96;-9 80 96;0 80 96" dur="3s" repeatCount="indefinite" />}
        <path d="M30 70A50 50 0 0 0 118 30Z" fill="#dfe3ec" transform="rotate(10 80 70)" />
        <path d="M30 70A50 50 0 0 0 118 30Z" fill={SHEEN} transform="rotate(10 80 70)" />
        <path d="M74 52L102 32" stroke="#8f88b8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="104" cy="30" r="6" fill={alive ? 'var(--tone)' : '#5d6375'} />
        {alive && <g className={p.dishWaves} fill="none" stroke="var(--tone)" strokeWidth="3" strokeLinecap="round">
          <path d="M114 20q8-8 4-18" /><path d="M122 28q16-14 8-34" /><path d="M130 36q24-20 12-48" />
        </g>}
      </g>
      <circle cx="80" cy="96" r="7" fill="var(--chip-rim)" />
    </g>
  );
}

function Beacon({ alive }: { alive: boolean }) {
  return (
    <g>
      {alive && <rect x="66" y="-24" width="28" height="46" fill="url(#gBeam)" className={p.beaconBeam} />}
      {/* a lattice tower */}
      <path d="M50 150L72 48H88L110 150" fill="none" stroke="#8f88b8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M57 118H103M62 92H98M67 68H93M57 118L98 92M62 92L93 68M103 118L62 92" stroke="var(--tick)" strokeWidth="3" strokeLinecap="round" />
      <rect x="62" y="40" width="36" height="10" rx="3" fill="#5d5885" />
      {/* the crystal on top */}
      {alive && <circle cx="80" cy="22" r="34" fill="url(#gHalo)" className={p.beaconHalo} />}
      <path d="M80 0L94 22L80 42L66 22Z" fill={alive ? 'var(--tone)' : 'var(--chip-rim)'} />
      <path d="M80 0L94 22L80 22Z" fill="#fff" opacity={alive ? .6 : .15} />
      <path d="M80 42L66 22H80Z" fill="#000" opacity=".2" />
    </g>
  );
}

/* ---------------------------------------------------------------- the station, all three gadgets */
const PLACES: { id: Exclude<GadgetId, 'robot'>; x: number }[] = [{ id: 'lamp', x: 12 }, { id: 'dish', x: 152 }, { id: 'beacon', x: 292 }];

/** The whole station on the horizon. Without `finale` it's dark, each gadget showing the volts it needs. With
    `finale` every gadget has its battery and a big main lever waits: pull it, the power runs along the cables, the
    gadgets wake one by one, and the beacon fires into the sky. */
export function Station({ finale, onTask }: { finale: boolean; onTask?: Task }) {
  const [on, setOn] = useState(0);              // how many gadgets are running
  const [pulled, setPulled] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const pull = () => {
    if (!finale || pulled) return;
    setPulled(true); sfx.click(); setTimeout(() => sfx.hum(), 120);
    const gap = reduced() ? 150 : 520;
    PLACES.forEach((_, i) => timers.current.push(window.setTimeout(() => { setOn(i + 1); sfx.zap(); sfx.match(); }, 500 + i * gap)));
    timers.current.push(window.setTimeout(() => { sfx.fanfare(); onTask?.(true); }, 700 + PLACES.length * gap));
  };
  return (
    <div className={p.scene}>
      <svg viewBox={`0 0 460 ${finale ? 340 : 290}`} className={p.svg} role="img"
        aria-label={on === 3 ? 'The whole station is running: the lamp tower shines, the radio dish sends, and the beacon fires into the sky'
          : finale ? 'The station, every gadget with its battery, and the main power lever' : 'The station, dark: a lamp tower needing 3 V, a radio dish needing 4.5 V and a beacon needing 9 V'}>
        <GadgetDefs />
        {/* the ground, and the power cable from the lever to each gadget */}
        <path d="M0 236Q230 214 460 236V340H0Z" fill="var(--ground)" />
        <path d="M0 236Q230 214 460 236" fill="none" stroke="var(--ground-rim)" strokeWidth="2" />
        {finale && PLACES.map((g, i) => (
          <path key={g.id} d={`M230 296C230 276 ${g.x + 80} 290 ${g.x + 80} 232`} className={`${p.cable} ${pulled ? p.cableLive : ''}`} style={{ ['--i' as string]: i }} />
        ))}
        {PLACES.map((g, i) => (
          <g key={g.id} transform={`translate(${g.x} 82)`}>
            <Gadget id={g.id} alive={on > i} />
            {/* what it needs, under it: green once it has the right battery */}
            <g transform="translate(80 172)">
              <rect x="-34" y="-13" width="68" height="26" rx="13" className={finale ? p.needOk : p.needTag} />
              <text y="5" textAnchor="middle" className={p.needText}>{finale ? `${volts(GADGETS[g.id].needs)} ✓` : volts(GADGETS[g.id].needs)}</text>
            </g>
          </g>
        ))}
        {finale && (
          <g className={`${p.lever} ${pulled ? '' : p.tappable}`} {...(pulled ? {} : press(pull))} aria-label="Pull the main power lever">
            <rect x="180" y="262" width="100" height="78" fill="transparent" />
            <rect x="198" y="300" width="64" height="34" rx="10" fill="var(--rail)" stroke="var(--chip-rim)" strokeWidth="2" />
            <g className={`${p.leverArm} ${pulled ? p.leverDown : ''}`}>
              <path d="M230 316L230 274" stroke="#cfd3e6" strokeWidth="6" strokeLinecap="round" />
              <circle cx="230" cy="272" r="11" fill={pulled ? '#21a84a' : '#ff5d5d'} />
            </g>
            {!pulled && <circle cx="230" cy="272" r="11" className={p.padPulse} fill="none" />}
          </g>
        )}
      </svg>
      {finale && (
        <div className={p.caption} aria-live="polite">
          {on === 3 ? <p className={p.fact}><b>Station online!</b>Every gauge is in the green.</p>
            : <p className={p.factHint}>{pulled ? 'Power on…' : 'Pull the lever'}</p>}
        </div>
      )}
    </div>
  );
}
