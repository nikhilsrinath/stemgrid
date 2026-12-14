/* The quality gate for /guides lessons (src/content/guides/<slug>.ts). Every rule has an id, a group and a one-line
   description; validate() returns one problem per thing to fix, tagged with its rule id, so the tests can prove each
   rule really fires. Pure: it takes the lessons, the file texts and what it needs to know about the site as input. */
import { SCENES, type PropSpec, type SceneId } from '@stemgrid/course';
import type { Guide, GuideBlock } from '../../src/content/guides/types.ts';
import { blockTexts, guideLinks } from '../../src/content/guides/index.ts';
import { units } from '../../src/content/guides/units.ts';

export const RULES = {
  // Style
  'no-em-dash': ['Style', 'No em dash (U+2014) anywhere in a lesson file.'],
  'no-en-dash': ['Style', 'No en dash (U+2013) anywhere in a lesson file.'],
  'no-spaced-hyphen': ['Style', 'No " - " used as a dash between words in lesson text.'],
  'banned-phrase': ['Style', 'No filler or hype ("delve", "in today\'s world", "game-changer", "cutting-edge", "seamless", "unlock the power"...).'],
  'banned-claim': ['Truth', 'No "ad-free" or "no ads" (ads are planned), and no awards, rankings or partnerships.'],
  'author-known': ['Truth', 'The author (and any reviewer) is a known StemGrid person with an https LinkedIn address.'],
  // SEO
  'title-length': ['SEO', 'title is 60 characters or fewer.'],
  'title-keyword': ['SEO', 'title contains every main word of the primary keyword (keywords[0]).'],
  'description-length': ['SEO', 'description is 140 to 160 characters.'],
  'description-keyword': ['SEO', 'description contains every main word of the primary keyword.'],
  'h1-keyword': ['SEO', 'h1 contains every main word of the primary keyword.'],
  'slug-format': ['SEO', 'slug is kebab-case and matches the file name (<slug>.ts).'],
  'slug-keyword': ['SEO', 'slug contains every main word of the primary keyword.'],
  'keywords-count': ['SEO', '4 to 8 keywords, no repeats.'],
  'keyword-unique': ['SEO', 'no other lesson has the same primary keyword (keyword cannibalisation).'],
  'nav-label': ['SEO', 'navLabel is 2 to 5 words; blurb is one sentence under 120 characters.'],
  'internal-links-count': ['SEO', 'at least 2 inline links to other lessons (fewer only while fewer than 2 other lessons exist).'],
  'link-broken': ['SEO', 'every inline link goes to a page that exists (a lesson, its #section, /guides, /, /start, /privacy, /terms) or is https.'],
  'related-unknown': ['SEO', 'every relatedGuides slug is another lesson that exists.'],
  'sources': ['SEO', 'at least 2 sources, each https, no repeats.'],
  'image': ['SEO', 'image is a file in public/ or the lesson\'s own share card, at least 1200 x 630, with meaningful alt text.'],
  // AEO and GEO
  'answer-length': ['AEO/GEO', 'answer is 2 to 4 sentences and 60 words or fewer.'],
  'answer-definition': ['AEO/GEO', 'the answer\'s first sentence names the topic and says what it is ("A resistor is ...").'],
  'faq-count': ['AEO/GEO', '4 to 6 FAQs, no repeated question.'],
  'faq-answer-length': ['AEO/GEO', 'every FAQ answer is 80 words or fewer.'],
  // Structure
  'dates': ['Structure', 'datePublished and dateModified are real YYYY-MM-DD dates and dateModified >= datePublished.'],
  'unit': ['Structure', 'unitTotal matches the unit in units.ts; lessonNumber is 1 to unitTotal and not used by another lesson of the unit.'],
  'sections': ['Structure', '3 to 10 sections; section and h3 ids are kebab-case and unique in the lesson.'],
  'blocks': ['Structure', 'no empty text, lists have items, every table row has as many cells as its head.'],
  'facts-hook': ['Structure', 'exactly 4 facts and 4 wins, none empty; a hook puzzle; a grade band; readMinutes 2 to 15.'],
  'quiz-shape': ['Structure', 'exactly 3 quiz questions, each with 3 or 4 different options, exactly one correct, and an explanation; exactly one quiz block.'],
  'activity': ['Structure', 'tryCircuit presets are app scenes with valid settings; told scenes have their beats, task scenes have none.'],
  'activity-required': ['Structure', 'at least one live activity, unless the queue says the topic\'s widget is not built yet.'],
  'faq-unique': ['Structure', 'no FAQ question repeats another lesson\'s FAQ word for word.'],
  'registered': ['Structure', 'every lesson file in src/content/guides is listed in index.ts, and every listed lesson has its own file.'],
} as const satisfies Record<string, readonly [string, string]>;

