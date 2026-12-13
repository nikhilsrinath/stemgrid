'use client';

/* Drawing pieces the lesson scenes share (scenes.tsx, volts.tsx): SVG shapes that act as buttons, the 3D shading
   gradients, an AA lying down, a 9 V box, and the tiny loop the check pictures are drawn on. */

import type { KeyboardEvent } from 'react';
import p from './play.module.css';

export type Task = (clean: boolean) => void;
export const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** SVG shapes that act as buttons: Enter or Space presses them too. */
export const press = (fn: () => void) => ({
  role: 'button', tabIndex: 0, onClick: fn,
  onKeyDown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } },
});

/** Gradients that make flat shapes read as round metal and plastic: a sheen over a lying-down cylinder (light along
    the top, shadow underneath), the same turned for a standing one, brushed steel, brass, and the two chemicals. */
export function Shades({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}sv`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".05" />
        <stop offset=".18" stopColor="#fff" stopOpacity=".42" />
        <stop offset=".34" stopColor="#fff" stopOpacity=".06" />
        <stop offset=".7" stopColor="#000" stopOpacity=".12" />
        <stop offset="1" stopColor="#000" stopOpacity=".5" />
      </linearGradient>
      <linearGradient id={`${id}sh`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity=".3" />
        <stop offset=".22" stopColor="#fff" stopOpacity=".38" />
        <stop offset=".4" stopColor="#fff" stopOpacity=".05" />
        <stop offset="1" stopColor="#000" stopOpacity=".5" />
      </linearGradient>
      <linearGradient id={`${id}st`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8b91a3" /><stop offset=".25" stopColor="#eef1f7" /><stop offset=".55" stopColor="#b3b9c8" /><stop offset="1" stopColor="#5d6375" />
      </linearGradient>
      <radialGradient id={`${id}face`} cx=".35" cy=".3" r=".9">
        <stop offset="0" stopColor="#f4f6fb" /><stop offset=".6" stopColor="#aeb4c4" /><stop offset="1" stopColor="#6b7184" />
      </radialGradient>
      <linearGradient id={`${id}br`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8a6418" /><stop offset=".35" stopColor="#ffe08a" /><stop offset="1" stopColor="#a7781c" />
      </linearGradient>
      <linearGradient id={`${id}c1`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5a4fa0" /><stop offset=".5" stopColor="#3a3170" /><stop offset="1" stopColor="#241d4d" />
      </linearGradient>
      <linearGradient id={`${id}c2`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8ff0dc" /><stop offset=".45" stopColor="#3cc3b0" /><stop offset="1" stopColor="#1f8a86" />
      </linearGradient>
      <radialGradient id={`${id}glow`}>
        <stop offset="0" stopColor="var(--tone)" stopOpacity=".55" /><stop offset="1" stopColor="var(--tone)" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** A small AA lying along x from x0, centred on y = 0, + end on the right: the − disc, the wrapper with its band, the
    sheen, the + face and the bump. Turn it with a transform to stand it up. */
export function AA({ id, x0, len, r }: { id: string; x0: number; len: number; r: number }) {
  const e = x0 + len, rx = r * .3, body = `M${x0} ${-r}H${e}V${r}H${x0}A${rx} ${r} 0 0 1 ${x0} ${-r}Z`;
  return (
    <g>
      <ellipse cx={x0 - 2} cy="0" rx={rx} ry={r * .82} fill={`url(#${id}st)`} />
      <path d={body} fill="#26357d" />
      <path d={`M${e - len * .24} ${-r}H${e}V${r}H${e - len * .24}Z`} fill="var(--tone)" />
      <path d={body} fill={`url(#${id}sv)`} />
      <rect x={x0 + 4} y={-r * .64} width={len - 10} height={r * .16} rx={r * .08} fill="#fff" opacity=".45" />
      <ellipse cx={e} cy="0" rx={rx} ry={r} fill={`url(#${id}face)`} />
      <rect x={e} y={-r * .4} width={r * .42} height={r * .8} fill={`url(#${id}st)`} />
      <ellipse cx={e + r * .42} cy="0" rx={rx * .4} ry={r * .4} fill={`url(#${id}face)`} />
    </g>
  );
}

/** A 9 V box seen a little from above and the right (front, top, side) with its two snaps: the small round + and the
    big six-sided −. Drawn in a 170 × 130 box: the front spans x 35 to 145, the snaps' tops sit at y 14, the base at
    y 120. Uses the Shades with the same id. */
