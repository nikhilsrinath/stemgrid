/* Max's real voice: one recorded voice (ElevenLabs, see src/lib/voice-key.ts) that sounds the same on every device,
   never the device's own speech. Each line is public/voice/<key>.mp3, listed in public/voice/lines.json.
   - production: a line that's listed plays from its file; one that isn't stays silent (Say falls back to blips).
   - development: a line with no file yet is recorded on the spot by /api/voice and saved, so playing a screen once
     voices it. Commit public/voice afterwards.
   Only one line plays at a time; muting stops it. */
import { voiceKey } from '@/lib/voice-key';
import { isMuted, onMute } from './sound';

const DEV = process.env.NODE_ENV === 'development';
let current: HTMLAudioElement | null = null;
let listed: Promise<Set<string>> | null = null;
const urls = new Map<string, Promise<string | null>>();   // dev: key -> its object URL, fetched once per visit

onMute(() => stopVoice());

/** Stops the line playing now (or only `a`, if it's still the one playing). */
export function stopVoice(a?: HTMLAudioElement) {
  if (current && (!a || a === current)) { current.pause(); current = null; }
}

const list = () => listed ??= fetch('/voice/lines.json', { cache: 'no-cache' })
  .then(r => (r.ok ? r.json() : {}) as Promise<Record<string, string>>)
  .then(o => new Set(Object.keys(o)))
  .catch(() => new Set<string>());

async function source(text: string, key: string): Promise<string | null> {
  if (DEV) {
    if (!urls.has(key)) urls.set(key, (async () => {     // shared, so a line that restarts is never recorded twice
      const r = await fetch('/api/voice', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text }) });
      if (!r.ok) { urls.delete(key); if (r.status === 503) console.info('[voice]', await r.text()); return null; }
      return URL.createObjectURL(await r.blob());
    })().catch(() => { urls.delete(key); return null; }));
    return urls.get(key)!;
  }
  return (await list()).has(key) ? `/voice/${key}.mp3` : null;
}

/** A line, ready to play, or null (muted, not recorded, or too slow: wait at most `wait` ms). */
export async function loadVoice(text: string, wait = DEV ? 9000 : 2500): Promise<HTMLAudioElement | null> {
  if (isMuted() || typeof Audio === 'undefined' || !text.trim()) return null;
  const key = voiceKey(text);
  const ready = (async () => {
    const src = await source(text, key); if (!src) return null;
    const a = new Audio(src); a.preload = 'auto';
    await new Promise<void>((ok, no) => {
      if (a.readyState >= 3) return ok();
      a.addEventListener('canplaythrough', () => ok(), { once: true });
      a.addEventListener('error', () => no(a.error), { once: true });
      a.load();
    });
    return a;
  })().catch(() => null);
  const late = new Promise<null>(ok => setTimeout(() => ok(null), wait));
  return Promise.race([ready, late]);
}

/** Plays a loaded line (stopping any other). False if the browser won't play sound yet (no tap so far) or it's muted. */
export async function playVoice(a: HTMLAudioElement): Promise<boolean> {
  if (isMuted()) return false;
  stopVoice(); current = a;
  try { await a.play(); return true; } catch { if (current === a) current = null; return false; }
}
