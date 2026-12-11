/* The pictures on /learn, drawn as SVG in the onboarding's sticker style (thick ink outline, StemGrid colours):
   nav and stat icons, the white glyphs on lesson buttons, the parts crate and the unit badge. */
import type { Glyph } from './course';

const INK = '#27272a', RED = '#e3121b', GOLD = '#f5a524', SUN = '#ffd166', BLUE = '#1c9bf0', SKY = '#bfe6ff';
const GREEN = '#21a84a', MINT = '#9ee0b0', GREY = '#d4d4da', CLAY = '#f08a3c', W = '#fff';
const S = { stroke: INK, strokeWidth: 2.6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

export type NavIcon = 'learn' | 'sim' | 'projects' | 'leagues' | 'quests' | 'profile' | 'more' | 'tinker' | 'market';

export function Nav({ name, size = 34 }: { name: NavIcon; size?: number }) {
  return <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">{NAV[name]}</svg>;
}

const NAV: Record<NavIcon, React.ReactNode> = {
  // a little house with a glowing LED for a window
  learn: <>
    <path d="M7 23 24 8l17 15" fill="none" {...S} />
    <path d="M11 20v19a2 2 0 0 0 2 2h22a2 2 0 0 0 2-2V20L24 9z" fill={RED} {...S} />
    <path d="M19 41V30a5 5 0 0 1 10 0v11" fill={SUN} {...S} />
    <circle cx="24" cy="21" r="4" fill={W} {...S} />
  </>,
  // the 3D kit: a cube on a board
  sim: <>
    <path d="M24 6 40 15v18L24 42 8 33V15z" fill={SKY} {...S} />
    <path d="M8 15l16 9 16-9M24 24v18" fill="none" {...S} />
    <path d="M24 6 40 15 24 24 8 15z" fill={BLUE} {...S} />
    <circle cx="16" cy="29" r="2" fill={INK} /><circle cx="32" cy="29" r="2" fill={INK} />
  </>,
  projects: <>
    <path d="M6 14a3 3 0 0 1 3-3h10l4 4h16a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill={GOLD} {...S} />
    <path d="M6 20h36" {...S} />
    <path d="M17 30h6l2-4 3 8 2-4h3" fill="none" {...S} stroke={W} strokeWidth={2.8} />
  </>,
  leagues: <>
    <path d="M24 5 39 10v13c0 10-7 17-15 20C16 40 9 33 9 23V10z" fill={SUN} {...S} />
    <path d="M24 5 39 10v13c0 10-7 17-15 20z" fill={GOLD} {...S} />
    <path d="m24 15 2.8 5.6 6.2.9-4.5 4.4 1 6.1L24 29l-5.5 3 1-6.1-4.5-4.4 6.2-.9z" fill={W} {...S} strokeWidth={2} />
  </>,
  quests: <>
    <rect x="7" y="19" width="34" height="21" rx="3" fill={CLAY} {...S} />
    <path d="M7 22a9 9 0 0 1 9-9h16a9 9 0 0 1 9 9v3H7z" fill={GOLD} {...S} />
    <rect x="20" y="22" width="8" height="9" rx="2" fill={SUN} {...S} />
  </>,
  profile: <>
    <circle cx="24" cy="24" r="18" fill={SKY} {...S} />
    <circle cx="24" cy="20" r="6.5" fill={W} {...S} />
    <path d="M12.5 37a12 12 0 0 1 23 0" fill={W} {...S} />
  </>,
  tinker: <>
    <rect x="9" y="12" width="30" height="24" rx="8" fill={MINT} {...S} />
    <path d="M24 6v6M18 41l3-5h6l3 5" {...S} fill="none" />
    <circle cx="18" cy="24" r="3.4" fill={INK} /><circle cx="30" cy="24" r="3.4" fill={INK} />
    <circle cx="24" cy="5" r="2.4" fill={RED} {...S} strokeWidth={2} />
  </>,
  // a little shop stall with a striped awning
  market: <>
    <rect x="9" y="21" width="30" height="20" rx="2" fill={SKY} {...S} />
    <path d="M6 13 10 6h28l4 7v4a4.5 4.5 0 0 1-9 0 4.5 4.5 0 0 1-9 0 4.5 4.5 0 0 1-9 0 4.5 4.5 0 0 1-9 0z" fill={RED} {...S} />
    <path d="M15 13V6M24 13V6M33 13V6" {...S} stroke={W} strokeWidth={2.4} />
    <rect x="19" y="28" width="10" height="13" rx="1.5" fill={SUN} {...S} />
  </>,
  more: <>
    <circle cx="24" cy="24" r="18" fill="#c9b6ff" {...S} />
    <circle cx="16" cy="24" r="2.8" fill={W} /><circle cx="24" cy="24" r="2.8" fill={W} /><circle cx="32" cy="24" r="2.8" fill={W} />
  </>,
};

/* ---------------------------------------------------------------- stats */
export function Flame({ on, size = 28 }: { on: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <path d="M24 4c3 8 13 12 13 25a13 13 0 0 1-26 0c0-7 4-11 6-13 0 4 2 7 4 7-1-8 0-14 3-19z" fill={on ? '#ff9600' : GREY} {...S} />
      <path d="M24 26c2 3 6 5 6 10a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3 0-5 1-7z" fill={on ? SUN : '#ececf0'} {...S} strokeWidth={2.2} />
    </svg>
  );
}

export function Bolt({ size = 28, dim }: { size?: number; dim?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <path d="M27 4 10 27h12l-3 17 19-25H26z" fill={dim ? GREY : SUN} {...S} />
    </svg>
  );
}

export function Medal({ level, size = 28 }: { level: number; size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <path d="M15 4h8l3 12h-8zM33 4h-8l-3 12h8z" fill={RED} {...S} strokeWidth={2.2} />
      <circle cx="24" cy="30" r="14" fill={GOLD} {...S} />
      <circle cx="24" cy="30" r="9.5" fill={SUN} stroke={INK} strokeWidth={2} />
      <text x="24" y="35" textAnchor="middle" fontSize="14" fontWeight="800" fill={INK} fontFamily="'Plus Jakarta Sans', system-ui">{level}</text>
    </svg>
  );
}

/** The course "flag": a little circuit board. */
export function Course({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 34" width={size * 48 / 34} height={size} aria-hidden="true">
      <rect x="2" y="2" width="44" height="30" rx="6" fill={GREEN} {...S} />
      <path d="M10 10h10v8h8M10 24h6M32 10h6v14h-8" fill="none" stroke={MINT} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="10" r="2.4" fill={SUN} /><circle cx="10" cy="24" r="2.4" fill={SUN} /><circle cx="30" cy="24" r="2.4" fill={SUN} />
      <rect x="25" y="14" width="8" height="8" rx="1.5" fill={INK} />
    </svg>
  );
}

/* ---------------------------------------------------------------- the path */
/** A lesson's white glyph, centred in a 40×40 box. */
export function GlyphIcon({ glyph, size = 34 }: { glyph: Glyph; size?: number }) {
  const g = { stroke: 'currentColor', strokeWidth: 3.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  const f = { fill: 'currentColor' };
  const art: Record<Glyph, React.ReactNode> = {
    led: <><path d="M12 25V17a8 8 0 0 1 16 0v8z" {...f} /><path d="M9 25h22M16 25v9M24 25v6" {...g} /><path d="M6 9 3 7M34 9l3-2M20 3V0" {...g} strokeWidth={2.6} /></>,
    button: <><rect x="6" y="14" width="28" height="18" rx="4" {...g} /><path d="M14 14v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" {...f} /><path d="M20 4v-2" {...g} /></>,
    knob: <><circle cx="20" cy="21" r="12" {...g} /><path d="M20 21 26 13" {...g} /><path d="M7 33l-2 2M33 33l2 2" {...g} strokeWidth={2.6} /></>,
    loop: <><rect x="6" y="9" width="28" height="22" rx="5" {...g} /><circle cx="14" cy="9" r="3.6" {...f} /><circle cx="26" cy="31" r="3.6" {...f} /></>,
    wrench: <path d="M27 5a8 8 0 0 0-8 10L7 27a3.5 3.5 0 0 0 5 5l12-12a8 8 0 0 0 10-8l-5 3-4-1-1-4z" {...f} />,
    sun: <><circle cx="20" cy="20" r="7" {...f} /><path d="M20 4v4M20 32v4M4 20h4M32 20h4M8.7 8.7l2.8 2.8M28.5 28.5l2.8 2.8M8.7 31.3l2.8-2.8M28.5 11.5l2.8-2.8" {...g} /></>,
    buzzer: <><path d="M8 15h6l8-7v24l-8-7H8z" {...f} /><path d="M27 14a7 7 0 0 1 0 12M31 10a12 12 0 0 1 0 20" {...g} /></>,
    tilt: <><rect x="10" y="8" width="16" height="26" rx="4" transform="rotate(-18 18 21)" {...g} /><circle cx="17" cy="26" r="3.2" {...f} /><path d="M31 8l3 4M35 16h3" {...g} strokeWidth={2.6} /></>,
    chip: <><rect x="10" y="10" width="20" height="20" rx="3" {...f} /><path d="M15 5v5M20 5v5M25 5v5M15 30v5M20 30v5M25 30v5M5 15h5M5 20h5M5 25h5M30 15h5M30 20h5M30 25h5" {...g} strokeWidth={2.6} /></>,
    code: <><path d="M14 11 5 20l9 9M26 11l9 9-9 9" {...g} /><path d="M22 7l-4 26" {...g} strokeWidth={3} /></>,
    wave: <path d="M3 20c4-10 7-10 10 0s6 10 9 0 6-10 9 0 4 6 6 2" {...g} />,
    motor: <><circle cx="20" cy="22" r="10" {...g} /><path d="M20 22 33 9" {...g} /><circle cx="20" cy="22" r="3.4" {...f} /></>,
    battery: <><rect x="11" y="10" width="18" height="26" rx="4" {...g} /><rect x="16" y="5" width="8" height="5" rx="1.5" {...f} /><path d="M20 15v6M17 18h6M17 30h6" {...g} strokeWidth={2.8} /></>,
    gauge: <><path d="M6 28a14 14 0 0 1 28 0" {...g} /><path d="M20 28 28 17" {...g} /><circle cx="20" cy="28" r="3.6" {...f} /><path d="M9 20l2 1M20 14v2M31 20l-2 1" {...g} strokeWidth={2.6} /></>,
    stack: <><rect x="6" y="15" width="12" height="20" rx="3" {...f} /><rect x="22" y="15" width="12" height="20" rx="3" {...g} /><path d="M10 10h4M26 10h4M28 8v4" {...g} strokeWidth={2.6} /></>,
    shield: <><path d="M20 4l13 5v9c0 9-6 15-13 18C13 33 7 27 7 18V9z" {...g} /><path d="M20 12v10" {...g} /><circle cx="20" cy="28" r="2.4" {...f} /></>,
    station: <><path d="M6 34V18l8-6v8l8-6v8l8-6v18z" {...f} /><path d="M3 34h34" {...g} /><path d="M31 9V4" {...g} strokeWidth={2.6} /></>,
    wire: <><path d="M4 26c8 0 8-12 16-12s8 12 16 12" {...g} /><circle cx="4" cy="26" r="3.4" {...f} /><circle cx="36" cy="26" r="3.4" {...f} /></>,
    zap: <path d="M23 3 9 22h9l-3 15 15-20h-9z" {...f} />,
    clip: <><path d="M5 17h9l14-6 5 4-15 5 15 5-5 4-14-6H5z" {...f} /><path d="M18 14v3M23 13v3" {...g} strokeWidth={2} /></>,
    bridge: <><path d="M3 28h34M8 28V18M32 28V18M3 18c8-8 26-8 34 0" {...g} /><path d="M14 28v-7M20 28v-8M26 28v-7" {...g} strokeWidth={2.4} /></>,
    resistor: <path d="M2 20h7l3-8 5 16 5-16 5 16 5-16 3 8h6" {...g} />,
    bands: <><path d="M2 20h6M32 20h6" {...g} /><rect x="8" y="12" width="24" height="16" rx="6" {...g} /><path d="M14 13v14M19.5 13v14M27 13v14" {...g} strokeWidth={2.6} /></>,
    lighthouse: <><path d="M14 36l3-20h6l3 20z" {...f} /><path d="M16 16V10h8v6M15 16h10" {...g} strokeWidth={2.6} /><path d="M26 11l10-5M26 14l10 4" {...g} strokeWidth={2.4} /><path d="M4 36h32" {...g} /></>,
  };
  return <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">{art[glyph]}</svg>;
}

export function Check({ size = 34 }: { size?: number }) {
  return <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true"><path d="M9 21l7 7 15-16" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Lock({ size = 28 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" stroke="currentColor" strokeWidth="2.4" fill="none" />
    </svg>
  );
}

/** The parts crate: a wooden box with a chip on the label. Grey while locked. */
export function Crate({ locked, size = 86 }: { locked: boolean; size?: number }) {
  const wood = locked ? '#d9d9df' : CLAY, lid = locked ? '#e6e6eb' : GOLD, ink = locked ? '#a1a1aa' : INK;
  const s = { ...S, stroke: ink };
  return (
    <svg viewBox="0 0 80 70" width={size} height={size * 70 / 80} aria-hidden="true">
      <ellipse cx="40" cy="64" rx="30" ry="5" fill="#000" opacity=".07" />
      <rect x="8" y="26" width="64" height="34" rx="5" fill={wood} {...s} />
      <path d="M8 38h64M8 48h64" stroke={ink} strokeWidth={2} opacity=".35" />
      <path d="M5 22a6 6 0 0 1 6-6h58a6 6 0 0 1 6 6v8H5z" fill={lid} {...s} />
      <rect x="31" y="26" width="18" height="16" rx="3" fill={locked ? '#c4c4cc' : W} {...s} />
      {locked
        ? <path d="M37 34v-2a3 3 0 0 1 6 0v2M36 34h8v5h-8z" fill="none" stroke={ink} strokeWidth={2} strokeLinejoin="round" />
        : <><rect x="36" y="30" width="8" height="8" rx="1.5" fill={INK} /><path d="M34 32h2M34 36h2M44 32h2M44 36h2" stroke={INK} strokeWidth={1.6} /></>}
    </svg>
  );
}

/** The unit badge: a gold trophy with a lightning bolt. Grey while locked. */
export function Trophy({ locked, size = 80 }: { locked: boolean; size?: number }) {
  const cup = locked ? '#dcdce2' : GOLD, rim = locked ? '#e9e9ee' : SUN, ink = locked ? '#a1a1aa' : INK;
  const s = { ...S, stroke: ink };
  return (
    <svg viewBox="0 0 70 76" width={size} height={size * 76 / 70} aria-hidden="true">
      <ellipse cx="35" cy="71" rx="22" ry="4.5" fill="#000" opacity=".07" />
      <path d="M17 14H8v6a11 11 0 0 0 11 11M53 14h9v6a11 11 0 0 1-11 11" fill="none" {...s} strokeWidth={3.4} />
      <path d="M16 8h38v14a19 19 0 0 1-38 0z" fill={cup} {...s} />
      <path d="M16 8h38" stroke={ink} strokeWidth={2.6} />
      <path d="M29 41h12l2 11H27z" fill={cup} {...s} />
      <rect x="20" y="52" width="30" height="11" rx="3" fill={locked ? '#c9c9d0' : RED} {...s} />
      <path d="M37 14l-7 10h5l-2 9 8-11h-5z" fill={locked ? '#c4c4cc' : rim} stroke={ink} strokeWidth={2} strokeLinejoin="round" />
    </svg>
  );
}
