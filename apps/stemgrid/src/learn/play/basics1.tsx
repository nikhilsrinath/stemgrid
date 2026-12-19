'use client';

/* Universe 0, Basics of Electronics, lesson 1: Electronics in the real world (owner's request, 19 Dec 2026). The
   lesson's flow is the owner's: the basic idea told in animated scenes (one Continue each), a few activities on what
   was just shown, then a post-credit that teases the next lesson. It must play in under 1.7 minutes, and before the
   torch it takes at most four touches (owner, 19 Dec 2026): the first scenes play by themselves after one tap, and
   every activity is one focal thing and one tap, like the fan (no grids of pictures).

   - gadgetRoom (one tap): a lamp, a speaker, a fan and a TV on one switch; tap it and all four come on: light,
     sound, move, pictures
   - everywhere (watch): one picture sliding by itself from a home to a street, a hospital and space
   - torchInside (told): a torch turns see-through: the battery (power), the wires (the path), then the light shines
   - phoneCharge (do): a dead phone; tap the charger plug and it wakes
   - powerUp (do): a fan with nothing on its battery clip; tap the battery and it spins
   - voltTease (post-credit): the fan turning slowly on one 1.5 V cell; tap two cells in a row (3 V) and it spins
     faster: that push is voltage, the next lesson

   The physics, kept true: a gadget works only while electricity flows through it, so the torch's charges move only
   when its light shines (a whole loop), and a small motor spins faster on 3 V than on 1.5 V, and two cells
   make 3 V only in a row, + to − (side by side, facing the same way, they would still push 1.5 V). Motion is transform
   and opacity only; loops stop with reduced motion (basics1.module.css). */

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { sfx } from '@/onboard/sound';
import { AA, press, reduced, Shades, type Task } from './kit';
import p from './play.module.css';
import b from './basics1.module.css';

/** Timers that clear themselves when the scene goes, and shrink to nothing with reduced motion. */
function useLater() {
  const ts = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => ts.current.forEach(clearTimeout), []);
  return (fn: () => void, ms: number) => { ts.current.push(setTimeout(fn, reduced() ? Math.min(ms, 150) : ms)); };
}

const svgId = () => useId().replace(/:/g, '');   // eslint-disable-line react-hooks/rules-of-hooks

/* ================================================================ the gadgets (each drawn standing on y = 0) */

