/**
 * Every /guides lesson (/guides/<slug>). One file per lesson in this folder; register each new one in `all` below.
 * How to write one: docs/guides/WRITING.md. What to write next: docs/guides/queue.json.
 *
 * Release: a lesson goes live at 00:00 India time (IST) on its `datePublished`, never before. Until then it is not
 * listed anywhere and its address is a 404 (src/proxy.ts), so a lesson merged in the evening appears at midnight
 * without a deploy (the pages revalidate every minute). Use `liveGuides()` for anything a reader or crawler sees.
 *
 * Read by Next.js and by plain Node (the validator), so imports carry their .ts extension and no @/ alias.
 */
import type { Guide, GuideBlock, GuideSection } from './types.ts';
import { getUnit, units } from './units.ts';
import whatIsAResistor from './what-is-a-resistor.ts';

export type { Fact, Guide, GuideBlock, GuideQuestion, GuideSection, Person, UnitId } from './types.ts';
export { getUnit, STEMGRID_TONE, units, type Tone, type Unit } from './units.ts';

/** Every lesson, live or scheduled. Order here doesn't matter: lists sort by date. */
const all: Guide[] = [whatIsAResistor];

/** Newest first, then by slug. Live and scheduled. */
export const allGuides: Guide[] = [...all].sort(
  (a, b) => b.datePublished.localeCompare(a.datePublished) || a.slug.localeCompare(b.slug),
);

/** The moment a lesson goes live: 00:00 IST on its datePublished. */
export const releaseTime = (g: Pick<Guide, 'datePublished'>) => Date.parse(`${g.datePublished}T00:00:00+05:30`);

/** GUIDES_SHOW_SCHEDULED=1 shows scheduled lessons early: for the CI server check (check:ssr) and preview deployments,
    never on the production site. */
const showScheduled = () =>
  typeof process !== 'undefined' && process.env.GUIDES_SHOW_SCHEDULED === '1' && process.env.VERCEL_ENV !== 'production';

export const isLive = (g: Pick<Guide, 'datePublished'>, now = Date.now()) => showScheduled() || releaseTime(g) <= now;

/** The lessons a reader or crawler may see right now, newest first. */
export const liveGuides = (now = Date.now()) => allGuides.filter((g) => isLive(g, now));

/** Today's date in India, YYYY-MM-DD. */
export const todayIST = (now = Date.now()) => new Date(now + 5.5 * 3600_000).toISOString().slice(0, 10);

/** A lesson by slug, live or not (callers that serve readers check isLive). */
export function getGuide(slug: string): Guide | undefined {
  return allGuides.find((g) => g.slug === slug);
}

/* A related slug that names no lesson is a mistake in the content: fail the build here instead of dropping the link. */
for (const g of allGuides)
  for (const s of g.relatedGuides ?? [])
    if (!getGuide(s)) throw new Error(`Guide "${g.slug}" lists relatedGuides "${s}", which is not a lesson in src/content/guides.`);

/**
 * "More guides" under a lesson: its relatedGuides first, then the rest of its unit (in lesson order), then the newest,
 * so every new lesson is linked from others from its first day. Live lessons only.
 */
export function moreGuides(g: Guide, count = 6, now = Date.now()): Guide[] {
  const live = liveGuides(now);
  const related = (g.relatedGuides ?? []).map(getGuide).filter((x): x is Guide => !!x && isLive(x, now));
  const sameUnit = live.filter((x) => x.unit === g.unit).sort((a, b) => a.lessonNumber - b.lessonNumber);
  const seen = new Set([g.slug]);
  const out: Guide[] = [];
  for (const x of [...related, ...sameUnit, ...live]) {
    if (seen.has(x.slug)) continue;
    seen.add(x.slug);
    out.push(x);
    if (out.length === count) break;
  }
  return out;
}

/** Live lessons grouped by unit, in teaching order; units with no live lesson are left out. */
export function guidesByUnit(now = Date.now()) {
  const live = liveGuides(now);
  return units
    .map((unit) => ({ unit, guides: live.filter((g) => g.unit === unit.id).sort((a, b) => a.lessonNumber - b.lessonNumber) }))
    .filter((u) => u.guides.length);
}

export const unitName = (g: Guide) => getUnit(g.unit).name;

/** Inline marks removed: **bold** -> bold, [label](href) -> label. */
export function plainText(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}

/** A block as plain text lines (llms-full.txt, structured data, the noscript and crawler view). */
export function blockToText(b: GuideBlock): string[] {
  switch (b.type) {
    case 'p':
    case 'note':
    case 'inApp':
      return [plainText(b.text)];
    case 'maxTip':
      return [`${b.title ?? "Max's tip"}: ${plainText(b.text)}`];
    case 'warning':
      return [`${b.title ?? 'Safety'}: ${plainText(b.text)}`];
    case 'h3':
      return [`${plainText(b.text)}:`];
    case 'list':
      return b.items.map((it, i) => `${b.ordered ? `${i + 1}.` : '-'} ${plainText(it)}`);
    case 'table':
      return [
        ...(b.caption ? [plainText(b.caption)] : []),
        `| ${b.head.map(plainText).join(' | ')} |`,
        ...b.rows.map((r) => `| ${r.map(plainText).join(' | ')} |`),
      ];
    case 'formula':
      return [`${b.formula} (${plainText(b.legend)})`];
    case 'tryCircuit':
    case 'colourCode':
      return [`${b.title}: ${plainText(b.text)}`];
    case 'appPreview':
      return [`${b.title}: ${plainText(b.text)}`];
    case 'unitPath':
      return [plainText(b.blurb), ...b.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.note}`), `Project: ${b.project.title}: ${b.project.note}`];
    case 'quiz':
      return [];
  }
}

/** A section as plain text. */
export const sectionText = (s: GuideSection) => [s.intro ?? '', s.bigIdea ?? '', ...s.blocks.flatMap(blockToText)].filter(Boolean).join(' ');

/** Every [label](href) link target in a lesson's text, in order. */
export function guideLinks(g: Guide): string[] {
  const texts = [
    g.answer,
    ...g.sections.flatMap((s) => [s.intro ?? '', ...s.blocks.flatMap(blockTexts)]),
    ...g.faqs.map((f) => f.a),
  ];
  return texts.flatMap((t) => [...t.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)].map((m) => m[1]));
}

const opt = (s: string | undefined) => (s === undefined ? [] : [s]);

/** The raw (marked-up) strings inside a block, for link and style checks. */
export function blockTexts(b: GuideBlock): string[] {
  switch (b.type) {
    case 'p':
    case 'note':
    case 'inApp':
    case 'h3':
      return [b.text];
    case 'maxTip':
    case 'warning':
      return [...opt(b.title), b.text];
    case 'list':
      return b.items;
    case 'table':
      return [...opt(b.caption), ...b.head, ...b.rows.flat()];
    case 'formula':
      return [b.formula, b.legend];
    case 'tryCircuit':
      return [b.title, b.text, ...(b.beats ?? [])];
    case 'colourCode':
      return [b.title, b.text, ...(b.beats ?? [])];
    case 'appPreview':
      return [b.title, b.text, b.screen.label, b.screen.lesson];
    case 'unitPath':
      return [b.blurb, ...b.steps.flatMap((s) => [s.title, s.note]), b.project.title, b.project.note];
    case 'quiz':
      return [];
  }
}
