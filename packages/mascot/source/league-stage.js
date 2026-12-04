// The league tower: eight hex platforms spiral up a white column, one per league, Copper at the bottom and Legend at
// the top. Max hops up them one at a time; every platform he lands on wakes up in its league's metal and the gem over
// it bursts. The tower turns and sinks after him to keep him in view. He flips onto Legend, the crown drops onto his
// head, then he rides the spiral back down to Copper (the platforms go back to sleep as he passes) and starts again.
// Tap to hurry him along. Transparent canvas.
//   const m = league(canvas, { theme, still, onLeague });  m.destroy();     onLeague(n): 0 Copper … 7 Legend
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { createMascot } from './mascot.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import digits from './digits.json';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const outBack = k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
const inOut = k => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);

// Copper, Bronze, Silver, Gold, Platinum, Diamond, Master, Legend: [rim, plate] (Leagues.tsx uses the same colours)
const METALS = [
  ['#b8551f', '#f0965a'], ['#7f4b1e', '#c88a4c'], ['#8494a8', '#dde5ee'], ['#d99400', '#ffd542'],
  ['#3f9c98', '#c2f0ea'], ['#2f7dff', '#bfe2ff'], ['#8a2be2', '#d7a8ff'], ['#ff2d55', '#ffc53d'],
].map(m => m.map(c => new THREE.Color(c)));
const SLEEP = [new THREE.Color('#e9ddd1'), new THREE.Color('#f7f0e8')];   // a platform not reached yet: frosted cream
const NUM_SLEEP = new THREE.Color('#8f7d6e'), WHITE = new THREE.Color('#ffffff');
const LAND = ['happy', 'happy', 'excited', 'cool', 'laughing', 'excited', 'surprised', 'win'];

const N = 8, A = 0.92, H = 0.66, R = 1.42, TOP = 0.17;                     // turn and rise per platform, spiral radius, standing height
const ME = 0.46, PHI = -0.46;                                             // Max's size; where his platform faces (the next one sits at PHI + A)
const WIDE = { w: 9.6, h: 5.6, x: 0.17, y: 0.34, k: 1 }, TALL = { w: 5.2, h: 7.8, x: 0, y: 0.17, k: 0.86 };
const REST = 0.8, JUMP = 0.78, WIN = 3.9, SLIDE = 2.5, HEAD_TOP = 1.16;

