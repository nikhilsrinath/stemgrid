/* The onboarding's picture icons: hand-drawn SVG stickers in one style (thick ink outline, StemGrid colours) so the
   options look the same on every device, unlike emoji. Each has a small motion that plays while its tile is hovered
   and once when it is picked (see icons.module.css). */
import type { ReactNode } from 'react';
import s from './icons.module.css';

const INK = '#27272a';
const RED = '#e3121b';
const GOLD = '#f5a524';
const SUN = '#ffd166';
const BLUE = '#1c9bf0';
const SKY = '#bfe6ff';
const GREEN = '#21a84a';
const MINT = '#9ee0b0';
const GREY = '#d4d4da';
const DARK = '#52525b';
const SKIN = '#ffd9a8';
const CLAY = '#f08a3c';
const ROSE = '#ff7a8a';
const W = '#fff';

/** A four-pointed sparkle centred on (cx, cy). */
const star = (cx: number, cy: number, r: number) => {
  const a = r * 0.14, b = r * 0.3;
  return `M${cx} ${cy - r}C${cx + a} ${cy - b} ${cx + b} ${cy - a} ${cx + r} ${cy}C${cx + b} ${cy + a} ${cx + a} ${cy + b} ${cx} ${cy + r}`
    + `C${cx - a} ${cy + b} ${cx - b} ${cy + a} ${cx - r} ${cy}C${cx - b} ${cy - a} ${cx - a} ${cy - b} ${cx} ${cy - r}Z`;
};

/** A leaf growing from the stem at (24, y): dir 1 to the right, -1 to the left. */
const leaf = (y: number, dir: 1 | -1, k: number) =>
  `M24 ${y}c${dir * k * 0.2} ${-k * 0.9} ${dir * k} ${-k * 1.3} ${dir * k * 1.8} ${-k * 1.1}c${-dir * k * 0.1} ${k * 0.9} ${-dir * k * 0.8} ${k * 1.3} ${-dir * k * 1.8} ${k * 1.1}z`;

const pot = (
  <>
    <path d="M15.5 31h17l-2.3 10h-12.4z" fill={CLAY} />
    <rect x="13" y="28" width="22" height="5" rx="2" fill={CLAY} />
  </>
);

const person = (x: number, y: number, k: number, body: string) => (
  <>
    <path d={`M${x - 9 * k} 41v${-6 * k}a${9 * k} ${9 * k} 0 0 1 ${18 * k} 0v${6 * k}z`} fill={body} />
    <circle cx={x} cy={y} r={5 * k} fill={SKIN} />
  </>
);

const school = (
  <>
    <rect x="8" y="20" width="32" height="20" rx="1.5" fill={W} />
    <path d="M5.5 21.5L24 11l18.5 10.5z" fill={RED} />
    <rect x="11.5" y="25" width="6" height="6" rx="1" fill={SKY} />
    <rect x="30.5" y="25" width="6" height="6" rx="1" fill={SKY} />
    <rect x="20" y="29" width="8" height="11" rx="1.5" fill={BLUE} />
    <path d="M24 11V3.5" />
    <g className={s.flag}><path d="M24 3.5h8l-2.2 2.6 2.2 2.6h-8z" fill={GOLD} /></g>
  </>
);

