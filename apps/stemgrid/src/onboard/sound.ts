/* Little sounds, made on the spot with Web Audio (no files): taps, right and wrong, Max's voice blips, the snap of
   a part going in, and the fanfares. Off when the learner mutes it (kept in localStorage['sg:sound']). */
let ctx: AudioContext | null = null, master: GainNode | null = null;
let muted = typeof localStorage !== 'undefined' && localStorage.getItem('sg:sound') === 'off';

const muteHooks = new Set<() => void>();

export const isMuted = () => muted;
export function setMuted(on: boolean) {
  muted = on;
  try { localStorage.setItem('sg:sound', on ? 'off' : 'on'); } catch { /* fine */ }
  if (on) muteHooks.forEach(f => f());
}
/** Runs when the learner mutes (Max's voice stops mid-line). */
export function onMute(f: () => void) { muteHooks.add(f); return () => { muteHooks.delete(f); }; }

/* The browser only lets sound start after a tap or key press, and can pause it again later (Safari "interrupts" it
   while speech plays or the tab is hidden). So: build the context on the first gesture anywhere on the page, resume it
   on every gesture while it isn't running, and rebuild it if the browser closed it. A compressor lets the sounds sit
   loud next to Max's voice without clipping. */
function build() {
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  const squash = ctx.createDynamicsCompressor();
  squash.threshold.value = -14; squash.knee.value = 10; squash.ratio.value = 4; squash.attack.value = 0.003; squash.release.value = 0.15;
  master = ctx.createGain(); master.gain.value = 0.7; master.connect(squash); squash.connect(ctx.destination);
  return ctx;
}

function wake() {
  if (muted || typeof window === 'undefined') return;
  if (!ctx || ctx.state === 'closed') build();
  if (ctx && ctx.state !== 'running') ctx.resume().catch(() => { /* waits for the next gesture */ });
}

if (typeof window !== 'undefined') {
  for (const ev of ['pointerdown', 'keydown', 'touchend'] as const) window.addEventListener(ev, wake, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); });
}

function audio() {
  if (muted || typeof window === 'undefined') return null;
  if (!ctx || ctx.state === 'closed') build();
  if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq: number, at: number, dur: number, { type = 'sine' as OscillatorType, vol = 0.5, to = 0, attack = 0.008 } = {}) {
  const a = audio(); if (!a || !master) return;
  const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}

function noise(at: number, dur: number, vol = 0.2, freq = 1800) {
  const a = audio(); if (!a || !master) return;
  const t = a.currentTime + at, n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(master); s.start(t);
}

/* a burst of noise whose pitch slides from f0 to f1: wind, rockets, swooshes */
function sweep(at: number, dur: number, vol: number, f0: number, f1: number, q = 1.2) {
  const a = audio(); if (!a || !master) return;
  const t = a.currentTime + at, n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = buf; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.02);
}