/** A table lamp: a weighted base, a brass stand and a fabric shade; on, the bulb glows and the shade is lit from inside. */
export function Lamp({ id, on }: { id: string; on: boolean }) {
  return (
    <g className={on ? b.on : ''}>
      <circle cy="-104" r="58" fill={`url(#${id}warm)`} className={b.halo} />
      <ellipse cy="-4" rx="30" ry="7" fill="#3b4560" />
      <ellipse cy="-8" rx="30" ry="7" fill="#58627f" />
      <rect x="-4" y="-80" width="8" height="74" rx="3" fill={`url(#${id}br)`} />
      <circle cy="-90" r="11" className={b.bulb} />
      <path d="M-26 -84 L-17 -128 H17 L26 -84 Z" className={b.shade} />
      <path d="M-26 -84 L-17 -128 H-6 L-12 -84 Z" fill="#fff" opacity=".25" />
      <path d="M-26 -84 H26" stroke="#c8a06a" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** A speaker box with two cones; on, the cones pump and notes float up. */
export function Speaker({ on }: { on: boolean }) {
  return (
    <g className={on ? b.on : ''}>
      <rect x="-30" y="-120" width="60" height="116" rx="10" fill="#2c3550" />
      <rect x="-30" y="-120" width="60" height="116" rx="10" fill="none" stroke="#475275" strokeWidth="2" />
      <rect x="-26" y="-116" width="8" height="108" rx="4" fill="#fff" opacity=".08" />
      {[[-88, 11], [-38, 19]].map(([y, r]) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <circle r={r + 4} fill="#1a2033" />
          <g className={b.cone}>
            <circle r={r} fill="#5a6585" />
            <circle r={r * .55} fill="#3a435f" />
            <circle r={r * .22} fill="#8b96b6" />
          </g>
        </g>
      ))}
      <g className={b.notes}>
        <text x="34" y="-118" className={b.note} style={{ ['--i' as string]: 0 }}>♪</text>
        <text x="-48" y="-104" className={b.note} style={{ ['--i' as string]: 1 }}>♫</text>
        <text x="40" y="-80" className={b.note} style={{ ['--i' as string]: 2 }}>♪</text>
      </g>
    </g>
  );
}

/** A desk fan: base, stand, guard and three blades. speed 0 still, 1 turning, 2 fast (a second spin on top, so the
    blades never jump when it speeds up). */
export function Fan({ id, speed, size = 1 }: { id: string; speed: 0 | 1 | 2; size?: number }) {
  return (
    <g transform={`scale(${size})`} className={`${speed ? b.on : ''} ${speed === 2 ? b.fast : ''}`}>
      <ellipse cy="-5" rx="40" ry="8" fill="#3b4560" />
      <ellipse cy="-9" rx="40" ry="8" fill="#5b6683" />
      <rect x="-6" y="-92" width="12" height="84" rx="4" fill={`url(#${id}st)`} />
      <g transform="translate(0 -104)">
        <circle r="50" fill="rgba(255,255,255,.35)" />
        <g className={b.spinA}><g className={b.spinB}>
          <circle r="46" fill="none" />
          {[0, 120, 240].map(a => (
            <path key={a} transform={`rotate(${a})`} d="M0 -6 C 14 -16, 22 -40, 8 -44 C -4 -46, -10 -24, 0 -6 Z" fill={`url(#${id}blade)`} stroke="var(--tone-dk)" strokeWidth="1.2" />
          ))}
        </g></g>
        <circle r="9" fill="#e9edf5" stroke="#8d97ad" strokeWidth="2" />
        <circle r="50" fill="none" stroke="#9aa5bb" strokeWidth="3" />
        {[0, 30, 60, 90, 120, 150].map(a => <path key={a} d="M0 -50V50" transform={`rotate(${a})`} stroke="#9aa5bb" strokeWidth="1" opacity=".55" />)}
        <circle r="30" fill="none" stroke="#9aa5bb" strokeWidth="1" opacity=".55" />
      </g>
      <g className={b.breeze}>
        {[-128, -104, -80].map((y, i) => <path key={y} d={`M62 ${y}q10 -6 20 0t20 0`} style={{ ['--i' as string]: i }} />)}
      </g>
    </g>
  );
}

/** A flat TV on a stand; on, its screen shows a picture (sky, sun, hills). */
export function Tv({ on }: { on: boolean }) {
  return (
    <g className={on ? b.on : ''}>
      <path d="M-20 -4h40l-8 -14h-24z" fill="#3b4560" />
      <rect x="-3" y="-22" width="6" height="8" fill="#58627f" />
      <rect x="-58" y="-104" width="116" height="80" rx="7" fill="#232a3d" />
      <rect x="-52" y="-98" width="104" height="68" rx="3" fill="#111725" />
      <g className={b.picture}>
        <rect x="-52" y="-98" width="104" height="68" rx="3" fill="#7fc8ff" />
        <circle cx="24" cy="-78" r="9" fill="#ffd34d" />
        <path d="M-52 -46q22 -20 48 -4t56 -8V-30H-52z" fill="#5ccf6a" />
        <path d="M-52 -38q30 -12 60 0t44 -2V-30H-52z" fill="#2fae7a" />
      </g>
      <path d="M-52 -98h40l-30 68h-10z" fill="#fff" opacity=".06" />
    </g>
  );
}

/** A phone; on, its screen lights with apps. */
export function Phone({ on }: { on: boolean }) {
  return (
    <g className={on ? b.on : ''}>
      <rect x="-26" y="-104" width="52" height="100" rx="10" fill="#1c2232" />
      <rect x="-22" y="-98" width="44" height="88" rx="6" fill="#0d121e" />
      <g className={b.picture}>
        <rect x="-22" y="-98" width="44" height="88" rx="6" fill="#6ea8ff" />
        {[0, 1, 2, 3, 4, 5].map(i => (
          <rect key={i} x={-16 + (i % 3) * 12} y={-84 + Math.floor(i / 3) * 14} width="9" height="9" rx="2.5"
            fill={['#ffd34d', '#ff6b8a', '#5ccf6a', '#fff', '#ff9f43', '#a77bf3'][i]} />
        ))}
        <rect x="-14" y="-32" width="28" height="12" rx="6" fill="#fff" opacity=".7" />
      </g>
      <rect x="-7" y="-102" width="14" height="3" rx="1.5" fill="#3a4258" />
    </g>
  );
}


/** The shared gradients: Shades (steel, brass…) plus a warm lamp glow and the fan blade. */
function Defs({ id }: { id: string }) {
  return (
    <>
      <Shades id={id} />
      <defs>
        <radialGradient id={`${id}warm`}>
          <stop offset="0" stopColor="#ffe9a0" stopOpacity=".95" /><stop offset=".5" stopColor="#ffd34d" stopOpacity=".35" /><stop offset="1" stopColor="#ffd34d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}blade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="color-mix(in srgb, var(--tone) 55%, #fff)" /><stop offset="1" stopColor="var(--tone)" />
        </linearGradient>
        <linearGradient id={`${id}beam`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff3b0" stopOpacity=".95" /><stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
        </linearGradient>
      </defs>
    </>
  );
}

/** A word tag that pops in under something. */
function Tag({ x, y, text, show, tone }: { x: number; y: number; text: string; show: boolean; tone?: 'ok' | 'bad' }) {
  const w = text.length * 8.4 + 26;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`${b.tag} ${show ? b.tagOn : ''} ${tone === 'bad' ? b.tagBad : ''}`}>
        <rect x={-w / 2} y="-13" width={w} height="26" rx="13" />
        <text y="5" textAnchor="middle">{text}</text>
      </g>
    </g>
  );
}

/* ================================================================ 1. what electronics do (one tap) */
const JOBS = ['Light', 'Sound', 'Move', 'Pictures'];

/** A dark shelf of four gadgets on one cable from a wall switch. Tap the switch: the cable lights and all four come on
    at once (closing a switch starts the flow everywhere at the same moment), then their jobs pop up one by one. */
export function GadgetRoom({ onTask }: { onTask?: Task }) {
  const id = svgId();
  const [on, setOn] = useState(false);
  const later = useLater();
  const go = () => {
    if (on) return;
    sfx.click(); setOn(true);
    later(() => sfx.hum(), 120);
    JOBS.forEach((_, i) => later(() => sfx.blip(i * 4), 700 + i * 380));
    later(() => onTask?.(true), 700 + JOBS.length * 380 + 300);
  };
  const xs = [126, 222, 318, 420];
  return (
    <div className={p.scene}>
      <svg viewBox="-14 0 494 250" className={`${p.svg} ${b.wide}`} role="img"
        aria-label={on ? 'All four gadgets are on: light, sound, moving and pictures' : 'A lamp, a speaker, a fan and a TV, all off, and a switch'}>
        <Defs id={id} />
        {/* the cable: from the switch, down and along the back of the shelf, one drop to each gadget */}
        <g className={`${b.cable} ${on ? b.cableOn : ''}`}>
          <path d={`M40 150 V176 H${xs[3]} ${xs.map(x => `M${x} 176 V184`).join(' ')}`} />
        </g>
        <rect x="70" y="186" width="400" height="14" rx="7" className={b.shelf} />
        {xs.map((x, i) => (
          <g key={x} transform={`translate(${x} 186)`}>
            {i === 0 && <Lamp id={id} on={on} />}
            {i === 1 && <Speaker on={on} />}
            {i === 2 && <Fan id={id} speed={on ? 1 : 0} size={.82} />}
            {i === 3 && <Tv on={on} />}
          </g>
        ))}
        {xs.map((x, i) => (
          <g key={x} style={{ ['--i' as string]: i }} className={b.late}><Tag x={x} y={228} text={JOBS[i]} show={on} /></g>
        ))}
        {/* the wall switch */}
        <g transform="translate(40 112)" className={on ? '' : b.tapMe} {...(on ? {} : { ...press(go), 'data-hint': '', 'aria-label': 'Tap the switch' })}>
          {!on && <rect x="-34" y="-46" width="68" height="92" rx="22" className={b.ring} />}
          <rect x="-24" y="-36" width="48" height="72" rx="10" fill="#fff" stroke="#c3d4e8" strokeWidth="2.5" />
          <rect x="-12" y="-24" width="24" height="48" rx="6" fill="#e9eff7" stroke="#b6c4d6" strokeWidth="1.5" />
          <rect x="-10" y={on ? -22 : 0} width="20" height="22" rx="5" className={b.rocker} />
          <text y={on ? 14 : -8} textAnchor="middle" className={b.rockerTxt}>{on ? 'ON' : 'OFF'}</text>
        </g>
      </svg>
    </div>
  );
}

/* ================================================================ 2. electronics everywhere (told) */
const PLACES = ['At home', 'On the street', 'In hospitals', 'In space'];
const PLACE_MS = 1500;

/** One picture that slides by itself from a home to a street, a hospital and space, then the task is done (a "watch"
    step: nothing to tap but Continue at the end). */
export function Everywhere({ onTask }: { onTask?: Task }) {
  const id = svgId();
  const [at, setAt] = useState(0);
  const later = useLater();
  // one place at a time, each timed from when it was shown, so a busy moment (Max's 3D loading) can delay the next
  // place but never skip one
  useEffect(() => {
    if (at < 3) later(() => { sfx.whoosh(); setAt(at + 1); }, PLACE_MS);
    else later(() => onTask?.(true), 900);
  }, [at]);   // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 480 260" className={`${p.svg} ${b.wide}`} role="img" aria-label={`Electronics ${PLACES[at].toLowerCase()}`}>
        <Defs id={id} />
        <clipPath id={`${id}win`}><rect x="0" y="0" width="480" height="260" rx="20" /></clipPath>
        <g clipPath={`url(#${id}win)`}>
          <g className={b.strip} style={{ transform: `translateX(${-at * 480}px)` }}>
            <Home id={id} />
            <g transform="translate(480 0)"><Street /></g>
            <g transform="translate(960 0)"><Hospital id={id} /></g>
            <g transform="translate(1440 0)"><Space /></g>
          </g>
        </g>
        <g key={at} className={b.place}>
          <rect x="164" y="14" width="152" height="32" rx="16" className={b.placeBg} />
          <text x="240" y="36" textAnchor="middle" className={b.placeTxt}>{PLACES[at]}</text>
        </g>
        <g transform="translate(240 246)">
          {[0, 1, 2, 3].map(i => <circle key={i} cx={(i - 1.5) * 16} r="4.5" className={`${b.dot} ${i === at ? b.dotOn : ''}`} />)}
        </g>
      </svg>
    </div>
  );
}

