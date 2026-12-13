/* IndexNow: tells Bing (and the other IndexNow engines it shares with: Yandex, Seznam, Naver) that pages changed,
   so they are crawled again within hours instead of weeks. Bing's index also feeds Copilot and ChatGPT search.

   The key is the file public/<key>.txt (32 hex characters, its own name as its content). It must be live at
   https://stemgrid.in/<key>.txt before the first ping: deploy first, then run this.

   Run from apps/stemgrid, after a deploy, with the addresses that changed:
     node scripts/indexnow.ts https://stemgrid.in/guides/what-is-a-resistor https://stemgrid.in/guides
     node scripts/indexnow.ts --sitemap            every address in the live sitemap.xml
     node scripts/indexnow.ts --dry-run <urls>     show what would be sent, send nothing
   Only addresses on the site's host are sent (SITE_URL, as in src/lib/hosts.ts). At most 10,000 per call. */
import fs from 'node:fs';
import path from 'node:path';

const SITE = (process.env.NEXT_PUBLIC_HOME_URL || 'https://stemgrid.in').replace(/\/$/, '');
const HOST = new URL(SITE).host;
const ENDPOINT = 'https://www.bing.com/indexnow';

function key(): string {
  const dir = path.join(process.cwd(), 'public');
  const files = fs.readdirSync(dir).filter(f => /^[a-f0-9]{32}\.txt$/.test(f));
  if (files.length !== 1) throw new Error(`expected one IndexNow key file in public/, found ${files.length} (run from apps/stemgrid)`);
  const k = files[0].replace(/\.txt$/, '');
  if (fs.readFileSync(path.join(dir, files[0]), 'utf8').trim() !== k) throw new Error(`public/${files[0]} must contain its own key`);
  return k;
}

async function fromSitemap(): Promise<string[]> {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml: HTTP ${res.status}`);
  return [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
}

async function main() {
  const args = process.argv.slice(2);
  const dry = args.includes('--dry-run');
  const urls = args.includes('--sitemap') ? await fromSitemap() : args.filter(a => !a.startsWith('--'));
  const mine = [...new Set(urls)].filter(u => { try { return new URL(u).host === HOST; } catch { return false; } });
  const skipped = urls.filter(u => !mine.includes(u));
  if (skipped.length) console.warn(`not on ${HOST}, left out:\n  ${skipped.join('\n  ')}`);
  if (!mine.length) { console.error('no addresses to send. Usage: node scripts/indexnow.ts <url> ... | --sitemap [--dry-run]'); process.exit(1); }
  if (mine.length > 10000) { console.error('at most 10,000 addresses a call'); process.exit(1); }

  const k = key();
  const body = { host: HOST, key: k, keyLocation: `${SITE}/${k}.txt`, urlList: mine };
  if (dry) { console.log(JSON.stringify(body, null, 2)); return; }

  const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
  // 200 and 202 mean accepted; 403 means the key file isn't live yet; 422 means an address isn't on the host
  console.log(`${ENDPOINT}: HTTP ${res.status} ${res.statusText}, ${mine.length} address${mine.length > 1 ? 'es' : ''}`);
  if (!res.ok) { console.error(await res.text()); process.exit(1); }
}

main().catch(e => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
