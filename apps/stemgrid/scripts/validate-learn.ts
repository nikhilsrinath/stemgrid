/* pnpm validate:learn                     check every lesson in content/learn
   pnpm validate:learn --changed           only lessons changed against origin/main (or --base <ref>)
   pnpm validate:learn content/learn/x.mdx only the files named
   pnpm validate:learn --rules             list every rule the gate enforces
   Exits 1 with one line per problem when any lesson fails. Links and keyword reuse are always checked against
   every lesson, even when only some are being checked. */
import path from 'node:path';
import { COMPONENTS_README, CONTENT_DIR, PUBLIC_GUIDES_DIR, changedLessonFiles, lessonFiles } from './learn/lesson.ts';
import { RULES, validate } from './learn/rules.ts';

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const value = (name: string) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
};

if (flag('--rules')) {
  let group = '';
  for (const [id, [g, text]] of Object.entries(RULES)) {
    if (g !== group) console.log(`\n${(group = g)}`);
    console.log(`  ${id.padEnd(26)} ${text}`);
  }
  process.exit(0);
}

const base = value('--base') ?? (process.env.GITHUB_BASE_REF ? `origin/${process.env.GITHUB_BASE_REF}` : 'origin/main');
const named = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--base').map((a) => path.resolve(a));
const only = flag('--changed') ? await changedLessonFiles(base) : named.length ? named : undefined;

if (only && only.length === 0) {
  console.log('validate:learn: no changed lessons to check.');
  process.exit(0);
}

const problems = validate({ contentDir: CONTENT_DIR, componentsReadme: COMPONENTS_README, publicGuidesDir: PUBLIC_GUIDES_DIR, only });

const byFile = Map.groupBy(problems, (p) => p.file);
for (const [file, list] of byFile) {
  console.log(`\n${file}`);
  for (const p of list) console.log(`  ${p.line ? `line ${p.line}`.padEnd(9) : ''.padEnd(9)} [${p.rule}] ${p.message}`);
}
const checked = `${only?.length ?? lessonFiles(CONTENT_DIR).length} lesson(s)`;
if (problems.length) {
  console.log(`\nvalidate:learn: ${problems.length} problem(s) in ${byFile.size} lesson(s) (checked: ${checked}).`);
  process.exit(1);
}
console.log(`validate:learn: passed (checked: ${checked}).`);
