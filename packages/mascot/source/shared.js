// One WebGL renderer draws every scene on the page (seven contexts would be slow to set up, and phones allow few).
// Each scene gets a small stand-in for the renderer, and its picture is copied onto its own 2D canvas.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

let gl = null, env = null, users = 0;

/* Smooth on every device: one governor watches how fast frames really come (from the render calls themselves, so only
   while something moves) and, when a device can't keep up, draws every scene at fewer pixels until it can. The motion
   is the same everywhere (every stage steps by time); only the sharpness gives way, a step at a time. Smooth means at
   least 50 frames a second, and close to the screen's own rate on a 90 or 120 Hz screen. A step down that gains
   nothing (the browser caps the rate, as iPhones do in Low Power Mode) is taken back. Once a step down holds smooth
   for a while it tries one step back up; a step up that lags again is locked out for the visit, so it never flickers
   between two. The level is remembered on the device, so the next show starts smooth instead of finding out again. */
const LEVELS = [1, 0.85, 0.72, 0.6, 0.5], FLOOR = 0.75;     // pixel-ratio multipliers; never below 0.75 px per CSS px
const KEY = 'sg:gfx', N = 36;                                // a window of frames to judge
let level = 0, ceiling = 0, bottom = LEVELS.length - 1, lastAt = 0, best = Infinity, good = 0, sinceUp = Infinity, before = 0, from = -1;
const gaps = [], refits = new Set();
try { level = Math.min(bottom, Math.max(0, Math.round(+localStorage.getItem(KEY)) || 0)); } catch { /* private mode */ }
function setLevel(l) {
  if (l === level) return;
  level = l; gaps.length = 0; good = 0;
  try { localStorage.setItem(KEY, String(l)); } catch { /* private mode */ }
  refits.forEach(f => f());
}
function pace() {
  const now = performance.now(), gap = now - lastAt;
  if (gap < 3) return;                                       // another scene drawn in the same frame
  lastAt = now;
  if (gap > 250) { gaps.length = 0; before = 0; from = -1; return; }    // it had stopped (a show began, the tab came back): start over
  gaps.push(gap); if (gaps.length < N) return;
  const s = gaps.slice().sort((x, y) => x - y), mid = s[N >> 1], p80 = s[Math.floor(N * 0.8)];
  gaps.length = 0; sinceUp++;
  best = Math.min(best, Math.max(mid, 1000 / 144));          // the screen's own frame interval, as near as frames show it
  const slow = Math.min(best * 1.45, 20), smooth = Math.min(best * 1.15, 1000 / 57);
  if (before) {                                              // the window after a step down: did it help?
    if (p80 < before * 0.92) { before = 0; from = -1; }
    else if (level - from >= 2 || level >= bottom) {         // two steps and no gain: not the pixels (a capped rate)
      bottom = from; before = 0; const back = from; from = -1; setLevel(back); return;   // put them back, go no lower
    }
  }
  if (p80 > slow && level < bottom) {                        // dropping frames: fewer pixels
    if (sinceUp <= 2) ceiling = level + 1;                   // the step up didn't hold: stay down for this visit
    if (from < 0) { from = level; before = p80; }            // (frames come in whole screen refreshes, so one step
    setLevel(level + 1);                                     //  may not show yet: judge two before giving up)
  } else if (p80 < smooth && level > ceiling && ++good >= 5) { sinceUp = 0; setLevel(level - 1); }
  else if (p80 >= smooth) good = 0;
}
/** The pixel ratio to draw at for a wanted ratio, after the governor's say. */
const effective = r => Math.max(Math.min(r, FLOOR), r * LEVELS[level]);
const WAIT = 700;           // ms: the longest softStart waits for programs to build before it draws anyway
function start() {
  gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, canvas: document.createElement('canvas') });
  gl.setPixelRatio(1); gl.setSize(2, 2, false); gl.debug.checkShaderErrors = false;         // asking for errors would wait for the compiler
  gl.toneMapping = THREE.NeutralToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap;
  const room = new RoomEnvironment(), pmrem = new THREE.PMREMGenerator(gl); env = pmrem.fromScene(room, 0.04).texture; room.dispose(); pmrem.dispose();
  gl.setScissorTest(true);
}
/* Draws a scene once, straight away, and returns the picture as a data URL (still renders, like the onboarding's
   part pictures). The scene gets the shared room lighting if it has none. */
export function snapshot(scene, camera, w, h) {
  if (!gl) start();
  scene.environment ??= env;
  const c = gl.domElement;
  if (c.width < w || c.height < h) gl.setSize(Math.max(c.width, w), Math.max(c.height, h), false);
  gl.setViewport(0, 0, w, h); gl.setScissor(0, 0, w, h); gl.setClearColor(0x000000, 0); gl.clear(); gl.render(scene, camera);
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  out.getContext('2d').drawImage(c, 0, c.height - h, w, h, 0, 0, w, h);
  return out.toDataURL('image/png');
}
export function sharedRenderer(canvas) {
  if (!gl) start(); users++;
  const ctx = canvas.getContext('2d'); let ratio = 1, ready = false, gone = false, last = null, cw = 0, ch = 0;
  // when the governor changes the level: resize the picture and draw it again at once (a still scene doesn't redraw)
  const refit = () => { if (!cw || gone) return; api.setSize(cw, ch); if (last) api.render(...last); };
  refits.add(refit);
  const api = {
    env,
    setPixelRatio(r) { ratio = r; },
    setSize(w, h) { cw = w; ch = h; const R = effective(ratio), W = Math.round(w * R), H = Math.round(h * R); if (canvas.width !== W) canvas.width = W; if (canvas.height !== H) canvas.height = H; },
    render(scene, camera) {
      last = [scene, camera]; if (!ready || gone) return;
      pace();
      const W = canvas.width, H = canvas.height, c = gl.domElement;
      if (c.width < W || c.height < H) gl.setSize(Math.max(c.width, W), Math.max(c.height, H), false);
      gl.setViewport(0, 0, W, H); gl.setScissor(0, 0, W, H); gl.render(scene, camera);
      ctx.clearRect(0, 0, W, H); ctx.drawImage(c, 0, c.height - H, W, H, 0, 0, W, H);
    },
    /* call once everything is in the scene: its programs are built in the background, and drawing starts when they are
       done, or after WAIT at the latest. Chrome sometimes never reports a finished program as done while nothing else is
       drawing (the lesson's Finale hides the page's Max, and its show sat on an empty sky for 4 s to forever), so past
       WAIT it just draws: the first frame waits for the programs to link, a brief hitch instead of a stall. */
    softStart(scene, camera) {
      const off = []; scene.traverse(o => { if (!o.visible) { off.push(o); o.visible = true; } });
      const job = gl.compileAsync(scene, camera); off.forEach(o => { o.visible = false; });
      const go = () => { if (gone || ready) return; ready = true; clearTimeout(late); if (last) api.render(...last); };
      const late = setTimeout(go, WAIT); job.then(go, go);
    },
    get ready() { return ready; },
    dispose() { if (gone) return; gone = true; refits.delete(refit); if (!--users) setTimeout(() => { if (!users && gl) { env.dispose(); gl.dispose(); gl = env = null; } }, 2000); },
  };
  return api;
}
