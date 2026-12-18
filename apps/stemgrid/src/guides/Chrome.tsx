/* The /guides pages' top bar and footer. Links into the app go through appHref (its own host when there is one).
   The top bar is the landing's: a white bar across the top with the logo, then "Guides" (the section you're in), the
   lesson's stops in the middle on a lesson page, and Log in and the chunky orange Start free on the right. It slips
   away as you read down and comes back when you scroll up (LessonChrome). The footer is the landing's own, without
   its Guides link and with plain links, so the guides' global stylesheet never follows the reader onto another page. */
import LandingFooter from '@/landing/Footer';
import { appHref, HOME_HREF } from '@/lib/hosts';
import { MaxHead } from '@/ui/MaxLogo';
import { startHref } from './GuideBlocks';

export function TopBar({ campaign, stops = [] }: { campaign: string; stops?: { id: string; label: string }[] }) {
  return (
    <header className="topbar">
      <nav className="topbar-in" aria-label="Main">
        <div className="tb-brand">
          <a className="logo" href={HOME_HREF} aria-label="StemGrid home"><MaxHead />stemgrid</a>
          <a className="tb-sec" href="/guides">Guides</a>
        </div>
        {stops.length > 0 && (
          <div className="stops" role="navigation" aria-label="Lesson stops">
            {stops.map((s, i) => (
              <span key={s.id} style={{ display: 'contents' }}>
                {i > 0 && <i />}
                <a href={`#${s.id}`} title={s.label}>{i + 1}</a>
              </span>
            ))}
          </div>
        )}
        <div className="tb-go">
          <a className="tb-login" href={appHref('/login?next=/learn')}>Log in</a>
          <a className="tb-start" href={startHref(campaign, 'topbar')}>Start free</a>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return <LandingFooter guides={false} plain />;
}
