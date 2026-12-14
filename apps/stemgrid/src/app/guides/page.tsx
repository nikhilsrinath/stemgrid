import type { Metadata } from 'next';
import { guidesByUnit, liveGuides, plainText } from '@/content/guides';
import { metaDescription, pageTitle, shareMeta } from '@/lib/seo';
import { formatDate } from '@/lib/site';
import { guidesIndexJsonLd } from '@/lib/structured-data';
import { Footer, TopBar } from '@/guides/Chrome';
import { startHref } from '@/guides/GuideBlocks';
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

export default function GuidesIndex() {
  const units = guidesByUnit();
  return (
    <>
      <JsonLd data={guidesIndexJsonLd(liveGuides())} />
      <TopBar campaign="guides" />

      <section className="hero gi-hero">
        <div className="hero-in">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <span aria-current="page">Guides</span></nav>
            <h1 className="cover">Electronics <span className="hl">guides</span></h1>
            <p className="lead">
              Short, friendly lessons on the parts of electronics, for everyone from school students to complete beginners. Each one
              answers its question first, then lets you play with a live circuit.
            </p>
          </div>
        </div>
      </section>

      <main className="gi">
        {units.map(({ unit, guides }) => (
          <section key={unit.id} aria-labelledby={unit.id}>
            <h2 id={unit.id}>{unit.name}</h2>
            <p className="unit-blurb">{unit.blurb}</p>
            <ul className="gi-list">
              {guides.map((g) => (
                <li key={g.slug}>
                  <a className="gi-card" href={`/guides/${g.slug}`}>
                    <small>Lesson {g.lessonNumber} of {g.unitTotal}</small>
                    <b>{g.h1}</b>
                    <p>{plainText(g.blurb)}</p>
                    <span className="meta">{g.readMinutes} min · {formatDate(g.dateModified, true)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="gi-cta">
          <div>
            <b>Learn it all with Max</b>
            <p>Thirty universes of electronics, from your first battery to Arduino, a few minutes a day.</p>
          </div>
          <a className="btn" href={startHref('guides', 'index')}>Start free →</a>
        </div>
      </main>

      <Footer />
    </>
  );
}
