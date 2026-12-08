/* The store's little drawings, in the learner app's chunky outlined style (art.tsx). */

const S = { stroke: '#1d1a33', strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/* a StemGrid coin: gold, with a lightning bolt */
export function Coin({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <circle cx="24" cy="26" r="19" fill="#d97a06" {...S} />
      <circle cx="24" cy="23" r="19" fill="#ffc42e" {...S} />
      <circle cx="24" cy="23" r="13.5" fill="#ffd968" stroke="#e8920c" strokeWidth={2} />
      <path d="M26.5 12.5 17.5 25h6l-2 10.5L31 22.5h-6z" fill="#fff6d8" {...S} strokeWidth={2.2} />
      <path d="M12 16a14 14 0 0 1 8-6" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={.8} />
    </svg>
  );
}

export function SectionIcon({ name, size = 30 }: { name: 'character' | 'suit'; size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      {name === 'character' ? <>
        {/* a spiky-haired head with goggles */}
        <path d="M10 22 7 13l7 3 2-8 5 6 3-8 3 8 5-6 2 8 7-3-3 9z" fill="#3b6df6" {...S} />
        <circle cx="24" cy="27" r="12" fill="#f6d2b8" {...S} />
        <rect x="11" y="20" width="26" height="10" rx="5" fill="#ff7a2e" {...S} />
        <rect x="14.5" y="22.5" width="19" height="5" rx="2.5" fill="#3a2422" />
        <path d="M20 34q4 3 8 0" fill="none" {...S} strokeWidth={2.2} />
      </> : <>
        {/* a little suit on a hanger */}
        <path d="M24 6a3 3 0 1 1 3 3l-3 3" fill="none" {...S} />
        <path d="M24 12 9 19l3 6 4-2v19h16V23l4 2 3-6z" fill="#e3121b" {...S} />
        <path d="M20 14l4 7 4-7" fill="#fff" {...S} />
        <circle cx="24" cy="29" r="2" fill="#ffc42e" {...S} strokeWidth={1.8} />
        <circle cx="24" cy="36" r="2" fill="#ffc42e" {...S} strokeWidth={1.8} />
      </>}
    </svg>
  );
}

export function Lock({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <rect x="4.5" y="10.5" width="15" height="11" rx="3" fill="currentColor" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" strokeWidth={2.6} />
    </svg>
  );
}

export function Tick({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* a gift box with a question mark: something that isn't in the store yet */
export function Mystery({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="18" y="44" width="64" height="44" rx="6" fill={color} {...S} strokeWidth={3} />
      <rect x="12" y="32" width="76" height="16" rx="5" fill={color} {...S} strokeWidth={3} />
      <rect x="44" y="32" width="12" height="56" fill="#fff" opacity={.85} {...S} strokeWidth={3} />
      <path d="M50 32c-8-14-22-12-18-3 2 4 10 4 18 3zM50 32c8-14 22-12 18-3-2 4-10 4-18 3z" fill="#ffc42e" {...S} strokeWidth={3} />
      <circle cx="50" cy="66" r="11" fill="#fff" {...S} strokeWidth={3} />
      <text x="50" y="73.5" textAnchor="middle" fontSize="20" fontWeight="800" fill="#1d1a33"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif">?</text>
    </svg>
  );
}
