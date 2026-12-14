import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getGuide, getUnit, isLive, liveGuides, moreGuides, plainText, STEMGRID_TONE, type Guide } from '@/content/guides';
import { metaDescription, pageTitle } from '@/lib/seo';
import { formatDate } from '@/lib/site';
import { guideJsonLd } from '@/lib/structured-data';
import { Footer, TopBar } from '@/guides/Chrome';
import { GuideBlocks, startHref } from '@/guides/GuideBlocks';
import HeroMax from '@/guides/HeroMax';
import { Inline } from '@/guides/Inline';
import LessonChrome from '@/guides/LessonChrome';
import Quiz from '@/guides/Quiz';
import { JsonLd } from '@/ui/JsonLd';
import { MaxHead } from '@/ui/MaxLogo';
import '../guides.css';

/* One lesson, /guides/<slug>, from its file in src/content/guides. Every live lesson is prerendered at build; one that
   goes live later (00:00 IST on its datePublished) is rendered on its first visit after that. The page regenerates at
   most once a minute, so its "More guides" picks up new lessons on their first day. Unknown and not-yet-live slugs
   get a real 404 from src/proxy.ts before they reach this. */
export const revalidate = 60;

export function generateStaticParams() {
  return liveGuides().map((g) => ({ slug: g.slug }));
}

function live(slug: string): Guide | undefined {
  const g = getGuide(slug);
  return g && isLive(g) ? g : undefined;
}

export async function generateMetadata({ params }: PageProps<'/guides/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const g = live(slug);
  if (!g) return {};
  const url = `/guides/${g.slug}`;
  const description = metaDescription(g.description);
  return {
    title: pageTitle(g.title),
    description,
    keywords: g.keywords,
    authors: [{ name: g.author.name, url: g.author.linkedin }],
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    // the picture is this folder's opengraph-image (a card per lesson), added by Next.js
    openGraph: {
      type: 'article',
      siteName: 'StemGrid',
      locale: 'en_IN',
      url,
      title: g.title,
      description,
      publishedTime: g.datePublished,
      modifiedTime: g.dateModified,
      authors: [g.author.name],
      section: getUnit(g.unit).name,
      tags: g.keywords,
    },
    twitter: { card: 'summary_large_image', title: g.title, description },
  };
}

/** "What is a resistor?" -> "What is a" + highlighted "resistor?" */
function splitHeading(h1: string): [string, string] {
  const i = h1.trimEnd().lastIndexOf(' ');
  return i === -1 ? ['', h1] : [h1.slice(0, i + 1), h1.slice(i + 1)];
}

const SPARKS: React.CSSProperties[] = [
  { left: '47%', top: '22%' },
  { right: '6%', top: '30%', animationDelay: '.9s' },
  { left: '8%', bottom: '12%', animationDelay: '1.7s' },
];

