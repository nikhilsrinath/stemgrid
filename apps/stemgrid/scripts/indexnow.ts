/* IndexNow: tells Bing (and the engines that share IndexNow: Yandex, Seznam, Naver and others) that pages were added or
   changed, so they are crawled again within hours instead of weeks. Bing's index also feeds Copilot and ChatGPT search.

   Run from apps/stemgrid:
     node scripts/indexnow.ts --from-git <before> <after>   lessons (src/content/guides) changed between two commits that
                                                           are already live (the post-merge job in .github/workflows/learn.yml);
                                                           a lesson dated later is left for --live-today
     node scripts/indexnow.ts --live-today                  lessons that went live today, India time, plus /guides and the
                                                           sitemap (the 00:05 IST job in .github/workflows/guides-release.yml)
     node scripts/indexnow.ts --sitemap                      every address in the live sitemap.xml
     node scripts/indexnow.ts https://stemgrid.in/guides/x   these addresses
   Options: --dry-run prints what would be sent and sends nothing; --wait <seconds> (default 600) first waits for the
   key file and each address to answer 200, so the ping lands after the deploy, not before it; --wait 0 skips that.

   The key is public by design: the file public/<32 hex>.txt holds its own name, and IndexNow fetches it at the site's
   root to check we own the host (the proxy lets it through on the home host). A root key covers every page.
   The host is the site's one public address, as in src/lib/hosts.ts: SITE_URL or NEXT_PUBLIC_HOME_URL, else
   https://stemgrid.in. Only addresses on it are sent. Needs no install: the lesson registry is plain TypeScript that Node runs directly. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const APP_DIR = path.resolve(import.meta.dirname, '..');
const KEY_DIR = path.join(APP_DIR, 'public');
const SITE = (process.env.SITE_URL || process.env.NEXT_PUBLIC_HOME_URL || 'https://stemgrid.in').replace(/\/$/, '');
const HOST = new URL(SITE).host;

const args = process.argv.slice(2);
/** The lesson registry, loaded only by the modes that need it. */
const guides = async () =>
  (await import(pathToFileURL(path.join(APP_DIR, 'src/content/guides/index.ts')).href)) as typeof import('../src/content/guides/index.ts');
const dryRun = args.includes('--dry-run');
const waitArg = args.indexOf('--wait');
const waitSeconds = waitArg === -1 ? 600 : Number(args[waitArg + 1]);

const keyFiles = fs.readdirSync(KEY_DIR).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (keyFiles.length !== 1) {
  console.error(`indexnow: expected exactly one <32 hex>.txt key file in public/, found ${keyFiles.length}.`);
  process.exit(1);
}
const key = keyFiles[0].slice(0, -4);
if (fs.readFileSync(path.join(KEY_DIR, keyFiles[0]), 'utf8').trim() !== key) {
  console.error(`indexnow: public/${keyFiles[0]} must contain its own key.`);
  process.exit(1);
}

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
  const out = execFileSync('git', ['-C', APP_DIR, 'diff', '--name-only', '--relative', '--diff-filter=ACMR', from, after, '--', 'src/content/guides'], {
    encoding: 'utf8',
  });
  const { getGuide, isLive } = await guides();
  urls = out
    .split('\n')
    .map((s) => s.trim())
    .map((s) => getGuide(path.basename(s, '.ts')))
    .filter((g) => g !== undefined && isLive(g))
    .map((g) => `${SITE}/guides/${g!.slug}`);
  if (urls.length) urls.push(`${SITE}/guides`);
} else if (args.includes('--live-today')) {
  const { allGuides, todayIST } = await guides();
  const today = todayIST();
  urls = allGuides.filter((g) => g.datePublished === today).map((g) => `${SITE}/guides/${g.slug}`);
  if (urls.length) urls.push(`${SITE}/guides`, `${SITE}/sitemap.xml`, `${SITE}/llms.txt`);
} else if (args.includes('--sitemap')) {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) {
    console.error(`indexnow: ${SITE}/sitemap.xml answered HTTP ${res.status}.`);
    process.exit(1);
  }
  urls = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
} else urls = args.filter((a, i) => /^https:\/\//.test(a) && args[i - 1] !== '--wait');

urls = [...new Set(urls)];
if (!urls.length) {
  console.log('indexnow: no pages added or changed; nothing to send.');
  process.exit(0);
}
const foreign = urls.filter((u) => new URL(u).host !== HOST);
if (foreign.length) {
  console.error(`indexnow: only ${SITE} addresses can be sent with this key: ${foreign.join(', ')}`);
  process.exit(1);
}
if (urls.length > 10_000) {
  console.error('indexnow: at most 10,000 addresses a request.');
  process.exit(1);
}

const body = { host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList: urls };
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
  // 403: the key file is not live at keyLocation; 422: an address is not on the host
  console.error(`indexnow: HTTP ${res.status} ${text.slice(0, 300)}`);
  process.exit(1);
}
