// The mascot floating among the parts, on a transparent canvas, for use inside another page.
//   const m = mount(canvas, { theme: 'orange', still: false });  m.plug(2);  m.destroy();
// Left alone, it plugs a cable into one part after another. Tap a part to choose it; tap or drag the mascot to play.
import * as THREE from 'three';
import { createMascot } from './mascot.js';
import { createParts } from './parts.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k);
const outBack = k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
const REST = ['happy', 'curious', 'love', 'happy'], POKED = ['laughing', 'love', 'surprised'];
const CORD = 0.042;
// where everything sits, in units: wide screens fan the parts out either side, tall ones ring them round the mascot
const WIDE = { w: 9.6, h: 5.4, bottom: -2.72, me: [0, -1.32, 0.9], led: [-2.6, 0.06, 0.1], resistor: [-3.7, -0.95, 0.2], chip: [-2.3, -1.92, 0.3], motor: [2.6, 0.02, 0], battery: [3.75, -0.95, 0.1], buzzer: [2.3, -1.95, 0.3] };
const TALL = { w: 5.2, h: 8.2, bottom: -2.75, me: [0, -0.1, 1], led: [-1.72, 1.1, 0.1], motor: [1.8, 1.04, 0], buzzer: [1.92, -0.6, 0.3], battery: [0.1, 2.1, -0.2], resistor: [0.25, -2.12, 0.4], chip: [-1.88, -0.72, 0.3] };

