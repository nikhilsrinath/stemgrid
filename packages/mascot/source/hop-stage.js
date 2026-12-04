// Max hops along a row of words in the page, pressing each one down as he lands. Transparent canvas laid over them.
//   const m = hop(canvas, { theme, still, moods, spots, onLand, onPress });  m.to(1);  m.destroy();
// spots(): [{ x, y, h }] in canvas pixels: the middle of a word's top edge, and how tall its letters are.
import * as THREE from 'three';
import { createMascot } from './mascot.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k);
const DWELL = 3.4, CROUCH = 0.18;

export function hop(canvas, { theme = 'orange', still = false, moods, spots, onLand, onPress }) {
  const T = THEMES[theme], renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
 
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.5;
  const mascot = createMascot(); mascot.theme(theme, true);
  const me = new THREE.Group(), turn = new THREE.Group(); mascot.object.position.y = -1.15; turn.position.y = 1.15; turn.add(mascot.object); me.add(turn); scene.add(me);
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.2);
  key.position.set(-1.6, 6, 4.4); key.target = me; key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 4, bottom: -3, near: 1, far: 14 });
  rim.position.set(3, 4, -4); scene.add(new THREE.HemisphereLight('#ffffff', T.bounce, 0.8), rim); me.add(key);

  let S = [], W = 1, H = 1, u = 60, at = -1, want = 0, mode = 'off', t = 0, air = 1, flip = 0, queue = -1, seen = false, sway = 0;
  const from = { x: 0, y: 0 }, press = [], pv = [], home = i => ({ x: S[i].x, y: S[i].y + (press[i] ?? 0) * S[i].h });
  const camera = new THREE.PerspectiveCamera(14, 1, 1, 400);
  function resize() {                                  // one unit is u pixels at the words' depth; y runs up from the canvas's bottom
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    W = w; H = h; S = spots(); u = S[0].h * (W < 700 ? 2.7 : 2.15) / 2.75;
    renderer.setSize(W, H, false); camera.aspect = W / H;
    const d = H / u / (2 * Math.tan(7 * Math.PI / 180)); camera.position.set(0, 0, d); camera.far = d + 30; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }
  function leap(i) { want = i; mode = 'crouch'; t = 0; mascot.set('leap'); }
  function to(i) { if (still || i === at && mode === 'stay') { queue = -1; return; } if (mode === 'stay') leap(i); else queue = i; }
  function put(px, py) { me.position.set((px - W / 2) / u, (H / 2 - py) / u, 0); }
  function step(dt) {
    t += dt;
    if (!S.length) return;
    for (let i = 0; i < S.length; i++) {               // the words are springs
      const goal = at === i && (mode === 'stay' || mode === 'crouch') ? (mode === 'crouch' ? 0.15 : 0.07) : 0;
      press[i] ??= 0; pv[i] = ((pv[i] ?? 0) - (press[i] - goal) * 260 * dt) * Math.exp(-9 * dt); press[i] = clamp(press[i] + pv[i] * dt, -0.12, 0.34); onPress?.(i, press[i]);
    }
    if (mode === 'off') { if (seen) { mode = 'air'; t = 0; air = 0.75; flip = 0; want = 0; from.x = S[0].x; from.y = -S[0].h; mascot.set('leap'); } }
    if (mode === 'stay') {
      const p = home(at); put(p.x, p.y);
      if (queue >= 0 && queue !== at) { const q = queue; queue = -1; leap(q); } else if (t > DWELL) leap((at + 1) % S.length);
    } else if (mode === 'crouch') {
      const p = home(at); put(p.x, p.y);
      if (t > CROUCH) { from.x = p.x; from.y = p.y; const far = Math.abs(want - at); air = 0.62 + 0.16 * far; flip = far > 1 || want < at ? Math.sign(S[want].x - p.x) : 0; pv[at] = -2.5; mode = 'air'; t = 0; }
    }
    let k = 0;
    if (mode === 'air') {
      k = clamp(t / air, 0, 1); const p = home(want), drop = at < 0;
      put(from.x + (p.x - from.x) * k, drop ? from.y + (p.y - from.y) * k * k : from.y + (p.y - from.y) * k - S[want].h * (0.75 + 0.2 * air) * 4 * k * (1 - k));
      if (k >= 1) { at = want; mode = 'stay'; t = 0; pv[at] = 4.6; mascot.poke(); mascot.set(moods[at]); onLand?.(at); if (queue === at) queue = -1; }
    }
    const lean = mode === 'air' && at >= 0 ? Math.sign(S[want].x - from.x) : 0; sway += (lean - sway) * (1 - Math.exp(-10 * dt));
    turn.rotation.set(0, sway * 0.5, -flip * Math.PI * 2 * smooth(k) * (mode === 'air' ? 1 : 0) - sway * 0.1);
    me.visible = mode !== 'off'; mascot.update(dt, camera); scene.updateMatrixWorld(true);
  }
  const move = e => { if (e.pointerType === 'touch' || !S.length || at < 0) return; const r = canvas.getBoundingClientRect(); mascot.lookAt(clamp((e.clientX - r.left - S[at].x) / 500, -1, 1), clamp((e.clientY - r.top - S[at].y + S[at].h) / 400, -1, 1)); };
  addEventListener('pointermove', move);

  let last = 0, running = false, raf = 0, near = false;
  const frame = now => { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame); };
  const gate = () => { const g = near && !document.hidden && !still; if (g === running) return; running = g; cancelAnimationFrame(raf); if (g) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const draw = () => { if (still) { at = 0; mode = 'stay'; t = 0; step(0.001); } renderer.render(scene, camera); };
  const ro = new ResizeObserver(() => { resize(); draw(); }), io = new IntersectionObserver(es => { const e = es[es.length - 1]; near = e.isIntersecting; if (e.intersectionRatio > 0.45) seen = true; gate(); }, { threshold: [0, 0.5] });
  resize();
  mascot.set(still ? 'happy' : 'leap', true); mascot.still(); if (still) { onLand?.(0); } me.visible = still; draw();
  renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate);

  return {
    to, get state() { return { at, mode, emotion: mascot.emotion }; },
    destroy() {
      near = false; gate(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate); removeEventListener('pointermove', move);
      scene.traverse(o => { o.geometry?.dispose(); for (const m of [o.material].flat()) m?.dispose?.(); }); renderer.dispose();
    },
  };
}
