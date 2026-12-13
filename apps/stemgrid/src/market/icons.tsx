/* The store's little drawings, in the learner app's chunky outlined style (art.tsx). */

const S = { stroke: '#1d1a33', strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/* a Spark: StemGrid's currency, a gold coin with a lightning bolt */
export function Spark({ size = 24 }: { size?: number }) {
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

/* a streak freeze: a block of ice with a flame frozen inside it and snow dripping over its top */
export function Freeze({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <rect x="7.5" y="12" width="33" height="31" rx="7.5" fill="#1f8fe8" {...S} />
      <rect x="7.5" y="12" width="33" height="28" rx="7.5" fill="#7fd0ff" {...S} />
      <path d="M24 38.5c-4.4 0-7.2-2.9-7.2-6.5 0-3.3 2.1-5.2 3.5-7.1.3 1.5 1.1 2.5 2.1 2.7-.4-3.1 1.3-5.8 4-7.5-.4 2.5.8 4 2.1 5.6 1.4 1.6 2.7 3.5 2.7 6.3 0 3.6-2.8 6.5-7.2 6.5z" fill="#ff4a14" {...S} />
      <path d="M24 36.6c-2.5 0-4.1-1.6-4.1-3.7 0-1.9 1.2-3 2-4.2.2 1 .7 1.5 1.3 1.6-.1-1.8.8-3.3 2.4-4.3-.2 1.4.5 2.4 1.2 3.2.9 1 1.5 2 1.5 3.6 0 2.1-1.7 3.8-4.3 3.8z" fill="#ffa21c" />
      <path d="M24 35.4c-1.1 0-1.8-.7-1.8-1.6 0-1 .7-1.6 1.3-2.4.1.6.4.9.8.9 0-.8.4-1.4 1-1.9 0 .7.4 1.2.6 1.6.3.5.5.9.5 1.6 0 1-.9 1.8-2.4 1.8z" fill="#ffe14d" />
      <path d="M12.2 22.5v9M12.2 35v.5" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={.9} />
      <path d="M6.3 15.6C6.3 11.6 9 9 13 9h22c4 0 6.7 2.6 6.7 6.6 0 1.8-1.4 3-3 3-.6 0-1 .5-1 1.1v2.6a2.4 2.4 0 0 1-4.8 0v-2.6c0-.6-.4-1.1-1-1.1H21.3c-.6 0-1 .5-1 1.1v.6a2.4 2.4 0 0 1-4.8 0v-.6c0-.6-.4-1.1-1-1.1H9.3c-1.7 0-3-1.3-3-3z" fill="#f7fcff" {...S} />
      <path d="M11 13.2c1-1 2.2-1.4 3.6-1.4" stroke="#bfe6ff" strokeWidth={2} strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* a heart: one lesson's worth of the day's limit; `off` greys it out (an empty slot) */
export function Heart({ size = 24, off }: { size?: number; off?: boolean }) {
  const body = off ? '#c9c4dd' : '#ff3b4e', deep = off ? '#9a93b8' : '#c3122a';
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <path d="M24 44.5C14 37.4 5 30.2 5 19.6 5 13.3 9.7 8.5 15.6 8.5c3.7 0 6.6 1.9 8.4 4.8 1.8-2.9 4.7-4.8 8.4-4.8C38.3 8.5 43 13.3 43 19.6c0 10.6-9 17.8-19 24.9z" fill={deep} {...S} />
      <path d="M24 41.5C14 34.4 5 27.2 5 16.6 5 10.3 9.7 5.5 15.6 5.5c3.7 0 6.6 1.9 8.4 4.8 1.8-2.9 4.7-4.8 8.4-4.8C38.3 5.5 43 10.3 43 16.6c0 10.6-9 17.8-19 24.9z" fill={body} {...S} />
      <path d="M11 15.5c0-3 2-5 4.6-5" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={off ? .5 : .85} />
      <circle cx="11.2" cy="20.2" r="1.7" fill="#fff" opacity={off ? .4 : .75} />
    </svg>
  );
}

export function SectionIcon({ name, size = 30 }: { name: 'character' | 'suit' | 'power'; size?: number }) {
  if (name === 'power') return <Freeze size={size} />;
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

/* the store's Home tab: a little shop front with a striped awning */
export function Shop({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <rect x="9" y="20" width="30" height="21" rx="3" fill="#fff" {...S} />
      <rect x="20" y="28" width="9" height="13" rx="1.5" fill="#3b6df6" {...S} />
      <path d="M7 13.5 10 7h28l3 6.5v3a4.3 4.3 0 0 1-8.5 0 4.3 4.3 0 0 1-8.5 0 4.3 4.3 0 0 1-8.5 0 4.3 4.3 0 0 1-8.5 0z" fill="#e3121b" {...S} />
      <path d="M15.5 16.5 17 7M24 16.5V7M32.5 16.5 31 7" stroke="#fff" strokeWidth={3.2} />
      <path d="M7 13.5 10 7h28l3 6.5v3a4.3 4.3 0 0 1-8.5 0 4.3 4.3 0 0 1-8.5 0 4.3 4.3 0 0 1-8.5 0 4.3 4.3 0 0 1-8.5 0z" fill="none" {...S} />
      <circle cx="26.8" cy="34.5" r="1.1" fill="#ffc42e" />
    </svg>
  );
}
