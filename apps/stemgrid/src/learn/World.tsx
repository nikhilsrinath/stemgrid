/* /learn's scene (owner's redesign, 16 Dec 2026, modelled on a game's character screen): the universe's planet as a
   huge world at the bottom of the window, only its top third showing, with Max standing on it beside the universe's
   part, planted in the ground like a monument. Both drawn here in SVG, in the universe's colours.

   - BigPlanet: the world. Lit from above and darker towards the bottom of the window (the next lesson and Start sit on
     it), its surface turning slowly (transform only), and an orbit arc per lesson over the horizon (four, or six in Basics), one lit per lesson done.
   - PartProp: the part the universe is about (Battery, Wire, LED, Resistor; a crystal bolt for any other), each showing
     the lessons done its own way: a battery's charge bars, an LED's glow, a spool's spark, a resistor's bands. */
import { useId } from 'react';
import type { Theme } from './course';
import s from './world.module.css';

/** The world under Max's feet. Its viewBox is the whole ball (radius 100); the page shows its top. */
export function BigPlanet({ theme: t, rings = 4, lit, className }: { theme: Theme; rings?: number; lit: number; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="-100 -100 200 200" className={`${s.planet} ${className ?? ''}`} aria-hidden="true">
      <defs>
        {/* lit from up and to the left, so the brightest spot isn't under Max's feet (his shadow falls there) */}
        <radialGradient id={`${id}b`} cx="-46" cy="-96" r="210" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff6e0" />
          <stop offset=".1" stopColor={t.c} />
          <stop offset=".22" stopColor={t.c2} />
          <stop offset=".42" stopColor={t.dk} />
          <stop offset=".7" stopColor={t.dk} />
        </radialGradient>
        {/* night falls towards the bottom of the window, so the words and Start read on it */}
        <linearGradient id={`${id}n`} x1="0" y1="-100" x2="0" y2="-30" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset=".35" stopColor="#000" stopOpacity=".12" />
          <stop offset="1" stopColor="#000" stopOpacity=".55" />
        </linearGradient>
        <radialGradient id={`${id}h`} cx="0" cy="0" r="128" gradientUnits="userSpaceOnUse">
          <stop offset=".74" stopColor={t.c} stopOpacity=".55" />
          <stop offset=".84" stopColor={t.c} stopOpacity=".16" />
          <stop offset="1" stopColor={t.c} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}c`}><circle r="100" /></clipPath>
      </defs>

      {/* the glow of its air, and an orbit arc per lesson over the horizon */}
      <circle r="128" fill={`url(#${id}h)`} className={s.halo} />
      {Array.from({ length: rings || 4 }, (_, i) => 106 + i * (rings > 4 ? 22 / (rings - 1) : 5.5)).map((r, i) => (
        <circle key={r} r={r} fill="none" className={`${s.orbit} ${i < lit ? s.orbitOn : ''}`} style={{ ['--c' as string]: t.c }} />
      ))}

      <circle r="100" fill={`url(#${id}b)`} />
      <g clipPath={`url(#${id}c)`}>
        {/* the surface turns slowly: bands, plains and craters drifting along under the horizon */}
        <g className={s.spin}>
          {[0, 120, 240].map(a => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M-62 -78q20 -8 44 -4t40 -2q14 4 6 10t-30 4q-30 -3 -48 2t-12 -10z" fill={t.dk} opacity=".28" />
              <ellipse cx="34" cy="-90" rx="7" ry="2.6" fill={t.dk} opacity=".32" />
              <ellipse cx="34" cy="-90.6" rx="5.4" ry="1.6" fill="#fff" opacity=".18" />
              <ellipse cx="-24" cy="-93" rx="4.4" ry="1.6" fill={t.dk} opacity=".3" />
              <ellipse cx="70" cy="-62" rx="9" ry="3.4" fill={t.dk} opacity=".26" transform="rotate(42 70 -62)" />
              <path d="M8 -70q16 -6 30 -2t10 6q-10 4 -24 2t-16 -6z" fill="#fff" opacity=".12" />
            </g>
          ))}
        </g>
        <path d="M-120 -86q120 -34 240 0" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="3" />
        <path d="M-120 -70q120 -30 240 0" fill="none" stroke={t.dk} strokeOpacity=".2" strokeWidth="5" />
        <rect x="-100" y="-100" width="200" height="200" fill={`url(#${id}n)`} />
      </g>
      {/* its rim catching the light */}
      <circle r="99.4" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth=".9" />
      <circle r="97.6" fill="none" stroke={t.c} strokeOpacity=".5" strokeWidth="2.2" />
    </svg>
  );
}

