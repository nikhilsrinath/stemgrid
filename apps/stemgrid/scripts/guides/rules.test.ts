/* Proves each rule of the /guides gate fires: start from the real first lesson (which passes), break one thing,
   and check that rule (and only a problem with that rule id) reports it. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import type { Guide } from '../../src/content/guides/types.ts';
import resistor from '../../src/content/guides/what-is-a-resistor.ts';
import { RULES, validate, type GateInput, type RuleId } from './rules.ts';

const FILE = 'src/content/guides/what-is-a-resistor.ts';
const RAW = fs.readFileSync(path.resolve(import.meta.dirname, '../..', FILE), 'utf8');
const publicFiles = new Set(['/guides/assets/og-what-is-a-resistor.jpg']);

const clone = (): Guide => structuredClone(resistor);
/** A second lesson so the cross-lesson rules (links, keywords, unit positions) have something to compare. */
const other = (): Guide => {
  const g = clone();
  g.slug = 'ohms-law';
  g.keywords = ["ohm's law", 'ohms law formula', 'v = i x r', 'ohms law for kids'];
  g.title = "Ohm's law: the one formula for every circuit";
  g.h1 = "Ohm's law";
  g.description = "Ohm's law says voltage equals current times resistance. Learn V = I × R with Max, try it on a live circuit, and work out any of the three in seconds.";
  g.answer = "Ohm's law is the rule that voltage equals current times resistance. Push, flow and holder-back always balance.";
  g.lessonNumber = 2;
  g.faqs = g.faqs.map((f) => ({ ...f, q: `${f.q} (Ohm)` }));
  return g;
};

function run(edit: (g: Guide, input: GateInput) => void, raw = RAW) {
  const g = clone();
  const input: GateInput = { lessons: [{ guide: g, file: FILE, raw }], publicFiles: new Set(publicFiles), queue: new Map() };
  edit(g, input);
  return validate(input);
}
const fires = (rule: RuleId, edit: (g: Guide, input: GateInput) => void, raw?: string) => {
  const problems = run(edit, raw);
  assert.ok(problems.some((p) => p.rule === rule), `expected [${rule}], got ${JSON.stringify(problems.map((p) => p.rule))}`);
};
const sec = (g: Guide, id: string) => g.sections.find((s) => s.id === id)!;

test('the real lesson passes', () => assert.deepEqual(run(() => {}), []));

test('every rule is tested below', () => {
  const src = fs.readFileSync(import.meta.filename, 'utf8');
  for (const id of Object.keys(RULES)) assert.ok(src.includes(`fires('${id}'`), `no test for ${id}`);
});

test('style', () => {
  fires('no-em-dash', () => {}, `${RAW}\n// a — b`);
  fires('no-en-dash', () => {}, `${RAW}\n// 2–3`);
  fires('no-spaced-hyphen', (g) => (g.answer = `${g.answer} Simple - really.`));
  fires('banned-phrase', (g) => sec(g, 'meet').blocks.push({ type: 'p', text: "Let's delve into it." }));
  fires('banned-claim', (g) => sec(g, 'meet').blocks.push({ type: 'p', text: 'StemGrid is ad-free.' }));
  fires('banned-claim', (g) => (g.faqs[0].a = 'There are no ads, ever.'));
  fires('author-known', (g) => (g.author = { ...g.author, name: 'Somebody Else' }));
  fires('author-known', (g) => (g.author = { ...g.author, linkedin: 'http://example.com/me' }));
});

test('SEO', () => {
  fires('title-length', (g) => (g.title = `${g.title} and much, much more to read`));
  fires('title-keyword', (g) => (g.title = 'Learn the holder-back part with Max'));
  fires('description-length', (g) => (g.description = 'A resistor holds back current.'));
  fires('description-keyword', (g) => (g.description = g.description.replace(/resistor/gi, 'part').padEnd(150, '.')));
  fires('h1-keyword', (g) => (g.h1 = 'What is this part?'));
  fires('slug-format', (g) => (g.slug = 'What_Is'));
  fires('slug-format', (g) => (g.slug = 'resistor-basics'));
  fires('slug-keyword', (g) => (g.keywords[0] = 'what is a capacitor'));
  fires('keywords-count', (g) => (g.keywords = g.keywords.slice(0, 3)));
  fires('keywords-count', (g) => g.keywords.push(g.keywords[1]));
  fires('keyword-unique', (_, input) => input.lessons.push({ guide: { ...other(), keywords: [...resistor.keywords] }, file: 'src/content/guides/ohms-law.ts', raw: '' }));
  fires('nav-label', (g) => (g.navLabel = 'Resistor'));
  fires('nav-label', (g) => (g.blurb = 'One. Two.'));
  fires('internal-links-count', (_, input) => {
    input.lessons.push({ guide: other(), file: 'src/content/guides/ohms-law.ts', raw: '' });
    input.lessons.push({ guide: { ...other(), slug: 'what-is-an-led', keywords: ['what is an led', 'a', 'b', 'c'], lessonNumber: 3 }, file: 'src/content/guides/what-is-an-led.ts', raw: '' });
  });
  fires('link-broken', (g) => sec(g, 'meet').blocks.push({ type: 'p', text: 'See [this](/guides/no-such-lesson).' }));
  fires('link-broken', (g) => sec(g, 'meet').blocks.push({ type: 'p', text: 'See [this](#no-such-section).' }));
  fires('link-broken', (g) => sec(g, 'meet').blocks.push({ type: 'p', text: 'See [this](http://example.com).' }));
  fires('related-unknown', (g) => (g.relatedGuides = ['no-such-lesson']));
  fires('related-unknown', (g) => (g.relatedGuides = [g.slug]));
  fires('sources', (g) => (g.sources = g.sources.slice(0, 1)));
  fires('sources', (g) => (g.sources = [g.sources[0], { name: 'x', url: 'http://insecure.example' }]));
  fires('image', (g) => (g.image = { ...g.image, src: '/guides/assets/missing.jpg' }));
  fires('image', (g) => (g.image = { ...g.image, width: 800 }));
  fires('image', (g) => (g.image = { ...g.image, alt: 'image' }));
  assert.deepEqual(run((g) => (g.image = { ...g.image, src: `/guides/${g.slug}/opengraph-image/card` })), [], 'the share card counts as an image');
});

