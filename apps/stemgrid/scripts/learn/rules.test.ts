/* The gate's own tests: one good fixture lesson that must pass every rule, and two bad ones that between them
   must make every rule fire. Fixtures write [[EM]] and [[EN]] where they need a dash, so the repo itself never
   holds one; the copies made here swap the real characters in. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { COMPONENTS_README } from './lesson.ts';
import { type Problem, type RuleId, RULES, validate } from './rules.ts';

const FIXTURES = path.join(import.meta.dirname, 'fixtures');

function run(): Problem[] {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'learn-gate-'));
  fs.cpSync(FIXTURES, dir, { recursive: true });
  const learn = path.join(dir, 'content', 'learn');
  for (const f of fs.readdirSync(learn)) {
    const p = path.join(learn, f);
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replaceAll('[[EM]]', '\u2014').replaceAll('[[EN]]', '\u2013'));
  }
  try {
    return validate({ contentDir: learn, componentsReadme: COMPONENTS_README, publicGuidesDir: path.join(dir, 'public', 'guides') });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const problems = run();
const rulesFor = (name: string) => new Set(problems.filter((p) => path.basename(p.file) === name).map((p) => p.rule));

test('the good lesson passes every rule', () => {
  const mine = problems.filter((p) => path.basename(p.file) === 'series-circuit.mdx');
  assert.deepEqual(mine, [], mine.map((p) => `[${p.rule}] ${p.message}`).join('\n'));
});

const STYLE_SEO: RuleId[] = [
  'no-em-dash',
  'no-en-dash',
  'no-spaced-hyphen',
  'banned-phrase',
  'title-length',
  'title-keyword',
  'description-length',
  'description-keyword',
  'slug-format',
  'slug-keyword',
  'h1-keyword',
  'intro-keyword',
  'keyword-unique',
  'internal-links-count',
  'internal-link-broken',
  'sources-count',
  'image-alt',
];

const AEO_STRUCTURE: RuleId[] = [
  'quick-answer-length',
  'quick-answer-definition',
  'faq-count',
  'faq-answer-length',
  'question-h2',
  'body-length',
  'front-matter-schema',
  'quiz-shape',
  'unknown-component',
  'missing-component',
  'missing-interactive',
  'keyword-unique',
];

for (const [name, expected] of [
  ['bad-style-seo.mdx', STYLE_SEO],
  ['bad-structure.mdx', AEO_STRUCTURE],
] as const) {
  test(`${name} trips its rules`, () => {
    const got = rulesFor(name);
    const missing = expected.filter((r) => !got.has(r));
    assert.deepEqual(missing, [], `rules that did not fire on ${name}: ${missing.join(', ')}`);
  });
}

test('every rule fires on at least one bad fixture', () => {
  const fired = new Set([...rulesFor('bad-style-seo.mdx'), ...rulesFor('bad-structure.mdx')]);
  const silent = (Object.keys(RULES) as RuleId[]).filter((r) => !fired.has(r));
  assert.deepEqual(silent, [], `never fired: ${silent.join(', ')}`);
});

test('dashes are caught in front matter, prose and code comments', () => {
  const lines = problems.filter((p) => path.basename(p.file) === 'bad-style-seo.mdx' && p.rule === 'no-em-dash').map((p) => p.line);
  assert.equal(lines.length, 2, 'one em dash in the quickAnswer and one in a code comment');
});

test('each image problem is reported: markdown, <img>, <svg> and front matter', () => {
  const n = problems.filter((p) => path.basename(p.file) === 'bad-style-seo.mdx' && p.rule === 'image-alt').length;
  assert.equal(n, 4);
});

test('every quiz problem is reported', () => {
  const msgs = problems.filter((p) => path.basename(p.file) === 'bad-structure.mdx' && p.rule === 'quiz-shape').map((p) => p.message);
  assert.ok(msgs.some((m) => m.includes('2 question(s)')));
  assert.ok(msgs.some((m) => m.includes('question 1 has 2 correct')));
});

test('the bad fixtures each name the missing required components', () => {
  const msgs = problems.filter((p) => path.basename(p.file) === 'bad-structure.mdx' && p.rule === 'missing-component').map((p) => p.message);
  assert.deepEqual(msgs.sort(), ['<AppPreview /> is missing', '<UnitPath /> is missing']);
});