export default async function GuidePage({ params }: PageProps<'/guides/[slug]'>) {
  const { slug } = await params;
  const g = live(slug);
  if (!g) notFound();

  const unit = getUnit(g.unit);
  const tone = unit.tone ?? STEMGRID_TONE;
  const [lead, last] = splitHeading(g.h1);
  // the answer's first sentence (the definition) big, the rest under it
  const cut = g.answer.search(/[.!?]\s/);
  const [first, rest] = cut === -1 ? [g.answer, ''] : [g.answer.slice(0, cut + 1), g.answer.slice(cut + 2)];
  const stops = g.sections.filter((s) => s.stop && s.stop !== 'Finish').map((s) => ({ id: s.id, label: s.stop! }));
  const activities = g.sections.flatMap((s) => s.blocks).filter((b) => b.type === 'tryCircuit' || b.type === 'colourCode').length;
  const more = moreGuides(g);
  const path = g.sections.flatMap((s) => s.blocks).find((b) => b.type === 'unitPath');
  const nextInApp = path?.type === 'unitPath' ? path.steps[1] : undefined;
  const quiz = (
    <Quiz
      questions={g.quiz}
      lessonLabel={`${g.lessonNumber} of ${g.unitTotal}`}
      next={{
        text: nextInApp && unit.app
          ? `**${nextInApp.title}** is next in ${unit.app.name}: ${nextInApp.note.charAt(0).toLowerCase()}${nextInApp.note.slice(1)}.`
          : 'Keep going with Max in the StemGrid app: short, animated lessons and real circuits.',
        href: startHref(g.slug, 'finish'),
      }}
    />
  );
  const ctx = { tone, slug: g.slug, quiz, app: unit.app };

  return (
    <>
      <JsonLd data={guideJsonLd(g)} />
      <LessonChrome />
      <div className="progress" aria-hidden="true"><i id="prog" /></div>
      <TopBar campaign={g.slug} stops={stops} />

      <section className="hero" id="hero">
        {SPARKS.map((style, i) => (
          <svg key={i} className="spark" style={style} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="#FFF4C2" />
          </svg>
        ))}
        <div className="hero-in">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/guides">Guides</a> › <a href={`/guides#${unit.id}`}>{unit.name}</a> › <span aria-current="page">{g.navLabel}</span>
            </nav>
            <h1 className="cover">{lead}<span className="hl">{last}</span></h1>
            <div className="answer">
              <p className="kick">The quick answer</p>
              <p className="def"><Inline text={first} /></p>
              {rest && <p className="more"><Inline text={rest} /></p>}
              <div className="facts">
                {g.facts.map((f) => <div key={f.label}><b>{f.label}</b>{f.value}</div>)}
              </div>
            </div>
            <div className="hero-cta">
              <a className="btn" href={`#${g.sections[0].id}`}>Play the lesson ↓</a>
              <span>{g.readMinutes} minutes · {activities} {activities === 1 ? 'activity' : 'activities'} · 3 questions</span>
            </div>
            <ul className="wins" aria-label="In this lesson">
              {g.hook.wins.map((w) => <li key={w}><Inline text={w} /></li>)}
            </ul>
            <div className="meta">
              <span>Updated <time dateTime={g.dateModified}>{formatDate(g.dateModified, true)}</time></span>
              <span>By <a className="author" href={g.author.linkedin} rel="author noopener" target="_blank">{g.author.name}</a>, {g.author.role}</span>
              {g.ncertRef && <span>Matches {g.ncertRef}</span>}
            </div>
          </div>
          <HeroMax lines={[g.hook.puzzle, 'Hey, that tickles!', 'Scroll down: the first activity is waiting!', 'You found me again!']} />
        </div>
      </section>

      <div className="page">
        <main>
          {g.sections.map((s) => (
            <section key={s.id} id={s.id} className={s.stop ? 'stop' : undefined} aria-labelledby={`${s.id}-title`}>
              {s.stop && <p className="stop-tag" style={s.stop === 'Finish' ? { textAlign: 'center' } : undefined}>{s.stop === 'Finish' ? `Lesson ${g.lessonNumber} of ${unit.name}` : s.stop}</p>}
              <h2 id={`${s.id}-title`}>{s.title}</h2>
              {s.bigIdea && (
                <div className="big-idea"><MaxHead /><b><Inline text={s.bigIdea} /></b></div>
              )}
              {s.intro && <p className="lead"><Inline text={s.intro} /></p>}
              <GuideBlocks blocks={s.blocks} ctx={ctx} />
            </section>
          ))}

          <nav className="related" aria-labelledby="more-guides">
            <h2 id="more-guides" style={{ fontSize: 28 }}>More guides</h2>
            <ul>
              {more.map((m) => (
                <li key={m.slug}><a href={`/guides/${m.slug}`}><b>{m.navLabel}</b><span>{plainText(m.blurb)}</span></a></li>
              ))}
              <li><a href="/guides"><b>All guides</b><span>Every unit, from batteries and wires to LEDs and resistors</span></a></li>
            </ul>
          </nav>

          <h2 id="faq" style={{ fontSize: 32 }}>Frequently asked questions</h2>
          {g.faqs.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}

          <p className="src" id="sources">
            <b>Sources:</b>{' '}
            {g.sources.map((s, i) => (
              <span key={s.url}>{i > 0 && '; '}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></span>
            ))}
            .
          </p>
          <div className="byline">
            <MaxHead />
            <span>
              Written by <b><a href={g.author.linkedin} rel="author noopener" target="_blank">{g.author.name}</a></b>, {g.author.role}.
              {g.reviewer && <> Reviewed by <b><a href={g.reviewer.linkedin} rel="noopener" target="_blank">{g.reviewer.name}</a></b>, {g.reviewer.role}.</>}
              {' '}Published <time dateTime={g.datePublished}>{formatDate(g.datePublished)}</time>, last updated{' '}
              <time dateTime={g.dateModified}>{formatDate(g.dateModified)}</time>.
            </span>
          </div>
        </main>

        <aside className="side" aria-label="In this lesson">
          <div className="sticky">
            <nav className="toc" id="toc">
              <h4>In this lesson</h4>
              {g.sections.map((s, i) => {
                const n = g.sections.slice(0, i + 1).filter((x) => x.stop && x.stop !== 'Finish').length;
                const isStop = s.stop && s.stop !== 'Finish';
                const prev = g.sections[i - 1];
                const group = isStop
                  ? <div className="grp"><i>{n}</i>{s.stop!.split('·').pop()!.trim()}</div>
                  : prev && prev.stop && prev.stop !== 'Finish' ? <div className="grp more">More</div> : null;
                return (
                  <div key={s.id} style={{ display: 'contents' }}>
                    {group}
                    <a href={`#${s.id}`}>{s.navLabel ?? s.title}</a>
                    {s.blocks.map((b) => (b.type === 'h3' && b.id ? <a key={b.id} href={`#${b.id}`}>{plainText(b.text).replace(/\?$/, '')}</a> : null))}
                  </div>
                );
              })}
              <a href="#faq">FAQ</a>
            </nav>
            <div className="appcard">
              <div className="in">
                <a className="qr" href={startHref(g.slug, 'qr')} aria-label="Open StemGrid">
                  <img src="/guides/assets/qr-app.svg" width={112} height={112} alt="QR code that opens StemGrid on your phone" loading="lazy" />
                </a>
                <div className="txt">
                  <b>Use this in our app</b>
                  <p>Scan to play this lesson with Max.</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <Footer />
      <div className="mbar"><span>Learn electronics with Max, 5 minutes a day</span><a className="btn" href={startHref(g.slug, 'mbar')}>Start free</a></div>
    </>
  );
}
