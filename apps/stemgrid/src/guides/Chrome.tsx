/* The /guides pages' top bar and footer. Links into the app go through appHref (its own host when there is one). */
import { HOME_HREF } from '@/lib/hosts';
import { MaxHead } from '@/ui/MaxLogo';
import { startHref } from './GuideBlocks';

export function TopBar({ campaign, stops = [] }: { campaign: string; stops?: { id: string; label: string }[] }) {
  return (
    <header className="topbar">
      <div className="topbar-in">
        <a className="logo" href={HOME_HREF} aria-label="StemGrid home"><MaxHead />stemgrid</a>
        {stops.length > 0 && (
          <nav className="stops" aria-label="Lesson stops">
            {stops.map((s, i) => (
              <span key={s.id} style={{ display: 'contents' }}>
                {i > 0 && <i />}
                <a href={`#${s.id}`} title={s.label}>{i + 1}</a>
              </span>
            ))}
          </nav>
        )}
        <div className="hud">
          <a className="btn small" href={startHref(campaign, 'topbar')}>Start free</a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="logo"><MaxHead />stemgrid</div>
      <div>Learn electronics in the most fun and easiest way · <a href="/guides">Guides</a> · <a href={HOME_HREF}>stemgrid.in</a></div>
    </footer>
  );
}