/** The universe's part, standing on the planet beside Max. `lit`: lessons done (0 to 4). */
export function PartProp({ part, theme, lit, className }: { part: string; theme: Theme; lit: number; className?: string }) {
  const id = useId().replace(/:/g, '');
  const k = part.toLowerCase();
  const art = k === 'battery' ? <Battery id={id} t={theme} lit={lit} />
    : k === 'wire' ? <Spool id={id} t={theme} lit={lit} />
    : k === 'led' ? <Led id={id} t={theme} lit={lit} />
    : k === 'resistor' ? <Resistor id={id} t={theme} lit={lit} />
    : <Crystal id={id} t={theme} />;
  return (
    <svg viewBox="0 0 120 240" className={`${s.prop} ${className ?? ''}`} aria-hidden="true" style={{ ['--c' as string]: theme.c }}>
      <defs>
        {/* round shading for anything cylindrical, laid over its own colour */}
        <linearGradient id={`${id}cyl`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".42" />
          <stop offset=".2" stopColor="#000" stopOpacity="0" />
          <stop offset=".34" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".46" stopColor="#fff" stopOpacity="0" />
          <stop offset=".78" stopColor="#000" stopOpacity=".14" />
          <stop offset="1" stopColor="#000" stopOpacity=".5" />
        </linearGradient>
        <linearGradient id={`${id}metal`} x1="0" x2="1">
          <stop offset="0" stopColor="#7d8796" />
          <stop offset=".3" stopColor="#f4f7fb" />
          <stop offset=".55" stopColor="#b9c2cf" />
          <stop offset="1" stopColor="#5d6674" />
        </linearGradient>
        <radialGradient id={`${id}aura`}>
          <stop offset="0" stopColor={theme.c} stopOpacity=".55" />
          <stop offset="1" stopColor={theme.c} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="120" rx="70" ry="110" fill={`url(#${id}aura)`} className={s.aura} />
      <ellipse cx="60" cy="233" rx="42" ry="6" fill="#000" opacity=".3" />
      {art}
    </svg>
  );
}

type Art = { id: string; t: Theme; lit: number };

/** An AA cell standing on its flat end: the + nub on top, a band in the universe's dark ink, a bolt on its coat, and
    four charge bars that fill one per lesson done. */
function Battery({ id, t, lit }: Art) {
  return (
    <g>
      <rect x="47" y="8" width="26" height="18" rx="5" fill={`url(#${id}metal)`} />
      <rect x="22" y="22" width="76" height="208" rx="16" fill={t.c} />
      <path d="M38 22h44a16 16 0 0 1 16 16v44H22V38a16 16 0 0 1 16-16z" fill={t.ink} />
      <path d="M22 82h76" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
      <rect x="22" y="212" width="76" height="18" rx="9" fill={`url(#${id}metal)`} />
      <rect x="22" y="22" width="76" height="208" rx="16" fill={`url(#${id}cyl)`} />
      <path d="M60 40v22M49 51h22" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      {/* the charge window: four bars, bottom up */}
      <rect x="38" y="98" width="44" height="100" rx="10" fill="#000" opacity=".28" />
      {[0, 1, 2, 3].map(i => (
        <rect key={i} x="44" y={176 - i * 24} width="32" height="17" rx="5"
          className={i < lit ? s.barOn : ''} fill="#fff" opacity={i < lit ? .95 : .14} />
      ))}
      <path d="M64 102l-14 22h9l-4 16 14-22h-9z" fill={t.ink} opacity={lit ? 0 : .5} />
    </g>
  );
}

/** A spool of wire: red-coated copper wound round a reel, one end curling up to a bare copper tip that sparks once a
    lesson is done (brighter with each). */
function Spool({ id, t, lit }: Art) {
  const turns = Array.from({ length: 12 }, (_, i) => 92 + i * 10.6);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}cu`} x1="0" x2="1">
          <stop offset="0" stopColor="#8a4a1c" /><stop offset=".4" stopColor="#ffc58a" /><stop offset="1" stopColor="#a5561d" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="222" rx="52" ry="12" fill="#4a3426" />
      <rect x="8" y="210" width="104" height="12" fill="#5d4232" />
      <ellipse cx="60" cy="210" rx="52" ry="12" fill="#7a5843" />
      <rect x="20" y="86" width="80" height="124" fill="#d8352a" />
      {turns.map(y => <path key={y} d={`M20 ${y}q40 7 80 0`} fill="none" stroke="#7c120d" strokeOpacity=".55" strokeWidth="2.2" />)}
      {turns.map(y => <path key={`h${y}`} d={`M24 ${y - 4}q36 6 72 0`} fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="1.6" />)}
      <rect x="20" y="86" width="80" height="124" fill={`url(#${id}cyl)`} />
      <ellipse cx="60" cy="86" rx="52" ry="12" fill="#8b6650" />
      <ellipse cx="60" cy="84" rx="52" ry="12" fill="#a57c62" />
      <ellipse cx="60" cy="84" rx="12" ry="3.4" fill="#4a3426" />
      {/* the loose end: coat, then bare copper */}
      <path d="M94 96c18-6 22-30 8-44s-6-30 6-36" fill="none" stroke="#d8352a" strokeWidth="9" strokeLinecap="round" />
      <path d="M94 96c18-6 22-30 8-44s-6-30 6-36" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="2.5" strokeLinecap="round" transform="translate(-2 -1)" />
      <path d="M108 16l6-6" stroke={`url(#${id}cu)`} strokeWidth="6" strokeLinecap="round" />
      <g className={lit ? s.spark : ''} transform="translate(116 8)" opacity={lit ? 1 : .25}>
        <path d="M0-12l2.6 8.4L11-2 2.6.6 0 9-2.6.6-11-2l8.4-1.6z" fill="#fff6c8" />
        <circle r="3" fill="#fff" />
      </g>
      <circle cx="116" cy="8" r={6 + lit * 3} fill={t.c} opacity={lit ? .35 : 0} />
    </g>
  );
}

