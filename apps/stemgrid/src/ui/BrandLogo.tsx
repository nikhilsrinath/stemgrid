/* The StemGrid logo: the mascot's head and the "stemgrid" wordmark in Bricolage Grotesque.
   This is the only logo the app uses. The word's colour follows its background: it is StemGrid orange unless the
   surface it sits on sets `--logo-ink` (white on the dark nav and the red auth panel; the day theme unsets it). */

/* The mascot's head, flat. */
export function MascotHead({ height = 39 }: { height?: number }) {
  return (
    <svg viewBox="0 0 64 56" width={Math.round(height * 64 / 56)} height={height} aria-hidden="true" style={{ display: 'block', flex: 'none' }}>
      <g stroke="#2B1405" strokeWidth="3" strokeLinecap="round"><path d="M20 13 18 6M44 13l2-7" /></g>
      <circle cx="17.5" cy="5" r="3.6" fill="#2B1405" /><circle cx="46.5" cy="5" r="3.6" fill="#2B1405" />
      <rect x="1" y="23" width="10" height="18" rx="5" fill="#2B1405" /><rect x="53" y="23" width="10" height="18" rx="5" fill="#2B1405" />
      <rect x="5" y="11" width="54" height="43" rx="19" fill="#FF8303" />
      <rect x="12" y="19" width="40" height="27" rx="11.5" fill="#1A0D05" />
      <path d="M19.5 32.5a5 5 0 0 1 9 0M35.5 32.5a5 5 0 0 1 9 0" fill="none" stroke="#FFE68F" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M28 37h8c0 5-8 5-8 0z" fill="#FFB84A" />
    </svg>
  );
}

export default function BrandLogo({ height = 36 }: { height?: number }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: Math.round(height * 0.2), flex: 'none', whiteSpace: 'nowrap',
      color: 'var(--logo-ink, #FF8303)', fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
      fontWeight: 800, fontSize: Math.round(height * 0.66), lineHeight: 1, letterSpacing: '-.035em',
    }}>
      <MascotHead height={height} />stemgrid
    </span>
  );
}