function Home({ id }: { id: string }) {
  return (
    <g>
      <rect width="480" height="260" fill="#cfeeff" />
      <circle cx="400" cy="56" r="22" fill="#ffe27a" />
      <rect y="206" width="480" height="54" fill="#9fdc8a" />
      <path d="M150 206V116l90 -62 90 62v90z" fill="#fff6ea" />
      <path d="M134 120l106 -76 106 76" fill="none" stroke="#e5484d" strokeWidth="16" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="168" y="128" width="44" height="38" rx="4" className={b.window} />
      <rect x="268" y="128" width="44" height="38" rx="4" className={b.window} />
      <path d="M190 128v38M168 147h44M290 128v38M268 147h44" stroke="#fff6ea" strokeWidth="3" />
      <rect x="222" y="160" width="36" height="46" rx="4" fill="#a0673a" />
      <circle cx="250" cy="184" r="2.6" fill="#ffd34d" />
      {/* a lamp glowing in the window, and a TV's light */}
      <circle cx="190" cy="147" r="14" fill={`url(#${id}warm)`} className={b.flicker} />
      <circle cx="380" cy="186" r="26" fill="#3cae55" /><rect x="376" y="196" width="8" height="18" fill="#7a5131" />
      <circle cx="96" cy="190" r="18" fill="#3cae55" /><rect x="92" y="196" width="8" height="14" fill="#7a5131" />
    </g>
  );
}