test('AEO and GEO', () => {
  fires('answer-length', (g) => (g.answer = 'A resistor is a part that holds back current.'));
  fires('answer-length', (g) => (g.answer = `${g.answer} ${'More words here. '.repeat(15)}`));
  fires('answer-definition', (g) => (g.answer = 'Think of a narrow pipe. That is what a resistor does to current.'));
  fires('faq-count', (g) => (g.faqs = g.faqs.slice(0, 3)));
  fires('faq-count', (g) => (g.faqs = [...g.faqs.slice(0, 4), g.faqs[0]]));
  fires('faq-answer-length', (g) => (g.faqs[0].a = 'word '.repeat(81)));
});

test('structure', () => {
  fires('dates', (g) => (g.dateModified = '2026-12-01'));
  fires('dates', (g) => (g.datePublished = '2026-02-30'));
  fires('unit', (g) => (g.unitTotal = 7));
  fires('unit', (g) => (g.lessonNumber = 9));
  fires('unit', (_, input) => input.lessons.push({ guide: { ...other(), lessonNumber: 1 }, file: 'src/content/guides/ohms-law.ts', raw: '' }));
  fires('sections', (g) => (g.sections = g.sections.slice(0, 2)));
  fires('sections', (g) => (g.sections[1] = { ...g.sections[1], id: g.sections[0].id }));
  fires('sections', (g) => (g.sections[0] = { ...g.sections[0], id: 'Meet_Max' }));
  fires('sections', (g) => (g.sections[0] = { ...g.sections[0], id: 'faq' }));
  fires('blocks', (g) => sec(g, 'meet').blocks.push({ type: 'table', head: ['a', 'b'], rows: [['1', '2'], ['3']] }));
  fires('blocks', (g) => sec(g, 'meet').blocks.push({ type: 'list', items: [] }));
  fires('blocks', (g) => sec(g, 'meet').blocks.push({ type: 'p', text: '  ' }));
  fires('facts-hook', (g) => (g.facts = g.facts.slice(0, 3) as unknown as Guide['facts']));
  fires('facts-hook', (g) => (g.hook = { ...g.hook, wins: g.hook.wins.slice(0, 2) as unknown as Guide['hook']['wins'] }));
  fires('facts-hook', (g) => (g.readMinutes = 40));
  fires('quiz-shape', (g) => (g.quiz = g.quiz.slice(0, 2) as unknown as Guide['quiz']));
  fires('quiz-shape', (g) => (g.quiz[0] = { ...g.quiz[0], options: g.quiz[0].options.map((o) => ({ ...o, correct: true })) }));
  fires('quiz-shape', (g) => (g.quiz[0] = { ...g.quiz[0], options: [g.quiz[0].options[0], ...g.quiz[0].options] }));
  fires('quiz-shape', (g) => sec(g, 'meet').blocks.push({ type: 'quiz' }));
  fires('activity', (g) => sec(g, 'meet').blocks.push({ type: 'tryCircuit', preset: 'noSuchScene' as never, title: 'x', kind: 'Lab', text: 'word '.repeat(20) }));
  fires('activity', (g) => sec(g, 'meet').blocks.push({ type: 'tryCircuit', preset: 'resistorHero', title: 'x', kind: 'Watch', text: 'word '.repeat(20) }));
  fires('activity', (g) => sec(g, 'meet').blocks.push({ type: 'tryCircuit', preset: 'dimLab', title: 'x', kind: 'Lab', beats: ['a'], text: 'word '.repeat(20) }));
  fires('activity', (g) => sec(g, 'meet').blocks.push({ type: 'tryCircuit', preset: 'dimLab', config: { nope: 1 } as never, title: 'x', kind: 'Lab', text: 'word '.repeat(20) }));
  fires('activity', (g) => sec(g, 'meet').blocks.push({ type: 'tryCircuit', preset: 'dimLab', title: 'x', kind: 'Lab', text: 'Too short.' }));
  const strip = (g: Guide) => g.sections.forEach((s) => (s.blocks = s.blocks.filter((b) => b.type !== 'tryCircuit' && b.type !== 'colourCode')));
  fires('activity-required', strip);
  assert.ok(!run((g, input) => { strip(g); input.queue!.set(g.slug, { activity: 'needs:resistorSeries' }); }).some((p) => p.rule === 'activity-required'), 'a needs: topic may publish without an activity');
  fires('faq-unique', (_, input) => input.lessons.push({ guide: { ...other(), faqs: resistor.faqs }, file: 'src/content/guides/ohms-law.ts', raw: '' }));
  fires('registered', (_, input) => (input.unregistered = ['src/content/guides/stray.ts']));
});
