/* Turns a universe's content file into a migration for the learner app's database:
     node scripts/to-sql.ts content/02-wire-world.json > ../../apps/stemgrid/supabase/migrations/<stamp>_course_<name>.sql
   It refuses a file that fails the course's checks. The universe row is updated (it was planned already); its
   lessons are added, and left alone if they're already there, so edits made on the console are never overwritten. */
import { readFileSync } from 'node:fs';
import { checkContent, type ContentFile } from '../src/index.ts';

const file = process.argv[2];
if (!file) { console.error('usage: node scripts/to-sql.ts content/<file>.json'); process.exit(2); }
const raw = JSON.parse(readFileSync(file, 'utf8')) as ContentFile;
const problems = checkContent(raw);
if (problems.length) { console.error(`${file} fails the course's checks:\n- ${problems.join('\n- ')}`); process.exit(1); }

const q = (s: string) => `'${s.replace(/'/g, "''")}'`;
const j = (v: unknown) => `$j$${JSON.stringify(v)}$j$::jsonb`;
const u = raw.universe;
const lines = [
  `-- ${u.world} (Universe ${u.n}): generated from packages/course/content/${file.split('/').pop()} by packages/course/scripts/to-sql.ts.`,
  `-- Change the content file and generate it again (or, once it is live, edit it on the console): don't edit this by hand.`,
  '',
  'insert into public.course_universes (n, part, world, hook, theme, guide, myth, published) values',
  `  (${u.n}, ${q(u.part)}, ${q(u.world)}, ${q(u.hook)}, ${j(u.theme)}, ${j(u.guide)}, ${j(u.myth)}, ${u.published})`,
  'on conflict (n) do update set part = excluded.part, world = excluded.world, hook = excluded.hook, theme = excluded.theme,',
  '  guide = excluded.guide, myth = excluded.myth, published = excluded.published;',
  '',
  'insert into public.course_lessons (id, universe, position, kind, title, note, glyph, parts, ring, steps, recap, status) values',
  raw.lessons.map((l, i) => `  (${q(l.id)}, ${l.universe}, ${i}, ${q(l.kind)}, ${q(l.title)}, ${q(l.note)}, ${q(l.glyph)}, array[${l.parts.map(q).join(', ')}]::text[], ${q(l.ring)},\n   ${j(l.steps)}, ${j(l.recap ?? [])}, ${q(l.status)})`).join(',\n'),
  'on conflict (id) do nothing;',
  '',
];
process.stdout.write(lines.join('\n'));
