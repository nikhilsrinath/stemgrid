// Max introduces himself: jumps in and waves (0), juggles the parts in sunglasses (1), then the parts fly
// together into a little robot that switches on and hovers (2). Transparent canvas, for use inside a page.
//   const m = meet(canvas, { theme, still, onBoot });  m.beat(1, 1800 /* ms of talking */);  m.destroy();
import * as THREE from 'three';
import { createMascot } from './mascot.js';
import { createParts } from './parts.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k);
const outBack = k => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
// in units, floor at 0. me: Max's x on each beat; bot: the robot's x; s: their size
const WIDE = { w: 9.6, h: 5.2, me: [2.15, 2.15, 1.0], bot: 3.2, s: [1.14, 1.1, 1.1], bs: 0.84, up: 0 };
const TALL = { w: 4.6, h: 7.6, me: [0, 0, -1.06], bot: 1.06, s: [1.35, 1.2, 1], bs: 0.8, up: 0.55 };
// the robot, from the floor up, in the order it is built: part, x, y, z, turn, size
const SLOTS = [
  ['motor', -0.3, 0.52, 0, Math.PI, 0.64], ['motor2', 0.3, 0.52, 0, Math.PI, 0.64],
  ['battery', 0, 1.24, 0, 0, 1.22], ['buzzer', 0, 1.24, 0.36, 0, 0.52],
  ['resistor', -1, 0, 0, 0, 0.78], ['resistor2', 1, 0, 0, 0, 0.78],     // the arms: placed by swing()
  ['chip', 0, 2.36, 0.02, 0, 1.42], ['led', 0, 3.17, 0, 0, 0.5],
];
const STEP = 0.2, FLY = 0.75, BUILT = STEP * (SLOTS.length - 1) + FLY + 0.15;

