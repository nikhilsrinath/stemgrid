/* The quality gate for /guides lessons. Every rule has an id, a group and a one-line description; validate() returns
   one problem per thing to fix, each tagged with its rule id, so the tests can prove each rule really fires. */
import fs from 'node:fs';
import path from 'node:path';
import { lessonSchema } from '../../src/lib/learn-schema.ts';
import {
  type ParsedLesson,
  attr,
  bodyWords,
  containsPhrase,
  lessonFiles,
  lineAt,
  mainWords,
  norm,
  readLesson,
  slugOf,
  stem,
  words,
} from './lesson.ts';

export const RULES = {
  // Style
  'no-em-dash': ['Style', 'No em dash (U+2014) anywhere: front matter, body, alt text, code and code comments.'],
  'no-en-dash': ['Style', 'No en dash (U+2013) anywhere: front matter, body, alt text, code and code comments.'],
  'no-spaced-hyphen': ['Style', 'No " - " used as a dash between words in prose or front matter text.'],
  'banned-phrase': [
    'Style',
    'None of: "in today\'s world", "delve", "in conclusion", "it is important to note", "unlock the power", "game-changer".',
  ],
  // SEO
  'title-length': ['SEO', 'title is 60 characters or fewer.'],
  'title-keyword': ['SEO', 'title contains primaryKeyword.'],
  'description-length': ['SEO', 'description is 140 to 160 characters.'],
  'description-keyword': ['SEO', 'description contains primaryKeyword.'],
  'slug-format': ['SEO', 'slug is kebab-case and matches the file name (<slug>.mdx).'],
  'slug-keyword': ['SEO', 'slug contains every main word of primaryKeyword (question words and stopwords ignored).'],
  'h1-keyword': ['SEO', 'exactly one H1, and it contains primaryKeyword.'],
  'intro-keyword': ['SEO', 'primaryKeyword appears in the first 100 words of the body (headings not counted).'],
  'keyword-unique': ['SEO', 'no other lesson uses the same primaryKeyword (keyword cannibalisation).'],
  'internal-links-count': ['SEO', 'at least 3 links to other /guides lessons.'],
  'internal-link-broken': ['SEO', 'every /guides link points to a page that exists.'],
  'sources-count': ['SEO', 'at least 2 sources with https URLs.'],
  'image-alt': [
    'SEO',
    'every image (markdown, <img>, any tag with src, front matter image) has meaningful alt text, and every <svg> has a meaningful <title>, title or aria-label.',
  ],
  // AEO and GEO
  'quick-answer-length': ['AEO/GEO', 'quickAnswer is 60 words or fewer.'],
  'quick-answer-definition': ['AEO/GEO', 'the first sentence of quickAnswer defines the topic: it names primaryKeyword and says what it is.'],
  'faq-count': ['AEO/GEO', '4 to 6 FAQ items.'],
  'faq-answer-length': ['AEO/GEO', 'every FAQ answer is 80 words or fewer.'],
  'question-h2': ['AEO/GEO', 'at least 2 H2 headings phrased as questions people search (question word first, "?" last).'],
  'body-length': ['AEO/GEO', 'body is 1,200 to 2,500 words.'],
  // Structure
  'front-matter-schema': ['Structure', 'front matter parses and passes the zod schema in src/lib/learn-schema.ts.'],
  'quiz-shape': ['Structure', 'quiz has exactly 3 questions, each with exactly one option marked correct.'],
  'unknown-component': ['Structure', 'every MDX component used is listed in components/learn/README.md.'],
  'missing-component': ['Structure', 'Hook, QuickAnswer, AppPreview, Quiz, FAQ and UnitPath are all used.'],
  'missing-interactive': ['Structure', 'at least one interactive component (TryCircuit, ColourCode or another listed interactive) is used.'],
} as const satisfies Record<string, readonly [string, string]>;

export type RuleId = keyof typeof RULES;
export type Problem = { file: string; rule: RuleId; message: string; line?: number };