function Street() {
  return (
    <g>
      <rect width="480" height="260" fill="#d9ecff" />
      <rect x="20" y="70" width="70" height="136" fill="#b8c9dd" /><rect x="96" y="100" width="56" height="106" fill="#a9bbd2" />
      <rect x="380" y="84" width="84" height="122" fill="#b8c9dd" />
      {[0, 1, 2].map(r => [0, 1].map(c => <rect key={`${r}${c}`} x={32 + c * 26} y={86 + r * 34} width="18" height="20" rx="2" fill="#fff" opacity=".7" />))}
      <rect y="206" width="480" height="54" fill="#4b5672" />
      <path d="M0 233h480" stroke="#fff" strokeWidth="4" strokeDasharray="26 22" />
      {/* the traffic light, changing red, yellow, green */}
      <rect x="236" y="96" width="8" height="112" fill="#3b4560" />
      <rect x="216" y="40" width="48" height="104" rx="12" fill="#2a3146" />
      <circle cx="240" cy="64" r="12" className={`${b.light} ${b.red}`} />
      <circle cx="240" cy="92" r="12" className={`${b.light} ${b.amber}`} />
      <circle cx="240" cy="120" r="12" className={`${b.light} ${b.green}`} />
      {/* a car waiting */}
      <g transform="translate(300 212)">
        <path d="M0 0h104v-22q-4 -12 -18 -14l-14 -16h-42l-16 16q-12 2 -14 14z" fill="#ff9f43" />
        <path d="M34 -48h34l12 13h-58z" fill="#cfeeff" />
        <circle cx="24" cy="2" r="11" fill="#232a3d" /><circle cx="80" cy="2" r="11" fill="#232a3d" />
        <circle cx="100" cy="-18" r="4" fill="#fff3b0" />
      </g>
    </g>
  );
}