export function meet(canvas, { theme = 'orange', still = false, onBoot } = {}) {
  const T = THEMES[theme];
  const renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
 
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.5;
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.2);
  key.position.set(-1.6, 7, 4.4); key.castShadow = true; key.shadow.mapSize.set(2048, 1024); key.shadow.radius = 6; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 5, bottom: -4, near: 1, far: 16 });
  rim.position.set(3, 4, -4); scene.add(new THREE.HemisphereLight('#ffffff', T.bounce, 0.8), key, rim);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 5), new THREE.ShadowMaterial({ color: '#7a3500', opacity: 0.2 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  const mascot = createMascot(); mascot.theme(theme, true);
  const me = new THREE.Group(), turn = new THREE.Group(); turn.add(mascot.object); me.add(turn); scene.add(me);
  const all = createParts(), twins = createParts().filter(p => p.name === 'motor' || p.name === 'resistor'); twins.forEach(p => { p.name += '2'; });
  const parts = SLOTS.map(([n]) => [...all, ...twins].find(p => p.name === n));
  parts.forEach((p, i) => {
    scene.add(p.g); p.juggle = all.indexOf(p); p.slot = SLOTS[i]; p.k = 1; p.mark = 1;
    Object.assign(p, { pos: new THREE.Vector3(), rot: 0, size: 0, from: { pos: new THREE.Vector3(), rot: 0, size: 0 } });
    p.faces = []; p.body.traverse(o => { if (o.name === 'Face') p.faces.push(o); if (o.isMesh && !o.userData.nohit) { o.castShadow = true; o.userData.part = 9; } });
  });

  let L = WIDE, beat = -1, since = 0, clock = 0, talk = 0, booted = false, on = 0, x = L.me[0], size = L.s[0], yaw = 0, vel = 0, spin = 1, inK = 0, pokes = 0;
  const out = { pos: new THREE.Vector3(), rot: 0, size: 0 };
  const swing = (s, t) => {                           // an arm, from its shoulder
    const a = s < 0 ? Math.PI + 1.0 : on > 0.5 ? 0.75 + 0.45 * Math.sin(t * 9) : -1.0;
    swing[s] = (swing[s] ?? a) + (a - (swing[s] ?? a)) * 0.25; return swing[s];
  };
  function target(p, b) {                             // where a part wants to be on this beat -> out
    const s = size;
    if (b === 1 && p.juggle >= 0) {
      const u = (clock / 2.7 + p.juggle / 6) % 1, top = 3.35;
      if (u < 0.7) { const q = u / 0.7; const a = Math.PI * q; out.pos.set(1.12 * Math.cos(a) - 0.3 * Math.cos(a) ** 9, 0.95 + (top - 0.95) * Math.sin(a) ** 0.85, 0.5); }          // up and over, clear of the head
      else { const q = (u - 0.7) / 0.3; out.pos.set(-0.82 + 1.64 * smooth(q), 0.95 - 0.2 * Math.sin(Math.PI * q), 0.62 + 0.4 * Math.sin(Math.PI * q)); }   // back, hand to hand
      out.pos.multiplyScalar(s).x += x; out.rot = clock * 2.2 + p.juggle; out.size = 0.5 * s; return;
    }
    if (b === 2) {
      const [n, sx, sy, sz, r, z] = p.slot, g = L.bs, hov = on * (0.3 + 0.1 * Math.sin(clock * 2.4));
      out.pos.set(sx, sy, sz); out.rot = r; out.size = z * g;
      if (n.startsWith('resistor')) { const a = swing(sx, clock); out.pos.set(sx * 0.36 + Math.cos(a) * 0.44, 1.56 + Math.sin(a) * 0.44, 0.06); out.rot = sx < 0 ? a - Math.PI : a; }
      if (n === 'chip' || n === 'led') { out.pos.x += on * 0.07 * Math.sin(clock * 3.2); out.rot += on * -0.09 * Math.sin(clock * 3.2); }
      out.pos.multiplyScalar(g); out.pos.y += hov; out.pos.x += L.bot; return;
    }
    out.pos.set(x, 1.2 * s, -0.3); out.rot = 0; out.size = 0;                                                                // tucked away behind Max
    if (b === 1) { out.pos.set(x, 3 * s, 0); }
  }
  function go(b, ms = 0) {
    if (b === beat) return; const was = beat; beat = b; since = 0; talk = ms / 1000; booted = false; onBoot?.(null);
    parts.forEach((p, i) => { p.from.pos.copy(p.pos); p.from.rot = Math.atan2(Math.sin(p.rot), Math.cos(p.rot)); p.from.size = p.size; p.k = 0; p.wait = b === 2 ? 0.1 + i * STEP : i * 0.05; p.mark = 0; p.rot = p.from.rot; });
    if (b === 0 && was < 0) inK = 0;
    mascot.lookAt(0, 0); mascot.set(b < 0 ? 'happy' : b === 0 ? 'wave' : b === 1 ? 'juggle' : 'present');
    if (still) { for (let i = 0; i < 90; i++) step(0.05, true); renderer.render(scene, camera); }
  }

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  function resize() {
    const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; L = camera.aspect < 1 ? TALL : WIDE;
    const t = 2 * Math.tan(13 * Math.PI / 180), d = Math.max(L.h / t, L.w / (t * camera.aspect)), mid = d * t * 0.5 - 0.5 - Math.max(0, d * t - L.h) * 0.32 - L.up * 0.4;
    camera.position.set(0, mid + 0.5, d); camera.lookAt(0, mid, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    if (beat < 0) { x = L.me[0]; size = L.s[0]; }
  }
  const v = new THREE.Vector3();
  function boot() {
    booted = true; mascot.set('celebrating'); v.set(L.bot, 1.5 * L.bs, 0).project(camera);
    onBoot?.([(v.x + 1) / 2, (1 - v.y) / 2]); parts.forEach(p => { p.pokeV += 3; });
  }

  function step(dt, quiet) {
    clock += dt; since += dt; talk = Math.max(0, talk - dt); mascot.talk(talk > 0 && !quiet);
    const ease = 1 - Math.exp(-5 * dt), bx = L.me[Math.max(0, beat)]; x += (bx - x) * ease; size += (L.s[Math.max(0, beat)] - size) * ease;
    inK = clamp(inK + (beat >= 0 ? dt / 0.75 : -dt / 0.3), 0, 1);
    me.position.set(x, -3.6 * (1 - outBack(inK)) * size, 0); me.scale.setScalar(size); me.visible = inK > 0;
    vel += -yaw * 38 * dt; vel *= Math.exp(-7 * dt); yaw += vel * dt;
    turn.rotation.set(0, yaw + clamp((x - bx) * 0.5, -0.5, 0.5), clamp((bx - x) * 0.12, -0.15, 0.15));
    if (beat === 2 && !booted && since > BUILT) boot();
    on += ((booted ? 1 : 0) - on) * (1 - Math.exp(-4 * dt));
    if (beat === 2) mascot.lookAt(booted ? 0.5 : 0.9, -0.1);
    spin = Math.min(1, spin + dt / 0.9);
    parts.forEach((p, i) => {
      p.wait -= dt; if (p.wait <= 0) p.k = Math.min(1, p.k + dt / FLY);
      target(p, beat); const k = smooth(p.k), a = p.from;
      if (p.k < 1) {
        p.pos.lerpVectors(a.pos, out.pos, k); if (beat === 2) { p.pos.y += 1.1 * Math.sin(Math.PI * k); p.pos.z += 0.7 * Math.sin(Math.PI * k); }
        p.size = a.size + (out.size - a.size) * k; p.rot = a.rot + (out.rot + (beat === 2 && out.size ? Math.PI * 2 : 0) - a.rot) * k;
      } else {
        if (!p.mark) { p.mark = 1; if (beat === 2) { p.pokeV += 4; if (!booted && !quiet) parts.forEach((q, j) => { if (j < i) q.pokeV += 1.2; }); } }   // clunk
        p.pos.copy(out.pos); p.rot = out.rot; p.size = out.size;
      }
      if (beat === 2 && p.wait > 0 && a.size > 0) p.pos.y += 0.06 * Math.sin(clock * 5 + i);          // hanging in the air, waiting its turn
      p.pokeV += -p.poke * 160 * dt; p.pokeV *= Math.exp(-7 * dt); p.poke = clamp(p.poke + p.pokeV * dt, -0.25, 0.3);
      const bot = beat === 2 ? k : 0, want = !booted || !bot ? 0 : p.name === 'battery' ? 0 : p.name === 'buzzer' ? (clock % 2.2 < 0.9 ? 0.8 : 0) : 1;
      p.power += (want - p.power) * (1 - Math.exp(-9 * dt)); p.tick(clock, p.power);
      p.faces.forEach(f => { f.visible = bot < 0.6; });                                                // together they have one face: the chip's
      const s = p.size * (1 + p.poke * 0.7); p.g.visible = p.size > 0.01; p.g.scale.setScalar(Math.max(0.001, s));
      p.g.position.copy(p.pos); p.g.rotation.set(0, 0, p.rot);
      if (bot > 0) {                                                                                   // the whole robot faces Max a little, and spins when tapped
        const ry = bot * (-0.2 + 0.1 * Math.sin(clock * 1.1) * on + smooth(spin) * Math.PI * 2), c = Math.cos(ry), n = Math.sin(ry), dx = p.pos.x - L.bot, dz = p.pos.z;
        if (p.k >= 1) p.g.position.set(L.bot + dx * c + dz * n, p.pos.y, dz * c - dx * n);
        p.g.rotation.order = 'YXZ'; p.g.rotation.y = p.k >= 1 ? ry : 0;
      }
      if (!bot) { p.g.rotation.order = 'XYZ'; p.g.rotation.y = beat === 1 ? 0.3 * Math.sin(clock + i) : 0; }
    });
    mascot.update(dt, camera); scene.updateMatrixWorld(true);
  }

  /* play: tap Max, tap the robot */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), hits = [...mascot.pickables]; parts.forEach(p => p.body.traverse(o => { if (o.userData.part === 9) hits.push(o); }));
  const pick = e => { const r = canvas.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(ptr, camera); return ray.intersectObjects(hits, false)[0]?.object; };
  const move = e => { if (e.pointerType === 'touch') return; canvas.style.cursor = pick(e) ? 'pointer' : ''; const r = canvas.getBoundingClientRect(); if (beat === 0) mascot.lookAt(clamp((e.clientX - r.left) / r.width * 2 - 1.4, -1, 1), clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1)); };
  const tap = e => {
    const o = still ? null : pick(e); if (!o) return;
    if (o.userData.part === 9) { if (booted && spin >= 1) spin = 0; parts.forEach(p => { p.pokeV += 3; }); return; }
    mascot.poke(); if (pokes++ % 2) vel += 9;
  };
  canvas.addEventListener('pointermove', move); canvas.addEventListener('click', tap);

  let last = 0, running = false, raf = 0, seen = true;
  const frame = now => { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame); };
  const gate = () => { const go = seen && !document.hidden && !still; if (go === running) return; running = go; cancelAnimationFrame(raf); if (go) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => { resize(); if (still) step(0.001, true); renderer.render(scene, camera); }), io = new IntersectionObserver(es => { seen = es[es.length - 1].intersectionRatio > 0.002; gate(); }, { threshold: [0, 0.002, 0.01] });
  resize();
  mascot.set('happy', true); mascot.still(); parts.forEach(p => { p.wait = 0; }); step(0); renderer.render(scene, camera);
  renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate); gate();

  return {
    beat: go, get state() { return { beat, booted, emotion: mascot.emotion }; },
    destroy() {
      seen = false; gate(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate);
      canvas.removeEventListener('pointermove', move); canvas.removeEventListener('click', tap);
      scene.traverse(o => { o.geometry?.dispose(); for (const m of [o.material].flat()) m?.dispose?.(); }); renderer.dispose();
    },
  };
}
