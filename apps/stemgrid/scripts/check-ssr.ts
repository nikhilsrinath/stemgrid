/* pnpm check:ssr                       after next build: every lesson changed against origin/main (or --base <ref>)
   pnpm check:ssr --all                 every lesson in src/content/guides
   pnpm check:ssr what-is-a-resistor    only the lessons named (slugs)
   Options: --url <origin> checks a server that is already running instead of starting one; --port <n> (3100).

   Starts the production server with GUIDES_SHOW_SCHEDULED=1 (so a lesson dated tomorrow is served too), fetches each
   lesson at /guides/<slug> over plain HTTP (no browser, no JavaScript) and fails unless the raw HTML holds the quick
   answer, every section title, every FAQ question, the words of every activity, and JSON-LD blocks that parse and
   include a TechArticle, an FAQPage and a BreadcrumbList. This is what search and AI crawlers that do not run scripts
   will see. */
import { type ChildProcess, execFileSync, spawn } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const APP_DIR = path.resolve(import.meta.dirname, '..');
const { allGuides, plainText } = (await import(pathToFileURL(path.join(APP_DIR, 'src/content/guides/index.ts')).href)) as typeof import('../src/content/guides/index.ts');

const args = process.argv.slice(2);
const value = (name: string) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
};
const takesValue = new Set(['--base', '--url', '--port']);
const named = args.filter((a, i) => !a.startsWith('--') && !takesValue.has(args[i - 1])).map((a) => path.basename(a).replace(/\.ts$/, ''));
const base = value('--base') ?? (process.env.GITHUB_BASE_REF ? `origin/${process.env.GITHUB_BASE_REF}` : 'origin/main');

function changedSlugs(): string[] {
  const out = execFileSync('git', ['-C', APP_DIR, 'diff', '--name-only', '--relative', `${base}...HEAD`, '--', 'src/content/guides', 'src/guides', 'src/app/guides'], { encoding: 'utf8' })
    .split('\n')
    .filter(Boolean);
  // anything but a lesson file (the registry, types, the page or its blocks) can change every lesson's HTML
  const lessonFile = (f: string) => f.startsWith('src/content/guides/') && !/\/(index|types|units)\.ts$/.test(f);
  if (out.some((f) => !lessonFile(f))) return allGuides.map((g) => g.slug);
  return out.map((f) => path.basename(f, '.ts')).filter((s) => allGuides.some((g) => g.slug === s));
}

const slugs = args.includes('--all') ? allGuides.map((g) => g.slug) : named.length ? named : changedSlugs();
if (!slugs.length) {
  console.log('check:ssr: no changed lessons to check.');
  process.exit(0);
}
const unknown = slugs.filter((s) => !allGuides.some((g) => g.slug === s));
if (unknown.length) {
  console.error(`check:ssr: not a lesson: ${unknown.join(', ')}`);
  process.exit(1);
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”' };
const decode = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) =>
    e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : (ENTITIES[e.toLowerCase()] ?? m),
  );
/** Text a crawler reads: scripts and styles dropped, block ends turned into spaces, tags removed, entities decoded, quotes and spaces made plain. */
const visible = (html: string) => squash(decode(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, '').replace(/<\/(p|div|li|h[1-6]|td|th|dt|dd|summary|section)>|<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')));
const squash = (s: string) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();

let server: ChildProcess | undefined;
let origin = value('--url')?.replace(/\/$/, '');
if (!origin) {
  const port = value('--port') ?? '3100';
  origin = `http://127.0.0.1:${port}`;
  server = spawn(path.join(APP_DIR, 'node_modules', '.bin', 'next'), ['start', '--port', port, '--hostname', '127.0.0.1'], {
    cwd: APP_DIR,
    stdio: ['ignore', 'inherit', 'inherit'],
    env: { ...process.env, GUIDES_SHOW_SCHEDULED: '1' },
    detached: true,
  });
  const stop = () => {
    try {
      if (server?.pid) process.kill(-server.pid, 'SIGTERM');
    } catch {
      /* already gone */
    }
  };
  process.on('exit', stop);
  process.on('SIGINT', () => process.exit(130));
  const deadline = Date.now() + 60_000;
  for (;;) {
    if (server.exitCode !== null) {
      console.error('check:ssr: next start exited; run next build first.');
      process.exit(1);
    }
    try {
      await fetch(origin, { redirect: 'manual' });
      break;
    } catch {
      if (Date.now() > deadline) {
        console.error(`check:ssr: server did not answer on ${origin} within 60 s.`);
        process.exit(1);
      }
      await new Promise((r) => setTimeout(r, 500));
    }
  }
}

let failures = 0;
for (const slug of slugs) {
  const g = allGuides.find((x) => x.slug === slug)!;
  const url = `${origin}/guides/${slug}`;
  const problems: string[] = [];
  let html = '';
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'stemgrid-check-ssr', accept: 'text/html' } });
    html = await res.text();
    if (!res.ok) problems.push(`HTTP ${res.status}`);
  } catch (e) {
    problems.push(`fetch failed: ${(e as Error).message}`);
  }

  if (html) {
    const text = visible(html);
    // <noscript> text is what a crawler without scripts reads for each activity
    const noscript = squash(decode([...html.matchAll(/<noscript>([\s\S]*?)<\/noscript>/gi)].map((m) => m[1].replace(/<[^>]+>/g, '')).join(' ')));
    const expect = (label: string, s: string | undefined, where = text) => {
      if (!s?.trim()) return;
      const want = squash(plainText(s));
      if (!where.includes(want)) problems.push(`${label} not in the HTML: "${want.length > 70 ? `${want.slice(0, 70)}...` : want}"`);
    };
    expect('answer', g.answer);
    for (const s of g.sections) expect('section title', s.title);
    for (const f of g.faqs) expect('FAQ question', f.q);
    for (const b of g.sections.flatMap((s) => s.blocks))
      if (b.type === 'tryCircuit' || b.type === 'colourCode') expect(`${b.type} text`, b.text, `${text} ${noscript}`);

    const types = new Set<string>();
    const blocks = [...html.matchAll(/<script\b[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
    if (!blocks.length) problems.push('no JSON-LD (<script type="application/ld+json">) in the HTML');
    blocks.forEach((b, i) => {
      try {
        const json: unknown = JSON.parse(b);
        const items = Array.isArray(json) ? json : [json];
        for (const item of items) {
          const o = item as Record<string, unknown> | null;
          if (!o || typeof o !== 'object' || !('@type' in o || '@graph' in o)) problems.push(`JSON-LD block ${i + 1} has no @type or @graph`);
          else for (const x of (o['@graph'] as Record<string, unknown>[] | undefined) ?? [o]) types.add(String(x['@type']));
        }
      } catch (e) {
        problems.push(`JSON-LD block ${i + 1} is not valid JSON: ${(e as Error).message}`);
      }
    });
    for (const t of ['TechArticle', 'FAQPage', 'BreadcrumbList']) if (blocks.length && !types.has(t)) problems.push(`no ${t} JSON-LD`);
  }

  const rel = `src/content/guides/${slug}.ts`;
  if (problems.length) {
    failures++;
    console.log(`\n${rel}  ${url}`);
    for (const p of problems) console.log(`  ${p}`);
  } else console.log(`ok  ${rel}`);
}

if (failures) {
  console.log(`\ncheck:ssr: ${failures} of ${slugs.length} lesson(s) failed.`);
  process.exit(1);
}
console.log(`check:ssr: ${slugs.length} lesson(s) passed.`);
process.exit(0);
