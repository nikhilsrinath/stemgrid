/* The quality gate for /guides lessons. Run from apps/stemgrid:
     node scripts/validate-guides.ts             every lesson (what CI and `pnpm build` run)
     node scripts/validate-guides.ts --changed   only report lessons changed against --base (default origin/main),
                                                 but still load every lesson, so links and keywords are checked site-wide
     node scripts/validate-guides.ts --rules     list the rules
   Exits 1 on any problem. The rules are scripts/guides/rules.ts; how to write a lesson is docs/guides/WRITING.md.
   Loading the registry (src/content/guides/index.ts) already throws on an unknown relatedGuides slug, so a typo stops
   the build there too, instead of the lesson quietly losing a link. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { RULES, validate, type QueueInfo } from './guides/rules.ts';

const APP_DIR = path.resolve(import.meta.dirname, '..');
const GUIDES_DIR = path.join(APP_DIR, 'src/content/guides');
const PUBLIC_DIR = path.join(APP_DIR, 'public');
const QUEUE = path.resolve(APP_DIR, '../../docs/guides/queue.json');
const NOT_LESSONS = new Set(['index.ts', 'types.ts', 'units.ts']);

const args = process.argv.slice(2);
if (args.includes('--rules')) {
  for (const [id, [group, about]] of Object.entries(RULES)) console.log(`${group.padEnd(9)} ${id.padEnd(22)} ${about}`);
  process.exit(0);
}

const { allGuides } = (await import(pathToFileURL(path.join(GUIDES_DIR, 'index.ts')).href)) as typeof import('../src/content/guides/index.ts');

const files = fs.readdirSync(GUIDES_DIR).filter((f) => f.endsWith('.ts') && !NOT_LESSONS.has(f) && !f.endsWith('.test.ts'));
const bySlug = new Map(allGuides.map((g) => [g.slug, g]));
const lessons: Parameters<typeof validate>[0]['lessons'] = [];
const unregistered: string[] = [];
for (const f of files) {
  const rel = path.relative(APP_DIR, path.join(GUIDES_DIR, f));
  const mod = (await import(pathToFileURL(path.join(GUIDES_DIR, f)).href)) as { default?: { slug?: string } };
  const slug = mod.default?.slug;
  const guide = slug ? bySlug.get(slug) : undefined;
  if (!guide || guide !== mod.default) unregistered.push(rel);
  else lessons.push({ guide, file: rel, raw: fs.readFileSync(path.join(GUIDES_DIR, f), 'utf8') });
}
// a registered lesson must have its own file (the rule's other half)
for (const g of allGuides)
  if (!lessons.some((l) => l.guide === g)) unregistered.push(`src/content/guides/${g.slug}.ts (registered, but no file default-exports it)`);

const publicFiles = new Set<string>();
const walk = (dir: string) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else publicFiles.add(`/${path.relative(PUBLIC_DIR, p).split(path.sep).join('/')}`);
  }
};
walk(PUBLIC_DIR);

const queue: QueueInfo = new Map();
if (fs.existsSync(QUEUE)) {
  const q = JSON.parse(fs.readFileSync(QUEUE, 'utf8')) as { guides: { slug?: string; activity?: string }[] };
  for (const e of q.guides) if (e.slug) queue.set(e.slug, { activity: e.activity });
}

let problems = validate({ lessons, unregistered, publicFiles, queue });

if (args.includes('--changed')) {
  const b = args.indexOf('--base');
  const base = b === -1 ? 'origin/main' : args[b + 1];
  const changed = new Set(
    execFileSync('git', ['-C', APP_DIR, 'diff', '--name-only', '--relative', `${base}...HEAD`, '--', 'src/content/guides'], { encoding: 'utf8' })
      .split('\n')
      .filter(Boolean),
  );
  // a change to the registry, types or units can break any lesson: check them all
  if (![...changed].some((f) => NOT_LESSONS.has(path.basename(f)))) problems = problems.filter((p) => changed.has(p.file.split(' ')[0]));
}

if (!problems.length) {
  console.log(`validate:guides: ${lessons.length} lesson(s), ${Object.keys(RULES).length} rules, all passed.`);
  process.exit(0);
}
const byFile = Map.groupBy(problems, (p) => p.file);
for (const [file, list] of byFile) {
  console.log(`\n${file}`);
  for (const p of list) console.log(`  [${p.rule}] ${p.message}`);
}
console.log(`\nvalidate:guides: ${problems.length} problem(s) in ${byFile.size} file(s). Rules: node scripts/validate-guides.ts --rules`);
process.exit(1);
