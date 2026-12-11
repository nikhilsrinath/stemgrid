import l from './logo.module.css';

/* StemGrid's logo: Max's head, flat, beside the "stemgrid" wordmark in Max's orange (as on the landing's top bar).
   word={false} shows the head alone (small screens, tight bars). */

/** Max's head, flat (64 × 56). */
export const MaxHead = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 56" width="44" height="39" className={className} aria-hidden="true">
    <g stroke="#2B1405" strokeWidth="3" strokeLinecap="round"><path d="M20 13 18 6M44 13l2-7" /></g>
    <circle cx="17.5" cy="5" r="3.6" fill="#2B1405" /><circle cx="46.5" cy="5" r="3.6" fill="#2B1405" />
    <rect x="1" y="23" width="10" height="18" rx="5" fill="#2B1405" /><rect x="53" y="23" width="10" height="18" rx="5" fill="#2B1405" />
    <rect x="5" y="11" width="54" height="43" rx="19" fill="#FF8303" />
    <rect x="12" y="19" width="40" height="27" rx="11.5" fill="#1A0D05" />
    <path d="M19.5 32.5a5 5 0 0 1 9 0M35.5 32.5a5 5 0 0 1 9 0" fill="none" stroke="#FFE68F" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M28 37h8c0 5-8 5-8 0z" fill="#FFB84A" />
  </svg>
);

export default function MaxLogo({ word = true, className }: { word?: boolean; className?: string }) {
  return (
    <span className={`${l.logo} ${className ?? ''}`}>
      <MaxHead />
      {word && <span className={l.word}>stemgrid</span>}
    </span>
  );
}
