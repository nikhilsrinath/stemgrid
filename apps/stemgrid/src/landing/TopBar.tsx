import Link from 'next/link';
import { appHref } from '@/lib/hosts';
import { MaxHead as Head } from '@/ui/MaxLogo';
import s from './hero.module.css';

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