export type RuleId = keyof typeof RULES;
export type Problem = { file: string; rule: RuleId; message: string };

/** The StemGrid people who may sign or review a lesson. Add a person here only when the owner names them. */
export const KNOWN_PEOPLE = ['Nikhil Srinath S'];

export const BANNED_PHRASES: [string, RegExp][] = [
  ["in today's world", /\bin today['’]s (?:fast-paced )?world\b/i],
  ['delve', /\bdelv(?:e|es|ed|ing)\b/i],
  ['in conclusion', /\bin conclusion\b/i],
  ['it is important to note', /\bit is important to note\b/i],
  ['unlock the power', /\bunlock(?:s|ed|ing)? the (?:power|potential)\b/i],
  ['game-changer', /\bgame[\s-]?chang(?:er|ers|ing)\b/i],
  ['cutting-edge', /\bcutting[\s-]edge\b/i],
  ['seamless', /\bseamless(?:ly)?\b/i],
  ['robust solution', /\brobust solutions?\b/i],
  ['revolutionary', /\brevolutionar(?:y|ise|ize)\b/i],
];

export const BANNED_CLAIMS: [string, RegExp][] = [
  ['ad-free', /\bad[\s-]?free\b/i],
  ['no ads', /\bno (?:ads|adverts|advertisements)\b/i],
  ['award-winning', /\baward[\s-]winning\b/i],
  ['in partnership with', /\b(?:in partnership with|partnered with|official partner)\b/i],
  ['number one', /\b(?:#1|number one|no\. 1)\b(?! (?:resistor|led|wire|leg|band|digit|pin))/i],
];

const STOPWORDS = new Set(
  'a an the is are was were be what how why when where which who whom does do did to of for in on at by and or with your you can i it its vs my me our we this that from into about'.split(' '),
);
export const norm = (s: string) =>
  s.toLowerCase().replace(/[‘’]/g, "'").replace(/\*\*|\[|\]\([^)]*\)/g, ' ').replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();
export const words = (s: string) => s.match(/[\p{L}\p{N}][\p{L}\p{N}'’.]*/gu)?.map((w) => w.replace(/\.+$/, '')) ?? [];
export const stem = (w: string) => (w.length > 4 ? w.replace(/(es|s)$/, '') : w);
/** The words of a keyword that carry meaning: "what is a resistor" gives ["resistor"]. */
export const mainWords = (k: string) => norm(k).split(' ').filter((w) => w && !STOPWORDS.has(w));
const hasAllWords = (text: string, keyword: string) => {
  const have = new Set(norm(text).split(/[\s-]+/).map(stem));
  return mainWords(keyword).every((w) => have.has(stem(w)));
};
const sentences = (s: string) => s.trim().split(/(?<=[.!?])\s+(?=[A-Z0-9"(*])/).filter(Boolean);
const DEFINING_VERB = /\b(is|are|was|were|means|mean|refers to|describes|is called|are called|measures|stands for)\b/i;
const GENERIC_ALT = /^(image|img|picture|pic|photo|icon|diagram|graphic|figure|screenshot|logo|alt|chart|illustration)(\s*\d+)?$/i;
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`)) && new Date(`${s}T00:00:00Z`).toISOString().startsWith(s);

/** A told scene (its SCENES description says it is told in beats). */
export const isTold = (id: SceneId) => /\bTold\b/.test(SCENES[id].about);

/** Which lessons the queue says have no built activity yet (docs/guides/queue.json `activity` starting "needs:" or "none"). */
export type QueueInfo = Map<string, { activity?: string }>;

export type GateInput = {
  /** Every lesson, with the file it came from (relative path) and that file's raw text. */
  lessons: { guide: Guide; file: string; raw: string }[];
  /** Lesson files in the folder that index.ts does not list. */
  unregistered?: string[];
  /** Files under public/, as served paths (/guides/assets/x.jpg). */
  publicFiles: Set<string>;
  queue?: QueueInfo;
};

const SITE_PAGES = new Set(['/', '/guides', '/start', '/privacy', '/terms']);

/** Every text of a lesson that a reader sees, with where it is, for the style rules. */
function texts(g: Guide): { where: string; text: string }[] {
  const out: { where: string; text: string }[] = [];
  const add = (where: string, text?: string) => text !== undefined && out.push({ where, text });
  add('title', g.title); add('description', g.description); add('h1', g.h1); add('answer', g.answer); add('blurb', g.blurb);
  add('navLabel', g.navLabel); add('label', g.label); add('gradeBand', g.gradeBand); add('ncertRef', g.ncertRef);
  g.facts.forEach((f, i) => { add(`facts[${i}].label`, f.label); add(`facts[${i}].value`, f.value); });
  add('hook.puzzle', g.hook.puzzle);
  g.hook.wins.forEach((w, i) => add(`hook.wins[${i}]`, w));
  g.quiz.forEach((q, i) => { add(`quiz[${i}].question`, q.question); add(`quiz[${i}].explain`, q.explain); q.options.forEach((o, j) => add(`quiz[${i}].options[${j}]`, o.text)); });
  g.sections.forEach((s) => {
    add(`section ${s.id} title`, s.title); add(`section ${s.id} intro`, s.intro); add(`section ${s.id} bigIdea`, s.bigIdea); add(`section ${s.id} stop`, s.stop);
    s.blocks.forEach((b, i) => blockTexts(b).forEach((t) => add(`section ${s.id} block ${i + 1} (${b.type})`, t)));
  });
  g.faqs.forEach((f, i) => { add(`faqs[${i}].q`, f.q); add(`faqs[${i}].a`, f.a); });
  g.sources.forEach((s, i) => add(`sources[${i}].name`, s.name));
  add('image.alt', g.image.alt);
  return out;
}

function checkProps(id: SceneId, config: Record<string, unknown> | undefined): string[] {
  if (!config) return [];
  const spec = SCENES[id].props as Readonly<Record<string, PropSpec>>;
  const bad: string[] = [];
  for (const [k, v] of Object.entries(config)) {
    const s = spec[k];
    if (!s) bad.push(`"${k}" is not a setting of ${id} (it has: ${Object.keys(spec).join(', ') || 'none'})`);
    else if (s.type === 'bool' && typeof v !== 'boolean') bad.push(`"${k}" must be true or false`);
    else if (s.type === 'int' && !(Number.isInteger(v) && (v as number) >= s.min && (v as number) <= s.max)) bad.push(`"${k}" must be a whole number from ${s.min} to ${s.max}`);
    else if (s.type === 'enum' && !s.options.includes(v as string)) bad.push(`"${k}" must be one of ${s.options.join(', ')}`);
    else if (s.type === 'pattern' && !(typeof v === 'string' && new RegExp(s.pattern).test(v))) bad.push(`"${k}" doesn't look like "${s.example}"`);
  }
  return bad;
}

export function validate(input: GateInput): Problem[] {
  const problems: Problem[] = [];
  const bySlug = new Map(input.lessons.map((l) => [l.guide.slug, l.guide]));
  for (const f of input.unregistered ?? [])
    problems.push({ file: f, rule: 'registered', message: 'this lesson file is not listed in src/content/guides/index.ts (add it to `all`)' });

  // primary keyword, unit position and FAQ question -> lessons that use them
  const byKeyword = new Map<string, string[]>();
  const byPosition = new Map<string, string[]>();
  const byQuestion = new Map<string, string[]>();
  for (const { guide: g } of input.lessons) {
    const k = norm(g.keywords[0] ?? '');
    byKeyword.set(k, [...(byKeyword.get(k) ?? []), g.slug]);
    const pos = `${g.unit}#${g.lessonNumber}`;
    byPosition.set(pos, [...(byPosition.get(pos) ?? []), g.slug]);
    for (const f of g.faqs) byQuestion.set(norm(f.q), [...(byQuestion.get(norm(f.q)) ?? []), g.slug]);
  }

  for (const { guide: g, file, raw } of input.lessons) {
    const add = (rule: RuleId, message: string) => problems.push({ file, rule, message });
    const keyword = g.keywords[0] ?? '';

    // ---- registration and slug
    const base = file.split('/').pop()!.replace(/\.ts$/, '');
    if (!KEBAB.test(g.slug)) add('slug-format', `slug "${g.slug}" is not kebab-case`);
    else if (g.slug !== base) add('slug-format', `slug "${g.slug}" does not match the file name "${base}.ts"`);
    const missing = mainWords(keyword).filter((w) => !g.slug.split('-').map(stem).includes(stem(w)));
    if (keyword && missing.length) add('slug-keyword', `slug "${g.slug}" is missing keyword word(s): ${missing.join(', ')}`);

    // ---- style, over the raw file and every text
    raw.split('\n').forEach((line, i) => {
      if (line.includes('—')) add('no-em-dash', `line ${i + 1}: em dash; rewrite with a comma, colon, full stop or "to"`);
      if (line.includes('–')) add('no-en-dash', `line ${i + 1}: en dash; rewrite with a comma, colon, full stop or "to"`);
    });
    for (const { where, text } of texts(g)) {
      if (!text.trim()) add('blocks', `${where} is empty`);
      if (/(?<=[\p{L}\p{N}.,;:!?)'"’])[ \t]+-[ \t]+(?=[\p{L}\p{N}('"‘])/u.test(text)) add('no-spaced-hyphen', `${where}: " - " used as a dash; rewrite the sentence`);
      for (const [phrase, re] of BANNED_PHRASES) if (re.test(text)) add('banned-phrase', `${where}: banned filler "${phrase}"`);
      for (const [phrase, re] of BANNED_CLAIMS) if (re.test(text)) add('banned-claim', `${where}: "${phrase}" is not a claim StemGrid makes`);
    }

    // ---- truth: people
    for (const [who, p] of [['author', g.author], ['reviewer', g.reviewer]] as const) {
      if (!p) continue;
      if (!KNOWN_PEOPLE.includes(p.name)) add('author-known', `${who} "${p.name}" is not in KNOWN_PEOPLE (scripts/guides/rules.ts); ask the owner before adding anyone`);
      if (!/^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/in\/[\w-]+\/?$/.test(p.linkedin)) add('author-known', `${who}.linkedin "${p.linkedin}" is not an https LinkedIn profile address`);
      if (!p.role.trim()) add('author-known', `${who}.role is empty`);
    }

    // ---- SEO: title, description, h1, keywords, labels
    if (g.title.length > 60) add('title-length', `title is ${g.title.length} characters; keep it to 60`);
    if (keyword && !hasAllWords(g.title, keyword)) add('title-keyword', `title does not contain the primary keyword "${keyword}"`);
    const dl = g.description.trim().length;
    if (dl < 140 || dl > 160) add('description-length', `description is ${dl} characters; it must be 140 to 160`);
    if (keyword && !hasAllWords(g.description, keyword)) add('description-keyword', `description does not contain the primary keyword "${keyword}"`);
    if (keyword && !hasAllWords(g.h1, keyword)) add('h1-keyword', `h1 "${g.h1}" does not contain the primary keyword "${keyword}"`);
    const kw = g.keywords.map(norm);
    if (kw.length < 4 || kw.length > 8) add('keywords-count', `${kw.length} keywords; use 4 to 8`);
    if (new Set(kw).size !== kw.length) add('keywords-count', 'a keyword is listed twice');
    const others = (byKeyword.get(norm(keyword)) ?? []).filter((s) => s !== g.slug);
    if (others.length) add('keyword-unique', `primary keyword "${keyword}" is also the primary keyword of ${others.join(', ')}`);
    const nl = words(g.navLabel).length;
    if (nl < 2 || nl > 5) add('nav-label', `navLabel is ${nl} word(s); use 2 to 5`);
    if (g.blurb.length >= 120) add('nav-label', `blurb is ${g.blurb.length} characters; keep it under 120`);
    if (sentences(g.blurb).length !== 1) add('nav-label', 'blurb must be one sentence');

    // ---- SEO: links
    const ids = new Set(g.sections.flatMap((s) => [s.id, ...s.blocks.flatMap((b) => (b.type === 'h3' && b.id ? [b.id] : []))]));
    const linked = new Set<string>();
    for (const href of guideLinks(g)) {
      if (/^https:\/\//.test(href)) continue;
      if (/^http:\/\//.test(href)) { add('link-broken', `${href}: use https`); continue; }
      const [p, hash] = href.split('#');
      if (p === '' && hash) { if (!ids.has(hash)) add('link-broken', `${href}: no section or h3 with id "${hash}" in this lesson`); continue; }
      if (SITE_PAGES.has(p.replace(/\/$/, '') || '/')) continue;
      const m = /^\/guides\/([a-z0-9-]+)\/?$/.exec(p);
      const target = m && bySlug.get(m[1]);
      if (!target) { add('link-broken', `${href}: not a page on the site`); continue; }
      if (hash && !new Set(target.sections.flatMap((s) => [s.id, ...s.blocks.flatMap((b) => (b.type === 'h3' && b.id ? [b.id] : []))])).has(hash))
        add('link-broken', `${href}: lesson "${target.slug}" has no section "${hash}"`);
      if (target.slug !== g.slug) linked.add(target.slug);
    }
    const need = Math.min(2, input.lessons.length - 1);
    if (linked.size < need) add('internal-links-count', `${linked.size} inline link(s) to other lessons; at least ${need} needed`);
    for (const s of g.relatedGuides ?? []) {
      if (s === g.slug) add('related-unknown', 'relatedGuides lists the lesson itself');
      else if (!bySlug.has(s)) add('related-unknown', `relatedGuides "${s}" is not a lesson`);
    }

    // ---- SEO: sources and image
    const urls = g.sources.map((s) => s.url);
    if (urls.length < 2) add('sources', `${urls.length} source(s); at least 2 needed`);
    for (const u of urls) if (!/^https:\/\/[^\s/]+\.[^\s]+$/.test(u)) add('sources', `source "${u}" is not an https address`);
    if (new Set(urls).size !== urls.length) add('sources', 'a source is listed twice');
    const ownCard = g.image.src === `/guides/${g.slug}/opengraph-image/card`;
    if (!ownCard && !input.publicFiles.has(g.image.src)) add('image', `image.src "${g.image.src}" is not a file in public/ or this lesson's share card (/guides/${g.slug}/opengraph-image/card)`);
    if (g.image.width < 1200 || g.image.height < 630) add('image', `image is ${g.image.width} x ${g.image.height}; at least 1200 x 630`);
    const alt = g.image.alt.trim();
    if (GENERIC_ALT.test(alt) || words(alt).length < 4) add('image', `image.alt "${alt}" does not describe the picture`);

    // ---- AEO and GEO
    const aw = words(g.answer).length;
    const as = sentences(g.answer).length;
    if (aw > 60 || as < 2 || as > 4) add('answer-length', `answer is ${as} sentence(s) and ${aw} words; it must be 2 to 4 sentences and 60 words or fewer`);
    const first = sentences(g.answer)[0] ?? '';
    const topic = norm(keyword).replace(/^(?:what|who|why|how|when|where|which)(?: is| are| does| do| to| can| was| were)?(?: an| a| the)? /, '');
    if (!hasAllWords(first, topic) || !DEFINING_VERB.test(first)) add('answer-definition', `the answer's first sentence must name "${topic}" and say what it is`);
    if (g.faqs.length < 4 || g.faqs.length > 6) add('faq-count', `${g.faqs.length} FAQs; there must be 4 to 6`);
    if (new Set(g.faqs.map((f) => norm(f.q))).size !== g.faqs.length) add('faq-count', 'an FAQ question is asked twice');
    g.faqs.forEach((f, i) => { const n = words(f.a).length; if (n > 80) add('faq-answer-length', `FAQ ${i + 1} answer is ${n} words; keep it to 80`); });
    for (const f of g.faqs) {
      const dup = (byQuestion.get(norm(f.q)) ?? []).filter((s) => s !== g.slug);
      if (dup.length) add('faq-unique', `FAQ "${f.q}" is also in ${dup.join(', ')}`);
    }

    // ---- structure: dates, unit, facts
    if (!isDate(g.datePublished)) add('dates', `datePublished "${g.datePublished}" is not a YYYY-MM-DD date`);
    if (!isDate(g.dateModified)) add('dates', `dateModified "${g.dateModified}" is not a YYYY-MM-DD date`);
    if (isDate(g.datePublished) && isDate(g.dateModified) && g.dateModified < g.datePublished) add('dates', `dateModified ${g.dateModified} is before datePublished ${g.datePublished}`);
    const unit = units.find((u) => u.id === g.unit);
    if (!unit) add('unit', `unit "${g.unit}" is not in units.ts`);
    else {
      if (g.unitTotal !== unit.lessons) add('unit', `unitTotal is ${g.unitTotal} but ${unit.name} has ${unit.lessons} lessons in units.ts`);
      if (!Number.isInteger(g.lessonNumber) || g.lessonNumber < 1 || g.lessonNumber > unit.lessons) add('unit', `lessonNumber ${g.lessonNumber} is not 1 to ${unit.lessons}`);
      const same = (byPosition.get(`${g.unit}#${g.lessonNumber}`) ?? []).filter((s) => s !== g.slug);
      if (same.length) add('unit', `lesson ${g.lessonNumber} of ${unit.name} is also ${same.join(', ')}`);
    }
    if (g.facts.length !== 4) add('facts-hook', `${g.facts.length} facts; exactly 4 needed`);
    if (g.hook.wins.length !== 4) add('facts-hook', `${g.hook.wins.length} wins; exactly 4 needed`);
    if (!Number.isInteger(g.readMinutes) || g.readMinutes < 2 || g.readMinutes > 15) add('facts-hook', `readMinutes ${g.readMinutes} is not 2 to 15`);

    // ---- structure: sections and blocks
    if (g.sections.length < 3 || g.sections.length > 10) add('sections', `${g.sections.length} sections; use 3 to 10`);
    const seen = new Set<string>();
    for (const id of g.sections.flatMap((s) => [s.id, ...s.blocks.flatMap((b) => (b.type === 'h3' && b.id ? [b.id] : []))])) {
      if (!KEBAB.test(id)) add('sections', `id "${id}" is not kebab-case`);
      if (['faq', 'sources', 'hero', 'more-guides', 'toc', 'prog'].includes(id)) add('sections', `id "${id}" is used by the page itself`);
      if (seen.has(id)) add('sections', `id "${id}" is used twice`);
      seen.add(id);
    }
    const blocks: GuideBlock[] = g.sections.flatMap((s) => s.blocks);
    for (const b of blocks) {
      if (b.type === 'list' && !b.items.length) add('blocks', 'a list has no items');
      if (b.type === 'table') {
        if (!b.head.length || !b.rows.length) add('blocks', 'a table has no head or no rows');
        b.rows.forEach((r, i) => { if (r.length !== b.head.length) add('blocks', `table "${b.head.join(' | ')}" row ${i + 1} has ${r.length} cells; the head has ${b.head.length}`); });
      }
      if (b.type === 'unitPath' && !b.steps.length) add('blocks', 'unitPath has no steps');
    }

    // ---- structure: quiz
    if (g.quiz.length !== 3) add('quiz-shape', `${g.quiz.length} quiz questions; exactly 3 needed`);
    g.quiz.forEach((q, i) => {
      const n = q.options.length;
      if (n < 3 || n > 4) add('quiz-shape', `quiz question ${i + 1} has ${n} options; use 3 or 4`);
      const right = q.options.filter((o) => o.correct).length;
      if (right !== 1) add('quiz-shape', `quiz question ${i + 1} has ${right} correct options; exactly 1 needed`);
      if (new Set(q.options.map((o) => norm(o.text))).size !== n) add('quiz-shape', `quiz question ${i + 1} repeats an option`);
    });
    const quizBlocks = blocks.filter((b) => b.type === 'quiz').length;
    if (quizBlocks !== 1) add('quiz-shape', `${quizBlocks} quiz blocks; place exactly one { type: 'quiz' }`);

    // ---- structure: activities
    let activities = 0;
    for (const b of blocks) {
      if (b.type === 'colourCode') {
        activities++;
        if (b.mode === 'read' && !b.beats?.length) add('activity', 'colourCode "read" needs beats (one line per stripe)');
        if (b.mode === 'build' && b.beats?.length) add('activity', 'colourCode "build" is played, not told: remove its beats');
      }
      if (b.type !== 'tryCircuit') continue;
      activities++;
      if (!(b.preset in SCENES)) { add('activity', `tryCircuit preset "${b.preset}" is not an app scene (SCENES in packages/course/src/schema.ts)`); continue; }
      for (const m of checkProps(b.preset, b.config as Record<string, unknown> | undefined)) add('activity', `tryCircuit ${b.preset}: ${m}`);
      if (isTold(b.preset) && !b.beats?.length) add('activity', `tryCircuit ${b.preset} is told in beats: give one line per beat in "beats"`);
      if (!isTold(b.preset) && b.beats?.length) add('activity', `tryCircuit ${b.preset} is a task the reader plays: remove its beats`);
      if (words(b.text).length < 15) add('activity', `tryCircuit ${b.preset}: "text" must say in words what the activity shows (15 words or more)`);
    }
    const q = input.queue?.get(g.slug)?.activity;
    const notBuilt = !!q && (q.startsWith('needs:') || q === 'none');
    if (!activities && !notBuilt) add('activity-required', 'no tryCircuit or colourCode block; this topic has a built activity, so use it');
  }

  for (const { guide: g } of input.lessons)
    if ([...input.lessons].filter((l) => l.guide.slug === g.slug).length > 1)
      problems.push({ file: `src/content/guides/${g.slug}.ts`, rule: 'registered', message: `slug "${g.slug}" is used by more than one lesson` });

  return problems;
}
