// Max on his own, the voice of the onboarding. The page moves the canvas around (big in the middle, small beside a
// question, popping up from the bottom); the scene just keeps Max framed, alive and reacting. Transparent canvas,
// made for a white page.
//   const g = guide(canvas, { theme, still, onTap, character });   character: the learner's pick (buddy.js); Max if none
//   g.mood('wave'); g.say(1800); g.hop(); g.jump(); g.enter(); g.pause(true); g.destroy();
import * as THREE from 'three';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import { actor } from './actor.js';
import { figure } from './buddy.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// a tap on him plays one of these at random (never the same twice running), then he goes back to how he was
const REACT = ['laughing', 'love', 'surprised', 'winking', 'cool', 'excited', 'celebrating', 'charging', 'thinking'];

/** Points the guide's camera (fov 22, aspect already set) at Max. The party stage uses it too, to stand its own Max
    exactly where this one is drawn. */
export function frameGuide(camera) {
  const top = 3.55, bottom = -0.3, wide = 2.9, t = Math.tan(11 * Math.PI / 180);
  const d = Math.max((top - bottom) / (2 * t), wide / (2 * t * camera.aspect));
  const mid = (top + bottom) / 2;
  camera.position.set(0, mid + 0.6, d); camera.lookAt(0, mid, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
}

export function guide(canvas, { theme = 'orange', still = false, onTap, character } = {}) {
  const T = THEMES[theme], renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.1);
  key.position.set(-1.6, 7, 4.4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 8; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 4, bottom: -2, near: 1, far: 16 });
  rim.position.set(3, 4, -4); scene.add(new THREE.HemisphereLight('#ffffff', '#ffd2a8', 0.85), key, rim);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(2.2, 48), new THREE.ShadowMaterial({ color: '#5a3a24', opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  const mascot = figure(character); mascot.theme(theme, true);
  mascot.object.traverse(o => { if (o.isMesh) o.castShadow = true; });
  const me = actor(mascot); scene.add(me.root);

  // framed from the feet to well above the head, so hops and confetti stay in the picture
  const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 60);
  function resize() {
    const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; frameGuide(camera);
  }

  const move = e => {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    me.pointer(clamp((e.clientX - (r.left + r.width / 2)) / 600, -1, 1), clamp((e.clientY - (r.top + r.height * 0.35)) / 500, -1, 1));
  };
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let react = -1, back = 0;
  const tap = e => {
    const r = canvas.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    ray.setFromCamera(ptr, camera); if (!ray.intersectObjects(mascot.pickables, true).length) return;
    let i = Math.floor(Math.random() * (react < 0 ? REACT.length : REACT.length - 1)); if (react >= 0 && i >= react) i++; react = i;
    const was = back ? back.was : mascot.emotion; clearTimeout(back?.t);
    me.poke(); me.hop(0.35, REACT[i]);
    back = { was, t: setTimeout(() => { back = 0; if (mascot.emotion !== was) me.mood(was); }, 2200) };
    onTap?.();
  };
  addEventListener('pointermove', move); canvas.addEventListener('click', tap);

  let last = 0, running = false, raf = 0, paused = false, seen = true;
  const step = dt => { me.update(dt, camera); scene.updateMatrixWorld(true); };
  const frame = now => { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame); };
  const gate = () => { const go = seen && !paused && !document.hidden && !still; if (go === running) return; running = go; cancelAnimationFrame(raf); if (go) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => { resize(); renderer.render(scene, camera); });
  const io = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; gate(); });
  resize(); mascot.set('happy', true); mascot.still(); step(0); renderer.render(scene, camera);
  renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate); gate();

  return {
    mood: id => me.mood(id), say: ms => me.say(ms), hush: () => me.hush(), hop: (h, m) => me.hop(h, m), jump: m => me.jump(m),
    enter: m => { if (still) { me.mood(m ?? 'wave'); return; } me.enter(m); }, look: (x, y) => me.look(x, y), face: r => me.face(r),
    pause(on) { paused = on; gate(); },
    get ready() { return renderer.ready; }, get emotion() { return mascot.emotion; },
    destroy() {
      seen = false; gate(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate);
      removeEventListener('pointermove', move); canvas.removeEventListener('click', tap);
      scene.traverse(o => { o.geometry?.dispose(); for (const m of [o.material].flat()) m?.dispose?.(); }); renderer.dispose();
    },
  };
}