export function NineArt({ id }: { id: string }) {
  return (
    <g>
      <path d="M35 46L45 38H145L135 46Z" fill="#4a4662" />
      <path d="M135 46L145 38V112L135 120Z" fill="#1d1a2b" />
      <rect x="35" y="46" width="100" height="74" fill="#2f2c40" />
      <rect x="35" y="78" width="100" height="22" fill="var(--tone)" />
      <path d="M135 78L145 70V92L135 100Z" fill="var(--tone-dk)" />
      <rect x="35" y="46" width="100" height="74" fill={`url(#${id}sh)`} />
      <text x="85" y="94" textAnchor="middle" className={p.nineText}>9 V</text>
      <rect x="52" y="36" width="20" height="8" rx="2" fill={`url(#${id}st)`} />
      <rect x="94" y="36" width="26" height="8" rx="2" fill={`url(#${id}st)`} />
      <circle cx="62" cy="29" r="9" fill={`url(#${id}face)`} />
      <circle cx="62" cy="29" r="4" fill="#6b7184" />
      <path d="M107 14l12 7v14l-12 7-12-7V21z" fill={`url(#${id}face)`} />
      <circle cx="107" cy="28" r="5" fill="#6b7184" />
    </g>
  );
}

/* A tiny loop for check pictures: battery on the left (+ at the top), bulb on the right, charges round the wire.
   Charges that move are gold and flow; still ones are grey. `lit` is true for a bulb at full brightness, or a number
   below 1 for a dim one. */
export const DOTS: [number, number][] = [[24, 31], [40, 20], [58, 20], [76, 20], [94, 20], [116, 31], [116, 65], [94, 76], [76, 76], [58, 76], [40, 76], [24, 65]];

export function MiniLoop({ lit, gold, after, wire = true, children }: { lit?: boolean | number; gold?: (i: number) => boolean; after?: 'gone' | 'dim'; wire?: boolean; children?: React.ReactNode }) {
  const glow = lit === true ? 1 : typeof lit === 'number' ? lit : 0;
  return (
    <>
      {wire && <rect x="24" y="20" width="92" height="56" rx="12" className={p.miniWire} />}
      {wire && DOTS.map(([x, y], i) => {
        const past = i >= 6;                                    // after the bulb, on the way back
        if (after === 'gone' && past) return null;
        const g = gold?.(i);
        return <circle key={i} cx={x} cy={y} r="3.6" className={`${p.miniDot} ${g ? p.miniGold : ''} ${after === 'dim' && past ? p.miniDim : ''}`}
          style={{ ['--i' as string]: i }} />;
      })}
      <rect x="15" y="36" width="18" height="26" rx="4" fill="#26357d" />
      <rect x="15" y="36" width="18" height="8" rx="3" fill="var(--tone)" />
      <rect x="20" y="32" width="8" height="5" rx="1.5" fill="#c5cad6" />
      <rect x="15" y="36" width="18" height="26" rx="4" fill="url(#miniSheen)" />
      {glow > 0 && <circle cx="116" cy="48" r="17" fill="url(#miniGlow)" opacity={glow} />}
      <circle cx="116" cy="48" r="9" className={glow >= 1 ? p.miniBulbOn : glow > 0 ? p.miniBulbDim : p.miniBulb} />
      {children}
    </>
  );
}

/* ---------------------------------------------------------------- a dock button's icon */
const ICONS = {
  bolt: 'M13 3 6 13h5l-1 8 7-10h-5z',
  back: 'M9 7 4 12l5 5M4 12h11a5 5 0 0 0 0-10h-2',
  hand: 'M8 13V6a1.5 1.5 0 0 1 3 0v5m0-6.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.7-2.3L3 15.5a1.5 1.5 0 0 1 2.3-1.9L8 16',
  check: 'M5 12.5 10 17l9-10',
  ff: 'M4 6l7 6-7 6zM13 6l7 6-7 6z',
} as const;
/** The icon in a scene's dock button, drawn in the button's tone (stroke, so it works day and night). */
export function DockIcon({ name }: { name: keyof typeof ICONS }) {
  return (
    <span className={p.dockIcon} aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d={ICONS[name]} strokeLinejoin="round" /></svg>
    </span>
  );
}

/** A told parts scene's caption: the part Max is showing, and a dot per part, lit up to it. `at` is the part's
    index (-1 before the first, `names.length` once they've all been shown). */
export function PartSteps({ names, at }: { names: string[]; at: number }) {
  const now = names[at];
  return (
    <div className={p.steps} aria-live="polite">
      <p key={at} className={p.stepsName}>
        {now ?? (at < 0 ? `${names.length} parts to meet` : `All ${names.length} parts`)}
      </p>
      <span className={p.stepsDots} aria-label={`Part ${Math.min(at + 1, names.length)} of ${names.length}`}>
        {names.map((n, i) => <i key={n} className={i === at ? p.stepsNow : i < at ? p.stepsMet : ''} />)}
      </span>
    </div>
  );
}