export function mount(canvas, { theme = 'orange', still = false } = {}) {
  const T = THEMES[theme];
  const renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
 
 
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.5;
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.2);
  key.position.set(-1.6, 5.4, 4.4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 14 });
  rim.position.set(3, 2, -4); scene.add(new THREE.HemisphereLight('#ffffff', T.bounce, 0.8), key, rim);

  const mascot = createMascot(); mascot.theme(theme, true);
  const holder = new THREE.Group(), turn = new THREE.Group(); mascot.object.position.y = -1.15; turn.add(mascot.object); holder.add(turn); scene.add(holder);
  const parts = createParts(); parts.forEach(p => scene.add(p.g));
  const ears = ['Ear_L', 'Ear_R'].map(n => mascot.object.getObjectByName(n));

  /* the cable, and the current inside it */
  const N = 40, RAD = 8, pos = new Float32Array((N + 1) * (RAD + 1) * 3), nor = pos.slice(), idx = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < RAD; j++) { const a = i * (RAD + 1) + j, b = a + RAD + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); cg.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); cg.setIndex(idx);
  const cord = new THREE.Mesh(cg, new THREE.MeshPhysicalMaterial({ color: '#2b211c', roughness: 0.4, clearcoat: 0.4, side: THREE.DoubleSide })); cord.frustumCulled = false; scene.add(cord);
  const plug = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.1, 8, 20), cord.material); scene.add(plug);
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.056, 14, 12), new THREE.MeshBasicMaterial({ color: '#ffc928', toneMapped: false }), 12); beads.frustumCulled = false; scene.add(beads);
  const curve = new THREE.CubicBezierCurve3();
  const v = new THREE.Vector3(), w = new THREE.Vector3(), tan = new THREE.Vector3(), side = new THREE.Vector3(), up = new THREE.Vector3(), bead = new THREE.Object3D(), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);

  let active = -1, pending = -1, reach = 0, lit = false, clock = 0, born = 0, wait = 1.5, next = 0, rests = 0, pokes = 0, hover = -1, full = false, L = WIDE;
  function cable(t) {
    const on = active >= 0 && reach > 0.01; cord.visible = plug.visible = on; beads.visible = on && lit;
    if (!on) return;
    const p = parts[active], s = p.at.x < 0 ? -1 : 1;
    ears[s < 0 ? 0 : 1].getWorldPosition(curve.v0); p.g.getWorldPosition(curve.v3);
    v.subVectors(curve.v0, curve.v3).normalize(); curve.v3.addScaledVector(v, 0.4);
    const len = curve.v0.distanceTo(curve.v3);
    curve.v1.copy(curve.v0).add(w.set(s * (0.3 + len * 0.35), -0.1, 0));
    curve.v2.copy(curve.v3).addScaledVector(v, len * 0.45).add(w.set(s * 0.15, 0.05 * Math.sin(t * 3), 0));
    const n = Math.max(2, Math.round(len / 0.24)); beads.count = Math.min(12, n);
    const k = smooth(clamp(reach, 0, 1));
    for (let i = 0; i <= N; i++) {
      const u = i / N * k; curve.getPoint(u, v); curve.getTangent(u, tan); side.crossVectors(tan, Z).normalize(); up.crossVectors(side, tan);
      for (let j = 0; j <= RAD; j++) {
        const a = j / RAD * Math.PI * 2, c = Math.cos(a), d = Math.sin(a), q = (i * (RAD + 1) + j) * 3;
        nor[q] = side.x * c + up.x * d; nor[q + 1] = side.y * c + up.y * d; nor[q + 2] = side.z * c + up.z * d;
        pos[q] = v.x + nor[q] * CORD; pos[q + 1] = v.y + nor[q + 1] * CORD; pos[q + 2] = v.z + nor[q + 2] * CORD;
      }
    }
    cg.attributes.position.needsUpdate = cg.attributes.normal.needsUpdate = true;
    plug.position.copy(v); plug.quaternion.setFromUnitVectors(Y, tan);
    for (let i = 0; i < beads.count; i++) { curve.getPoint((i / beads.count + t * 0.55) % 1, bead.position); bead.position.z += 0.02; bead.updateMatrix(); beads.setMatrixAt(i, bead.matrix); }
    beads.instanceMatrix.needsUpdate = true;
  }
  function begin() { active = pending; pending = -1; reach = 0; lit = false; wait = 9; mascot.set('happy'); }
  function select(i) {
    if (full) return;
    if (i === active && lit) { wait = 3.2; return; }
    if (i === active && pending < 0) return;
    pending = i; if (active < 0) begin();
  }

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  function resize() {                                  // everything fits whatever shape the canvas is
    const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H;
    L = camera.aspect < 1.1 ? TALL : WIDE; parts.forEach(p => p.at.set(...L[p.name]));
    const t = 2 * Math.tan(13 * Math.PI / 180), d = Math.max(L.h / t, L.w / (t * camera.aspect)), mid = L.bottom + d * t / 2 - Math.max(0, d * t - L.h) * 0.3;   // the scene stands near the bottom edge
    camera.position.set(0, mid + 0.3, d); camera.lookAt(0, mid, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }

  /* play */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), targets = [...mascot.pickables, ...parts.flatMap(p => p.hit)];
  let down = null, yaw = 0, vel = 0;
  const hit = e => {
    const r = canvas.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(ptr, camera);
    const h = ray.intersectObjects(targets, false)[0]; return h ? h.object.userData.part ?? 'me' : null;
  };
  const move = e => {
    if (down?.what === 'me') { const dx = (e.clientX - down.x) * 0.011; down.x = e.clientX; down.far += Math.abs(dx); yaw += dx; vel = 0; return; }
    if (e.pointerType === 'touch') return;
    const h = e.target === canvas ? hit(e) : null; hover = typeof h === 'number' ? h : -1; canvas.style.cursor = h === 'me' ? 'grab' : h != null ? 'pointer' : '';
    if (active < 0) { const r = canvas.getBoundingClientRect(); mascot.lookAt(clamp((e.clientX - r.left - r.width / 2) / innerWidth * 2.4, -1, 1), clamp((e.clientY - r.top - r.height / 2) / innerHeight * 2, -1, 1)); }
  };
  const press = e => { if (e.button || still) return; const what = hit(e); if (what == null) return; down = { what, x: e.clientX, far: 0 }; canvas.setPointerCapture(e.pointerId); if (what === 'me') canvas.style.cursor = 'grabbing'; };
  const lift = e => {
    if (!down) return; const d = down; down = null; canvas.style.cursor = ''; if (e.type !== 'pointerup' || d.far > 0.06) return;
    if (d.what !== 'me') { parts[d.what].pokeV += 5; select(d.what); return; }
    mascot.poke(); if (active < 0 || lit) { mascot.set(POKED[pokes++ % POKED.length]); wait = Math.max(wait, 2.6); }
  };
  addEventListener('pointermove', move); canvas.addEventListener('pointerdown', press); canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);

  function step(dt) {
    clock += dt; born += dt; wait -= dt;
    // the cable's little story: reach out, power up, let go, rest
    if (active >= 0) {
      const a = parts[active].at; mascot.lookAt(clamp((a.x - L.me[0]) / 1.8, -1, 1), clamp((L.me[1] + 0.3 - a.y) / 1.5, -1, 1));
      if (full || pending >= 0 || wait <= 0) {
        lit = false; reach -= dt * 3.2;
        if (reach <= 0) { active = -1; mascot.lookAt(0, 0); if (full) pending = -1; else if (pending >= 0) begin(); else { mascot.set(REST[rests++ % REST.length]); wait = 2.2; } }
      } else if (reach < 1) {
        reach += dt * 1.7;
        if (reach >= 1) { reach = 1; lit = true; wait = 3.8; parts[active].pokeV += 4; mascot.set(parts[active].mood); }
      }
    } else if (wait <= 0 && !full) { pending = next++ % parts.length; begin(); }

    parts.forEach((p, i) => {
      const t = clock, ph = i * 1.7, k = still ? 1 : clamp((born - 0.25 - i * 0.09) / 0.75, 0, 1), e = k ? outBack(k) : 0, d = p.body.userData;
      p.power += ((full || (lit && active === i) ? 1 : 0) - p.power) * (1 - Math.exp(-9 * dt));
      p.pokeV += -p.poke * 160 * dt; p.pokeV *= Math.exp(-7 * dt); p.poke = clamp(p.poke + p.pokeV * dt, -0.25, 0.3);
      p.tick(t, p.power);
      p.g.position.set(...L.me).setZ(0).lerp(p.at, 0.15 + 0.85 * e);
      p.g.position.y += 0.07 * Math.sin(t * 1.3 + ph) + (d.lift ?? 0); p.g.position.x += 0.04 * Math.sin(t * 0.9 + ph * 2) + (d.shake ?? 0);
      p.g.rotation.set(0.1 + 0.1 * Math.sin(t * 0.8 + ph), -p.at.x * 0.12 + 0.2 * Math.sin(t * 0.7 + ph), p.tilt + 0.1 * Math.sin(t + ph) + (d.wag ?? 0) + (1 - k) * 3);
      p.g.scale.setScalar(Math.max(0.001, e * (1 + p.poke + (hover === i ? 0.08 : 0))));
    });
    holder.scale.setScalar(Math.max(0.001, L.me[2] * (still ? 1 : outBack(clamp(born / 0.7, 0, 1)))));
    holder.position.x = L.me[0]; holder.position.y = L.me[1] + 0.06 * Math.sin(clock * 1.5); holder.rotation.z = 0.03 * Math.sin(clock * 1.1);
    if (down?.what !== 'me') { yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); vel += -yaw * 38 * dt; vel *= Math.exp(-7 * dt); yaw += vel * dt; }
    turn.rotation.y = yaw;
    mascot.update(dt, camera); scene.updateMatrixWorld(true); cable(clock);
  }
  let last = performance.now(), running = false, raf = 0;
  const frame = now => { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame); };
  const run = on => { on = on && !still; if (on === running) return; running = on; cancelAnimationFrame(raf); if (on) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  let seen = true; const gate = () => run(seen && !document.hidden);
  const ro = new ResizeObserver(() => { resize(); renderer.render(scene, camera); }), io = new IntersectionObserver(es => { seen = es[es.length - 1].intersectionRatio > 0.002; gate(); }, { threshold: [0, 0.002, 0.01] });

  resize();
  mascot.set('happy', true); mascot.still(); step(still ? 0.05 : 0); renderer.render(scene, camera);
  renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate); gate();

  return {
    parts: parts.map(p => p.name), plug: select,
    /* power every part at once */
    all(on) {
      if (on === full) return; full = on;
      if (still) { for (let i = 0; i < 12; i++) step(0.05); renderer.render(scene, camera); return; }
      mascot.set(on ? 'celebrating' : 'happy'); if (on) parts.forEach(p => { p.pokeV += 4; }); else if (active < 0) wait = 2;
    },
    get state() { return { active, lit, emotion: mascot.emotion }; },
    destroy() {
      run(false); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate); removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerdown', press); canvas.removeEventListener('pointerup', lift); canvas.removeEventListener('pointercancel', lift);
      scene.traverse(o => { o.geometry?.dispose(); for (const m of [o.material].flat()) m?.dispose?.(); }); renderer.dispose();
    },
  };
}
