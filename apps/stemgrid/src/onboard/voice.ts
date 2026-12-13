/* Max's voice: ElevenLabs, through /api/voice (one voice that sounds the same on every device). The browser's own
   speech is gone (owner, 10 Dec 2026). Until the ElevenLabs key is set the route answers 204: Max stays silent and
   Say's typing blips stand in, and after that first 204 nothing more is asked for this visit.
   To switch it on: set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID (and SUPABASE_SECRET_KEY to keep each line once).
   Only one line plays at a time; muting stops it. */
import { isMuted, onMute } from './sound';

/** A line ready to play. duration in seconds. */
export type Line = { text: string; duration: number; pause(): void; audio: HTMLAudioElement };

let off = false;                                   // the route said there's no voice: don't ask again this visit
let current: Line | null = null;
const loading = new Map<string, Promise<HTMLAudioElement | null>>();

onMute(() => stopVoice());

/** Stops the line playing now (or only `l`, if it's still the one playing). */
export function stopVoice(l?: Line) {
  if (current && (!l || l === current)) { current.audio.pause(); current = null; }
}

function fetchLine(text: string) {
  if (!loading.has(text)) loading.set(text, (async () => {
    const r = await fetch(`/api/voice?text=${encodeURIComponent(text)}`);
    if (r.status === 204) { off = true; return null; }
    if (!r.ok) return null;
    const a = new Audio(URL.createObjectURL(await r.blob())); a.preload = 'auto';
    await new Promise<void>((ok, no) => {
      if (a.readyState >= 3) return ok();
      a.addEventListener('canplaythrough', () => ok(), { once: true });
      a.addEventListener('error', () => no(a.error), { once: true });
      a.load();
    });
    return a;
  })().catch(() => { loading.delete(text); return null; }));
  return loading.get(text)!;
}

/** A line, ready to play, or null (no voice yet, muted, or too slow: waits at most `wait` ms). */
export async function loadVoice(text: string, wait = 3000): Promise<Line | null> {
  const words = text.trim().replace(/\s+/g, ' ');
  if (off || isMuted() || typeof Audio === 'undefined' || !words) return null;
  const late = new Promise<null>(ok => setTimeout(() => ok(null), wait));
  const a = await Promise.race([fetchLine(words), late]);
  if (!a) return null;
  const line: Line = { text: words, audio: a, duration: Number.isFinite(a.duration) ? a.duration : words.length * 0.065, pause: () => stopVoice(line) };
  return line;
}

/** Plays a line (stopping any other). False if the browser won't play sound yet (no tap so far) or it's muted. */
export async function playVoice(l: Line): Promise<boolean> {
  if (isMuted()) return false;
  stopVoice(); current = l;
  l.audio.currentTime = 0;
  l.audio.onended = () => { if (current === l) current = null; };
  try { await l.audio.play(); return true; } catch { if (current === l) current = null; return false; }
}