function Hospital({ id }: { id: string }) {
  return (
    <g>
      <rect width="480" height="260" fill="#eef6ff" />
      <rect y="206" width="480" height="54" fill="#cfdcec" />
      <g transform="translate(60 54)">
        <rect width="56" height="56" rx="12" fill="#fff" stroke="#e5484d" strokeWidth="3" />
        <path d="M28 12v32M12 28h32" stroke="#e5484d" strokeWidth="9" strokeLinecap="round" />
      </g>
      {/* the heart monitor: a screen on a stand, its line running */}
      <rect x="276" y="150" width="8" height="58" fill="#8d97ad" />
      <path d="M252 206h56" stroke="#8d97ad" strokeWidth="8" strokeLinecap="round" />
      <rect x="166" y="54" width="228" height="104" rx="12" fill="#2a3146" />
      <rect x="176" y="64" width="208" height="84" rx="6" fill="#0f1a24" />
      <clipPath id={`${id}ecg`}><rect x="176" y="64" width="208" height="84" rx="6" /></clipPath>
      <g clipPath={`url(#${id}ecg)`}>
        <g className={b.ecg}>
          <path d="M176 110h40l8 -6 8 6h10l6 -34 8 58 6 -24h40l8 -6 8 6h10l6 -34 8 58 6 -24h40l8 -6 8 6h10l6 -34 8 58 6 -24h40l8 -6 8 6h10l6 -34 8 58 6 -24h40"
            fill="none" stroke="#5ccf6a" strokeWidth="3" strokeLinejoin="round" />
        </g>
      </g>
      <text x="370" y="84" textAnchor="end" className={b.bpm}>72 ♥</text>
    </g>
  );
}

function Space() {
  return (
    <g>
      <rect width="480" height="260" fill="#16204a" />
      {[[40, 30], [120, 70], [210, 24], [330, 50], [440, 90], [70, 150], [400, 170], [180, 120], [300, 140]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} fill="#fff" className={b.star} style={{ ['--i' as string]: i }} />
      ))}
      <circle cx="240" cy="470" r="250" fill="#3a8ee6" />
      <path d="M40 250q60 -40 120 -30t70 -10q40 8 60 0t80 20" fill="#5ccf6a" opacity=".8" />
      <circle cx="240" cy="470" r="256" fill="none" stroke="#9fd4ff" strokeWidth="6" opacity=".5" />
      {/* the satellite, drifting slowly */}
      <g className={b.sat}>
        <g transform="translate(240 104) rotate(-14)">
          <rect x="-104" y="-14" width="70" height="28" rx="3" fill="#2f5bd6" stroke="#9fb7ff" strokeWidth="2" />
          <rect x="34" y="-14" width="70" height="28" rx="3" fill="#2f5bd6" stroke="#9fb7ff" strokeWidth="2" />
          <path d="M-86 -14v28M-68 -14v28M-50 -14v28M52 -14v28M70 -14v28M88 -14v28M-104 0h70M34 0h70" stroke="#9fb7ff" strokeWidth="1" />
          <rect x="-34" y="-3" width="68" height="6" fill="#c3cbd8" />
          <rect x="-20" y="-22" width="40" height="44" rx="6" fill="#ffd34d" stroke="#c99a1c" strokeWidth="2" />
          <path d="M0 -22v-12" stroke="#c3cbd8" strokeWidth="3" /><circle cy="-36" r="5" fill="#e5484d" className={b.blink} />
        </g>
      </g>
    </g>
  );
}

/* ================================================================ 3. inside a torch (told) */
/** A torch lying down, its head on the right. Beat 1: the case turns see-through and its two cells glow (power).
    Beat 2: the wires and metal strip light up (the path). Beat 3: the switch is on, charges flow round the whole loop
    and the light shines out (the job). The charges only move once the light shines: a loop either flows or doesn't. */
