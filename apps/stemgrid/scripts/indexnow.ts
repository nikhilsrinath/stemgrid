/* Tell search engines (Bing, Yandex, Seznam, Naver and others that share IndexNow) about new or changed lessons.
   node scripts/indexnow.ts --from-git <before> <after>   lessons added or changed between two commits
   node scripts/indexnow.ts https://www.stemgrid.in/guides/x ...   these URLs
   Options: --dry-run prints what would be sent; --wait <seconds> (default 600) waits for each URL to answer 200
   first, so the ping lands after the deploy, not before it; --wait 0 skips that.

   The key is public by design: IndexNow checks that https://<host>/guides/<key>.txt holds it, which proves we own
   the host. A key file under /guides/ only covers URLs under /guides/, which is all we submit. Dependency free, so
   the post-merge job needs no install. SITE_URL overrides the host (default https://www.stemgrid.in). */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const APP_DIR = path.resolve(import.meta.dirname, '..');
const KEY_DIR = path.join(APP_DIR, 'public', 'guides');
const SITE = (process.env.SITE_URL ?? 'https://www.stemgrid.in').replace(/\/$/, '');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const waitArg = args.indexOf('--wait');
const waitSeconds = waitArg === -1 ? 600 : Number(args[waitArg + 1]);

const keyFiles = fs.readdirSync(KEY_DIR).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (keyFiles.length !== 1) {
  console.error(`indexnow: expected exactly one <32 hex>.txt key file in public/guides, found ${keyFiles.length}.`);
  process.exit(1);
}
const key = keyFiles[0].slice(0, -4);

let urls: string[];
const fromGit = args.indexOf('--from-git');
if (fromGit !== -1) {
  const [before, after] = [args[fromGit + 1], args[fromGit + 2]];
  if (!before || !after) {
    console.error('indexnow: --from-git needs <before> <after>.');
    process.exit(1);
  }
  // A brand new branch or a force push reports before as all zeros: fall back to the parent of after.
  const from = /^0+$/.test(before) ? `${after}^` : before;
  const out = execFileSync('git', ['-C', APP_DIR, 'diff', '--name-only', '--relative', '--diff-filter=ACMR', from, after, '--', 'content/learn'], {
    encoding: 'utf8',
  });
  urls = out
    .split('\n')
    .map((s) => s.trim())
    .filter((s) => /\.mdx?$/.test(s))
    .map((s) => `${SITE}/guides/${path.basename(s).replace(/\.mdx?$/, '')}`);
} else urls = args.filter((a, i) => /^https:\/\//.test(a) && args[i - 1] !== '--wait');

urls = [...new Set(urls)];
if (!urls.length) {
  console.log('indexnow: no lessons added or changed; nothing to send.');
  process.exit(0);
}
const host = new URL(SITE).host;
const foreign = urls.filter((u) => new URL(u).host !== host || !new URL(u).pathname.startsWith('/guides/'));
if (foreign.length) {
  console.error(`indexnow: only ${SITE}/guides/ URLs can be sent with this key: ${foreign.join(', ')}`);
  process.exit(1);
}

const body = { host, key, keyLocation: `${SITE}/guides/${key}.txt`, urlList: urls };
console.log(`indexnow: ${urls.length} URL(s)\n  ${urls.join('\n  ')}`);
if (dryRun) {
  console.log(JSON.stringify(body, null, 2));
  process.exit(0);
}

// Wait for the deploy: the key file and every URL must answer 200 before the engines come to look.
const waitFor = async (url: string, check?: (text: string) => boolean) => {
  const deadline = Date.now() + waitSeconds * 1000;
  for (;;) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'stemgrid-indexnow' } });
      if (res.ok && (!check || check(await res.text()))) return true;
    } catch {
      /* not up yet */
    }
    if (Date.now() >= deadline) return false;
    await new Promise((r) => setTimeout(r, 15_000));
  }
};
if (waitSeconds > 0) {
  if (!(await waitFor(body.keyLocation, (t) => t.trim() === key))) {
    console.error(`indexnow: ${body.keyLocation} did not serve the key within ${waitSeconds} s; is the deploy live?`);
    process.exit(1);
  }
  const late = [];
  for (const u of urls) if (!(await waitFor(u))) late.push(u);
  if (late.length) {
    console.error(`indexnow: not live after ${waitSeconds} s, not sent: ${late.join(', ')}`);
    process.exit(1);
  }
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
const text = await res.text().catch(() => '');
if (res.status === 200 || res.status === 202) console.log(`indexnow: accepted (HTTP ${res.status}).`);
else {
  console.error(`indexnow: HTTP ${res.status} ${text.slice(0, 300)}`);
  process.exit(1);
}