/** A 5 mm LED standing on its legs (the long one +), its dome in the universe's colour: it glows brighter with every
    lesson done, rays and all. */
function Led({ id, t, lit }: Art) {
  const g = Math.min(1, lit / 4);
  return (
    <g>
      <defs>
        <radialGradient id={`${id}lg`} cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#fff" stopOpacity={.5 + g * .5} />
          <stop offset=".35" stopColor={t.c} stopOpacity=".95" />
          <stop offset="1" stopColor={t.dk} stopOpacity=".95" />
        </radialGradient>
        <radialGradient id={`${id}lglow`}>
          <stop offset="0" stopColor={t.c} stopOpacity=".9" />
          <stop offset="1" stopColor={t.c} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="86" r={50 + g * 26} fill={`url(#${id}lglow)`} opacity={.25 + g * .6} className={s.ledGlow} />
      {g > 0 && (
        <g stroke={t.c} strokeWidth="4" strokeLinecap="round" opacity={.4 + g * .6} className={s.rays}>
          <path d="M8 64l-10-6M6 96h-12M112 64l10-6M114 96h12M30 26l-6-10M90 26l6-10" />
        </g>
      )}
      <path d="M46 152v80" stroke={`url(#${id}metal)`} strokeWidth="7" strokeLinecap="round" />
      <path d="M74 152v20l-6 8v38" fill="none" stroke={`url(#${id}metal)`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="20" y="138" width="80" height="16" rx="4" fill={t.dk} />
      <rect x="20" y="138" width="80" height="16" rx="4" fill={`url(#${id}cyl)`} />
      <path d="M26 140V82a34 34 0 0 1 68 0v58z" fill={`url(#${id}lg)`} />
      {/* inside: the post and the anvil, seen through the dome */}
      <path d="M48 140v-30h-6M72 140v-36h10l-4 14h-6" fill="none" stroke={t.ink} strokeOpacity=".45" strokeWidth="4" strokeLinejoin="round" />
      <path d="M26 140V82a34 34 0 0 1 68 0v58z" fill={`url(#${id}cyl)`} opacity=".7" />
      <path d="M38 128V84a22 22 0 0 1 12-19" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

/** A resistor planted on one leg: its bone-shaped body with the 220 Ω bands (red, red, brown, gold), which light one
    by one as lessons are done. */
function Resistor({ id, t, lit }: Art) {
  const bands = [{ y: 74, c: '#d32f2f' }, { y: 98, c: '#d32f2f' }, { y: 122, c: '#7a4a24' }, { y: 168, c: '#c9a13a' }];
  return (
    <g>
      <path d="M60 6v40M60 196v38" stroke={`url(#${id}metal)`} strokeWidth="7" strokeLinecap="round" />
      <path d="M36 52q0-14 14-14h20q14 0 14 14v18q-6 6-6 14v72q0 8 6 14v18q0 14-14 14H50q-14 0-14-14v-18q6-6 6-14V84q0-8-6-14z" fill="#e9d0a3" />
      {bands.map((b, i) => (
        <rect key={b.y} x="30" y={b.y} width="60" height="12" fill={b.c} className={i < lit ? s.bandOn : ''}
          style={{ ['--c' as string]: t.c }} clipPath={`url(#${id}rb)`} />
      ))}
      <clipPath id={`${id}rb`}>
        <path d="M36 52q0-14 14-14h20q14 0 14 14v18q-6 6-6 14v72q0 8 6 14v18q0 14-14 14H50q-14 0-14-14v-18q6-6 6-14V84q0-8-6-14z" />
      </clipPath>
      <path d="M36 52q0-14 14-14h20q14 0 14 14v18q-6 6-6 14v72q0 8 6 14v18q0 14-14 14H50q-14 0-14-14v-18q6-6 6-14V84q0-8-6-14z" fill={`url(#${id}cyl)`} />
    </g>
  );
}

/** Any other part, until it has its own: a crystal with a bolt in it. */
function Crystal({ id, t }: { id: string; t: Theme }) {
  return (
    <g>
      <path d="M60 20l36 54-12 130H36L24 74z" fill={t.c} />
      <path d="M60 20l36 54-12 130H36L24 74z" fill={`url(#${id}cyl)`} />
      <path d="M60 20v184M24 74h72" stroke="#fff" strokeOpacity=".3" strokeWidth="2" />
      <path d="M66 86l-18 30h12l-6 26 20-32H62z" fill="#fff" />
    </g>
  );
}
