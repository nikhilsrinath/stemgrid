/* A universe's planet: a glowing sphere in its colours with a ring per lesson (four in most universes; `rings` says
   how many, six for Basics of Electronics). Lit rings glow in the
   universe's colour; `fresh` draws one ring lighting up (the end of a lesson). The rings pass behind the planet and
   in front of it, so the front halves are drawn again on top. Each ring is one loop: the back half runs left to right
   over the top, the front half right to left under the bottom.

   `alive` (the ring screen at the end of a lesson) adds the show: a comet rides round the fresh ring as it draws,
   then at IGNITE the ring flares, a shockwave rolls out and sparks fly; lit rings keep a small moon orbiting them. */
import { useId } from 'react';
import type { Theme } from './course';
import s from './planet.module.css';

const RINGS = [52, 61, 70, 79];
/** The rings' sizes: the usual four, or more spread over a little more room. */
const ringsFor = (n: number) => (n === 4 ? RINGS : Array.from({ length: n }, (_, i) => n === 1 ? 66 : 50 + (i * 32) / (n - 1)));
/* the fresh ring: the back half draws from DRAW for HALF seconds, then the front half; it's lit at IGNITE */
export const DRAW = 0.5, HALF = 0.6, IGNITE = DRAW + 2 * HALF;
const SPARKS = Array.from({ length: 18 }, (_, i) => {
  const a = (i / 18) * Math.PI * 2 + (i % 2) * 0.17, d = 70 + (i % 3) * 22;
  return { x: Math.cos(a) * d, y: Math.sin(a) * d * 0.7, r: 1.4 + (i % 3) * 0.7, w: (i % 4) * 0.05 };
});

export default function Planet({ theme, size = 120, rings = 4, lit = 0, fresh, dim, alive, className }: {
  theme: Theme; size?: number; rings?: number; lit?: number; fresh?: number; dim?: boolean; alive?: boolean; className?: string;
}) {
  const id = useId().replace(/:/g, '');
  const reduced = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = alive && !reduced;
  const path = (rx: number, front: boolean) => {
    const ry = rx * 0.26;
    return front ? `M${rx} 0A${rx} ${ry} 0 0 1 ${-rx} 0` : `M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0`;
  };
  const ring = (rx: number, i: number, front: boolean) => {
    const on = i < lit, d = path(rx, front);
    return (
      <g key={`${front}${i}`}>
        <path d={d} pathLength={1} fill="none"
          className={`${s.ring} ${on ? s.on : ''} ${on && i === fresh ? s.fresh : ''} ${on && i === fresh && show ? s.flare : ''} ${front ? s.front : ''}`}
          style={{ ['--c' as string]: theme.c }} />
        {show && on && i === fresh && <Comet d={d} begin={DRAW + (front ? HALF : 0)} front={front} />}
        {show && on && i !== fresh && <Moon d={d} period={7 + i * 2.5} front={front} phase={i * 1.7} c={theme.c} />}
      </g>
    );
  };
  return (
    <svg viewBox="-90 -62 180 124" width={size} height={size * 124 / 180} className={`${s.planet} ${dim ? s.dim : ''} ${className ?? ''}`} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}g`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff8dc" />
          <stop offset=".32" stopColor={theme.c} />
          <stop offset=".72" stopColor={theme.c2} />
          <stop offset="1" stopColor={theme.dk} />
        </radialGradient>
        <radialGradient id={`${id}a`}>
          <stop offset=".45" stopColor={theme.c} stopOpacity=".5" />
          <stop offset="1" stopColor={theme.c} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}c`}><circle r="34" /></clipPath>
      </defs>
      <circle r="58" fill={`url(#${id}a)`} className={s.halo} />
      {show && fresh != null && (
        <g className={s.boom} style={{ ['--c' as string]: theme.c, ['--t' as string]: `${IGNITE}s` }}>
          <ellipse rx="40" ry="11" transform="rotate(-16)" className={s.wave} />
          <ellipse rx="40" ry="11" transform="rotate(-16)" className={`${s.wave} ${s.wave2}`} />
          <circle r="36" className={s.ripple} />
        </g>
      )}
      <g transform="rotate(-16)">{ringsFor(rings).map((rx, i) => ring(rx, i, false))}</g>
      <circle r="34" fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`} opacity=".22" fill="none" stroke={theme.dk} strokeWidth="5">
        <path d="M-40 -8c20 7 60 7 80 0M-40 12c20 6 60 6 80 0" />
      </g>
      <circle r="34" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="1.5" />
      {show && fresh != null && <circle r="34" fill="#fff" className={s.flash} style={{ ['--t' as string]: `${IGNITE}s` }} />}
      <g transform="rotate(-16)">{ringsFor(rings).map((rx, i) => ring(rx, i, true))}</g>
      {show && fresh != null && (
        <g style={{ ['--t' as string]: `${IGNITE}s` }}>
          {SPARKS.map((p, i) => (
            <circle key={i} r={p.r} fill={i % 3 ? theme.c : '#fff'} className={s.spark}
              style={{ ['--x' as string]: `${p.x}px`, ['--y' as string]: `${p.y}px`, ['--w' as string]: `${p.w}s` }} />
          ))}
        </g>
      )}
    </svg>
  );
}

/* the comet that draws the fresh ring: a bright head with a short tail, visible only while its half draws */
function Comet({ d, begin, front }: { d: string; begin: number; front: boolean }) {
  const spline = front ? '0 0 .5 1' : '.5 0 1 1';
  return (
    <g opacity="0">
      <set attributeName="opacity" to="1" begin={`${begin}s`} dur={`${HALF}s`} />
      <circle r="7" fill="#fff" opacity=".25" />
      <circle r="3.2" fill="#fff" />
      <animateMotion path={d} begin={`${begin}s`} dur={`${HALF}s`} calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines={spline} fill="freeze" />
    </g>
  );
}

/* a small moon going round a lit ring: on the back half for the first half of its period, then on the front */
function Moon({ d, period, front, phase, c }: { d: string; period: number; front: boolean; phase: number; c: string }) {
  const begin = `${-phase - (front ? 0 : period / 2)}s`;
  return (
    <g>
      <circle r="2.2" fill={c} />
      <circle r="1" fill="#fff" />
      <animateMotion path={d} dur={`${period}s`} begin={begin} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.5;1" calcMode="linear" />
      <animate attributeName="opacity" values="1;0" keyTimes="0;.5" dur={`${period}s`} begin={begin} repeatCount="indefinite" calcMode="discrete" />
    </g>
  );
}