export function TorchInside({ beat }: { beat: number }) {
  const id = svgId();
  const st = Math.min(beat, 3);
  useEffect(() => { if (st === 1) sfx.whoosh(); if (st === 2) sfx.pick(); if (st === 3) { sfx.click(); setTimeout(() => sfx.hum(), 120); } }, [st]);
  // the loop: battery + (right end of the cells) → bulb → down the head → the strip along the bottom → switch →
  // the spring at the back → battery −
  const loop = 'M306 122 H352 V108 H372 M372 136 H352 V160 H220 M196 160 H86 V122 H96';
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 480 240" className={`${p.svg} ${b.wide}`} data-stage={st} role="img"
        aria-label={['A torch, closed', 'Inside the torch: the battery gives the power', 'The wires carry it to the light', 'The torch shines'][st]}>
        <Defs id={id} />
        {/* the beam */}
        <path d="M418 98 L480 54 V190 L418 146 Z" fill={`url(#${id}beam)`} className={`${b.beam} ${st === 3 ? b.beamOn : ''}`} />
        {/* inside: the cells, the strip, the spring, the bulb */}
        <g className={`${b.inside} ${st >= 1 ? b.insideOn : ''}`}>
          <g className={`${b.part} ${st === 1 ? b.partNow : ''}`}>
            <g transform="translate(98 122)"><AA id={id} x0={0} len={96} r={19} /></g>
            <g transform="translate(206 122)"><AA id={id} x0={0} len={96} r={19} /></g>
          </g>
          <path d="M86 108 l5 6 -5 6 5 6 -5 6 5 6" fill="none" stroke="#b3b9c8" strokeWidth="3" />
          <g className={`${b.part} ${st === 2 ? b.partNow : ''}`}>
            <path d={loop} fill="none" className={b.wire} />
            <path d={loop} fill="none" className={b.wireGlow} />
          </g>
          {/* the switch, on top of the strip */}
          <g transform="translate(208 160)">
            <rect x="-14" y="-6" width="28" height="12" rx="4" fill="#3b4560" />
            <path d={st === 3 ? 'M-12 0 L12 0' : 'M-12 0 L10 -9'} stroke="#b3b9c8" strokeWidth="4" strokeLinecap="round" className={b.lever} />
          </g>
          {/* charges, flowing round the whole loop only when it shines */}
          {st === 3 && !reduced() && (
            <g className={b.flow}>
              {Array.from({ length: 12 }, (_, i) => (
                <circle key={i} r="3.4" className={b.charge}>
                  <animateMotion dur="3.6s" repeatCount="indefinite" begin={`-${(i * 0.3).toFixed(1)}s`} path={loop} />
                </circle>
              ))}
            </g>
          )}
          <g transform="translate(386 122)">
            <circle r="16" fill={`url(#${id}warm)`} className={`${b.bulbGlow} ${st === 3 ? b.bulbOn : ''}`} />
            <circle r="9" fill={st === 3 ? '#ffe14d' : '#e5e9f0'} stroke={st === 3 ? '#e0a800' : '#b3b9c8'} strokeWidth="2" />
            <rect x="-14" y="-6" width="6" height="12" fill="#b3b9c8" />
          </g>
        </g>
        {/* the case: solid, then see-through */}
        <g className={`${b.case} ${st >= 1 ? b.caseOpen : ''}`}>
          <rect x="70" y="92" width="290" height="60" rx="16" fill="var(--tone)" />
          <path d="M360 86 H404 L418 96 V148 L404 158 H360 Z" fill="var(--tone-dk)" />
          <rect x="70" y="92" width="290" height="60" rx="16" fill={`url(#${id}sv)`} />
          <rect x="188" y="84" width="40" height="12" rx="5" fill="#3b4560" />
          {[0, 1, 2, 3, 4].map(i => <rect key={i} x={96 + i * 16} y="98" width="5" height="48" rx="2.5" fill="#000" opacity=".12" />)}
        </g>
        <rect x="414" y="96" width="8" height="52" rx="3" fill="#dfe8f5" opacity=".9" />
        <Tag x={202} y={56} text="Power" show={st >= 1} />
        <Tag x={150} y={196} text="Path" show={st >= 2} />
        <Tag x={396} y={196} text="Light" show={st >= 3} />
      </svg>
    </div>
  );
}

/* ================================================================ 4. charge the phone (do) */
/** A phone standing dark, its battery empty, and a charger in the wall socket with its plug lying on the floor. Tap the
    plug: it rises into the phone's port, the battery fills and the screen wakes. One tap. */
