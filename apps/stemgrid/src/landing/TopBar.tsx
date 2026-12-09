import Link from 'next/link';
import { appHref } from '@/lib/hosts';
import s from './hero.module.css';

/* The mascot's head, flat. */
const Head = () => (
  <svg viewBox="0 0 64 56" width="44" height="39" aria-hidden="true">
    <g stroke="#2B1405" strokeWidth="3" strokeLinecap="round"><path d="M20 13 18 6M44 13l2-7" /></g>
    <circle cx="17.5" cy="5" r="3.6" fill="#2B1405" /><circle cx="46.5" cy="5" r="3.6" fill="#2B1405" />
    <rect x="1" y="23" width="10" height="18" rx="5" fill="#2B1405" /><rect x="53" y="23" width="10" height="18" rx="5" fill="#2B1405" />
    <rect x="5" y="11" width="54" height="43" rx="19" fill="#FF8303" />
    <rect x="12" y="19" width="40" height="27" rx="11.5" fill="#1A0D05" />
    <path d="M19.5 32.5a5 5 0 0 1 9 0M35.5 32.5a5 5 0 0 1 9 0" fill="none" stroke="#FFE68F" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M28 37h8c0 5-8 5-8 0z" fill="#FFB84A" />
  </svg>
);

export default function TopBar() {
  return (
    <div className={s.bar}>
      <nav className={s.barIn} aria-label="Main">
        <Link href="/" className={s.logo} aria-label="StemGrid home"><Head />stemgrid</Link>
        <div className={s.barGo}>
          <Link href={appHref('/login?next=/learn')} className={s.login}>Log in</Link>
          <Link href={appHref('/start')} className={s.start}>Get started</Link>
        </div>
      </nav>
    </div>
  );
}