export function league(canvas, { theme = 'orange', still = false, onLeague } = {}) {
  const T = THEMES[theme], renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.6;
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.1);
  key.position.set(-3, 9, 6); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 24 }); rim.position.set(4, 3, -5);
  scene.add(new THREE.HemisphereLight('#ffffff', T.bounce, 0.8), key, key.target, rim);

  const tower = new THREE.Group(); scene.add(tower);
  const plastic = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, clearcoat: 0.25, clearcoatRoughness: 0.3, specularIntensity: 0.5, ...o });

  /* the column */
  const span = (N - 1) * H, colMat = plastic('#fff6ee', { roughness: 0.5 });
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, span + 9, 48), colMat); col.position.y = span / 2 - 4.3; col.castShadow = col.receiveShadow = true;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.34, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), colMat); cap.position.y = span + 0.2; tower.add(col, cap);

  /* the platforms: hex coins with their number on the outward face, a spoke to the column and a ring round it */
  const hex = (r, depth, bevel) => {
    const s = new THREE.Shape();
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 6 + i * Math.PI / 3, b = a + Math.PI / 3, p = [Math.cos(a) * r, Math.sin(a) * r], q = [Math.cos(b) * r, Math.sin(b) * r], m = k => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
      if (!i) s.moveTo(...m(0.16)); s.lineTo(...m(0.84));
      const c = Math.PI / 6 + ((i + 2) % 6) * Math.PI / 3, n = [Math.cos(c) * r, Math.sin(c) * r]; s.quadraticCurveTo(...q, lerp(q[0], n[0], 0.16), lerp(q[1], n[1], 0.16));
    }
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 8 });
    g.translate(0, 0, -depth / 2); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI / 2); return g;   // lying flat, a flat side facing out (+z)
  };
  const body = hex(0.6, 0.16, 0.05), inlay = hex(0.45, 0.02, 0.02), arm = new RoundedBoxGeometry(0.22, 0.14, R - 0.5, 3, 0.05);
  const font = new FontLoader().parse(digits);
  const glyphs = [...'12345678'].map(c => { const g = new TextGeometry(c, { font, size: 0.2, depth: 0.03, curveSegments: 6, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.01, bevelSegments: 2 }); g.center(); return g; });
  const ringGeo = new THREE.TorusGeometry(0.37, 0.045, 10, 48); ringGeo.rotateX(Math.PI / 2);
  const gemGeo = new THREE.OctahedronGeometry(0.19, 0); gemGeo.scale(1, 1.45, 1);

  const plats = Array.from({ length: N }, (_, i) => {
    const a = i * A, g = new THREE.Group(); g.position.set(R * Math.sin(a), i * H, R * Math.cos(a)); g.rotation.y = a;
    const mats = [plastic(SLEEP[0].clone(), { metalness: 0.25, roughness: 0.32, emissive: '#000000' }), plastic(SLEEP[1].clone(), { metalness: 0.2, roughness: 0.28, emissive: '#000000' })];
    const b = new THREE.Mesh(body, mats[0]), t = new THREE.Mesh(inlay, mats[1]); t.position.y = 0.11; b.castShadow = b.receiveShadow = t.receiveShadow = true;
    const numMat = new THREE.MeshPhysicalMaterial({ color: NUM_SLEEP.clone(), roughness: 0.35, clearcoat: 0.5, emissive: '#ffffff', emissiveIntensity: 0 }), num = new THREE.Mesh(glyphs[i], numMat);
    num.position.set(0, 0, 0.6 * Math.cos(Math.PI / 6) + 0.06); g.add(b, t, num);
    const spoke = new THREE.Group(); spoke.rotation.y = a; spoke.position.y = i * H - 0.04;
    const s = new THREE.Mesh(arm, colMat); s.position.z = 0.34 + (R - 0.5) / 2 - 0.1; s.castShadow = true; spoke.add(s);
    const ringMat = plastic(SLEEP[0].clone(), { emissive: '#000000' }), ring = new THREE.Mesh(ringGeo, ringMat); ring.position.y = i * H + 0.12;
    tower.add(g, spoke, ring);
    let gem = null;
    if (i > 0 && i < N - 1) {
      gem = new THREE.Mesh(gemGeo, new THREE.MeshPhysicalMaterial({ color: METALS[i][1], emissive: METALS[i][0], emissiveIntensity: 0.35, roughness: 0.12, metalness: 0.1, clearcoat: 1, flatShading: true, toneMapped: false }));
      gem.castShadow = true; tower.add(gem);
    }
    return { g, mats, numMat, ringMat, gem, lit: i === 0 ? 1 : 0, on: i === 0, flash: 0, gemK: 1, ph: i * 1.7 };
  });
  const platAt = (f, out) => { const a = f * A; return out.set(R * Math.sin(a), f * H + TOP, R * Math.cos(a)); };

  /* Max, on a flip pivot at his middle */
  const mascot = createMascot(); mascot.theme(theme, true); mascot.set('happy', true); mascot.still();
  const rider = new THREE.Group(), flip = new THREE.Group(); flip.position.y = 1.05; mascot.object.position.y = -1.05;
  mascot.object.traverse(o => { if (o.isMesh) o.castShadow = true; }); flip.add(mascot.object); rider.add(flip); rider.scale.setScalar(ME); tower.add(rider);

  /* the crown, waiting over Legend */
  const gold = new THREE.MeshPhysicalMaterial({ color: '#ffb300', roughness: 0.22, metalness: 0.4, emissive: '#ff9500', emissiveIntensity: 0.35, clearcoat: 0.7, side: THREE.DoubleSide }), crown = new THREE.Group();
  const s0 = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2; s0.push([a, 0.2 + 0.2 * Math.abs(Math.cos(a * 2.5)) ** 1.4]); }
  const cp = [], ci = []; s0.forEach(([a, h]) => { for (const [r, y] of [[0.36, 0], [0.4, h], [0.33, h], [0.3, 0]]) cp.push(Math.cos(a) * r, y, Math.sin(a) * r); });
  for (let i = 0; i < 60; i++) for (let j = 0; j < 4; j++) { const p = i * 4 + j, q = i * 4 + (j + 1) % 4; ci.push(p, q, p + 4, q, q + 4, p + 4); }
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)); cg.setIndex(ci); cg.computeVertexNormals(); crown.add(new THREE.Mesh(cg, gold));
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 16), new THREE.MeshPhysicalMaterial({ color: ['#ff3d5e', '#2b8cff', '#12b76a', '#8b4dff', '#ff8303'][i], roughness: 0.25, clearcoat: 0.6, toneMapped: false })); b.position.set(Math.cos(a) * 0.38, 0.43, Math.sin(a) * 0.38); crown.add(b); }
  crown.traverse(o => { o.castShadow = o.isMesh; }); scene.add(crown);

  /* sparkles: gem bursts, the slide's trail and motes drifting up round the tower (one pool) */
  const SP = 140, sparks = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.05, 0), new THREE.MeshBasicMaterial({ toneMapped: false }), SP), o = new THREE.Object3D(), col3 = new THREE.Color();
  sparks.frustumCulled = false; for (let i = 0; i < SP; i++) sparks.setColorAt(i, WHITE); scene.add(sparks);   // colours exist before the shaders are built
  const pool = Array.from({ length: SP }, () => ({ life: 0, max: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 1, g: 0, r: 0 })); let spi = 0;
  const spark = (x, y, z, vx, vy, vz, max, s, g, c) => { spi = (spi + 1) % SP; Object.assign(pool[spi], { x, y, z, vx, vy, vz, max, life: max, s, g, r: Math.random() * 6 }); sparks.setColorAt(spi, c); };
  const burst = (at, c, n = 16) => { for (let i = 0; i < n; i++) { const u = Math.random() * 6.283, w = Math.random() * 2 - 1, k = 1.4 + Math.random() * 1.6, h = Math.sqrt(1 - w * w); spark(at.x, at.y, at.z, Math.cos(u) * h * k, w * k + 1.2, Math.sin(u) * h * k, 0.7 + Math.random() * 0.5, 1 + Math.random() * 0.8, 4, col3.copy(c).lerp(WHITE, Math.random() * 0.5)); } };

  /* a shock ring on landing, and confetti for Legend */
  const shock = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 8, 72), new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, depthWrite: false })); shock.geometry.rotateX(Math.PI / 2); scene.add(shock);
  const CN = 90, ccols = ['#ff3d71', '#7c4dff', '#2fd15b', '#18c5f4', '#ffb300', '#ff7a1a'], conf = new THREE.InstancedMesh(new THREE.BoxGeometry(0.09, 0.05, 0.015), new THREE.MeshStandardMaterial({ roughness: 0.5, side: THREE.DoubleSide, toneMapped: false }), CN);
  conf.frustumCulled = false; scene.add(conf);
  const bits = Array.from({ length: CN }, (_, i) => { conf.setColorAt(i, new THREE.Color(ccols[i % 6])); const a = Math.random() * 6.283; return { x: Math.cos(a) * (0.4 + Math.random() * 1.8), y: 2.6 + Math.random() * 3.4, z: Math.sin(a) * 1.1, s: 0.7 + Math.random() * 0.8, r: Math.random() * 9 }; });

  /* state */
  let L = WIDE, clock = 0, t = 0, mode = 'wait', cur = 0, shown = 0, seen = false, rose = 0, near = false, hurry = false, view = 0;
  let sq = 0, sqV = 0, crownK = 0, crownTo = 0, pop = 9, shockT = 9, shockBig = 1, mote = 0, ox = 0, oy = 0, mid = 3;
  const v = new THREE.Vector3(), w0 = new THREE.Vector3(), w1 = new THREE.Vector3(), shockAt = new THREE.Vector3(), shockC = new THREE.Color();
  const q = new THREE.Quaternion(), qi = new THREE.Quaternion(), eu = new THREE.Euler();
  const tell = n => { if (n !== shown) { shown = n; onLeague?.(n); } };
  const wake = i => { const p = plats[i]; if (p.on) return; p.on = true; p.flash = 1; if (p.gem) { tower.updateMatrixWorld(true); burst(p.gem.getWorldPosition(v), METALS[i][1], 22); p.gemK = 0; } };

  const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 80);
  function resize() {
    const W = canvas.clientWidth, Hh = canvas.clientHeight; if (!W || !Hh) return;
    renderer.setSize(W, Hh, false); camera.aspect = W / Hh; L = camera.aspect < 1 ? TALL : WIDE;
    const f = 2 * Math.tan(11 * Math.PI / 180), d = Math.max(L.h / f, L.w / (f * camera.aspect)); mid = d * f / 2;
    camera.position.set(0, mid + 1.9, d); camera.lookAt(0, mid, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    ox = mid * camera.aspect * L.x * 2; oy = mid * 2 * L.y; key.target.position.set(ox, mid, 0); tower.scale.setScalar(L.k);
  }

  function step(dt) {
    clock += dt; t += dt; if (seen) rose = Math.min(1, rose + dt / 1.6);

    /* what Max is doing: f is where he is on the spiral (0 Copper … 7 Legend) */
    let f = cur, air = 0, spinX = 0, yaw = 0.35;
    if (mode === 'wait') {
      if (seen && rose >= 1 && t > (hurry ? 0.12 : REST)) { hurry = false; mode = 'jump'; t = 0; mascot.set('leap'); sqV -= 3; }
    } else if (mode === 'jump') {
      const k = clamp(t / JUMP, 0, 1), big = cur === N - 2;
      f = cur + inOut(k); air = 0.95 * Math.sin(Math.PI * k) * (big ? 1.5 : 1); yaw = 0.35 + 0.45 * Math.sin(Math.PI * k);
      if (big) spinX = -Math.PI * 2 * smooth(clamp((k - 0.12) / 0.76, 0, 1));      // the big one: a front flip onto Legend
      if (k >= 1) {
        cur++; f = cur; mode = cur === N - 1 ? 'win' : 'wait'; t = 0; wake(cur); tell(cur); sqV += 5.5; mascot.poke(); mascot.set(LAND[cur]);
        tower.updateMatrixWorld(true); tower.localToWorld(platAt(cur, shockAt)); shockAt.y -= TOP * 0.5 * L.k; shockT = 0; shockC.copy(METALS[cur][1]); shockBig = cur === N - 1 ? 2.4 : 1;
        if (cur === N - 1) { crownTo = 1; pop = 0; plats.forEach((p, i) => { p.flash = Math.max(p.flash, 0.5 + i * 0.06); }); }
      }
    } else if (mode === 'win') {
      yaw = 0.15 * Math.sin(clock * 2);
      if (t > WIN) { mode = 'slide'; t = 0; crownTo = 0; mascot.set('surf'); }
    } else if (mode === 'slide') {
      const k = clamp(t / SLIDE, 0, 1); f = (N - 1) * (1 - inOut(k)); yaw = -1.2; air = 0.04 * Math.abs(Math.sin(k * 38));
      for (let i = N - 1; i > 0; i--) if (plats[i].on && f < i - 0.15) { plats[i].on = false; plats[i].flash = 0.6; plats[i].gemK = 0; tell(i - 1); }
      if (Math.random() < dt * 45) { tower.localToWorld(platAt(f, v)); spark(v.x, v.y, v.z, (Math.random() - 0.5) * 0.6, 0.6 + Math.random() * 0.8, (Math.random() - 0.5) * 0.6, 0.6, 0.8, 1, METALS[Math.round(f)][1]); }
      if (k >= 1) { cur = 0; f = 0; mode = 'wait'; t = 0; mascot.set('happy'); sqV += 3; mascot.poke(); tell(0); }
    }

    /* the tower turns and sinks after him, a beat behind, so you see each hop before it catches up */
    view += (f - view) * (1 - Math.exp(-(mode === 'slide' ? 9 : 3.2) * dt)); if (dt === 0 || still) view = f;
    tower.position.set(ox, oy - (view * H + TOP) * L.k, 0);
    tower.rotation.y = PHI - view * A + 0.06 * Math.sin(clock * 0.35);

    /* platforms come up when the section is first seen, then glow in their metal once reached */
    plats.forEach((p, i) => {
      p.lit += ((p.on ? 1 : 0) - p.lit) * (1 - Math.exp(-7 * dt)); p.flash = Math.max(0, p.flash - dt * 1.6);
      const up = still ? 1 : outBack(clamp(rose * 2.2 - i * 0.14, 0, 1)), wob = Math.min(1, p.flash) * 0.18 * Math.sin(p.flash * 18);
      p.g.scale.setScalar(Math.max(0.001, up * (i === N - 1 ? 1.22 : 1) * (1 + wob)));
      p.mats.forEach((m, j) => { m.color.copy(SLEEP[j]).lerp(METALS[i][j], p.lit); m.metalness = lerp(0.15, 0.55, p.lit); m.emissive.copy(METALS[i][1]); m.emissiveIntensity = Math.min(1, p.flash) * 0.9 + (i === N - 1 ? 0.12 * p.lit : 0); });
      p.numMat.color.copy(NUM_SLEEP).lerp(WHITE, p.lit); p.numMat.emissiveIntensity = 0.3 * p.lit;
      p.ringMat.color.copy(SLEEP[0]).lerp(METALS[i][0], p.lit); p.ringMat.emissive.copy(METALS[i][1]); p.ringMat.emissiveIntensity = 0.25 * p.lit + Math.min(1, p.flash);
      if (p.gem) {
        if (!p.on) p.gemK = Math.min(1, p.gemK + dt * 1.8);
        const show = p.on ? 0 : outBack(p.gemK) * up, k = 1 + 0.12 * Math.sin(clock * 3 + p.ph);
        p.gem.visible = show > 0.01; p.gem.scale.setScalar(Math.max(0.001, show * k));
        platAt(i, p.gem.position); p.gem.position.y += 0.78 + 0.07 * Math.sin(clock * 2 + p.ph); p.gem.rotation.y = clock * 1.4 + p.ph;
      }
    });

    /* Max: squash and stretch on take-off and landing, facing where he's going */
    sqV += -sq * 170 * dt; sqV *= Math.exp(-9 * dt); sq = clamp(sq + sqV * dt, -0.35, 0.35);
    platAt(f, rider.position); rider.position.y += air;
    const s = ME * (still ? 1 : outBack(clamp(rose * 2.2, 0, 1)));
    rider.scale.set(s * (1 + sq * 0.5), Math.max(0.001, s * (1 - sq)), s * (1 + sq * 0.5));
    rider.rotation.y = f * A - PHI + yaw; flip.rotation.x = spinX;
    if (mode === 'wait') mascot.lookAt(0.65, 0.45); else mascot.lookAt(0, 0);
    mascot.update(dt, camera); scene.updateMatrixWorld(true);

    /* crown: floating over Legend, or on Max's head */
    crownK += clamp(crownTo - crownK, -dt / 0.75, dt / 0.6);
    platAt(N - 1, w1); w1.y += 1.5 + 0.1 * Math.sin(clock * 1.6); tower.localToWorld(w1);
    mascot.head.getWorldPosition(w0); mascot.head.getWorldQuaternion(q); w0.add(v.set(0, HEAD_TOP * ME * L.k, 0).applyQuaternion(q));
    const ck = smooth(crownK); crown.position.lerpVectors(w1, w0, ck); crown.position.y += 0.9 * Math.sin(Math.PI * ck);
    qi.setFromEuler(eu.set(0.15, clock * 1.2, 0.1)); crown.quaternion.slerpQuaternions(qi, q, ck);
    crown.scale.setScalar(Math.max(0.001, lerp(0.62, 1.15 * ME, ck) * L.k * plats[N - 1].g.scale.x / 1.22));

    /* sparkles, shock ring, confetti */
    mote += dt;
    if (!still && seen) while (mote > 0.09) { mote -= 0.09; const u = Math.random() * 6.283, r = 1.7 + Math.random() * 1.6; spark(ox + Math.cos(u) * r * L.k, mid * (0.1 + Math.random() * 1.6), Math.sin(u) * r - 0.5, 0, 0.25 + Math.random() * 0.35, 0, 3 + Math.random() * 2, 0.6 + Math.random() * 0.5, -0.02, METALS[shown][1]); }
    pool.forEach((p, i) => {
      if (p.life <= 0) o.scale.setScalar(0);
      else {
        p.life -= dt; p.vy -= p.g * dt; const drag = Math.exp(-1.8 * dt); p.vx *= drag; p.vz *= drag; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        const k = clamp(p.life / p.max, 0, 1); o.position.set(p.x, p.y, p.z); o.rotation.set(p.r + clock * 3, p.r * 2 + clock * 2, 0); o.scale.setScalar(Math.max(0.001, p.s * L.k * Math.min(1, k * 3, (1 - k) * 12 + 0.2)));
      }
      o.updateMatrix(); sparks.setMatrixAt(i, o.matrix);
    });
    sparks.instanceMatrix.needsUpdate = true; sparks.instanceColor.needsUpdate = true;
    shockT += dt; const sk = clamp(shockT / 0.7, 0, 1); shock.visible = sk < 1; shock.position.copy(shockAt); shock.scale.setScalar((0.5 + 1.6 * smooth(sk)) * shockBig * L.k); shock.material.opacity = (1 - sk) * 0.9; shock.material.color.copy(shockC);
    pop += dt; conf.visible = pop < 3.2;
    if (conf.visible) { platAt(N - 1, w1); tower.localToWorld(w1); bits.forEach((b, i) => { o.position.set(w1.x + b.x * pop * 1.1, w1.y + 0.8 + b.y * pop - 3.1 * pop * pop, w1.z + b.z * pop + 0.6); o.rotation.set(b.r + pop * 6, b.r * 2 + pop * 5, pop * 4); o.scale.setScalar(b.s * L.k * clamp(3.2 - pop, 0, 1)); o.updateMatrix(); conf.setMatrixAt(i, o.matrix); }); conf.instanceMatrix.needsUpdate = true; }
  }

  const click = () => { hurry = true; mascot.poke(); }; canvas.addEventListener('click', click);
  let last = 0, running = false, raf = 0;
  const frame = now => { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame); };
  const gate = () => { const g = near && !document.hidden && !still; if (g === running) return; running = g; cancelAnimationFrame(raf); if (g) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => { resize(); step(0); renderer.render(scene, camera); });
  const io = new IntersectionObserver(es => { const r = es[es.length - 1].intersectionRatio; near = r > 0.002; if (r > 0.45) seen = true; gate(); }, { threshold: [0, 0.002, 0.01, 0.5] });
  resize();
  if (still) {                                                     // no motion: Max on Legend, crowned, every platform awake
    seen = true; rose = 1; cur = N - 1; mode = 'win'; t = -1e9; crownK = crownTo = 1;
    plats.forEach(p => { p.on = true; p.lit = 1; p.gemK = 0; }); mascot.set('win', true); tell(N - 1);
  }
  step(0);
  renderer.render(scene, camera); renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate);

  return {
    get state() { return { mode, league: shown }; },
    destroy() {
      near = false; gate(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate); canvas.removeEventListener('click', click);
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) m?.dispose?.(); }); renderer.dispose();
    },
  };
}
