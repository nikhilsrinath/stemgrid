// Max's big moments on the rewards screen, drawn on one transparent canvas over the whole window.
//   arrive: he rockets in from off-screen on a 3D rainbow, barrel-rolls, swoops past the camera, corkscrews down
//           around his spot and lands in a boom of stars, confetti, a rainbow shockwave and a rainbow arch.
//   leave:  he puts his shades on, crouches, his rocket boots light, and he blasts off in a rainbow corkscrew and
//           zooms away into the distance until he is a twinkle.
// The page's own Max (guide-stage) is a small canvas somewhere on the page. The page passes its rectangle in, and
// this Max lands and takes off exactly where that one is drawn, in the same pose, so the hand-over can't be seen.
//   const p = party(canvas, { theme, onEvent });
//   p.arrive(where, { land, done });  // land: he touched down; done: show the page's Max again
//   p.leave(where, { swap, gone });   // swap: hide the page's Max now; gone: he's away, move on
//   p.skip(); p.cancel(kind?); p.destroy();
// where: () => DOMRect of the page Max's canvas (asked again just before he lands, in case the page moved).
// onEvent(name) is for sounds: whoosh, pass, spiral, land, ignite, launch, twinkle.
import * as THREE from 'three';
import { createMascot } from './mascot.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import { flameGeometry, burn } from './streak-stage.js';
import { frameGuide } from './guide-stage.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const outBack = k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const RAINBOW = ['#ff2a4d', '#ff7a00', '#ffcc00', '#22c55e', '#0ea5ff', '#4f46e5', '#a43cf5'];
const VIEW = 10;                 // world units from the top of the window to the bottom, on the plane z = 0
const MID = 1.15;                // Max's middle, in his own units above his feet (he is about 2.4 tall)
const UP = V(0, 1, 0);
const plastic = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.4, specularIntensity: 0.5, toneMapped: false, ...o });

/* a 4-pointed sparkle and a 5-pointed star, as flat shapes */
export function sparkleShape(r = 1, k = 0.28) {
  const s = new THREE.Shape();
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 2, q = i % 2 ? r * k : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
  return s;
}
function starShape(r = 1, k = 0.46) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, q = i % 2 ? r * k : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
  return s;
}
function blobMap() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(90,58,36,1)'); g.addColorStop(0.45, 'rgba(90,58,36,.55)'); g.addColorStop(1, 'rgba(90,58,36,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/* a semicircle, for the rainbow arch */
class Arc extends THREE.Curve {
  constructor(r) { super(); this.r = r; }
  getPoint(t, out = new THREE.Vector3()) { const a = Math.PI * (1 - t); return out.set(Math.cos(a) * this.r, Math.sin(a) * this.r, 0); }
}

/* The trail: seven glossy tubes side by side, following the path Max flew. Each point remembers which way was
   "across" when it was laid, so the ribbon doesn't twist as the camera sees it from new angles. The oldest points
   thin away, so the rainbow chases him and then whips away after he stops. */
export function rainbowTrail(N = 260, RING = 8) {
  const B = RAINBOW.length, verts = N * B * RING;
  const pos = new Float32Array(verts * 3), nor = new Float32Array(verts * 3), col = new Float32Array(verts * 3), idx = [];
  const c = new THREE.Color();
  for (let i = 0; i < N; i++) for (let b = 0; b < B; b++) { c.set(RAINBOW[b]); for (let r = 0; r < RING; r++) { const v = (i * B + b) * RING + r; col.set([c.r, c.g, c.b], v * 3); } }
  for (let i = 0; i < N - 1; i++) for (let b = 0; b < B; b++) for (let r = 0; r < RING; r++) {
    const a = (i * B + b) * RING, n = ((i + 1) * B + b) * RING, r2 = (r + 1) % RING;
    idx.push(a + r, n + r, n + r2, a + r, n + r2, a + r2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx); g.setDrawRange(0, 0);
  // each band glows a little in its own colour, so the rainbow stays bright on any side of the light
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.25, specularIntensity: 0.4, emissive: '#ffffff', emissiveIntensity: 0.42, toneMapped: false });
  mat.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = emissive * vColor.rgb;'); };
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false;

  const pts = [];                                   // newest first: { p, side, t }
  const T = V(), S = V(), U = V(), n = V(), cpos = V(), tmp = V();
  const COS = Array.from({ length: RING }, (_, r) => Math.cos(r / RING * Math.PI * 2)), SIN = COS.map((_, r) => Math.sin(r / RING * Math.PI * 2));
  let width = 0.12, life = 0.9, lastSide = null;

  return {
    mesh,
    set(w, l) { width = w; life = l; },
    /** how thick the trail is from here on (he grows and shrinks as he flies) */
    thick(w) { width = w; },
    clear() { pts.length = 0; lastSide = null; g.setDrawRange(0, 0); },
    /** lay the trail up to p (filling in at small steps); vel: which way he's going; eye: the camera */
    lay(p, vel, eye, now, step) {
      const head = pts[0];
      const add = q => {
        // across = along × towards the camera, kept pointing the same way as the last one
        const along = tmp.copy(vel).normalize(), side = new THREE.Vector3().subVectors(eye, q).normalize().cross(along);
        if (side.lengthSq() < 1e-4) side.copy(lastSide ?? V(1, 0, 0)); side.normalize();
        if (lastSide ? side.dot(lastSide) < 0 : side.y < 0) side.negate();
        lastSide = side; pts.unshift({ p: q.clone(), side, t: now, w: width }); if (pts.length > N) pts.length = N;
      };
      if (!head) { add(p); return; }
      const d = head.p.distanceTo(p); if (d < step) return;
      const k = Math.min(12, Math.floor(d / step));
      const from = head.p.clone();
      for (let i = 1; i <= k; i++) add(cpos.lerpVectors(from, p, i / k));
    },
    update(now) {
      while (pts.length && now - pts[pts.length - 1].t > life) pts.pop();
      const m = pts.length; if (m < 2) { g.setDrawRange(0, 0); return; }
      for (let i = 0; i < m; i++) {
        const a = pts[Math.max(0, i - 1)].p, b = pts[Math.min(m - 1, i + 1)].p;
        T.subVectors(a, b); if (T.lengthSq() < 1e-8) T.copy(UP); T.normalize();
        U.crossVectors(pts[i].side, T).normalize(); S.crossVectors(T, U).normalize();
        const age = (now - pts[i].t) / life, w = pts[i].w * smooth(clamp(1 - age, 0, 1)) * smooth(Math.min(1, (i + 1) / 4));
        const rad = w * 0.62;
        for (let bnd = 0; bnd < RAINBOW.length; bnd++) {
          cpos.copy(pts[i].p).addScaledVector(S, (3 - bnd) * w * 1.04);
          for (let r = 0; r < RING; r++) {
            n.copy(S).multiplyScalar(COS[r]).addScaledVector(U, SIN[r]);
            const v = ((i * RAINBOW.length + bnd) * RING + r) * 3;
            pos[v] = cpos.x + n.x * rad; pos[v + 1] = cpos.y + n.y * rad; pos[v + 2] = cpos.z + n.z * rad;
            nor[v] = n.x; nor[v + 1] = n.y; nor[v + 2] = n.z;
          }
        }
      }
      g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
      g.setDrawRange(0, (m - 1) * RAINBOW.length * RING * 6);
    },
    get alive() { return pts.length > 1; },
  };
}

