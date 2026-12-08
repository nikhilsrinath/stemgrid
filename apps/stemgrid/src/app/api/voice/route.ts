/* Development only: records one of Max's lines with ElevenLabs and saves it as public/voice/<key>.mp3, listing it in
   public/voice/lines.json (key -> words), so the app ships the same recorded voice to every device. The browser calls
   this when a line has no file yet; play a screen once in development and its lines are voiced. Commit public/voice.
   Needs ELEVENLABS_API_KEY in .env.local. In production this route doesn't exist (404) and nothing is ever recorded. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { VOICE, voiceKey, voiceText } from '@/lib/voice-key';

const DIR = path.join(process.cwd(), 'public', 'voice');
const LIST = path.join(DIR, 'lines.json');
let listing: Promise<unknown> = Promise.resolve();      // one write to lines.json at a time

const mp3 = (buf: Buffer) => new Response(new Uint8Array(buf), { headers: { 'content-type': 'audio/mpeg', 'cache-control': 'no-store' } });

export async function POST(req: Request) {
  if (process.env.NODE_ENV !== 'development') return new Response('Not found', { status: 404 });
  const body = await req.json().catch(() => null) as { text?: unknown } | null;
  const text = typeof body?.text === 'string' ? voiceText(body.text) : '';
  if (!text || text.length > 600) return new Response('Bad text', { status: 400 });

  const key = voiceKey(text), file = path.join(DIR, `${key}.mp3`);
  try { return mp3(await readFile(file)); } catch { /* not recorded yet */ }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) return new Response('Set ELEVENLABS_API_KEY in .env.local to record Max’s voice', { status: 503 });
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE.id}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': apiKey, 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: VOICE.model }),
  });
  if (!r.ok) {
    const why = await r.text().catch(() => '');
    console.warn(`[voice] ElevenLabs said ${r.status} for “${text.slice(0, 40)}…”: ${why.slice(0, 300)}`);
    return new Response('Recording failed', { status: 502 });
  }
  const buf = Buffer.from(await r.arrayBuffer());
  await mkdir(DIR, { recursive: true });
  await writeFile(file, buf);
  listing = listing.then(async () => {
    const list = JSON.parse(await readFile(LIST, 'utf8').catch(() => '{}')) as Record<string, string>;
    list[key] = text;
    const sorted = Object.fromEntries(Object.entries(list).sort(([x], [y]) => x.localeCompare(y)));
    await writeFile(LIST, JSON.stringify(sorted, null, 1) + '\n');
  }).catch(e => console.warn('[voice] could not update lines.json', e));
  await listing;
  console.info(`[voice] recorded ${key}: “${text.slice(0, 60)}”`);
  return mp3(buf);
}
