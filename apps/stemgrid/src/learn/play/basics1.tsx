'use client';

/* Universe 0, Basics of Electronics, lesson 1: Electronics in the real world (owner's request, 19 Dec 2026). The
   lesson's flow is the owner's: the basic idea told in animated scenes (one Continue each), a few activities on what
   was just shown, then a post-credit that teases the next lesson. It must play in under 1.7 minutes, and before the
   torch it takes at most four touches (owner, 19 Dec 2026): the first scenes play by themselves after one tap, and
   every activity is one focal thing and one tap, like the fan (no grids of pictures).

   - gadgetRoom (one tap): a dim living room, four gadgets on one wire from a wall switch; tap it, charges flow and all
     four come on: light, sound, move, pictures
   - everywhere (watch): one street at evening: a car stops at a red light while lights come on in a home, the
     street and a hospital, a satellite crosses the sky, then the light turns green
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

/** Is the scene's card taller than it is wide (a phone held upright)? The wide scenes then draw a tall layout of the
    same idea, so the card is filled (owner, 19 Dec 2026: no empty white space on a phone). */
function useTall() {
  const ref = useRef<HTMLDivElement>(null);
  const [tall, setTall] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => { const { width: w, height: h } = e.contentRect; if (w && h) setTall(h > w * 1.08); });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, tall] as const;
}

/** Every scene of this lesson fills its card edge to edge (`b.bleed`): its backdrop is drawn far past the picture,
    so on any card shape the space round the picture is more of the same world, never a white box. A wall and a
    wooden desk, its top from `top` to `top + depth`; a framed picture hangs above, seen only on tall cards. */
function Backdrop({ id, top, depth = 40 }: { id: string; top: number; depth?: number }) {
  const f = top + depth;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}bdWall`} gradientUnits="userSpaceOnUse" x1="0" y1={top - 260} x2="0" y2={top}><stop offset="0" stopColor="#f4f8fd" /><stop offset="1" stopColor="#dce6f2" /></linearGradient>
        <linearGradient id={`${id}bdTop`} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2={f}><stop offset="0" stopColor="#f0d3ac" /><stop offset="1" stopColor="#d8ad7c" /></linearGradient>
        <linearGradient id={`${id}bdFront`} gradientUnits="userSpaceOnUse" x1="0" y1={f} x2="0" y2={f + 90}><stop offset="0" stopColor="#b98450" /><stop offset="1" stopColor="#87592f" /></linearGradient>
        <radialGradient id={`${id}bdShade`}><stop offset="0" stopColor="#3a2410" stopOpacity=".3" /><stop offset="1" stopColor="#3a2410" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}bdArt`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0ff" /><stop offset="1" stopColor="#d7f0ff" /></linearGradient>
      </defs>
      <rect x="-2000" y="-2000" width="4480" height={2000 + top} fill={`url(#${id}bdWall)`} />
      <g transform={`translate(96 ${top - 330})`}>
        <rect x="-4" y="6" width="96" height="70" rx="4" fill="#000" opacity=".06" />
        <rect width="88" height="64" rx="4" fill="#fff" stroke="#d3dde9" strokeWidth="2" />
        <rect x="8" y="8" width="72" height="48" rx="2" fill={`url(#${id}bdArt)`} />
        <circle cx="62" cy="22" r="7" fill="#ffd34d" /><path d="M8 48q18 -16 34 -4t38 -6v18H8z" fill="#5ccf6a" />
      </g>
      <rect x="-2000" y={top - 3} width="4480" height="3" fill="#000" opacity=".05" />
      <rect x="-2000" y={top} width="4480" height={depth} fill={`url(#${id}bdTop)`} />
      <rect x="-2000" y={top} width="4480" height="1.5" fill="#fff" opacity=".55" />
      <rect x="-2000" y={f} width="4480" height="2000" fill={`url(#${id}bdFront)`} />
      <rect x="-2000" y={f} width="4480" height="2.5" fill="#e7bf8f" />
      <path d={`M-2000 ${f + 70}H2480`} stroke="#6f4826" strokeWidth="1.5" opacity=".5" />
      {[90, 240, 390].map(x => <rect key={x} x={x - 14} y={f + 36} width="28" height="5" rx="2.5" fill="#6f4826" opacity=".7" />)}
    </g>
  );
}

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

/** A living room in the evening, dim, with four gadgets on a sideboard and one wire from the wall switch behind them.
    The switch's little light glows in the dark so it is easy to find (owner, 19 Dec 2026: easy, informative, cool, no
    floating button). Tap it: charges flow along the whole wire at once (closing a switch starts the flow everywhere
    at the same moment), so all four come on together, the lamp lights the room, and their jobs pop up one by one. */