const ICONS = {
  /* ------------------------------------------------ what would you love to build? */
  robot: (
    <>
      <path d="M24 12V7" />
      <g className={s.antenna}><circle cx="24" cy="6" r="3" fill={RED} /></g>
      <rect x="14" y="35" width="20" height="8" rx="3" fill={RED} />
      <rect x="4" y="19" width="5" height="10" rx="2" fill={RED} />
      <rect x="39" y="19" width="5" height="10" rx="2" fill={RED} />
      <rect x="9" y="12" width="30" height="24" rx="8" fill={SKY} />
      <g className={s.blink}>
        <circle cx="18" cy="22.5" r="3.5" fill={SUN} />
        <circle cx="30" cy="22.5" r="3.5" fill={SUN} />
      </g>
      <rect x="17" y="28.5" width="14" height="4" rx="2" fill={W} />
      <path d="M21.7 28.5v4M26.3 28.5v4" strokeWidth="2" />
    </>
  ),
  gadget: (
    <>
      <g className={s.antenna}>
        <path d="M33 14V7" strokeWidth="2.5" />
        <circle cx="33" cy="6" r="2.6" fill={RED} />
      </g>
      <rect x="7" y="14" width="34" height="26" rx="5" fill={BLUE} />
      <rect x="11" y="18" width="17" height="13" rx="2" fill={SKY} />
      <path className={s.draw} d="M13.5 25.5l2.5-3.5 3 6 3-7.5 2.5 5" strokeWidth="2" />
      <circle cx="34.5" cy="22" r="3" fill={SUN} />
      <circle cx="34.5" cy="32" r="2.4" fill={RED} />
      <path d="M12 35.5h15" stroke={W} strokeWidth="2.5" />
    </>
  ),
  party: (
    <>
      <g className={s.twinkle}>
        <path d={star(37.5, 11, 7.5)} fill={SUN} />
        <circle cx="26.5" cy="8.5" r="3.3" fill={BLUE} />
        <circle cx="41" cy="27.5" r="3.2" fill={ROSE} />
        <rect x="31" y="18" width="7.5" height="4.6" rx="1.2" fill={GREEN} transform="rotate(-30 34.75 20.3)" />
        <path d="M21.5 15.5c1.2-2.6 3.6-2.6 4.2-5.2" stroke={GOLD} strokeWidth="2.5" />
      </g>
      <g className={s.wiggle}>
        <path d="M7.5 40.5L16 17l15 15z" fill={RED} />
        <path d="M11 34.3l3.7 3.7M14.6 26.4l7 7" stroke={GOLD} strokeWidth="3" />
      </g>
    </>
  ),
  gamepad: (
    <g className={s.wiggle}>
      <path d="M14 14.5h20a9 9 0 0 1 8.8 7.1l2 9.4a5 5 0 0 1-8.6 4.4L32 30.5H16l-4.2 4.9a5 5 0 0 1-8.6-4.4l2-9.4A9 9 0 0 1 14 14.5z" fill={BLUE} />
      <path d="M15 19.5v7.5M11.25 23.25h7.5" stroke={W} strokeWidth="3" />
      <circle cx="31.5" cy="20.5" r="2.4" fill={RED} />
      <circle cx="36" cy="25" r="2.4" fill={SUN} />
    </g>
  ),
  house: (
    <>
      <path d="M11 22v17.5h26V22" fill={W} />
      <path d="M4.5 22.5L24 7.5l19.5 15-2.8 3.4L24 13.4 7.3 25.9z" fill={RED} />
      <rect x="20" y="29" width="8" height="10.5" rx="1.5" fill={GOLD} />
      <g className={s.signal} stroke={BLUE} strokeWidth="2.5">
        <path d="M19.5 22.5a6.5 6.5 0 0 1 9 0" />
        <path d="M22 25.2a3 3 0 0 1 4 0" />
      </g>
    </>
  ),
  compass: (
    <>
      <circle cx="24" cy="24" r="18" fill={W} />
      <path d="M24 9v3M24 36v3M9 24h3M36 24h3" strokeWidth="2.5" />
      <g className={s.needle}>
        <path d="M24 12l4.5 12h-9z" fill={RED} />
        <path d="M24 36l-4.5-12h9z" fill={GREY} />
      </g>
      <circle cx="24" cy="24" r="2.2" fill={INK} stroke="none" />
    </>
  ),

  /* ------------------------------------------------ who's learning today? */
  backpack: (
    <g className={s.hop}>
      <path d="M19 13v-3a5 5 0 0 1 10 0v3" />
      <rect x="11.5" y="13" width="25" height="29" rx="8" fill={BLUE} />
      <path d="M11.5 22h25" />
      <rect x="16" y="27" width="16" height="10.5" rx="3" fill={SKY} />
      <rect x="21.5" y="24.5" width="5" height="5" rx="1.5" fill={SUN} />
    </g>
  ),
  family: (
    <>
      {person(18, 14, 1, RED)}
      {person(33, 24, 0.75, BLUE)}
      <g className={s.beat}>
        <path d="M33 14c-1.8-1.5-4.2-3-4.2-5a2.1 2.1 0 0 1 4.2-.6 2.1 2.1 0 0 1 4.2.6c0 2-2.4 3.5-4.2 5z" fill={ROSE} />
      </g>
    </>
  ),
  briefcase: (
    <g className={s.hop}>
      <path d="M18 15v-3a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" />
      <rect x="6" y="15" width="36" height="25" rx="5" fill={CLAY} />
      <path d="M6 25h36" />
      <rect x="20" y="22" width="8" height="7" rx="2" fill={SUN} />
    </g>
  ),
  shop: (
    <g className={s.hop}>
      <rect x="9" y="20" width="30" height="21" rx="2" fill={SKY} />
      <rect x="14" y="28" width="8" height="13" fill={CLAY} />
      <rect x="27" y="28" width="8" height="7" rx="1" fill={W} />
      <path d="M8 8h32l3 10a4.5 4.5 0 0 1-9 1 5 5 0 0 1-10 0 5 5 0 0 1-10 0 4.5 4.5 0 0 1-9-1z" fill={RED} />
    </g>
  ),
  board: (
    <>
      <path d="M14 33l-3 8.5M34 33l3 8.5" strokeWidth="3" />
      <rect x="5" y="8" width="38" height="25" rx="3" fill="#178a3a" />
      <g className={s.draw} stroke={W} strokeWidth="2.5">
        <path d="M10 23c2.5-6 5 6 7.5 0s5 6 7.5 0" />
        <path d="M29 24l3.5-9 3.5 9M30.3 20.8h4.4" />
      </g>
      <path d="M17 33h14" />
    </>
  ),
  tools: (
    <g className={s.wiggle}>
      <g transform="rotate(-45 24 24)">
        <rect x="21.5" y="16" width="5" height="26" rx="2.5" fill={GREY} />
        <path d="M17 7a8 8 0 0 0 4.5 11h5A8 8 0 0 0 31 7h-4.2v5.5h-5.6V7z" fill={GREY} />
      </g>
      <g transform="rotate(45 24 24)">
        <rect x="22.75" y="7" width="2.5" height="17" rx="1" fill={DARK} />
        <rect x="21" y="22.5" width="6" height="4.5" rx="1" fill={SUN} />
        <rect x="19.5" y="26.5" width="9" height="15.5" rx="3.5" fill={RED} />
      </g>
    </g>
  ),

  /* ------------------------------------------------ how old? (a plant that grows up) */
  seedling: (
    <>
      <path d="M24 28.5v-6" />
      <g className={s.grow}>
        <path d={leaf(22.5, -1, 5)} fill={MINT} />
        <path d={leaf(22.5, 1, 5)} fill={MINT} />
      </g>
      {pot}
    </>
  ),
  sprout: (
    <>
      <path d="M24 28.5V13" />
      <g className={s.grow}>
        <path d={leaf(24.5, -1, 4.5)} fill={MINT} />
        <path d={leaf(21, 1, 4.5)} fill={MINT} />
        <path d={leaf(14, -1, 5)} fill={GREEN} />
        <path d={leaf(14, 1, 5)} fill={GREEN} />
      </g>
      {pot}
    </>
  ),
  tree: (
    <>
      <rect x="22" y="18" width="4" height="11" rx="1" fill="#b7793f" />
      <g className={s.grow}>
        <circle cx="24" cy="14.5" r="10.5" fill={GREEN} />
        <circle cx="20" cy="12" r="1.8" fill={SUN} strokeWidth="1.5" />
        <circle cx="28.5" cy="16.5" r="1.8" fill={SUN} strokeWidth="1.5" />
        <circle cx="25" cy="9" r="1.8" fill={SUN} strokeWidth="1.5" />
      </g>
      {pot}
    </>
  ),
  cap: (
    <>
      <path d="M13 22v8c0 3 5 5.5 11 5.5S35 33 35 30v-8l-11 5z" fill={DARK} />
      <path d="M24 9L4 18l20 9 20-9z" fill="#3f3f46" />
      <g className={s.tassel}>
        <path d="M40 19.5V30" stroke={GOLD} strokeWidth="2.5" />
        <circle cx="40" cy="32" r="2.6" fill={GOLD} />
      </g>
    </>
  ),

  /* ------------------------------------------------ how did you hear about us? */
  school,
  chat: (
    <>
      <g className={s.hop}>
        <path d="M6 9h20a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H14l-5 4.5V25H6a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3z" fill={SKY} />
        <path d="M10 17h.01M16 17h.01M22 17h.01" strokeWidth="3.5" />
      </g>
      <path d="M22 20h20a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-3v4.5L34 36H22a3 3 0 0 1-3-3V23a3 3 0 0 1 3-3z" fill={SUN} />
      <path d="M32 33c-1.8-1.5-4.2-3-4.2-5a2.1 2.1 0 0 1 4.2-.6 2.1 2.1 0 0 1 4.2.6c0 2-2.4 3.5-4.2 5z" fill={ROSE} strokeWidth="2" />
    </>
  ),
  video: (
    <>
      <path d="M24 34v5M17 40h14" strokeWidth="3" />
      <rect x="5" y="9" width="38" height="25" rx="4" fill={W} />
      <g className={s.beat}>
        <circle cx="24" cy="21.5" r="7.5" fill={RED} />
        <path d="M22 18v7l5.5-3.5z" fill={W} strokeWidth="1.5" />
      </g>
    </>
  ),
  camera: (
    <>
      <path d="M15 14l2.5-4h9l2.5 4" fill={GREY} />
      <rect x="5" y="14" width="38" height="25" rx="6" fill={SUN} />
      <g className={s.snap}>
        <circle cx="24" cy="26.5" r="8" fill={SKY} />
        <circle cx="24" cy="26.5" r="3.5" fill={BLUE} />
      </g>
      <circle cx="36.5" cy="20" r="1.8" fill={RED} strokeWidth="1.5" />
    </>
  ),
  van: (
    <g className={s.drive}>
      <path d="M2.5 37.5h4M1.5 31h3" stroke={GREY} strokeWidth="2.5" className={s.speed} />
      <path d="M7 34V16a3 3 0 0 1 3-3h20a3 3 0 0 1 2.3 1.1L39 22h3a3 3 0 0 1 3 3v9z" fill={RED} />
      <path d="M30 16h.8l4.7 6.5H30z" fill={SKY} />
      <path d="M19.5 16.5l-4.5 7h4.5l-2 6 6.5-8.5H19l2.5-4.5z" fill={SUN} strokeWidth="2" />
      <circle cx="15" cy="35" r="4" fill={DARK} />
      <circle cx="36" cy="35" r="4" fill={DARK} />
    </g>
  ),
  search: (
    <g className={s.wiggle}>
      <path d="M29 29l10 10" strokeWidth="8" />
      <path d="M29 29l10 10" stroke={RED} strokeWidth="3.5" />
      <circle cx="20" cy="20" r="12" fill={SKY} />
      <path d="M14 18a6.5 6.5 0 0 1 5.5-5" stroke={W} strokeWidth="2.5" />
    </g>
  ),
  sparkles: (
    <g className={s.twinkle}>
      <path d={star(21, 20, 13)} fill={SUN} />
      <path d={star(37, 34, 6.5)} fill={SKY} />
      <path d={star(10, 37, 4.5)} fill={ROSE} strokeWidth="2" />
    </g>
  ),

  /* ------------------------------------------------ how much do you know? */
  chick: (
    <g className={s.hop}>
      <circle cx="24" cy="21" r="8.5" fill={SUN} />
      <circle cx="21" cy="19.5" r="1.2" fill={INK} stroke="none" />
      <circle cx="27" cy="19.5" r="1.2" fill={INK} stroke="none" />
      <path d="M22.5 23h3l-1.5 2z" fill={CLAY} strokeWidth="1.5" />
      <path d="M11.5 27l4.2-3 4.1 3 4.2-3 4.1 3 4.2-3 4.2 3V30a12.5 12.5 0 0 1-25 0z" fill={W} />
    </g>
  ),
  battery: (
    <>
      <rect x="38" y="19.5" width="5" height="9" rx="1.5" fill={GREY} />
      <rect x="5" y="14" width="33" height="20" rx="4.5" fill={W} />
      <g className={s.charge}><rect x="9" y="18" width="15" height="12" rx="2" fill={GREEN} strokeWidth="2" /></g>
    </>
  ),
  chip: (
    <>
      <path d="M18 7v5M24 7v5M30 7v5M18 36v5M24 36v5M30 36v5M7 18h5M7 24h5M7 30h5M36 18h5M36 24h5M36 30h5" strokeWidth="2.5" />
      <rect x="12" y="12" width="24" height="24" rx="4" fill="#3f3f46" />
      <g className={s.zap}><path d="M26 15.5l-7 10h5l-2 7.5 7-10h-5z" fill={SUN} strokeWidth="2" /></g>
    </>
  ),

  /* ------------------------------------------------ setting up for a class? */
  hand: (
    <>
      <g className={s.wave}>
        <path d="M25 31l9-14" strokeWidth="6" />
        <path d="M25 31l9-14" stroke={BLUE} strokeWidth="2" />
        <circle cx="35" cy="14.5" r="3.4" fill={SKIN} />
      </g>
      {person(20, 17, 1.05, BLUE)}
      <path d={star(41, 7, 4)} fill={SUN} strokeWidth="1.75" className={s.twinkle} />
    </>
  ),

  /* ------------------------------------------------ what you'll be able to do */
  led: (
    <>
      <g className={s.rays} strokeWidth="3" stroke={GOLD}>
        <path d="M9 13l3.5 2.5M6 24h4.5M39 13l-3.5 2.5M42 24h-4.5" />
      </g>
      <path d="M20 30v11M28 30v8" strokeWidth="2.5" />
      <g className={s.glow}><path d="M16 27v-8.5a8 8 0 0 1 16 0V27z" fill={RED} /></g>
      <path d="M20 16a4 4 0 0 1 3-3" stroke={W} strokeWidth="2.5" />
      <rect x="14" y="26.5" width="20" height="4" rx="1.5" fill={RED} />
    </>
  ),
  resistor: (
    <g className={s.wiggle}>
      <path d="M3 24h9M36 24h9" strokeWidth="3" />
      <path d="M14 16h20a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" fill="#f2d3a0" />
      <path d="M17 16v16M23 16v16M29 16v16" strokeWidth="3.5" />
      <path d="M17 17.5v13" stroke={RED} strokeWidth="2" />
      <path d="M23 17.5v13" stroke={BLUE} strokeWidth="2" />
      <path d="M29 17.5v13" stroke={GOLD} strokeWidth="2" />
    </g>
  ),
  bulb: (
    <>
      <g className={s.rays} strokeWidth="3">
        <path d="M4.5 21h4" stroke={RED} />
        <path d="M8.5 8.5l3 3" stroke={GOLD} />
        <path d="M39.5 8.5l-3 3" stroke={BLUE} />
        <path d="M43.5 21h-4" stroke={GREEN} />
      </g>
      <g className={s.glow}>
        <path d="M24 7a12 12 0 0 0-7 21.8c1.3 1 2 2.4 2 4V34h10v-1.2c0-1.6.7-3 2-4A12 12 0 0 0 24 7z" fill={SUN} />
      </g>
      <path d="M20.5 25l1.75 3 1.75-3 1.75 3 1.75-3" strokeWidth="2" />
      <rect x="18.5" y="34" width="11" height="6" rx="2" fill={GREY} />
      <path d="M22 43h4" strokeWidth="3" />
    </>
  ),
  siren: (
    <>
      <g className={s.flash} strokeWidth="3" stroke={GOLD}>
        <path d="M8.5 9.5l3.5 3.5M4.5 21h4.5M39.5 9.5L36 13M43.5 21H39" />
      </g>
      <g className={s.flashDome}><path d="M14 31v-9a10 10 0 0 1 20 0v9z" fill={RED} /></g>
      <path d="M19 22a5 5 0 0 1 5-5" stroke={W} strokeWidth="2.5" />
      <rect x="9.5" y="31" width="29" height="8" rx="3" fill={DARK} />
    </>
  ),
  rocket: (
    <g className={s.lift}>
      <g className={s.flame}><path d="M20 33c0 4.5 1.8 7.8 4 10 2.2-2.2 4-5.5 4-10z" fill={GOLD} /></g>
      <path d="M17 25l-5.5 6.5V37l7.5-3.5z" fill={RED} />
      <path d="M31 25l5.5 6.5V37L29 33.5z" fill={RED} />
      <path d="M24 4.5c6 5 8.5 12 8.5 20.5L29.5 33h-11l-3-8c0-8.5 2.5-15.5 8.5-20.5z" fill={W} />
      <circle cx="24" cy="18" r="3.8" fill={SKY} />
    </g>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 40 }: { name: IconName; size?: number }) {
  return (
    <svg className={s.ic} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false"
      fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}