export function PhoneCharge({ onTask }: { onTask?: Task }) {
  const [plugged, setPlugged] = useState(false);
  const [awake, setAwake] = useState(false);
  const later = useLater();
  const go = () => {
    if (plugged) return;
    sfx.whoosh(); setPlugged(true);
    later(() => { sfx.snap(); sfx.charge(); }, 650);
    later(() => { sfx.twinkle(); setAwake(true); }, 1500);
    later(() => onTask?.(true), 2100);
  };
  // the phone stands on the floor at x 150..230, its port at (190, 232); the charger hangs in the socket at (380, 150)
  const cable = plugged ? 'M190 266 C 190 276, 300 274, 380 202' : 'M308 252 C 340 258, 366 246, 380 202';
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 440 284" className={`${p.svg} ${b.wide}`} role="img"
        aria-label={awake ? 'The phone is charging and its screen is on' : 'A phone with no power, and its charger plug on the floor'}>
        <ellipse cx="230" cy="262" rx="190" ry="8" fill="#000" opacity=".06" />
        {/* the wall socket and the charger in it */}
        <rect x="350" y="106" width="60" height="78" rx="12" fill="#fff" stroke="#c3d4e8" strokeWidth="2.5" />
        <rect x="362" y="130" width="36" height="46" rx="8" fill="#f2f6fb" />
        <rect x="364" y="138" width="32" height="62" rx="8" fill="#eef1f6" stroke="#b6c4d6" strokeWidth="2" />
        <path d="M374 168 l6 -12 h-5 l4 -10" fill="none" stroke="#9aabc3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d={cable} fill="none" stroke="#f4f6fa" strokeWidth="7" strokeLinecap="round" className={b.cord} />
        <path d={cable} fill="none" stroke="#c9d3e1" strokeWidth="7" strokeLinecap="round" strokeDasharray="0 0" opacity=".45" className={b.cord} />
        {/* the phone */}
        <g className={awake ? b.on : ''} transform="translate(0 26)">
          <rect x="150" y="40" width="80" height="166" rx="16" fill="#1c2232" />
          <rect x="156" y="48" width="68" height="150" rx="11" fill="#0d121e" />
          <g className={b.picture}>
            <rect x="156" y="48" width="68" height="150" rx="11" fill="#6ea8ff" />
            <circle cx="190" cy="124" r="20" fill="#ffd34d" />
            <circle cx="183" cy="119" r="2.6" fill="#3a2a00" /><circle cx="197" cy="119" r="2.6" fill="#3a2a00" />
            <path d="M181 129 q9 8 18 0" fill="none" stroke="#3a2a00" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          {/* the battery icon: red and empty, filling green once plugged in */}
          <g transform="translate(176 64)">
            <rect width="26" height="13" rx="3" fill="none" stroke={plugged ? '#5ccf6a' : '#ec6a6e'} strokeWidth="2" />
            <rect x="26" y="4" width="3" height="5" rx="1" fill={plugged ? '#5ccf6a' : '#ec6a6e'} />
            <rect x="2.5" y="2.5" width="21" height="8" rx="1.5" className={`${b.fill} ${plugged ? b.fillOn : ''}`} />
          </g>
          {plugged && <path d="M192 80 l-6 12 h5 l-3 9 8 -13 h-5 l3 -8 z" fill="#ffd34d" className={b.boltIn} />}
          <rect x="182" y="203" width="16" height="4" rx="2" fill="#3a4258" />
        </g>
        {/* the plug: lying on the floor, then up in the port */}
        <g className={b.slide} style={{ transform: plugged ? 'translate(190px, 236px) rotate(0deg) scale(1.35)' : 'translate(278px, 252px) rotate(-90deg) scale(1.35)' }}>
          <g className={plugged ? '' : b.tapMe} {...(plugged ? {} : { ...press(go), 'data-hint': '', 'aria-label': 'Tap the charger plug' })}>
            {!plugged && <circle cx="0" cy="12" r="30" className={b.ring} />}
            <circle cx="0" cy="12" r="30" fill="transparent" />
            <rect x="-4" y="-6" width="8" height="7" rx="1.5" fill="#b3b9c8" />
            <rect x="-8" y="0" width="16" height="22" rx="4" fill="#f4f6fa" stroke="#c3cbd8" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
      <div className={p.caption} aria-live="polite">
        <p className={b.count}>{awake ? 'Charging!' : 'No power'}</p>
      </div>
    </div>
  );
}

/* ================================================================ 5 and 6. the fan and its battery */
/** The fan on the left, its two leads (red to +, black to −) running to a battery clip on the floor. `cell` is what
    sits in the clip: nothing, one AA (1.5 V) or a pack of two (3 V). */
function FanBench({ id, cell, children }: { id: string; cell: 0 | 1 | 2; children?: ReactNode }) {
  return (
    <svg viewBox="0 0 440 260" className={`${p.svg} ${b.wide}`} role="img"
      aria-label={cell === 0 ? 'A fan with nothing on its battery clip' : cell === 1 ? 'The fan turning on a 1.5 volt battery' : 'The fan spinning fast on a 3 volt battery'}>
      <Defs id={id} />
      <ellipse cx="220" cy="240" rx="200" ry="10" fill="#000" opacity=".06" />
      <g transform="translate(110 236)"><Fan id={id} speed={cell} size={1.25} /></g>
      {/* the leads, from the fan's base to the clip */}
      <path d="M140 228 C 170 236, 190 214, 214 214" fill="none" stroke="#e5484d" strokeWidth="5" strokeLinecap="round" />
      <path d="M140 234 C 176 246, 200 238, 214 236" fill="none" stroke="#2a3146" strokeWidth="5" strokeLinecap="round" />
      {/* the clip: a cradle with + and − ends */}
      <g transform="translate(214 196)">
        <rect x="0" y="0" width="128" height="52" rx="10" fill="#2f3854" />
        <rect x="6" y="6" width="116" height="40" rx="8" fill="#232a3d" />
        <rect x="-4" y="10" width="8" height="32" rx="3" fill="#b3b9c8" /><rect x="124" y="10" width="8" height="32" rx="3" fill="#b3b9c8" />
        <text x="-2" y="68" textAnchor="middle" className={b.sign} fill="#e5484d">+</text>
        <text x="130" y="68" textAnchor="middle" className={b.sign} fill="#2a3146">−</text>
        {cell === 0 && <rect x="10" y="10" width="108" height="32" rx="6" fill="none" stroke="#8d97ad" strokeWidth="2" strokeDasharray="6 5" />}
      </g>
      {children}
    </svg>
  );
}