export const sfx = {
  /* the rewards' big show (party-stage) */
  zoom: () => { sweep(0, 0.7, 0.5, 300, 2400); tone(220, 0, 0.6, { type: 'sawtooth', vol: 0.05, to: 660 }); },
  pass: () => sweep(0, 0.55, 0.55, 2600, 260, 1.6),
  spiral: () => [1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637].forEach((f, i) => tone(f, i * 0.11, 0.16, { type: 'triangle', vol: 0.12 })),
  land: () => { tone(150, 0, 0.45, { vol: 0.6, to: 40 }); noise(0, 0.35, 0.7, 380); tone(1568, 0.06, 0.4, { vol: 0.18 }); tone(2093, 0.1, 0.5, { vol: 0.14 }); },
  ignite: () => { sweep(0, 0.5, 0.35, 160, 420, 0.8); tone(70, 0, 0.5, { type: 'sawtooth', vol: 0.06, to: 110, attack: 0.1 }); },
  launch: () => { tone(110, 0, 0.5, { vol: 0.5, to: 45 }); noise(0, 0.3, 0.6, 300); sweep(0.02, 1.1, 0.6, 220, 3200, 0.9); tone(330, 0.05, 0.9, { type: 'triangle', vol: 0.12, to: 1320 }); },
  twinkle: () => { tone(2093, 0, 0.25, { vol: 0.22 }); tone(3136, 0.07, 0.35, { vol: 0.16 }); tone(4186, 0.14, 0.4, { vol: 0.08 }); },

  /** a button press: a short, soft pop */
  tap: () => { tone(900, 0, 0.07, { type: 'sine', vol: 0.4, to: 520 }); noise(0, 0.025, 0.25, 3000); },
  /** choosing an answer or grabbing a piece: a bubbly blip that rises */
  pick: () => { tone(560, 0, 0.09, { type: 'sine', vol: 0.45, to: 1120 }); tone(1680, 0.035, 0.06, { type: 'triangle', vol: 0.12 }); },
  /** a right answer: a bright two-note chime with a sparkle */
  right: () => { tone(1047, 0, 0.16, { vol: 0.5 }); tone(1568, 0.1, 0.32, { vol: 0.48 }); tone(2093, 0.1, 0.3, { type: 'triangle', vol: 0.12 }); tone(3136, 0.16, 0.25, { vol: 0.06 }); },
  /** a wrong answer: a soft, low double bonk (never harsh) */
  wrong: () => { tone(330, 0, 0.16, { type: 'triangle', vol: 0.45, to: 260 }); tone(247, 0.14, 0.26, { type: 'triangle', vol: 0.45, to: 185 }); tone(124, 0.14, 0.26, { type: 'sine', vol: 0.3 }); },
  match: () => { tone(988, 0, 0.09, { vol: 0.35 }); tone(1480, 0.05, 0.12, { vol: 0.25 }); },
  snap: () => { noise(0, 0.05, 0.5, 2600); tone(320, 0, 0.08, { type: 'triangle', vol: 0.3, to: 180 }); },
  whoosh: () => noise(0, 0.28, 0.25, 900),
  pop: () => { noise(0, 0.32, 0.8, 700); tone(160, 0, 0.3, { type: 'sawtooth', vol: 0.18, to: 60 }); },
  hum: () => { tone(110, 0, 0.9, { type: 'sine', vol: 0.18, attack: 0.2 }); tone(660, 0.05, 0.5, { vol: 0.2, to: 990 }); },
  blip: (i = 0) => tone(520 + ((i * 37) % 5) * 55, 0, 0.045, { type: 'triangle', vol: 0.06 }),
  fanfare: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.28 + (i === 3 ? 0.3 : 0), { type: 'triangle', vol: 0.32 })),
  level: () => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.07, 0.3, { type: 'triangle', vol: 0.26 })),
  flame: () => { noise(0, 0.5, 0.25, 500); tone(300, 0.05, 0.5, { vol: 0.25, to: 900 }); },
  count: () => tone(1180, 0, 0.05, { type: 'triangle', vol: 0.18 }),
  click: () => { noise(0, 0.03, 0.5, 3400); tone(1500, 0, 0.03, { type: 'square', vol: 0.06 }); },
  unclick: () => { noise(0, 0.025, 0.3, 2600); tone(1100, 0, 0.025, { type: 'square', vol: 0.04 }); },
  /** a piece turning a quarter: a ratchet click */
  turn: () => { noise(0, 0.04, 0.55, 2200); tone(700, 0, 0.05, { type: 'triangle', vol: 0.25, to: 900 }); },
  zap: () => tone(260, 0.02, 0.22, { type: 'sawtooth', vol: 0.06, to: 1200 }),
  /** a mystery-box tap: a thump and a zap that climb with each tap (n = 1, 2) */
  charge: (n = 1) => { noise(0, 0.14, 0.6, 500 + n * 400); tone(140, 0, 0.22, { vol: 0.4, to: 60 }); tone(330 + n * 220, 0.02, 0.3, { type: 'sawtooth', vol: 0.07, to: 900 + n * 500 }); tone(1200 + n * 400, 0.08, 0.18, { type: 'triangle', vol: 0.12 }); },
  tick: () => tone(2200, 0, 0.018, { type: 'square', vol: 0.04 }),
};