export const BANNED_PHRASES: [string, RegExp][] = [
  ["in today's world", /\bin today['’]s world\b/gi],
  ['delve', /\bdelv(?:e|es|ed|ing)\b/gi],
  ['in conclusion', /\bin conclusion\b/gi],
  ['it is important to note', /\bit is important to note\b/gi],
  ['unlock the power', /\bunlock(?:s|ed|ing)? the power\b/gi],
  ['game-changer', /\bgame[\s-]?changers?\b/gi],
];

const QUESTION_START = /^(what|how|why|when|where|which|who|whose|can|could|do|does|did|is|are|was|were|should|will|would)\b/i;
const DEFINING_VERB = /\b(is|are|was|were|means|mean|refers to|refer to|describes|describe|is called|are called|measures|stands for)\b/i;
const GENERIC_ALT = /^(image|img|picture|pic|photo|icon|diagram|graphic|figure|screenshot|logo|svg|alt|chart|illustration)(\s*\d+)?$/i;

export type Components = { all: Set<string>; required: string[]; interactive: string[] };

/** The allowed components, from the table in components/learn/README.md. */
export function readComponents(readmePath: string): Components {
  if (!fs.existsSync(readmePath)) throw new Error(`components list not found: ${readmePath}`);
  const all = new Set<string>();
  const required: string[] = [];
  const interactive: string[] = [];
  for (const m of fs.readFileSync(readmePath, 'utf8').matchAll(/^\|\s*`([A-Z]\w*)`\s*\|\s*(\w+)\s*\|/gm)) {
    all.add(m[1]);
    if (m[2].toLowerCase() === 'required') required.push(m[1]);
    if (m[2].toLowerCase() === 'interactive') interactive.push(m[1]);
  }
  if (!all.size) throw new Error(`no components found in the table in ${readmePath}`);
  return { all, required, interactive };
}

function meaningful(alt: string | undefined): boolean {
  if (alt === undefined) return false;
  const t = alt.trim();
  if (!t || GENERIC_ALT.test(t) || /\.(png|jpe?g|gif|webp|avif|svg)$/i.test(t)) return false;
  return words(t).length >= 2 && t.replace(/[^\p{L}]/gu, '').length >= 5;
}

const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const arr = (v: unknown) => (Array.isArray(v) ? (v as unknown[]) : undefined);
const rec = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : undefined);

export type GateOptions = {
  contentDir: string;
  componentsReadme: string;
  publicGuidesDir: string;
  /** Check only these files (absolute paths). The rest of contentDir still counts for links and keyword reuse. */
  only?: string[];
};

export function validate(opts: GateOptions): Problem[] {
  const components = readComponents(opts.componentsReadme);
  const allFiles = lessonFiles(opts.contentDir);
  const lessons = new Map(allFiles.map((f) => [path.resolve(f), readLesson(f)]));
  for (const f of opts.only ?? []) if (!lessons.has(path.resolve(f))) lessons.set(path.resolve(f), readLesson(f));

  const legacy = fs.existsSync(opts.publicGuidesDir)
    ? fs
        .readdirSync(opts.publicGuidesDir)
        .filter((f) => f.endsWith('.html') && f !== 'index.html')
        .map((f) => f.slice(0, -5))
    : [];
  const pages = new Set([...[...lessons.keys()].map(slugOf), ...legacy]);

  // primaryKeyword -> files that use it
  const byKeyword = new Map<string, string[]>();
  for (const [file, l] of lessons) {
    const k = str(l.data.primaryKeyword);
    if (k) byKeyword.set(norm(k), [...(byKeyword.get(norm(k)) ?? []), file]);
  }

  const targets = opts.only ? opts.only.map((f) => path.resolve(f)) : [...lessons.keys()];
  const problems: Problem[] = [];
  for (const file of targets) {
    const l = lessons.get(file)!;
    problems.push(...checkLesson(l, { components, pages, byKeyword, appDir: path.dirname(path.dirname(opts.contentDir)) }));
  }
  return problems;
}

type Ctx = { components: Components; pages: Set<string>; byKeyword: Map<string, string[]>; appDir: string };

export function checkLesson(l: ParsedLesson, ctx: Ctx): Problem[] {
  const file = path.relative(ctx.appDir, l.file);
  const out: Problem[] = [];
  const add = (rule: RuleId, message: string, index?: number) =>
    out.push({ file, rule, message, line: index === undefined ? undefined : lineAt(l.raw, index) });

  const d = l.data;
  const keyword = str(d.primaryKeyword) ?? '';
  const slug = slugOf(l.file);

  // ---- Structure: schema
  if (l.frontMatterError) add('front-matter-schema', l.frontMatterError, 0);
  else {
    const res = lessonSchema.safeParse(d);
    if (!res.success)
      for (const issue of res.error.issues)
        add('front-matter-schema', `${issue.path.join('.') || '(root)'}: ${issue.message}`);
  }

  // ---- Style: dashes and filler, over the whole raw file
  for (const [rule, ch, name] of [
    ['no-em-dash', '\u2014', 'em dash'],
    ['no-en-dash', '\u2013', 'en dash'],
  ] as const) {
    let i = l.raw.indexOf(ch);
    const seen = new Set<number>();
    while (i !== -1) {
      const line = lineAt(l.raw, i);
      if (!seen.has(line)) {
        seen.add(line);
        add(rule, `${name} found; rewrite the sentence with a comma, colon, full stop or "to"`, i);
      }
      i = l.raw.indexOf(ch, i + 1);
    }
  }
  const spaced = /(?<=[\p{L}\p{N}.,;:!?)'"’])[ \t]+-[ \t]+(?=[\p{L}\p{N}('"‘])/gu;
  const fmText = l.raw.slice(0, l.bodyStart).replace(/^\s*-\s/gm, (m) => m.replace(/\S/g, ' '));
  for (const text of [fmText, l.prose])
    for (const m of text.matchAll(spaced)) add('no-spaced-hyphen', '" - " used as a dash; rewrite the sentence', m.index);
  for (const [phrase, re] of BANNED_PHRASES)
    for (const m of l.raw.matchAll(re)) add('banned-phrase', `banned filler phrase "${phrase}"`, m.index);

  // ---- SEO: title, description, slug
  const title = str(d.title);
  if (title !== undefined) {
    if (title.length > 60) add('title-length', `title is ${title.length} characters; keep it to 60`);
    if (keyword && !containsPhrase(title, keyword)) add('title-keyword', `title does not contain primaryKeyword "${keyword}"`);
  }
  const description = str(d.description);
  if (description !== undefined) {
    const n = description.trim().length;
    if (n < 140 || n > 160) add('description-length', `description is ${n} characters; it must be 140 to 160`);
    if (keyword && !containsPhrase(description, keyword))
      add('description-keyword', `description does not contain primaryKeyword "${keyword}"`);
  }
  const fmSlug = str(d.slug);
  if (fmSlug !== undefined) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fmSlug)) add('slug-format', `slug "${fmSlug}" is not kebab-case`);
    else if (fmSlug !== slug) add('slug-format', `slug "${fmSlug}" does not match the file name "${slug}"`);
    if (keyword) {
      const parts = fmSlug.toLowerCase().split('-').map(stem);
      const missing = mainWords(keyword).filter((w) => !parts.includes(stem(w)));
      if (missing.length) add('slug-keyword', `slug "${fmSlug}" is missing keyword word(s): ${missing.join(', ')}`);
    }
  }

  // ---- SEO: H1 and intro
  const h1s = l.headings.filter((h) => h.depth === 1);
  if (h1s.length !== 1) add('h1-keyword', `found ${h1s.length} H1 headings; there must be exactly one`);
  if (h1s[0] && keyword && !containsPhrase(h1s[0].text, keyword))
    out.push({ file, rule: 'h1-keyword', message: `H1 "${h1s[0].text}" does not contain primaryKeyword "${keyword}"`, line: h1s[0].line });
  if (keyword && !containsPhrase(bodyWords(l, { headings: false }).slice(0, 100).join(' '), keyword))
    add('intro-keyword', `primaryKeyword "${keyword}" is not in the first 100 words of the body`);

  // ---- SEO: cannibalisation
  if (keyword) {
    const others = (ctx.byKeyword.get(norm(keyword)) ?? []).filter((f) => f !== l.file).map((f) => path.basename(f));
    if (others.length) add('keyword-unique', `primaryKeyword "${keyword}" is also used by ${others.join(', ')}`);
  }

  // ---- SEO: internal links
  const hrefs: { href: string; index: number }[] = [];
  for (const m of l.body.matchAll(/(?<!!)\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) hrefs.push({ href: m[1], index: m.index });
  for (const t of l.tags) {
    const h = attr(t.attrs, 'href');
    if (h) hrefs.push({ href: h, index: t.index });
  }
  const linked = new Set<string>();
  for (const { href, index } of hrefs) {
    const m = /^(?:https?:\/\/(?:www\.)?stemgrid\.in)?(\/guides(?:\/[^?#]*)?)(?:[?#].*)?$/.exec(href);
    if (!m) continue;
    const p = m[1].replace(/\/+$/, '');
    // /guides itself and files under it (/guides/assets/x.png) are not lesson links
    if (p === '/guides' || p.startsWith('/guides/assets/') || /\.[a-z0-9]+$/i.test(p)) continue;
    const target = p.slice('/guides/'.length);
    if (target.includes('/') || !ctx.pages.has(target)) add('internal-link-broken', `link to ${href} goes to a page that does not exist`, index);
    else if (target !== slug) linked.add(target);
  }
  if (linked.size < 3) add('internal-links-count', `${linked.size} link(s) to other /guides lessons; at least 3 needed`);

  // ---- SEO: sources
  const sources = arr(d.sources) ?? [];
  const https = new Set(sources.map((s) => str(rec(s)?.url)).filter((u): u is string => !!u && /^https:\/\/[^\s/]+\.[^\s]+/.test(u)));
  if (https.size < 2) add('sources-count', `${https.size} source(s) with an https URL; at least 2 needed`);

  // ---- SEO: images and SVGs
  for (const m of l.body.matchAll(/!\[([^\]]*)\]\(/g))
    if (!meaningful(m[1])) add('image-alt', `image alt text "${m[1]}" is missing or not meaningful`, m.index);
  for (const t of l.tags) {
    if (t.name.toLowerCase() === 'svg' || !/(?:^|\s)src\s*=/.test(t.attrs)) continue;
    const alt = attr(t.attrs, 'alt');
    if (!meaningful(alt)) add('image-alt', `<${t.name}> alt "${alt ?? ''}" is missing or not meaningful`, t.index);
  }
  for (const m of l.body.matchAll(/<svg\b([^>]*?)(?:\/>|>([\s\S]*?)<\/svg>)/g)) {
    const label = attr(m[1], 'aria-label') ?? attr(m[1], 'title') ?? /<title[^>]*>([\s\S]*?)<\/title>/.exec(m[2] ?? '')?.[1];
    if (!meaningful(label)) add('image-alt', '<svg> has no meaningful <title>, title or aria-label', m.index);
  }
  const image = rec(d.image);
  if (image && !meaningful(str(image.alt))) add('image-alt', `front matter image.alt "${str(image.alt) ?? ''}" is missing or not meaningful`);

  // ---- AEO and GEO: quick answer
  const qa = str(d.quickAnswer);
  if (qa !== undefined) {
    const n = words(qa).length;
    if (n > 60) add('quick-answer-length', `quickAnswer is ${n} words; keep it to 60`);
    const first = qa.trim().split(/(?<=[.!?])\s+/)[0] ?? '';
    const topic = norm(keyword).replace(/^(?:what|who|why|how|when|where|which)(?: is| are| does| do| to| can| was| were)?(?: an| a| the)? /, '');
    const firstWords = norm(first).split(' ').map(stem);
    const missing = mainWords(topic).filter((w) => !firstWords.includes(stem(w)));
    if (!keyword || missing.length || !DEFINING_VERB.test(first))
      add(
        'quick-answer-definition',
        missing.length
          ? `first sentence of quickAnswer does not name the topic (missing: ${missing.join(', ')})`
          : 'first sentence of quickAnswer does not define the topic; say what it is ("A resistor is ...")',
      );
  }

  // ---- AEO and GEO: FAQ, question headings, length
  const faq = arr(d.faq);
  if (faq) {
    if (faq.length < 4 || faq.length > 6) add('faq-count', `${faq.length} FAQ item(s); there must be 4 to 6`);
    faq.forEach((item, i) => {
      const a = str(rec(item)?.a) ?? '';
      const n = words(a).length;
      if (n > 80) add('faq-answer-length', `FAQ ${i + 1} answer is ${n} words; keep it to 80`);
    });
  } else add('faq-count', 'no faq list in the front matter; there must be 4 to 6 items');
  const questions = l.headings.filter((h) => h.depth === 2 && QUESTION_START.test(h.text) && h.text.trim().endsWith('?'));
  if (questions.length < 2) add('question-h2', `${questions.length} H2 heading(s) phrased as a question; at least 2 needed`);
  const total = bodyWords(l, { headings: true }).length;
  if (total < 1200 || total > 2500) add('body-length', `body is ${total} words; it must be 1,200 to 2,500`);

  // ---- Structure: quiz
  const quiz = arr(d.quiz);
  if (!quiz) add('quiz-shape', 'no quiz list in the front matter; it needs exactly 3 questions');
  else {
    if (quiz.length !== 3) add('quiz-shape', `quiz has ${quiz.length} question(s); it needs exactly 3`);
    quiz.forEach((q, i) => {
      const opts = arr(rec(q)?.options) ?? [];
      const correct = opts.filter((o) => rec(o)?.correct === true).length;
      if (correct !== 1) add('quiz-shape', `quiz question ${i + 1} has ${correct} correct option(s); it needs exactly 1`);
      const texts = opts.map((o) => norm(str(rec(o)?.text) ?? ''));
      if (new Set(texts).size !== texts.length) add('quiz-shape', `quiz question ${i + 1} repeats an option`);
    });
  }

  // ---- Structure: components
  const used = new Set(l.components.map((c) => c.name));
  const reported = new Set<string>();
  for (const c of l.components)
    if (!ctx.components.all.has(c.name) && !reported.has(c.name)) {
      reported.add(c.name);
      add('unknown-component', `<${c.name}> is not listed in components/learn/README.md`, c.index);
    }
  for (const c of ctx.components.required) if (!used.has(c)) add('missing-component', `<${c} /> is missing`);
  if (!ctx.components.interactive.some((c) => used.has(c)))
    add('missing-interactive', `no interactive component; use one of ${ctx.components.interactive.join(', ')}`);

  return out;
}