/** One AA (1.5 V), or two smaller cells in a row, + to − (3 V: in a row their pushes add), with the label. Drawn
    with the + end on the left to match the clip. */
function Cell({ id, two }: { id: string; two?: boolean }) {
  return (
    <g>
      {two
        ? [54, 106].map(x => <g key={x} transform={`translate(${x} 0) scale(-1 1)`}><AA id={id} x0={0} len={46} r={13} /></g>)
        : <g transform="translate(104 0) scale(-1 1)"><AA id={id} x0={0} len={92} r={15} /></g>}
      <rect x="28" y="-36" width="48" height="20" rx="10" fill="#fff" stroke="var(--tone-dk)" strokeWidth="2" />
      <text x="52" y="-21.5" textAnchor="middle" className={b.volts}>{two ? '3 V' : '1.5 V'}</text>
    </g>
  );
}

export function PowerUp({ onTask }: { onTask?: Task }) {
  const id = svgId();
  const [placed, setPlaced] = useState(false);
  const [on, setOn] = useState(false);
  const later = useLater();
  const go = () => {
    if (placed) return;
    sfx.whoosh(); setPlaced(true);
    later(() => { sfx.snap(); setOn(true); }, 650);
    later(() => sfx.whoosh(), 800);
    later(() => onTask?.(true), 1500);
  };
  return (
    <div className={p.scene}>
      <FanBench id={id} cell={on ? 1 : 0}>
        <g className={b.slide} style={{ transform: placed ? 'translate(220px, 222px)' : 'translate(250px, 96px)' }}>
          <g className={placed ? '' : b.tapMe} {...(placed ? {} : { ...press(go), 'data-hint': '', 'aria-label': 'Tap the battery' })}>
            {!placed && <rect x="-8" y="-46" width="132" height="70" rx="20" className={b.ring} />}
            <Cell id={id} />
          </g>
        </g>
      </FanBench>
      <div className={p.caption} aria-live="polite">
        <p className={b.count}>{on ? 'It spins!' : 'No power, no spin'}</p>
      </div>
    </div>
  );
}

export function VoltTease({ onTask }: { onTask?: Task }) {
  const id = svgId();
  const [swapped, setSwapped] = useState(false);
  const [fast, setFast] = useState(false);
  const [word, setWord] = useState(false);
  const later = useLater();
  const go = () => {
    if (swapped) return;
    sfx.whoosh(); setSwapped(true);
    later(() => { sfx.snap(); setFast(true); }, 650);
    later(() => { sfx.whoosh(); }, 750);
    later(() => { sfx.level(); setWord(true); }, 1300);
    later(() => onTask?.(true), 2000);
  };
  return (
    <div className={p.scene}>
      <FanBench id={id} cell={fast ? 2 : 1}>
        {/* the 1.5 V cell leaves the clip as the 3 V pack slides in */}
        <g className={b.slide} style={{ transform: swapped ? 'translate(250px, 300px)' : 'translate(220px, 222px)', opacity: swapped ? 0 : 1 }}>
          <Cell id={id} />
        </g>
        <g className={b.slide} style={{ transform: swapped ? 'translate(220px, 222px)' : 'translate(250px, 92px)' }}>
          <g className={swapped ? '' : b.tapMe} {...(swapped ? {} : { ...press(go), 'data-hint': '', 'aria-label': 'Tap the two batteries, 3 volts' })}>
            {!swapped && <rect x="-8" y="-50" width="132" height="76" rx="20" className={b.ring} />}
            <Cell id={id} two />
          </g>
        </g>
        {/* the post-credit card: next lesson, Voltage */}
        <g transform="translate(330 70)" aria-hidden={!word}><g className={`${b.next} ${word ? b.nextOn : ''}`}>
          <rect x="-86" y="-40" width="172" height="80" rx="18" className={b.nextBg} />
          <text y="-14" textAnchor="middle" className={b.nextKick}>NEXT LESSON</text>
          <text y="22" textAnchor="middle" className={b.nextWord}>Voltage</text>
        </g></g>
      </FanBench>
      <div className={p.caption} aria-live="polite">
        <p className={b.count}>{word ? 'Two in a row: a bigger push' : 'Slow on 1.5 V'}</p>
      </div>
    </div>
  );
}
