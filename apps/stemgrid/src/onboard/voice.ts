/* Max's voice, for now the browser's own speech (Web Speech API): an English voice, pitched up a little so he sounds
   like a cartoon kid. It differs by device. A browser with no speech, or one that won't speak yet (no tap so far),
   falls back to Say's typing blips. Only one line plays at a time; muting stops it. */
import { isMuted, onMute } from './sound';

/** A line ready to speak. duration is an estimate in seconds (speech gives no length up front). */
export type Line = { text: string; duration: number; pause(): void };

const PITCH = 1.35, RATE = 1.05;
const synth = () => (typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null);
let current: Line | null = null;

onMute(() => stopVoice());

/** Stops the line playing now (or only `l`, if it's still the one playing). */
export function stopVoice(l?: Line) {
  if (current && (!l || l === current)) { current = null; synth()?.cancel(); }
}

// voices load late in Chrome: wait for them once, at most a second
let voices: Promise<SpeechSynthesisVoice[]> | null = null;
const loadVoices = () => voices ??= new Promise(ok => {
  const s = synth(); if (!s) return ok([]);
  const now = s.getVoices(); if (now.length) return ok(now);
  const t = setTimeout(() => ok(s.getVoices()), 1000);
  s.addEventListener('voiceschanged', () => { clearTimeout(t); ok(s.getVoices()); }, { once: true });
});

/** The friendliest English voice the device has. */
function pick(all: SpeechSynthesisVoice[]) {
  const en = all.filter(v => /^en(-|_|$)/i.test(v.lang));
  const liked = [/samantha/i, /google us english/i, /aria|jenny|ana/i, /karen|moira|tessa/i];
  for (const re of liked) { const v = en.find(v => re.test(v.name)); if (v) return v; }
  return en.find(v => v.default) ?? en[0] ?? all[0] ?? null;
}

/** A line, ready to speak, or null (muted, no speech, or nothing to say). */
export async function loadVoice(text: string): Promise<Line | null> {
  if (isMuted() || !synth() || !text.trim()) return null;
  await loadVoices();
  const words = text.trim().replace(/\s+/g, ' ');
  const line: Line = { text: words, duration: (words.length * 0.068) / RATE, pause: () => stopVoice(line) };
  return line;
}

/** Speaks a line (stopping any other). False if the browser won't speak yet (no tap so far) or it's muted. */
export async function playVoice(l: Line): Promise<boolean> {
  const s = synth();
  if (isMuted() || !s) return false;
  stopVoice(); s.cancel(); current = l;
  const u = new SpeechSynthesisUtterance(l.text);
  const v = pick(await loadVoices()); if (v) { u.voice = v; u.lang = v.lang; }
  u.pitch = PITCH; u.rate = RATE;
  u.onend = () => { if (current === l) current = null; };
  const started = await new Promise<boolean>(ok => {
    const t = setTimeout(() => ok(false), 1200);   // never started (blocked before a tap): fall back to blips
    u.onstart = () => { clearTimeout(t); ok(true); };
    u.onerror = () => { clearTimeout(t); ok(false); };
    s.speak(u);
  });
  if (!started && current === l) { current = null; s.cancel(); }
  return started;
}
