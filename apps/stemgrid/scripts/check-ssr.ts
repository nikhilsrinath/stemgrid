/* pnpm check:ssr                       after next build: every lesson changed against origin/main (or --base <ref>)
   pnpm check:ssr --all                 every lesson in content/learn
   pnpm check:ssr content/learn/x.mdx   only the files named
   Options: --url <origin> checks a server that is already running instead of starting one; --port <n> (3100).

   Starts the production server, fetches each lesson at /guides/<slug> over plain HTTP (no browser, no JavaScript)
   and fails unless the raw HTML holds the quickAnswer, every H2 and every FAQ question, and at least one JSON-LD
   block that parses. This is what search and AI crawlers that do not run scripts will see. */
import { type ChildProcess, spawn } from 'node:child_process';
import path from 'node:path';
import { APP_DIR, CONTENT_DIR, changedLessonFiles, lessonFiles, plainText, readLesson, slugOf } from './learn/lesson.ts';

const args = process.argv.slice(2);
const value = (name: string) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
};
const takesValue = new Set(['--base', '--url', '--port']);
const named = args.filter((a, i) => !a.startsWith('--') && !takesValue.has(args[i - 1])).map((a) => path.resolve(a));
const base = value('--base') ?? (process.env.GITHUB_BASE_REF ? `origin/${process.env.GITHUB_BASE_REF}` : 'origin/main');

const files = args.includes('--all') ? lessonFiles(CONTENT_DIR) : named.length ? named : await changedLessonFiles(base);
if (!files.length) {
  console.log('check:ssr: no changed lessons to check.');
  process.exit(0);
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”' };
const decode = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) =>
    e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : (ENTITIES[e.toLowerCase()] ?? m),
  );
/** Text a crawler reads: scripts and styles dropped, tags removed, entities decoded, quotes and spaces made plain. */
const visible = (html: string) => squash(decode(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '')));
const squash = (s: string) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();

let server: ChildProcess | undefined;
let origin = value('--url')?.replace(/\/$/, '');
if (!origin) {
  const port = value('--port') ?? '3100';
  origin = `http://127.0.0.1:${port}`;
  server = spawn(path.join(APP_DIR, 'node_modules', '.bin', 'next'), ['start', '--port', port, '--hostname', '127.0.0.1'], {
    cwd: APP_DIR,
    stdio: ['ignore', 'inherit', 'inherit'],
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
for (const file of files) {
  const lesson = readLesson(file);
  const url = `${origin}/guides/${slugOf(file)}`;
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
    const expect = (label: string, s: unknown) => {
      if (typeof s !== 'string' || !s.trim()) return;
      const want = squash(plainText(s));
      if (!text.includes(want)) problems.push(`${label} not in the HTML: "${want.length > 70 ? `${want.slice(0, 70)}...` : want}"`);
    };
    expect('quickAnswer', lesson.data.quickAnswer);
    for (const h of lesson.headings.filter((h) => h.depth === 2)) expect('H2', h.text);
    const faq = Array.isArray(lesson.data.faq) ? (lesson.data.faq as { q?: unknown }[]) : [];
    for (const item of faq) expect('FAQ question', item?.q);

    const blocks = [...html.matchAll(/<script\b[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
    if (!blocks.length) problems.push('no JSON-LD (<script type="application/ld+json">) in the HTML');
    blocks.forEach((b, i) => {
      try {
        const json: unknown = JSON.parse(b);
        const items = Array.isArray(json) ? json : [json];
        for (const item of items) {
          const o = item as Record<string, unknown> | null;
          if (!o || typeof o !== 'object' || !('@type' in o || '@graph' in o))
            problems.push(`JSON-LD block ${i + 1} has no @type or @graph`);
        }
      } catch (e) {
        problems.push(`JSON-LD block ${i + 1} is not valid JSON: ${(e as Error).message}`);
      }
    });
  }

  const rel = path.relative(APP_DIR, file);
  if (problems.length) {
    failures++;
    console.log(`\n${rel}  ${url}`);
    for (const p of problems) console.log(`  ${p}`);
  } else console.log(`ok  ${rel}`);
}

if (failures) {
  console.log(`\ncheck:ssr: ${failures} of ${files.length} lesson(s) failed.`);
  process.exit(1);
}
console.log(`check:ssr: ${files.length} lesson(s) passed.`);
process.exit(0);