/* a pool of little things flung about: each has a position, velocity, spin, life */
export function burstPool(geo, mat, N, { colors, gravity = 0, drag = 0, face = false } = {}) {
  const mesh = new THREE.InstancedMesh(geo, mat, N); mesh.frustumCulled = false; mesh.count = N;
  const c = new THREE.Color(), o = new THREE.Object3D(), q = new THREE.Quaternion(), roll = new THREE.Quaternion(), Z = V(0, 0, 1);
  const P = Array.from({ length: N }, (_, i) => { if (colors) mesh.setColorAt(i, c.set(colors[i % colors.length])); return { on: false, p: V(), v: V(), r: V(), w: V(), age: 0, life: 1, s: 1 }; });
  if (colors) mesh.instanceColor.needsUpdate = true;
  let next = 0, live = 0;
  const hide = () => { o.position.set(0, 0, 0); o.scale.setScalar(0); o.updateMatrix(); for (let i = 0; i < N; i++) mesh.setMatrixAt(i, o.matrix); mesh.instanceMatrix.needsUpdate = true; };
  hide();
  return {
    mesh,
    emit(p, v, { life = 1, s = 1, spin = 4 } = {}) {
      const e = P[next]; next = (next + 1) % N;
      e.on = true; e.p.copy(p); e.v.copy(v); e.age = 0; e.life = life; e.s = s;
      e.r.set(rnd(next * 3.1) * 6, rnd(next * 5.7) * 6, rnd(next * 7.3) * 6); e.w.set((rnd(next) - 0.5) * spin * 2, (rnd(next + 9) - 0.5) * spin * 2, (rnd(next + 19) - 0.5) * spin * 2);
    },
    update(dt, camera, now) {
      live = 0;
      for (let i = 0; i < N; i++) {
        const e = P[i]; if (!e.on) continue;
        e.age += dt; if (e.age >= e.life) { e.on = false; o.scale.setScalar(0); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); continue; }
        live++;
        e.v.y -= gravity * dt; e.v.multiplyScalar(Math.exp(-drag * dt)); e.p.addScaledVector(e.v, dt); e.r.addScaledVector(e.w, dt);
        const k = e.age / e.life, sc = e.s * Math.min(1, e.age * 14) * (k > 0.7 ? 1 - smooth((k - 0.7) / 0.3) : 1);
        o.position.copy(e.p); o.scale.setScalar(Math.max(1e-4, sc));
        if (face) { roll.setFromAxisAngle(Z, e.r.z); o.quaternion.copy(camera.quaternion).multiply(roll); }
        else o.rotation.set(e.r.x, e.r.y, e.r.z);
        o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
    clear() { P.forEach(e => { e.on = false; }); hide(); live = 0; },
    get live() { return live; },
  };
}

export function party(canvas, { theme = 'orange', onEvent } = {}) {
  const T = THEMES[theme], renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  // the same light as the guide's scene, so the two Maxes look the same at the hand-over
  scene.environment = renderer.env; scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.1);
  key.position.set(-1.6, 7, 4.4); rim.position.set(3, 4, -4); scene.add(new THREE.HemisphereLight('#ffffff', '#ffd2a8', 0.85), key, rim);

  /* Max: craft (his middle; where he is and which way he flies) > spin (rolls about his own length) > squash (from his feet) */
  const mascot = createMascot(); mascot.theme(theme, true);
  const craft = new THREE.Group(), spin = new THREE.Group(), squash = new THREE.Group();
  craft.add(spin); spin.add(squash); squash.position.y = -MID; squash.add(mascot.object); scene.add(craft); craft.visible = false;

  /* rocket boots: three layers of flame under each foot */
  const fire = flameGeometry(40, 6), fm = ['#ff4a10', '#ff9d00', '#ffe26a'].map(c => plastic(new THREE.Color(c).multiplyScalar(0.45), { emissive: c, emissiveIntensity: 0.65, clearcoat: 0 }));
  const jets = [-0.24, 0.24].map(x => {
    const j = new THREE.Group(); j.position.set(x, 0.02, 0.04);
    [1, 0.66, 0.38].forEach((s, i) => { const m = new THREE.Mesh(fire, fm[i]); m.scale.setScalar(s); m.position.set(0, (1 - s) * 0.9, 0.01 * i); m.rotation.z = Math.PI; j.add(m); });
    squash.add(j); return j;
  });

  /* the trail, sparkles, stars, confetti, smoke, the shockwave, the arch, the "pow", the twinkle and his shadow */
  const trail = rainbowTrail(); scene.add(trail.mesh);
  const sparkGeo = new THREE.ShapeGeometry(sparkleShape(1, 0.26));
  const sparks = burstPool(sparkGeo, new THREE.MeshBasicMaterial({ toneMapped: false, side: THREE.DoubleSide }), 240, { colors: ['#ffffff', '#ffd23a', ...RAINBOW, '#ffd23a'], drag: 2.2, face: true });
  const starGeo = new THREE.ExtrudeGeometry(starShape(1, 0.48), { depth: 0.3, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 3 }); starGeo.center();
  const stars = burstPool(starGeo, plastic('#ffc21a', { emissive: '#ff9d00', emissiveIntensity: 0.25, metalness: 0.15 }), 40, { gravity: 9, drag: 1.2 });
  const confetti = burstPool(new THREE.BoxGeometry(1, 0.55, 0.06), new THREE.MeshStandardMaterial({ roughness: 0.45, side: THREE.DoubleSide, toneMapped: false }), 260, { colors: RAINBOW, gravity: 7, drag: 2.4 });
  const smoke = burstPool(new THREE.IcosahedronGeometry(1, 3), new THREE.MeshStandardMaterial({ color: '#efe9e4', roughness: 1 }), 40, { drag: 3.5 });
  [sparks, stars, confetti, smoke].forEach(b => scene.add(b.mesh));

  const shock = new THREE.Group(); scene.add(shock); shock.visible = false;
  RAINBOW.forEach((c, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(1 + i * 0.07, 0.034, 10, 96), plastic(c, { clearcoat: 0.6 })); shock.add(m); });

  const arch = new THREE.Group(); scene.add(arch); arch.visible = false;
  const archTubes = RAINBOW.map((c, i) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new Arc(3.15 - i * 0.2), 96, 0.105, 12), plastic(c, { clearcoat: 0.7, clearcoatRoughness: 0.15 })); arch.add(m); return m; });
  const archCount = archTubes[0].geometry.index.count;

  const pow = new THREE.Mesh(new THREE.ShapeGeometry(starShape(1, 0.62)), new THREE.MeshBasicMaterial({ color: '#ffd84a', toneMapped: false, transparent: true, depthWrite: false }));
  const powIn = new THREE.Mesh(new THREE.ShapeGeometry(starShape(0.62, 0.6)), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false, transparent: true, depthWrite: false }));
  powIn.position.z = 0.01; pow.add(powIn); scene.add(pow); pow.visible = false;

  const twinkle = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: '#ffc21a', toneMapped: false, side: THREE.DoubleSide }));
  const twinkleIn = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false, side: THREE.DoubleSide }));
  twinkleIn.scale.setScalar(0.55); twinkleIn.position.z = 0.01; twinkle.add(twinkleIn); scene.add(twinkle); twinkle.visible = false;

  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobMap(), transparent: true, depthWrite: false, opacity: 0 }));
  blob.renderOrder = -1; scene.add(blob);

  /* the camera: the plane z = 0 is VIEW units tall and maps 1:1 onto the window */
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 400), D = VIEW / 2 / Math.tan(15 * Math.PI / 180);
  let W = 1, H = 1, k = 0.01, halfW = 5;
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; k = VIEW / H; halfW = VIEW / 2 * camera.aspect;
    camera.position.set(0, 0, D); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }
  const world = (px, py) => V((px - W / 2) * k, (H / 2 - py) * k, 0);

  /* where the page's Max stands: his feet, his size, and the turn that makes this camera see him as that one does */
  const gcam = new THREE.PerspectiveCamera(22, 1, 0.1, 60); frameGuide(gcam);
  function spotOf(rect) {
    const at = (y) => { const v = V(0, y, 0).project(gcam); return [rect.left + (v.x + 1) / 2 * rect.width, rect.top + (1 - v.y) / 2 * rect.height]; };
    const [fx, fy] = at(0), [, hy] = at(MID * 2);
    const s = (fy - hy) / (MID * 2) * k, feet = world(fx, fy), mid = feet.clone().addScaledVector(UP, MID * s);
    const seen = V(0, MID, 0).sub(gcam.position).normalize(), now = mid.clone().sub(camera.position).normalize();
    return { feet, mid, s, align: new THREE.Quaternion().setFromUnitVectors(seen, now) };
  }

  /* flying: which way he faces. Head leads along vel (lean 0..1), face turned to the camera, plus a roll */
  const qWant = new THREE.Quaternion(), mtx = new THREE.Matrix4(), bx = V(), by = V(), bz = V(), lastZ = V(0, 0, 1);
  function aim(vel, lean, roll, rate, dt) {
    const v = vel.clone(); v.z *= 0.35; if (v.lengthSq() < 1e-6) v.copy(UP); v.normalize();
    by.copy(UP).lerp(v, lean).normalize();
    bz.subVectors(camera.position, craft.position).normalize(); bz.addScaledVector(by, -bz.dot(by));
    if (bz.lengthSq() < 1e-3) bz.copy(lastZ); bz.normalize(); lastZ.copy(bz);
    bx.crossVectors(by, bz).normalize(); bz.crossVectors(bx, by);
    qWant.setFromRotationMatrix(mtx.makeBasis(bx, by, bz));
    if (rate >= 1) craft.quaternion.copy(qWant); else craft.quaternion.slerp(qWant, 1 - Math.exp(-rate * dt));
    spin.rotation.set(0, roll, 0);
  }

  /* --------------------------------------------------------------------------------- the two shows */
  let run = null, clock = 0, shake = 0, thrust = 0, sq = 0, sqV = 0, grow = 1;
  const BIG = () => (camera.aspect < 0.8 ? 1.22 : 1.5);   // how much bigger he is in flight than standing on his spot
  const fire1 = (name, f) => { if (!run.fired.has(name)) { run.fired.add(name); f?.(); } };
  const ev = name => onEvent?.(name);

  function boom(at, s, big) {
    // stars and confetti fly out, the shockwave rolls, the "pow" flashes
    for (let i = 0; i < (big ? 22 : 10); i++) { const n = big ? 22 : 10, a = i / n * Math.PI * 2 + rnd(i) * 0.3, up = 0.5 + rnd(i + 3) * 0.8; stars.emit(at.clone().addScaledVector(UP, MID * s), V(Math.cos(a) * 7.5 * s, up * 8.5 * s, Math.sin(a) * 3.5 * s), { life: 1.2 + rnd(i) * 0.5, s: (0.2 + rnd(i + 7) * 0.13) * s, spin: 7 }); }
    if (big) for (let i = 0; i < 200; i++) { const a = rnd(i * 1.7) * Math.PI * 2, sp = 3.5 + rnd(i * 2.3) * 8.5; confetti.emit(at.clone().addScaledVector(UP, MID * s * 0.8), V(Math.cos(a) * sp * 0.8 * s, (7 + rnd(i * 3.1) * 9) * s, Math.sin(a) * sp * 0.5 * s), { life: 1.8 + rnd(i) * 1.0, s: (0.11 + rnd(i * 4.9) * 0.07) * s, spin: 12 }); }
    for (let i = 0; i < 26; i++) { const a = rnd(i * 9.1) * Math.PI * 2, sp = 3 + rnd(i * 4.4) * 5; sparks.emit(at.clone().addScaledVector(UP, MID * s), V(Math.cos(a) * sp * s, Math.sin(a) * sp * s, 0), { life: 0.5 + rnd(i) * 0.4, s: (0.08 + rnd(i * 2) * 0.1) * s }); }
    run.shock = { t: 0, at: at.clone(), s, big }; run.pow = { t: 0, at: at.clone().addScaledVector(UP, MID * s).add(V(0, 0, -0.9 * s)), s: s * (big ? 1 : 0.7) };
    shake = big ? 1 : 0.7;
  }

  function sparkle(at, s, n = 2) { for (let i = 0; i < n; i++) { const r = rnd(clock * 91 + i * 13); sparks.emit(at.clone().add(V((r - 0.5) * 0.9 * s, (rnd(r * 7) - 0.5) * 0.9 * s, 0)), V((rnd(r * 3) - 0.5) * 2 * s, (rnd(r * 5) - 0.5) * 2 * s, 0), { life: 0.45 + r * 0.4, s: (0.06 + rnd(r * 11) * 0.09) * s }); } }

  /* arrive: a swoop round the window, a corkscrew down round the spot, and a landing */
  const FLY = 3.15, DROP = 0.24, HANDOVER = 1.45;
  function planArrive(spot) {
    const { mid, s } = spot, hw = halfW, hh = VIEW / 2, R0 = Math.min(hw * 0.62, 6.2 * s), top = Math.min(mid.y + 3.2, hh * 0.92);
    const hover = mid.clone().addScaledVector(UP, 1.0 * s);
    const z = clamp(camera.aspect, 0.5, 1);         // on a narrow phone he swoops less close, or he'd fill it
    const pts = [V(-hw - 4, -hh - 2.5, 3 * z), V(-hw * 0.5, -hh * 0.15, 4.5 * z), V(-hw * 0.04, hh * 0.62, 1), V(hw * 0.6, hh * 0.32, -3.5), V(hw * 0.62, -hh * 0.5, 2.5 * z), V(hw * 0.04, -hh * 0.72, 7.5 * z), V(-R0 * 1.25 + mid.x, top * 0.65, 2 * z)];
    const M = 26, TURNS = 2;
    for (let j = 0; j <= M; j++) {
      const f = j / M, th = -Math.PI / 2 + f * TURNS * Math.PI * 2, r = R0 * (1 - f) ** 1.15;
      pts.push(V(mid.x + Math.sin(th) * r, lerp(top, hover.y, smooth(f)), Math.cos(th) * r * 0.85));
    }
    const path = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    path.arcLengthDivisions = 600;
    return { path, hover, helixAt: 7 / (pts.length - 1) };
  }

  /* leave: shades on, crouch, blast off in a corkscrew, then away into the distance */
  const SHADES = 0.65, CROUCH = 1.1, AWAY = 1.55, GONE = 0.86;
  function planLeave(spot) {
    const { mid, s } = spot, hw = halfW, hh = VIEW / 2, R1 = Math.min(hw * 0.3, 2.8 * s), topY = hh * 0.9;
    // a point far away that still shows at (sx, sy) on the plane z = 0, so he recedes towards it, up into the sky
    const far = (sx, sy, z) => V(sx * (D - z) / D, sy * (D - z) / D, z);
    const pts = [mid.clone()], M = 18;
    for (let j = 1; j <= M; j++) { const f = j / M, th = Math.PI / 2 + f * 1.25 * Math.PI * 2, r = R1 * smooth(Math.min(1, f * 1.6)); pts.push(V(mid.x + Math.sin(th) * r, lerp(mid.y, topY, f ** 0.8), Math.cos(th) * r * 0.85)); }
    pts.push(far(hw * 0.5, hh * 1.02, -4), far(hw * 0.5, hh * 0.86, -40), far(hw * 0.42, hh * 0.78, -160));
    const path = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); path.arcLengthDivisions = 800;
    return { path };
  }

  const vel = V(), prev = V(), emitAt = V(), tmpQ = new THREE.Quaternion();

  function stepRun(dt) {
    const r = run; r.t += dt; const t = r.t, s = r.spot.s;

    if (r.kind === 'arrive') {
      if (t < FLY) {
        const kk = t / FLY, u = 1 - (1 - kk) ** 1.55;
        prev.copy(craft.position); craft.position.copy(r.path.getPointAt(u)); vel.subVectors(craft.position, prev).divideScalar(Math.max(dt, 1e-3));
        if (kk < 0.02) vel.copy(r.path.getTangentAt(u));
        const lean = 0.82 * (1 - smooth(span(u, 0.9, 1))), roll = smooth(span(u, 0.2, 0.33)) * Math.PI * 2 + smooth(span(u, 0.5, 0.6)) * Math.PI * 2 * -1;
        aim(vel, lean, roll, kk < 0.02 ? 1 : 14, dt);
        thrust = lerp(thrust, u > 0.95 ? 0.15 : 1, 1 - Math.exp(-10 * dt));
        fire1('whoosh', () => ev('whoosh'));
        if (u > 0.5) fire1('pass', () => ev('pass'));
        if (u > r.helixAt) fire1('spiral', () => ev('spiral'));
        if (mascot.emotion !== 'leap') mascot.set('leap', true);
        grow = lerp(BIG(), 1, smooth(span(u, 0.84, 1)));
      } else if (!r.landed) {
        fire1('aim', () => { const rect = r.where(); if (rect) r.spot = spotOf(rect); });
        const kk = span(t, FLY, FLY + DROP), y = lerp(r.hover.y, r.spot.mid.y, kk * kk);
        craft.position.set(r.spot.mid.x, y, r.spot.mid.z); aim(UP, 0, 0, 18, dt); grow = 1; thrust = lerp(thrust, 0, 1 - Math.exp(-14 * dt)); vel.set(0, -8 * s, 0);
        if (kk >= 1) {
          r.landed = true; r.landT = t; sqV -= 5.5; mascot.set('celebrating'); mascot.poke(); boom(r.spot.feet, s, true); ev('land'); r.cb.land?.();
          r.arch = { t: 0 };
        }
      } else {
        craft.position.copy(r.spot.mid); craft.quaternion.slerp(r.spot.align, 1 - Math.exp(-16 * dt)); spin.rotation.set(0, 0, 0); thrust = 0;
        if (t - r.landT > HANDOVER) fire1('done', () => { craft.visible = false; r.cb.done?.(); });
      }
      const near = 1 - span(craft.position.distanceTo(r.spot.mid), 0.1 * s, 2.5 * s);
      blob.material.opacity = 0.17 * (r.landed && !craft.visible ? 0 : near);
    } else {
      // leave
      if (t < CROUCH) {
        craft.position.copy(r.spot.mid); craft.quaternion.copy(r.spot.align); spin.rotation.set(0, 0, 0); vel.set(0, 0, 0);
        if (t >= SHADES) fire1('swap', () => { craft.visible = true; r.cb.swap?.(); });
        const c = smooth(span(t, SHADES + 0.05, CROUCH));
        sq += (-0.2 * c - sq) * (1 - Math.exp(-18 * dt)); sqV = 0;
        thrust = t > SHADES + 0.18 ? 0.25 + 0.2 * Math.sin(t * 60) * Math.sin(t * 23) + 0.2 * c : 0;
        if (t > SHADES + 0.18) fire1('ignite', () => ev('ignite'));
        craft.position.x += (rnd(t * 300) - 0.5) * 0.05 * s * c; craft.position.y += (rnd(t * 410) - 0.5) * 0.03 * s * c;
        blob.material.opacity = craft.visible ? 0.17 : 0;
      } else {
        fire1('launch', () => {
          sq = -0.2; sqV = 9; mascot.set('leap'); ev('launch'); boom(r.spot.feet, s, false);
          for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; smoke.emit(r.spot.feet.clone().add(V(Math.cos(a) * 0.3 * s, 0.1 * s, Math.sin(a) * 0.2 * s)), V(Math.cos(a) * 5.5 * s, (0.4 + rnd(i) * 0.9) * s, Math.sin(a) * 2.5 * s), { life: 0.75 + rnd(i) * 0.3, s: (0.24 + rnd(i * 3) * 0.16) * s, spin: 1 }); }
        });
        const kk = clamp((t - CROUCH) / AWAY, 0, 1), u = kk ** 1.75;
        grow = lerp(1, BIG(), smooth(span(kk, 0, 0.3)));
        prev.copy(craft.position); craft.position.copy(r.path.getPointAt(u)); vel.subVectors(craft.position, prev).divideScalar(Math.max(dt, 1e-3));
        if (vel.lengthSq() < 1e-6) vel.copy(UP);
        aim(vel, 0.85 * smooth(span(kk, 0, 0.12)), smooth(span(u, 0.55, 0.75)) * Math.PI * 2, 12, dt);
        thrust = lerp(thrust, 1.25, 1 - Math.exp(-12 * dt));
        blob.material.opacity = 0.17 * (1 - span(craft.position.y - r.spot.mid.y, 0, 1.2 * s));
        if (kk >= GONE) fire1('gone', () => r.cb.gone?.());
        if (kk >= 1) fire1('twinkle', () => { craft.visible = false; r.twinkle = { t: 0, at: craft.position.clone() }; ev('twinkle'); });
      }
    }

    // the trail and the sparkles come off his boots
    if (craft.visible && thrust > 0.5) {
      const g = s * grow;
      emitAt.set(0, -MID * 0.78, 0).applyQuaternion(tmpQ.copy(craft.quaternion)).multiplyScalar(g).add(craft.position);
      trail.thick(0.135 * g); trail.lay(emitAt, vel.lengthSq() > 1e-6 ? vel : UP, camera.position, clock, 0.16 * g);
      sparkle(emitAt, g, 2);
    }
  }

  function stepFx(dt) {
    // Max's size, squash and boots
    if (run) craft.scale.setScalar(run.spot.s * grow);
    sqV += -sq * 230 * dt; sqV *= Math.exp(-10 * dt); sq = clamp(sq + sqV * dt, -0.32, 0.32);
    squash.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5);
    burn(fire, clock * 1.8, 0.9);
    jets.forEach((j, i) => { const F = thrust * (0.95 + 0.12 * Math.sin(clock * 37 + i * 2) + 0.06 * Math.sin(clock * 71 + i)); j.visible = F > 0.02; j.scale.set(0.2 * Math.min(1, thrust * 2 + 0.3), 0.42 * F, 0.2 * Math.min(1, thrust * 2 + 0.3)); });
    mascot.lookAt(0, 0); mascot.update(dt, camera);

    trail.update(clock); [sparks, stars, confetti, smoke].forEach(b => b.update(dt, camera, clock));

    const r = run;
    // the rainbow shockwave rolls out along the floor, leaning towards the camera so it reads as a ring
    if (r?.shock) {
      const e = r.shock, big = e.big, kk = e.t / 0.6; e.t += dt; shock.visible = kk < 1;
      if (shock.visible) { const sc = e.s * (big ? 1 : 0.65) * (0.45 + 1.15 * (1 - (1 - kk) ** 3)); shock.position.copy(e.at).addScaledVector(UP, 0.05 * e.s); shock.rotation.set(Math.PI / 2 - 0.42, 0, 0); shock.scale.set(sc, sc, sc * (1 - kk * 0.85)); shock.children.forEach((m, i) => { m.visible = kk < 0.92 - i * 0.04; }); }
    }
    // the "pow" behind him
    if (r?.pow) {
      const e = r.pow, kk = e.t / 0.42; e.t += dt; pow.visible = kk < 1;
      if (pow.visible) { pow.position.copy(e.at); pow.quaternion.copy(camera.quaternion); pow.rotateZ(kk * 0.6); pow.scale.setScalar(e.s * 1.7 * outBack(Math.min(1, kk * 2.5)) * (1 - smooth(span(kk, 0.55, 1)))); pow.material.opacity = powIn.material.opacity = 1 - smooth(span(kk, 0.6, 1)); }
    }
    // the arch springs up from left to right behind him, then is swept away the same way
    if (r?.arch) {
      const e = r.arch; e.t += dt; const grow = smooth(span(e.t, 0.05, 0.55)), wipe = smooth(span(e.t, 1.0, 1.4));
      arch.visible = grow > 0 && wipe < 1; arch.position.copy(r.spot.feet).add(V(0, 0, -1.0 * r.spot.s)); arch.scale.setScalar(Math.min(r.spot.s * 1.08, halfW * 0.97 / 3.3, (VIEW / 2 * 0.97 - r.spot.feet.y) / 3.3));   // inside the window, sides and top arch.quaternion.copy(r.spot.align);
      archTubes.forEach((m, i) => {
        const g0 = clamp(grow * 1.25 - i * 0.04, 0, 1), w0 = clamp(wipe * 1.25 - i * 0.04, 0, 1), a = Math.floor(archCount * w0 / 6) * 6, b = Math.floor(archCount * g0 / 6) * 6;
        m.geometry.setDrawRange(a, Math.max(0, b - a));
      });
    }
    // the twinkle where he vanished
    if (r?.twinkle) {
      const e = r.twinkle, kk = e.t / 0.6; e.t += dt; twinkle.visible = kk < 1;
      if (twinkle.visible) { twinkle.position.copy(e.at); twinkle.quaternion.copy(camera.quaternion); twinkle.rotateZ(kk * 2.4); twinkle.scale.setScalar(Math.max(1e-3, Math.sin(Math.PI * kk) ** 0.7 * 3.4)); }
    }

    // his shadow sits under his feet
    if (r) { blob.position.copy(r.spot.feet).addScaledVector(UP, 0.01); blob.rotation.set(-Math.PI / 2 + 0.42, 0, 0); blob.scale.set(2.6 * r.spot.s, 1.3 * r.spot.s, 1); }

    // the camera shudders on a boom
    shake = Math.max(0, shake - dt * 3.2);
    camera.position.set((rnd(clock * 97) - 0.5) * 0.22 * shake * shake, (rnd(clock * 131) - 0.5) * 0.22 * shake * shake, D); camera.updateMatrixWorld();
    scene.updateMatrixWorld(true);
  }

  const busy = () => run && (!run.over || trail.alive || sparks.live || stars.live || confetti.live || smoke.live || shock.visible || pow.visible || arch.visible || twinkle.visible);
  let last = 0, raf = 0, active = false;
  const frame = now => {
    const dt = clamp((now - last) / 1000, 0, 0.05); last = now;
    if (renderer.ready) { clock += dt; if (run && !run.over) stepRun(dt); stepFx(dt); }
    if (run && !run.over) {
      const t = run.t;
      if (run.kind === 'arrive' ? run.fired.has('done') : run.fired.has('twinkle')) run.over = true;
      if (t > 8) run.over = true;
    }
    renderer.render(scene, camera);
    if (busy()) raf = requestAnimationFrame(frame); else stop();
  };
  function go() { if (active) return; active = true; resize(); last = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() {
    active = false; cancelAnimationFrame(raf); craft.visible = false; blob.material.opacity = 0;
    [shock, pow, arch, twinkle].forEach(m => { m.visible = false; }); trail.clear(); [sparks, stars, confetti, smoke].forEach(b => b.clear());
    renderer.render(scene, camera); run = null;
  }
  const ro = new ResizeObserver(() => { const w = W, h = H; resize(); if ((w !== W || h !== H) && run && !run.over) api.skip(); });   // the spot moved: hurry
  resize(); craft.visible = false;
  mascot.set('happy', true); mascot.still(); renderer.render(scene, camera);
  // build every program now (all the hidden parts too), long before the show
  [craft, shock, arch, pow, twinkle].forEach(m => { m.visible = true; }); trail.mesh.visible = true;
  renderer.softStart(scene, camera);
  [craft, shock, arch, pow, twinkle].forEach(m => { m.visible = false; });
  ro.observe(canvas);

  function begin(kind, where, cb) {
    if (run) stop();
    resize(); const spot = spotOf(where());
    run = { kind, t: 0, spot, where, cb, fired: new Set(), over: false, landed: false };
    sq = 0; sqV = 0; thrust = 0; grow = kind === 'arrive' ? BIG() : 1; trail.set(0.135 * spot.s * grow, kind === 'arrive' ? 1.0 : 0.85);
    craft.scale.setScalar(spot.s);
    return run;
  }

  const api = {
    arrive(where, cb = {}) {
      const r = begin('arrive', where, cb); Object.assign(r, planArrive(r.spot));
      craft.position.copy(r.path.getPointAt(0)); craft.visible = true; mascot.set('leap', true); go();
    },
    leave(where, cb = {}) {
      const r = begin('leave', where, cb); Object.assign(r, planLeave(r.spot));
      craft.position.copy(r.spot.mid); craft.quaternion.copy(r.spot.align); craft.visible = false;
      mascot.set('celebrating', true); mascot.set('cool'); go();
    },
    /** hurry: an arrival drops straight onto the spot; a departure is over */
    skip() {
      const r = run; if (!r || r.over) return;
      if (r.kind === 'arrive') { if (!r.landed && r.t < FLY) { r.t = FLY; trail.clear(); } else if (r.landed) { r.t = Math.max(r.t, r.landT + HANDOVER); } }
      else {
        if (!r.fired.has('swap')) { r.fired.add('swap'); r.cb.swap?.(); }
        craft.visible = false; r.over = true; r.fired.add('twinkle');
        if (!r.fired.has('gone')) { r.fired.add('gone'); r.cb.gone?.(); }
      }
    },
    /** stop at once and draw nothing (only if the show running is that kind, when given) */
    cancel(kind) { if (run && (!kind || run.kind === kind)) stop(); },
    get busy() { return !!run && !run.over; },
    destroy() {
      if (run) stop(); ro.disconnect();
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); renderer.dispose();
    },
  };
  return api;
}