export function GadgetRoom({ onTask }: { onTask?: Task }) {
  const id = svgId();
  const u = (n: string) => `url(#${id}${n})`;
  const [ref, tall] = useTall();
  const [on, setOn] = useState(false);
  const later = useLater();
  const go = () => {
    if (on) return;
    sfx.click(); setOn(true);
    later(() => sfx.hum(), 120);
    JOBS.forEach((_, i) => later(() => sfx.blip(i * 4), 800 + i * 380));
    later(() => onTask?.(true), 800 + JOBS.length * 380 + 300);
  };
  // where everything goes: wide, the four on one sideboard; tall, two shelves of two
  const xs = [138, 226, 318, 414];
  const L = tall
    ? { vb: '0 0 300 410', floor: 392, win: [244, 14], sw: [34, 150], shelves: [206, 344],
        g: [[110, 206, .78], [220, 206, .78], [110, 344, .78], [222, 344, .78]],
        wires: ['M34 184 V194 H220', 'M34 194 V332 H222'], drops: [[110, 194, 206], [220, 194, 206], [110, 332, 344], [222, 332, 344]],
        tags: [[110, 232], [220, 232], [110, 370], [222, 370]], lamp: [110, 112], tv: [222, 300] }
    : { vb: '0 0 480 260', floor: 232, win: [412, 4], sw: [44, 126], shelves: [] as number[],
        g: xs.map(x => [x, 186, 1]), wires: [`M44 150 V160 H${xs[3]}`], drops: xs.map(x => [x, 160, 184]),
        tags: xs.map(x => [x, 212]), lamp: [138, 72], tv: [414, 146] };
  const wirePath = `${L.wires.join(' ')} ${L.drops.map(([x, a, z]) => `M${x} ${a} V${z}`).join(' ')}`;
  const fl = L.floor;
  return (
    <div className={`${p.scene} ${b.bleed}`} ref={ref}>
      <svg viewBox={L.vb} className={`${p.svg} ${b.wide}`} role="img"
        aria-label={on ? 'The room is lit: the lamp shines, the speaker plays, the fan turns and the TV shows a picture' : 'A dark room with a lamp, a speaker, a fan and a TV, and a switch on the wall'}>
        <Defs id={id} />
        <defs>
          <linearGradient id={`${id}wallG`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={fl}><stop offset="0" stopColor="#fbf3e8" /><stop offset="1" stopColor="#ecdcc6" /></linearGradient>
          <linearGradient id={`${id}floor`} gradientUnits="userSpaceOnUse" x1="0" y1={fl} x2="0" y2={fl + 60}><stop offset="0" stopColor="#d9a873" /><stop offset="1" stopColor="#a8703f" /></linearGradient>
          <pattern id={`${id}stripes`} width="30" height="10" patternUnits="userSpaceOnUse"><rect x="12" width="6" height="10" fill="#c9a77d" opacity=".07" /></pattern>
          <pattern id={`${id}planks`} width="120" height="9" patternUnits="userSpaceOnUse"><path d="M0 8.5h120M60 0v8.5" stroke="#8a5a30" strokeWidth=".8" opacity=".35" /></pattern>
          <linearGradient id={`${id}wood`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98f58" /><stop offset="1" stopColor="#a8703f" /></linearGradient>
          <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e3b07a" /><stop offset="1" stopColor="#c8915a" /></linearGradient>
          <linearGradient id={`${id}eve`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24306e" /><stop offset=".65" stopColor="#8a5a8e" /><stop offset="1" stopColor="#f29a74" /></linearGradient>
          <linearGradient id={`${id}curtain`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7fc9b4" /><stop offset=".5" stopColor="#a6dccb" /><stop offset="1" stopColor="#6fb9a4" /></linearGradient>
          <linearGradient id={`${id}plate`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e4e9f1" /></linearGradient>
          <radialGradient id={`${id}shadeG`}><stop offset="0" stopColor="#3a2410" stopOpacity=".32" /><stop offset="1" stopColor="#3a2410" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}roomLight`} gradientUnits="userSpaceOnUse" cx={L.lamp[0]} cy={L.lamp[1]} r="320">
            <stop offset="0" stopColor="#ffe6a6" stopOpacity=".55" /><stop offset=".45" stopColor="#ffe6a6" stopOpacity=".14" /><stop offset="1" stopColor="#ffe6a6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}pilot`}><stop offset="0" stopColor="#ffb347" stopOpacity=".8" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}tvLight`}><stop offset="0" stopColor="#9fd4ff" stopOpacity=".45" /><stop offset="1" stopColor="#9fd4ff" stopOpacity="0" /></radialGradient>
        </defs>
        {/* ---- the room, drawn far past the picture so it fills any card */}
        <rect x="-2000" y="-2000" width="4480" height={2000 + fl} fill={u('wallG')} />
        <rect x="-2000" y="-2000" width="4480" height={2000 + fl - 6} fill={u('stripes')} />
        <rect x="-2000" y={fl - 6} width="4480" height="6" fill="#fffaf2" /><rect x="-2000" y={fl - 1} width="4480" height="2" fill="#d8c4a6" />
        <rect x="-2000" y={fl} width="4480" height="2000" fill={u('floor')} />
        <rect x="-2000" y={fl} width="4480" height="2000" fill={u('planks')} />
        {/* the window: evening outside */}
        <g transform={`translate(${L.win[0]} ${L.win[1]}) scale(.82) translate(-412 -4)`}>
          <rect x="370" y="12" width="84" height="62" rx="3" fill="#fff" />
          <rect x="374" y="16" width="76" height="54" rx="2" fill={u('eve')} />
          {[[386, 26], [404, 34], [432, 22], [444, 40]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1.1" fill="#fff" opacity=".8" />)}
          <path d="M374 62q14 -8 26 -2t24 -4t26 2V70H374z" fill="#3b2f5c" />
          <path d="M412 16v54M374 43h76" stroke="#fff" strokeWidth="3" />
          <rect x="364" y="73" width="96" height="5" rx="2" fill="#fff" /><rect x="364" y="77" width="96" height="2" fill="#d8c4a6" />
          <path d="M356 8h112" stroke="#9c6a3c" strokeWidth="3" strokeLinecap="round" />
          <path d="M358 10h16q-3 32 2 64q-12 2 -20 -2q-4 -30 2 -62z" fill={u('curtain')} />
          <path d="M466 10h-16q3 32 -2 64q12 2 20 -2q4 -30 -2 -62z" fill={u('curtain')} />
        </g>
        {/* the wire, along the wall behind the gadgets, and the charges in it */}
        <path d={wirePath} fill="none" stroke="#c3cbd8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d={wirePath} fill="none" stroke="var(--tone)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={`${b.lit} ${on ? b.litOn : ''}`} />
        {on && L.wires.map((w, n) => (
          <g key={n}>
            {Array.from({ length: tall ? 9 : 14 }, (_, k) => (
              <circle key={k} r="2.6" className={b.charge}>
                <animateMotion dur={tall ? '2s' : '2.8s'} repeatCount="indefinite" begin={`-${(k * 0.22).toFixed(2)}s`} path={w} />
              </circle>
            ))}
          </g>
        ))}
        {/* the furniture: a sideboard, or two wall shelves */}
        {!tall && (
          <g>
            <ellipse cx="282" cy="236" rx="200" ry="7" fill={u('shadeG')} />
            <rect x="96" y="194" width="372" height="36" rx="3" fill={u('wood')} />
            <path d="M220 198v28M344 198v28" stroke="#8e5c31" strokeWidth="1.5" opacity=".6" />
            {[158, 282, 406].map(x => <rect key={x} x={x - 9} y="208" width="18" height="3" rx="1.5" fill="#8e5c31" opacity=".8" />)}
            <rect x="90" y="186" width="384" height="9" rx="3" fill={u('top')} />
            <rect x="104" y="230" width="6" height="4" fill="#8e5c31" /><rect x="454" y="230" width="6" height="4" fill="#8e5c31" />
          </g>
        )}
        {L.shelves.map(y => (
          <g key={y}>
            <rect x="62" y={y + 6} width="236" height="8" fill="#000" opacity=".06" />
            {[86, 272].map(x => <path key={x} d={`M${x - 3} ${y + 8}h6l-6 16z`} fill="#8e5c31" />)}
            <rect x="58" y={y} width="240" height="9" rx="3" fill={u('top')} />
          </g>
        ))}
        {/* the gadgets, each with a soft shadow */}
        {L.g.map(([x, y, sc], k) => (
          <g key={k} transform={`translate(${x} ${y}) scale(${sc})`}>
            <ellipse cy="1" rx={k === 3 ? 30 : 36} ry="4" fill={u('shadeG')} />
            {k === 0 && <Lamp id={id} on={on} />}
            {k === 1 && <Speaker on={on} />}
            {k === 2 && <Fan id={id} speed={on ? 1 : 0} size={.82} />}
            {k === 3 && <Tv on={on} />}
          </g>
        ))}
        {/* ---- the dark of the evening, until the switch is on; then the lamp and the TV light the room */}
        <rect x="-2000" y="-2000" width="4480" height="4480" fill="#33408a" className={`${b.tint} ${on ? '' : b.tintNight}`} style={{ transitionDuration: '.6s' }} />
        <g className={`${b.lit} ${on ? b.litOn : ''}`}>
          <rect x="-2000" y="-2000" width="4480" height="4480" fill={u('roomLight')} />
          <circle cx={L.tv[0]} cy={L.tv[1]} r="60" fill={u('tvLight')} />
        </g>
        {L.tags.map(([x, y], k) => (
          <g key={k} style={{ ['--i' as string]: k }} className={b.late}><Tag x={x} y={y} text={JOBS[k]} show={on} /></g>
        ))}
        {/* the wall switch, with its little light that glows in the dark */}
        <g transform={`translate(${L.sw[0]} ${L.sw[1]})`} className={on ? '' : b.tap} {...(on ? {} : { ...press(go), 'data-hint': '', 'aria-label': 'Tap the switch' })}>
          <rect x="-26" y="-34" width="52" height="68" fill="transparent" />
          <rect x="-17" y="-24" width="34" height="48" rx="7" fill={u('plate')} stroke="#cdd5e1" strokeWidth="1.5" />
          <rect x="-17" y="21" width="34" height="3" rx="1.5" fill="#000" opacity=".08" />
          <rect x="-9" y="-15" width="18" height="30" rx="4" fill="#dfe5ee" />
          <rect x="-8" y={on ? -14 : -1} width="16" height="15" rx="3.5" fill={on ? '#ffffff' : '#f3f6fa'} stroke="#c3ccd9" strokeWidth="1" className={b.rocker} />
          <circle cy="-19" r="6" fill={u('pilot')} className={`${b.lit} ${on ? '' : b.litOn}`} />
          <circle cy="-19" r="1.6" fill={on ? '#5ccf6a' : '#ffb347'} />
          <path d="M0 24V34" stroke="#c3cbd8" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

/* ================================================================ 2. electronics everywhere (watch) */
/* One street, no slides (owner, 19 Dec 2026: realistic, smooth, properly shaded, not a slideshow). A car drives up as
   the sun sets, the traffic light turns amber and red and it brakes (its nose dips, the brake lights brighten); night
   falls and the electronics come on all over: the street lamp flickers on, a home's windows and porch light (one
   window flickers blue with a TV), the city's windows, the hospital's sign, the car's headlights, while a heart
   monitor keeps beating in the hospital's window; the moon and stars come out and a satellite crosses the sky; the
   light turns green and the car drives on. Light and shade are gradients (no filters, so it stays smooth): the day is
   tinted by two multiply layers (sunset, then night) and everything that shines is drawn above them. Each moment is
   timed from the one before, so a busy moment can delay the story but never skip a part of it. */
const STREET: [number, number][] = [[150, 1], [900, 2], [700, 3], [800, 4], [1500, 5], [300, 6], [1500, 7]];
const CAR = { from: -130, stop: 146, to: 520 };
const SKYLINE: [number, number, number][] = [[0, 26, 150], [28, 22, 136], [52, 30, 158], [178, 26, 128], [206, 34, 146],
  [242, 22, 120], [266, 30, 150], [298, 20, 138], [452, 28, 140]];

export function Everywhere({ onTask }: { onTask?: Task }) {
  const id = svgId();
  const u = (n: string) => `url(#${id}${n})`;
  const [st, setSt] = useState(0);
  const later = useLater();
  useEffect(() => {
    const next = STREET.find(([, k]) => k === st + 1);
    if (!next) return;
    later(() => {
      const k = next[1];
      if (k === 2 || k === 3 || k === 5) sfx.blip(k);
      if (k === 4) sfx.twinkle();
      if (k === 1 || k === 6) sfx.whoosh();
      if (k === 7) onTask?.(true); else setSt(k);
    }, next[0]);
  }, [st]);   // eslint-disable-line react-hooks/exhaustive-deps

  const dusk = st >= 1, night = st >= 3, late = st >= 4;
  const light = st >= 5 || st < 2 ? 'g' : st === 2 ? 'a' : 'r';
  const carX = st >= 6 ? CAR.to : st >= 1 ? CAR.stop : CAR.from;
  const drive = { transform: `translateX(${carX}px)`,
    transition: st >= 6 ? 'transform 1.7s cubic-bezier(.55, 0, .85, .55)' : 'transform 2.3s cubic-bezier(.2, .65, .25, 1)' };
  const rolling = st < 3 || st >= 6;
  const on = (show: boolean, d = 0, flick = false) => ({
    className: `${b.lit} ${show ? b.litOn : ''} ${show && flick ? b.flickOn : ''}`,
    style: { transitionDelay: show ? `${d}s` : '0s', animationDelay: `${d}s` } });
  const halo = (cx: number, cy: number, r: number, g: string) => <circle cx={cx} cy={cy} r={r} fill={u(g)} />;

  return (
    <div className={`${p.scene} ${b.bleed}`}>
      <svg viewBox="0 0 480 260" className={`${p.svg} ${b.wide}`} role="img"
        aria-label="A street at sunset turning to night: lights come on in a home, on the street and in a hospital, and a satellite crosses the sky">
        <defs>
          <linearGradient id={`${id}day`} gradientUnits="userSpaceOnUse" x1="0" y1="-60" x2="0" y2="200"><stop offset="0" stopColor="#5fb8f5" /><stop offset="1" stopColor="#cdeeff" /></linearGradient>
          <linearGradient id={`${id}set`} gradientUnits="userSpaceOnUse" x1="0" y1="-40" x2="0" y2="200">
            <stop offset="0" stopColor="#3b4aa0" /><stop offset=".45" stopColor="#c46a9a" /><stop offset=".75" stopColor="#ff9b6a" /><stop offset="1" stopColor="#ffd59a" />
          </linearGradient>
          <radialGradient id={`${id}sun`}><stop offset="0" stopColor="#fff6c9" /><stop offset=".55" stopColor="#ffd45c" /><stop offset="1" stopColor="#ffb347" /></radialGradient>
          <radialGradient id={`${id}sunHalo`}><stop offset="0" stopColor="#fff1b0" stopOpacity=".7" /><stop offset="1" stopColor="#fff1b0" stopOpacity="0" /></radialGradient>
          <linearGradient id={`${id}far`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b3cbe3" /><stop offset="1" stopColor="#9ab6d3" /></linearGradient>
          <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffaf2" /><stop offset="1" stopColor="#efdcc4" /></linearGradient>
          <linearGradient id={`${id}wallSide`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e3cdb0" /><stop offset="1" stopColor="#cfb592" /></linearGradient>
          <linearGradient id={`${id}roof`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2675f" /><stop offset="1" stopColor="#c9373a" /></linearGradient>
          <linearGradient id={`${id}glass`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d6efff" /><stop offset=".5" stopColor="#9fd0f2" /><stop offset="1" stopColor="#79b5e2" /></linearGradient>
          <linearGradient id={`${id}hosp`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e2eaf4" /></linearGradient>
          <linearGradient id={`${id}hospSide`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9d6e6" /><stop offset="1" stopColor="#b3c3d8" /></linearGradient>
          <linearGradient id={`${id}leaf`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7ddc76" /><stop offset="1" stopColor="#2f9e4c" /></linearGradient>
          <linearGradient id={`${id}grass`} gradientUnits="userSpaceOnUse" x1="0" y1="194" x2="0" y2="208"><stop offset="0" stopColor="#9fe08a" /><stop offset="1" stopColor="#74c66a" /></linearGradient>
          <linearGradient id={`${id}road`} gradientUnits="userSpaceOnUse" x1="0" y1="218" x2="0" y2="262"><stop offset="0" stopColor="#5a6480" /><stop offset="1" stopColor="#3d4560" /></linearGradient>
          <linearGradient id={`${id}metal`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#56617d" /><stop offset=".45" stopColor="#7d88a3" /><stop offset="1" stopColor="#353e57" /></linearGradient>
          <linearGradient id={`${id}box`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2d3550" /><stop offset=".5" stopColor="#3e4867" /><stop offset="1" stopColor="#232a40" /></linearGradient>
          <linearGradient id={`${id}body`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffbe6b" /><stop offset=".55" stopColor="#ff9330" /><stop offset="1" stopColor="#e0701a" /></linearGradient>
          <linearGradient id={`${id}carGlass`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6f6ff" /><stop offset="1" stopColor="#8fbfe0" /></linearGradient>
          <radialGradient id={`${id}shade`}><stop offset="0" stopColor="#0b1530" stopOpacity=".34" /><stop offset="1" stopColor="#0b1530" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}warmGlow`}><stop offset="0" stopColor="#ffd56b" stopOpacity=".75" /><stop offset="1" stopColor="#ffb340" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}blueGlow`}><stop offset="0" stopColor="#8fd0ff" stopOpacity=".6" /><stop offset="1" stopColor="#8fd0ff" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}redGlow`}><stop offset="0" stopColor="#ff5a5f" stopOpacity=".75" /><stop offset="1" stopColor="#ff5a5f" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}amberGlow`}><stop offset="0" stopColor="#ffc43d" stopOpacity=".8" /><stop offset="1" stopColor="#ffc43d" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}greenGlow`}><stop offset="0" stopColor="#4fdc6a" stopOpacity=".8" /><stop offset="1" stopColor="#4fdc6a" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}pool`}><stop offset="0" stopColor="#fff0b0" stopOpacity=".6" /><stop offset="1" stopColor="#fff0b0" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}moon`} cx=".35" cy=".35"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dfe6ff" /></radialGradient>
          <radialGradient id={`${id}moonGlow`}><stop offset="0" stopColor="#dfe6ff" stopOpacity=".45" /><stop offset="1" stopColor="#dfe6ff" stopOpacity="0" /></radialGradient>
          <linearGradient id={`${id}cone`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3b8" stopOpacity=".7" /><stop offset="1" stopColor="#fff3b8" stopOpacity="0" /></linearGradient>
          <linearGradient id={`${id}beam`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6c8" stopOpacity=".75" /><stop offset="1" stopColor="#fff6c8" stopOpacity="0" /></linearGradient>
          <linearGradient id={`${id}winLit`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffeaa8" /><stop offset="1" stopColor="#ffc45a" /></linearGradient>
          <linearGradient id={`${id}lawn`} gradientUnits="userSpaceOnUse" x1="0" y1="284" x2="0" y2="420"><stop offset="0" stopColor="#8fd77c" /><stop offset="1" stopColor="#5fb45a" /></linearGradient>
          <clipPath id={`${id}beat`}><rect x="337" y="117" width="34" height="22" rx="2" /></clipPath>
        </defs>

        <g>
          {/* ---- the sky: day, then the sunset fades in over it; the sun sinks behind the city. Drawn far past the
              picture, like the ground below, so the street fills any card. */}
          <rect x="-2000" y="-2000" width="4480" height="2260" fill={u('day')} />
          <rect x="-2000" y="-2000" width="4480" height="2260" fill={u('set')} className={`${b.fade} ${dusk ? b.fadeIn : ''}`} />
          <g className={`${b.sunGo} ${dusk ? b.sunDown : ''}`}>
            <circle cx="300" cy="62" r="40" fill={u('sunHalo')} />
            <circle cx="300" cy="62" r="17" fill={u('sun')} />
          </g>
          <g className={b.cloudA}><path d="M60 52a12 12 0 0 1 22 -6a15 15 0 0 1 27 4a10 10 0 0 1 4 19h-50a9 9 0 0 1 -3 -17z" fill="#fff" opacity=".9" /></g>
          <g className={b.cloudB}><path d="M250 34a9 9 0 0 1 16 -5a12 12 0 0 1 21 3a8 8 0 0 1 3 15h-38a7 7 0 0 1 -2 -13z" fill="#fff" opacity=".75" /></g>
          <g className={b.cloudB}><path d="M330 -70a12 12 0 0 1 22 -6a15 15 0 0 1 27 4a10 10 0 0 1 4 19h-50a9 9 0 0 1 -3 -17z" fill="#fff" opacity=".8" /></g>
          <g className={b.cloudA}><path d="M70 -150a9 9 0 0 1 16 -5a12 12 0 0 1 21 3a8 8 0 0 1 3 15h-38a7 7 0 0 1 -2 -13z" fill="#fff" opacity=".7" /></g>

          {/* ---- the city far away */}
          {[...SKYLINE, [-60, 30, 146], [-28, 26, 132], [488, 30, 150], [520, 24, 128]].map(([x, w, t], i) => <rect key={i} x={x} y={t} width={w} height={200 - t} fill={u('far')} />)}

          {/* ---- ground */}
          <rect x="-2000" y="194" width="4480" height="14" fill={u('grass')} />
          <rect x="-2000" y="206" width="4480" height="9" fill="#d5dde8" /><rect x="-2000" y="214" width="4480" height="4" fill="#aab6c7" />
          <rect x="-2000" y="218" width="4480" height="44" fill={u('road')} />
          <path d="M-2000 240H2480" stroke="#e9eef6" strokeWidth="2.6" strokeDasharray="20 18" opacity=".8" />
          {/* the near pavement and a lawn with bushes, seen on tall cards */}
          <rect x="-2000" y="262" width="4480" height="4" fill="#aab6c7" /><rect x="-2000" y="266" width="4480" height="18" fill="#d5dde8" />
          <path d="M-2000 275H2480" stroke="#c3cdda" strokeWidth="1" strokeDasharray="1 30" />
          <rect x="-2000" y="284" width="4480" height="2000" fill={u('lawn')} />
          {[[40, 300], [118, 306], [206, 298], [300, 304], [392, 300], [460, 306]].map(([x, y], k) => (
            <g key={k}><ellipse cx={x} cy={y + 9} rx="22" ry="4" fill={u('shade')} />
              <circle cx={x - 9} cy={y} r="10" fill={u('leaf')} /><circle cx={x + 8} cy={y + 1} r="11" fill={u('leaf')} /><circle cx={x} cy={y - 6} r="11" fill={u('leaf')} /></g>
          ))}

          {/* ---- home, with its side in shade and a soft shadow on the grass */}
          <ellipse cx="90" cy="198" rx="72" ry="6" fill={u('shade')} />
          <path d="M122 144 L142 136 V198 H122z" fill={u('wallSide')} />
          <path d="M76 100 L96 92 L150 134 L128 144z" fill="#a82d31" />
          <rect x="100" y="98" width="10" height="20" fill="#b9474a" />
          <rect x="30" y="140" width="92" height="58" fill={u('wall')} />
          <path d="M22 144 L76 100 L130 144z" fill={u('roof')} /><path d="M22 144 L76 100 L130 144" fill="none" stroke="#9e2a2e" strokeWidth="2" strokeLinejoin="round" />
          {[[40, 152], [90, 152]].map(([x, y], k) => (
            <g key={k}><rect x={x - 2} y={y - 2} width="26" height="22" rx="2" fill="#fff" /><rect x={x} y={y} width="22" height="18" rx="1" fill={u('glass')} /></g>
          ))}
          <rect x="66" y="168" width="18" height="30" rx="2" fill="#93613a" /><rect x="68" y="170" width="14" height="12" rx="1" fill="#a87346" />
          <circle cx="80" cy="184" r="1.4" fill="#ffd34d" />

          {/* ---- a tree */}
          <ellipse cx="160" cy="199" rx="20" ry="4" fill={u('shade')} />
          <rect x="157" y="168" width="5" height="30" rx="2" fill="#7a5131" />
          <circle cx="160" cy="160" r="16" fill={u('leaf')} /><circle cx="150" cy="168" r="10" fill={u('leaf')} /><circle cx="170" cy="167" r="11" fill={u('leaf')} />

          {/* ---- the street lamp and the traffic light */}
          <ellipse cx="188" cy="208" rx="10" ry="2.5" fill={u('shade')} />
          <path d="M188 208V116q0 -10 10 -10h8" fill="none" stroke={u('metal')} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M200 103h18q4 0 4 4v2h-26v-2q0 -4 4 -4z" fill={u('box')} />
          <ellipse cx="264" cy="208" rx="10" ry="2.5" fill={u('shade')} />
          <rect x="262" y="148" width="4.5" height="60" fill={u('metal')} />
          <rect x="252" y="96" width="24" height="56" rx="7" fill={u('box')} />
          {[0, 1, 2].map(k => <path key={k} d={`M254 ${107 + k * 16}q10 -10 20 0`} fill="none" stroke="#1b2133" strokeWidth="3" strokeLinecap="round" />)}

          {/* ---- the hospital */}
          <ellipse cx="392" cy="198" rx="84" ry="6" fill={u('shade')} />
          <path d="M440 104 L458 96 V198 H440z" fill={u('hospSide')} />
          <path d="M322 104 L340 96 H458 L440 104z" fill="#d7e1ee" />
          <rect x="322" y="104" width="118" height="94" fill={u('hosp')} />
          <rect x="331" y="112" width="46" height="32" rx="3" fill="#cfdbea" />
          {[[386, 112], [412, 112], [386, 136], [412, 136], [334, 156], [412, 160]].map(([x, y], k) => (
            <rect key={k} x={x} y={y} width="20" height="16" rx="2" fill={u('glass')} />
          ))}
          <rect x="356" y="160" width="50" height="5" rx="2" fill="#e5484d" />
          <rect x="364" y="165" width="34" height="33" fill="#9fc2e2" /><path d="M381 165v33" stroke="#e8f1fa" strokeWidth="1.5" />
          <rect x="368" y="70" width="28" height="28" rx="6" fill="#fff" stroke="#e8c6c8" strokeWidth="1.5" />
          <path d="M382 76v16M374 84h16" stroke="#e5484d" strokeWidth="5" strokeLinecap="round" />
          <rect x="380" y="98" width="4" height="6" fill="#b6c4d6" />

          {/* ---- sunset, then night, laid over the whole street (multiply keeps the colours rich, not grey) */}
          <rect x="-2000" y="-2000" width="4480" height="4480" fill="#ffb48a" className={`${b.tint} ${dusk ? b.tintSet : ''}`} />
          <rect x="-2000" y="-2000" width="4480" height="4480" fill="#3a4790" className={`${b.tint} ${night ? b.tintNight : ''}`} />

          {/* ---- what shines at night */}
          <g {...on(late)}>
            {[[28, 22], [128, 30], [150, 82], [232, 70], [300, 20], [340, 54], [446, 84], [124, 96], [470, 30], [60, -40], [200, -20], [380, -50], [120, -110], [300, -130], [440, -100], [30, -190], [250, -200], [410, -170]].map(([x, y], k) => (
              <circle key={k} cx={x} cy={y} r={k % 3 ? 1.2 : 1.9} fill="#fff" className={b.star} style={{ ['--i' as string]: k }} />
            ))}
            <circle cx="186" cy="44" r="26" fill={u('moonGlow')} />
            <path d="M190 32a12 12 0 1 0 8 21a10 10 0 1 1 -8 -21z" fill={u('moon')} />
          </g>
          <g style={{ transform: late ? 'translate(540px, 24px)' : 'translate(-60px, 52px)', transition: late ? 'transform 4.5s linear' : 'none' }}>
            <g transform="rotate(-8)">
              <rect x="-32" y="-5" width="22" height="10" rx="1.5" fill="#2f5bd6" stroke="#9fb7ff" strokeWidth=".8" />
              <rect x="10" y="-5" width="22" height="10" rx="1.5" fill="#2f5bd6" stroke="#9fb7ff" strokeWidth=".8" />
              <path d="M-25 -5v10M-17 -5v10M17 -5v10M25 -5v10" stroke="#9fb7ff" strokeWidth=".6" />
              <rect x="-10" y="-1" width="20" height="2" fill="#c3cbd8" />
              <rect x="-6" y="-7" width="12" height="14" rx="3" fill="#ffd34d" /><rect x="-6" y="-7" width="5" height="14" rx="2" fill="#ffe58a" />
              <circle cy="-10" r="2" fill="#ff5a5f" className={b.blink} />
            </g>
          </g>
          {/* the city's windows */}
          {[[6, 160], [14, 176], [184, 140], [192, 160], [212, 156], [224, 176], [248, 132], [272, 162], [302, 150], [460, 152], [466, 172]].map(([x, y], k) => (
            <rect key={k} x={x} y={y} width="5" height="6" rx="1" fill="#ffd77a" {...on(night, .3 + (k % 6) * .14)} />
          ))}
          {/* home: lamp-lit window, the TV's blue window, the porch light */}
          <g {...on(night, .25)}>
            {halo(51, 161, 26, 'warmGlow')}<rect x="40" y="152" width="22" height="18" rx="1" fill={u('winLit')} />
            <path d="M51 152v18M40 161h22" stroke="#e8b25a" strokeWidth="1.2" />
          </g>
          <g {...on(night, .45)}>
            {halo(101, 161, 24, 'blueGlow')}<rect x="90" y="152" width="22" height="18" rx="1" fill="#9fd4ff" className={b.tvGlow} />
          </g>
          <g {...on(night, .6)}>{halo(88, 176, 12, 'warmGlow')}<circle cx="88" cy="176" r="2" fill="#fff1b0" /></g>
          {/* the street lamp: flickers on, then a cone of light and a pool on the pavement */}
          <g {...on(night, 0, true)}>
            <path d="M200 109 L170 216 H252 L218 109z" fill={u('cone')} />
            <ellipse cx="210" cy="216" rx="46" ry="7" fill={u('pool')} />
            {halo(209, 110, 16, 'warmGlow')}
            <rect x="198" y="108" width="22" height="3" rx="1.5" fill="#fff6c8" />
          </g>
          {/* the hospital: its sign glows red, its windows light up */}
          <g {...on(night, .35)}>
            {halo(382, 84, 34, 'redGlow')}
            <rect x="368" y="70" width="28" height="28" rx="6" fill="#fff" /><path d="M382 76v16M374 84h16" stroke="#ff3b3f" strokeWidth="5" strokeLinecap="round" />
          </g>
          {[[386, 112], [412, 112], [386, 136], [412, 136], [334, 156], [412, 160]].map(([x, y], k) => (
            <rect key={k} x={x} y={y} width="20" height="16" rx="2" fill={u('winLit')} {...on(night, .5 + k * .1)} />
          ))}
          <rect x="364" y="165" width="34" height="33" fill="#fff1c2" {...on(night, .4)} />
          {/* the heart monitor beats day and night */}
          <rect x="334" y="114" width="40" height="28" rx="3" fill="#2a3146" />
          <rect x="337" y="117" width="34" height="22" rx="2" fill="#0d1620" />
          <g clipPath={u('beat')}>
            <path className={b.beat} d="M337 130h7l2 -2 2 2h3l2 -9 3 15 2 -6h7l2 -2 2 2h3l2 -9 3 15 2 -6h7l2 -2 2 2h3l2 -9 3 15 2 -6h7"
              fill="none" stroke="#5ff07a" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
          </g>
          {/* the traffic light's lamps */}
          {(['r', 'a', 'g'] as const).map((c, k) => {
            const cy = 110 + k * 16, lit = light === c;
            return (
              <g key={c}>
                <g className={`${b.lit} ${lit ? b.litOn : ''}`}>{halo(264, cy, 15, c === 'r' ? 'redGlow' : c === 'a' ? 'amberGlow' : 'greenGlow')}</g>
                <circle cx="264" cy={cy} r="5.4" fill={c === 'r' ? '#ff4d4d' : c === 'a' ? '#ffc43d' : '#4fdc6a'} className={`${b.signal} ${lit ? b.signalOn : ''}`} />
              </g>
            );
          })}
          {/* ---- the car: shadow, body, wheels, in front of the street's lights (it drives on the near side of the road,
              so nothing on the far pavement may be drawn over it); it carries its own dusk and night shading */}
          <g style={drive}>
            <g transform="translate(0 246)">
              <ellipse cx="52" cy="1" rx="54" ry="4.5" fill={u('shade')} />
              <g className={`${b.carBody} ${st === 3 ? b.brake : ''}`}>
                <path d="M4 -13 Q4 -23 15 -25 L31 -28 L43 -39 Q47 -43 53 -43 L75 -43 Q81 -43 85 -39 L94 -29 Q101 -27 101 -19 L101 -13 Q101 -8 96 -8 L9 -8 Q4 -8 4 -13Z" fill={u('body')} />
                <path d="M36 -29 L45 -37 Q47 -39 50 -39 L62 -39 L62 -29Z M66 -39 L75 -39 Q79 -39 82 -36 L89 -29 L66 -29Z" fill={u('carGlass')} />
                <path d="M10 -21 H96" stroke="#ffd9a8" strokeWidth="1.4" opacity=".8" />
                <path d="M63 -27v16" stroke="#d96b16" strokeWidth="1" />
                <rect x="97" y="-21" width="4" height="4" rx="1" fill="#fff5d6" />
                <rect x="4" y="-21" width="3.5" height="4" rx="1" fill="#d23b3b" />
                <path d="M4 -13 Q4 -23 15 -25 L31 -28 L43 -39 Q47 -43 53 -43 L75 -43 Q81 -43 85 -39 L94 -29 Q101 -27 101 -19 L101 -13 Q101 -8 96 -8 L9 -8 Q4 -8 4 -13Z" fill="#ffb48a" className={`${b.tint} ${dusk ? b.tintSet : ''}`} />
                <path d="M4 -13 Q4 -23 15 -25 L31 -28 L43 -39 Q47 -43 53 -43 L75 -43 Q81 -43 85 -39 L94 -29 Q101 -27 101 -19 L101 -13 Q101 -8 96 -8 L9 -8 Q4 -8 4 -13Z" fill="#3a4790" className={`${b.tint} ${night ? b.tintNight : ''}`} />
              </g>
              {[22, 80].map(x => (
                <g key={x} transform={`translate(${x} -9)`}>
                  <circle r="9.5" fill="#1d2232" />
                  <g className={`${b.wheel} ${rolling ? '' : b.parked}`}>
                    <circle r="5.4" fill="#c9d1de" />
                    {[0, 72, 144, 216, 288].map(a => <rect key={a} x="-.9" y="-5" width="1.8" height="4" fill="#7d889f" transform={`rotate(${a})`} />)}
                    <circle r="1.8" fill="#7d889f" />
                  </g>
                  <circle r="9.5" fill="#3a4790" className={`${b.tint} ${night ? b.tintNight : ''}`} />
                </g>
              ))}
            </g>
          </g>

          {/* the car's lights, riding with it */}
          <g style={drive}>
            <g transform="translate(0 246)">
              <g {...on(night, .1)}>
                <path d="M100 -19 L178 -30 V6 L100 -15z" fill={u('beam')} />
                {halo(100, -19, 8, 'warmGlow')}
              </g>
              <g className={`${b.lit} ${night || st === 2 ? b.litOn : ''}`}>{halo(5, -19, st === 3 ? 11 : 7, 'redGlow')}</g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

/* ================================================================ 3. inside a torch (told) */
/** A brushed-metal torch lying in the dark, its head on the right (owner, 19 Dec 2026: make the torch cool). Beat 1: a
    scan line sweeps along it and the case turns to glass: the two cells glow (power). Beat 2: the metal path lights up
    from the cells to the bulb and back (the path). Beat 3: the switch clicks, charges flow round the whole loop, the
    bulb lights in its mirror and a beam shines out (the job). The charges only move once the light shines: a loop
    either flows or doesn't. */
export function TorchInside({ beat }: { beat: number }) {
  const id = svgId();
  const u = (n: string) => `url(#${id}${n})`;
  const st = Math.min(beat, 3);
  useEffect(() => { if (st === 1) sfx.whoosh(); if (st === 2) sfx.pick(); if (st === 3) { sfx.click(); setTimeout(() => sfx.hum(), 120); } }, [st]);
  // the loop: battery + (the second cell's nose) → the bulb → up to the strip along the top → through the switch →
  // back to the spring at the tail → battery −
  const loop = 'M266 120 H330 V101 H50 V120 H56';
  const glass = st >= 1, shine = st === 3;
  const [ref, tall] = useTall();
  // tall: the same torch stood on its tail, (x, y) → (y, 480 − x), so the beam shines up the card
  const at = (x: number, y: number) => (tall ? [y, 480 - x] : [x, y]);
  return (
    <div className={`${p.scene} ${b.bleed}`} ref={ref}>
      <svg viewBox={tall ? '0 0 240 480' : '0 0 480 240'} className={`${p.svg} ${b.wide}`} data-stage={st} role="img"
        aria-label={['A torch, switched off', 'Inside the torch: the battery gives the power', 'The wires carry it to the light', 'The torch shines'][st]}>
        <Defs id={id} />
        <defs>
          <linearGradient id={`${id}night`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={tall ? 480 : 240}><stop offset="0" stopColor="#1b2448" /><stop offset="1" stopColor="#2c3a6a" /></linearGradient>
          <radialGradient id={`${id}vig`} gradientUnits="userSpaceOnUse" cx={tall ? 120 : 220} cy={tall ? 250 : 120} r="330"><stop offset=".55" stopColor="#0b1230" stopOpacity="0" /><stop offset="1" stopColor="#0b1230" stopOpacity=".55" /></radialGradient>
          <linearGradient id={`${id}alu`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8994a8" /><stop offset=".16" stopColor="#f4f7fb" /><stop offset=".34" stopColor="#c9d1dd" /><stop offset=".7" stopColor="#8b96aa" /><stop offset="1" stopColor="#5a647a" />
          </linearGradient>
          <linearGradient id={`${id}ano`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f7a3a" /><stop offset=".18" stopColor="#7be08a" /><stop offset=".4" stopColor="#3cbf5c" /><stop offset=".8" stopColor="#1f7a3a" /><stop offset="1" stopColor="#14532a" />
          </linearGradient>
          <linearGradient id={`${id}rubber`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a536b" /><stop offset=".3" stopColor="#2c3347" /><stop offset="1" stopColor="#171c2a" /></linearGradient>
          <linearGradient id={`${id}lens`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eaf4ff" /><stop offset=".5" stopColor="#9cb8d8" /><stop offset="1" stopColor="#5d7698" /></linearGradient>
          <linearGradient id={`${id}lensOn`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#fff1a8" /></linearGradient>
          <linearGradient id={`${id}cell`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f8f4a" /><stop offset=".2" stopColor="#8ee39a" /><stop offset=".45" stopColor="#4cc566" /><stop offset="1" stopColor="#1d6a35" /></linearGradient>
          <linearGradient id={`${id}cap`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa4b6" /><stop offset=".25" stopColor="#f2f5f9" /><stop offset="1" stopColor="#7b869a" /></linearGradient>
          <linearGradient id={`${id}mirror`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d889c" /><stop offset=".6" stopColor="#e8edf4" /><stop offset="1" stopColor="#b8c2d0" /></linearGradient>
          <linearGradient id={`${id}ray`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff8d6" stopOpacity=".85" /><stop offset=".55" stopColor="#fff1b0" stopOpacity=".3" /><stop offset="1" stopColor="#fff1b0" stopOpacity="0" /></linearGradient>
          <linearGradient id={`${id}core`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity=".9" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></linearGradient>
          <linearGradient id={`${id}scan`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7be08a" stopOpacity="0" /><stop offset=".7" stopColor="#7be08a" stopOpacity=".55" /><stop offset="1" stopColor="#e6ffe9" stopOpacity=".95" /></linearGradient>
          <radialGradient id={`${id}cellGlow`}><stop offset="0" stopColor="#7be08a" stopOpacity=".5" /><stop offset="1" stopColor="#7be08a" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}hot`}><stop offset="0" stopColor="#fffbe6" /><stop offset=".35" stopColor="#ffe680" stopOpacity=".85" /><stop offset="1" stopColor="#ffd34d" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}floorShade`}><stop offset="0" stopColor="#05091a" stopOpacity=".55" /><stop offset="1" stopColor="#05091a" stopOpacity="0" /></radialGradient>
          <pattern id={`${id}knurl`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="none" /><path d="M0 0V6M0 0H6" stroke="#4c566c" strokeWidth="1.1" opacity=".55" />
          </pattern>
        </defs>
        <g>
          <rect x="-2000" y="-2000" width="4480" height="4480" fill={u('night')} />
          {/* drifting specks of dust in the dark, far past the picture */}
          {[[-40, 30], [30, -60], [120, 210], [210, -30], [300, 200], [400, -70], [460, 220], [520, 40], [-80, 190], [60, 300], [180, 360], [260, -140], [350, 330], [440, 410], [90, -190], [20, 430], [200, 520], [-30, 90]].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r={k % 3 ? 1.3 : 2} fill="#b9c8e0" opacity=".35" className={b.star} style={{ ['--i' as string]: k }} />
          ))}
          <ellipse cx={tall ? 120 : 196} cy={tall ? 470 : 160} rx={tall ? 56 : 176} ry={tall ? 7 : 9} fill={u('floorShade')} />
          <g transform={tall ? 'translate(0 480) rotate(-90)' : undefined}>
          {/* the beam, and where it lands */}
          <g className={`${b.lit} ${shine ? b.litOn : ''}`}>
            <path d="M362 84 L480 20 V220 L362 156Z" fill={u('ray')} />
            <path d="M362 104 L480 84 V156 L362 136Z" fill={u('core')} className={b.shimmer} />
            <circle cx="362" cy="120" r="46" fill={u('hot')} />
          </g>

          {/* ---- inside: the spring, two cells, the metal path, the switch, the bulb in its mirror */}
          <g className={`${b.inside} ${glass ? b.insideOn : ''}`}>
            <path d="M44 106 l6 5 -6 5 6 5 -6 5 6 5 -6 5" fill="none" stroke="#c9d1dd" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <g className={`${b.part} ${st === 1 ? b.partNow : ''}`}>
              {st >= 1 && <ellipse cx="158" cy="120" rx="120" ry="34" fill={u('cellGlow')} className={st === 1 ? b.breathe : ''} />}
              {[56, 160].map(x => (
                <g key={x} transform={`translate(${x} 120)`}>
                  <rect x="0" y="-16" width="98" height="32" rx="5" fill={u('cell')} />
                  <rect x="70" y="-16" width="28" height="32" rx="3" fill={u('cap')} />
                  <rect x="98" y="-6" width="6" height="12" rx="2" fill={u('cap')} />
                  <rect x="4" y="-11" width="62" height="3" rx="1.5" fill="#fff" opacity=".35" />
                  <text x="34" y="5" textAnchor="middle" className={b.cellTxt}>1.5V</text>
                  <text x="84" y="5" textAnchor="middle" className={b.cellPlus}>+</text>
                </g>
              ))}
            </g>
            <g className={`${b.part} ${st === 2 ? b.partNow : ''}`}>
              <path d={loop} fill="none" className={b.wire} />
              <path d={loop} fill="none" className={b.wireGlow} />
            </g>
            {/* the mirror and the bulb */}
            <path d="M326 108 L352 88 V152 L326 132Z" fill={u('mirror')} opacity=".9" />
            <circle cx="333" cy="120" r="30" fill={u('hot')} className={`${b.lit} ${shine ? b.litOn : ''}`} />
            <circle cx="333" cy="120" r="7.5" fill={shine ? '#fff6c8' : '#e5e9f0'} stroke={shine ? '#ffd34d' : '#9aa5bb'} strokeWidth="1.6" />
            <rect x="322" y="116" width="6" height="8" rx="1" fill="#c9d1dd" />
            {/* charges, round the whole loop only when it shines */}
            {shine && !reduced() && (
              <g>
                {Array.from({ length: 14 }, (_, k) => (
                  <circle key={k} r="3" className={b.charge}>
                    <animateMotion dur="3.4s" repeatCount="indefinite" begin={`-${(k * 0.24).toFixed(2)}s`} path={loop} />
                  </circle>
                ))}
              </g>
            )}
          </g>

          {/* ---- the case: tail cap, knurled aluminium tube, finned anodized head, glass lens */}
          <g className={`${b.case} ${glass ? b.caseOpen : ''}`}>
            <rect x="16" y="94" width="20" height="52" rx="8" fill={u('rubber')} />
            {[20, 25, 30].map(x => <rect key={x} x={x} y="96" width="1.6" height="48" fill="#5d6782" opacity=".6" />)}
            <rect x="34" y="96" width="250" height="48" rx="4" fill={u('alu')} />
            <rect x="58" y="96" width="96" height="48" fill={u('knurl')} />
            <rect x="166" y="96" width="5" height="48" fill={u('ano')} /><rect x="250" y="96" width="5" height="48" fill={u('ano')} />
            <path d="M284 96 L300 90 V150 L284 144Z" fill={u('alu')} />
            <path d="M300 90 L350 80 V160 L300 150Z" fill={u('ano')} />
            {[306, 314, 322].map(x => <rect key={x} x={x} y={88 - (x - 300) * .2} width="3" height={64 + (x - 300) * .4} rx="1.5" fill="#14532a" opacity=".55" />)}
            <path d="M350 80 L360 78 V162 L350 160Z" fill={u('alu')} />
            <ellipse cx="361" cy="120" rx="6" ry="41" fill={u('lens')} />
          </g>
          {/* the glass outline the case leaves behind */}
          <g className={`${b.lit} ${glass ? b.litOn : ''}`} fill="none" stroke="#b9c8e0" strokeWidth="1.6" opacity=".9">
            <rect x="16" y="94" width="20" height="52" rx="8" strokeOpacity=".5" />
            <path d="M36 96 H284 L300 90 L350 80 L360 78 V162 L350 160 L300 150 L284 144 H36" strokeLinejoin="round" />
            <path d="M40 100 H280" stroke="#fff" strokeOpacity=".35" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <ellipse cx="361" cy="120" rx="6" ry="41" fill={u('lensOn')} className={`${b.lit} ${shine ? b.litOn : ''}`} />
          {/* the switch: a rubber button on top that clicks in, its ring lit once it's on */}
          <g transform="translate(200 96)">
            <ellipse cy="0" rx="17" ry="4" fill="#0e1322" opacity=".45" />
            <g className={`${b.button} ${shine ? b.buttonIn : ''}`}>
              <path d="M-14 0 Q-14 -9 0 -9 Q14 -9 14 0Z" fill={u('rubber')} />
              <path d="M-9 -5 Q0 -9 9 -5" fill="none" stroke="#6a7591" strokeWidth="1.4" strokeLinecap="round" />
            </g>
            <ellipse cy="0" rx="15" ry="2.6" fill="none" stroke={shine ? '#7be08a' : '#3b4560'} strokeWidth="1.6" />
          </g>
          {/* the scan line that turns it to glass */}
          {glass && <rect x="-30" y="70" width="30" height="100" fill={u('scan')} className={b.scan} />}
          </g>
          <rect x="-2000" y="-2000" width="4480" height="4480" fill={u('vig')} pointerEvents="none" />
        </g>
        {(() => { const [x, y] = tall ? [44, 300] : at(158, 60); return <Tag x={x} y={y} text="Power" show={st >= 1} />; })()}
        {(() => { const [x, y] = tall ? [196, 372] : at(120, 196); return <Tag x={x} y={y} text="Path" show={st >= 2} />; })()}
        {(() => { const [x, y] = tall ? [196, 70] : at(418, 196); return <Tag x={x} y={y} text="Light" show={st >= 3} />; })()}
      </svg>
    </div>
  );
}

/* ================================================================ 4. charge the phone (do) */
/** A phone standing dark, its battery empty, and a charger in the wall socket with its plug lying on the floor. Tap the
    plug: it rises into the phone's port, the battery fills and the screen wakes. One tap. */
export function PhoneCharge({ onTask }: { onTask?: Task }) {
  const id = svgId();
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
  // the phone stands on the desk at x 150..230, its port at (190, 244); the charger hangs in the socket at (380, 150)
  const cable = plugged ? 'M190 278 C 192 292, 300 288, 380 202' : 'M320 264 C 352 270, 372 250, 380 202';
  return (
    <div className={`${p.scene} ${b.bleed}`}>
      <svg viewBox="0 0 440 284" className={`${p.svg} ${b.wide}`} role="img"
        aria-label={awake ? 'The phone is charging and its screen is on' : 'A phone with no power, and its charger plug on the floor'}>
        <Backdrop id={id} top={236} />
        <ellipse cx="190" cy="246" rx="52" ry="5" fill={`url(#${id}bdShade)`} />
        <rect x="352" y="110" width="60" height="78" rx="12" fill="#000" opacity=".06" />
        {/* the wall socket and the charger in it */}
        <rect x="350" y="106" width="60" height="78" rx="12" fill="#fff" stroke="#c3d4e8" strokeWidth="2.5" />
        <rect x="362" y="130" width="36" height="46" rx="8" fill="#f2f6fb" />
        <rect x="364" y="138" width="32" height="62" rx="8" fill="#eef1f6" stroke="#b6c4d6" strokeWidth="2" />
        <path d="M374 168 l6 -12 h-5 l4 -10" fill="none" stroke="#9aabc3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d={cable} fill="none" stroke="#f4f6fa" strokeWidth="7" strokeLinecap="round" className={b.cord} />
        <path d={cable} fill="none" stroke="#c9d3e1" strokeWidth="7" strokeLinecap="round" strokeDasharray="0 0" opacity=".45" className={b.cord} />
        {/* the phone */}
        <g className={awake ? b.on : ''} transform="translate(0 38)">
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
        <g className={b.slide} style={{ transform: plugged ? 'translate(190px, 248px) rotate(0deg) scale(1.35)' : 'translate(290px, 264px) rotate(-90deg) scale(1.35)' }}>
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
      <Backdrop id={id} top={222} depth={46} />
      <ellipse cx="112" cy="238" rx="58" ry="6" fill={`url(#${id}bdShade)`} />
      <ellipse cx="278" cy="249" rx="76" ry="6" fill={`url(#${id}bdShade)`} />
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
    <div className={`${p.scene} ${b.bleed}`}>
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
    <div className={`${p.scene} ${b.bleed}`}>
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
