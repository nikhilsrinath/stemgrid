import type { Metadata } from 'next';
import { guidesByUnit, liveGuides, plainText, STEMGRID_TONE, units, type Tone } from '@/content/guides';
import { HOME_HREF } from '@/lib/hosts';
import { metaDescription, pageTitle, shareMeta } from '@/lib/seo';
import { formatDate } from '@/lib/site';
import { guidesIndexJsonLd } from '@/lib/structured-data';
import { Footer, TopBar } from '@/guides/Chrome';
import { startHref } from '@/guides/GuideBlocks';
import HeroMax from '@/guides/HeroMax';
import LessonChrome from '@/guides/LessonChrome';
import Thumb from '@/guides/Thumb';
import { MaxHead } from '@/ui/MaxLogo';
import { JsonLd } from '@/ui/JsonLd';
import './guides.css';

/* /guides: every live lesson, by unit in teaching order. Regenerated at most once a minute, so lessons that go live
   at 00:00 IST (their datePublished) appear without a deploy. Each unit is an anchor (/guides#resistors). */
export const revalidate = 60;

const TITLE = 'Free electronics lessons with Max';
const DESCRIPTION =
  'Free electronics lessons for everyone: what each part does, how circuits work and how to build them, with live activities, worked numbers and a quick quiz.';

export const metadata: Metadata = {
  title: pageTitle(TITLE),
  description: metaDescription(DESCRIPTION),
  alternates: { canonical: '/guides' },
  ...shareMeta('/guides', `${TITLE} | StemGrid`, metaDescription(DESCRIPTION)),
};

const LINES = [
  'Hi! Pick a part and I\'ll show you **how it works**.',
  'Every lesson has a **live circuit** to play with.',
  'Short, free and no sign-up. Tap a lesson below!',
];

const SPARKS: React.CSSProperties[] = [
  { left: '44%', top: '20%' },
  { right: '5%', top: '18%', animationDelay: '.9s' },
  { left: '6%', bottom: '14%', animationDelay: '1.7s' },
];

const toneVars = (t: Tone) => ({ '--u': t.c, '--u-dk': t.dk, '--u2': t.c2, '--u-ink': t.ink }) as React.CSSProperties;

export default function GuidesIndex() {
  const byUnit = guidesByUnit();
  const live = liveGuides();
  const liveIn = (id: string) => live.filter((g) => g.unit === id).length;
  const ghosts = (shown: number, total: number) => Math.max(0, Math.min(total - shown, 3 - shown, 2));
  return (
    <>
      <JsonLd data={guidesIndexJsonLd(live)} />
      <LessonChrome />
      <TopBar campaign="guides" />

      <section className="hero gi-hero">
        {SPARKS.map((style, i) => (
          <svg key={i} className="spark" style={style} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="#FFF4C2" />
          </svg>
        ))}
        <div className="hero-in">
          <div className="gi-intro">
            <nav className="crumbs" aria-label="Breadcrumb"><a href={HOME_HREF}>Home</a> › <span aria-current="page">Guides</span></nav>
            <h1 className="cover">Electronics <span className="hl">guides</span></h1>
            <p className="gi-lead">
              Short, friendly lessons on every part of electronics, for school students and complete beginners alike. Each one
              answers its question first, then lets you play with a live circuit.
            </p>
            <ul className="gi-stats" aria-label="At a glance">
              <li><b>{live.length}</b>{live.length === 1 ? 'lesson' : 'lessons'} live</li>
              <li><b>{units.length}</b>topics</li>
              <li><b>Free</b>no sign-up</li>
            </ul>
            <div className="hero-cta">
              <a className="btn" href="#topics">Browse the topics ↓</a>
              <a className="btn white" href={startHref('guides', 'hero')}>Learn with Max</a>
            </div>
          </div>
          <HeroMax lines={LINES} />
        </div>
      </section>

      <main className="gi">
        <nav className="gi-topics" id="topics" aria-label="Topics">
          <h2 className="gi-topics-title">Pick a topic</h2>
          <ul>
            {units.map((u) => {
              const n = liveIn(u.id);
              return (
                <li key={u.id} style={toneVars(u.tone ?? STEMGRID_TONE)}>
                  {n
                    ? <a href={`#${u.id}`} className="chip on">{u.name}<small>{n}</small></a>
                    : <span className="chip">{u.name}<small>Soon</small></span>}
                </li>
              );
            })}
          </ul>
        </nav>

        {byUnit.map(({ unit, guides }) => (
          <section key={unit.id} className="gi-unit" aria-labelledby={unit.id} style={toneVars(unit.tone ?? STEMGRID_TONE)}>
            <header className="gi-uhead">
              <div>
                <small className="gi-kick">Topic {units.indexOf(unit) + 1} of {units.length}</small>
                <h2 id={unit.id}>{unit.name}</h2>
                <p className="unit-blurb">{unit.blurb}</p>
              </div>
              <div className="gi-uside">
                <div className="gi-prog">
                  <span>{guides.length} of {unit.lessons} lessons out</span>
                  <i><b style={{ width: `${(guides.length / unit.lessons) * 100}%` }} /></i>
                </div>
                {unit.app && <span className="gi-app">In the app: <b>{unit.app.name}</b>, Universe {unit.app.universe}</span>}
              </div>
            </header>
            <ul className="gi-list">
              {guides.map((g) => (
                <li key={g.slug}>
                  <a className="gi-card" href={`/guides/${g.slug}`}>
                    <Thumb unit={g.unit} lesson={g.lessonNumber} />
                    <div className="gi-body">
                      <small>Lesson {g.lessonNumber} of {g.unitTotal}</small>
                      <b>{g.h1}</b>
                      <p>{plainText(g.blurb)}</p>
                      <span className="gi-foot">
                        <span className="meta">{g.readMinutes} min · {formatDate(g.dateModified, true)}</span>
                        <span className="go">Start →</span>
                      </span>
                    </div>
                  </a>
                </li>
              ))}
              {Array.from({ length: ghosts(guides.length, unit.lessons) }, (_, i) => (
                <li key={`soon-${i}`} aria-hidden="true">
                  <div className="gi-card ghost">
                    <div className="th"><span className="th-soon">?</span></div>
                    <div className="gi-body">
                      <small>Lesson {guides.length + i + 1} of {unit.lessons}</small>
                      <b>Coming soon</b>
                      <p>A new lesson in this topic is on its way.</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="gi-cta">
          <div className="gi-cta-max" aria-hidden="true"><MaxHead /></div>
          <div className="gi-cta-text">
            <b>Learn it all with Max</b>
            <p>Thirty universes of electronics, from your first battery to Arduino, a few minutes a day.</p>
          </div>
          <a className="tb-start big" href={startHref('guides', 'index')}>Start free</a>
        </div>
      </main>

      <Footer />
    </>
  );
}
