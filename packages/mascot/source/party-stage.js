// Max's big moments in the onboarding, drawn on one transparent canvas over the whole window.
//   hello:  on the very first screen he rides in from the left on his phone board, skids to a stop, hops off onto his
//           spot with a spin, lands in a puff of dust and waves; the board shoots off to the right.
//   arrive: he rides in from off-screen on his phone board (the hello's), barrel-rolls, swoops past the camera,
//           corkscrews down around his spot, hops off onto it with a spin while the board shoots off into the sky,
//           and lands in a boom of stars, confetti and dust.
//   leave:  he puts his shades on, the board zips in, he hops on, its jets light, and it blasts off in a corkscrew
//           and away into the distance until he is a twinkle.
// On the board he stands sideways with its nose along the way they fly, banked into the turns, and turns round on
// it whenever that keeps him facing the camera.
// The page's own Max (guide-stage) is a small canvas somewhere on the page. The page passes its rectangle in, and
// this Max lands and takes off exactly where that one is drawn, in the same pose, so the hand-over can't be seen.
//   const p = party(canvas, { theme, onEvent });
//   p.arrive(where, { land, done });  // land: he touched down; done: show the page's Max again
//   p.leave(where, { swap, gone });   // swap: hide the page's Max now; gone: he's away, move on
//   p.hello(where, { land, done });   // land: he touched down; done: show the page's Max again
//   p.skip(); p.cancel(kind?); p.destroy();
// where: () => DOMRect of the page Max's canvas (asked again just before he lands, in case the page moved).
// onEvent(name) is for sounds: whoosh, pass, spiral, land, ignite, launch, twinkle.
// Max casts real shadows only in the hello (the key light always has its shadow on, so nothing has to be rebuilt).
import * as THREE from 'three';
import { figure } from './buddy.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import { flameGeometry, burn, glowMap } from './streak-stage.js';
import { phone } from './phone.js';
import { frameGuide } from './guide-stage.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1), easeOut = k => 1 - (1 - k) ** 3;
const outBack = k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const CONFETTI = ['#ff2a4d', '#ff7a00', '#ffcc00', '#22c55e', '#0ea5ff', '#4f46e5', '#a43cf5'];
const WARM = ['#ffffff', '#ffd23a', '#ff9d00', '#ffe26a', '#ff6a1a'];      // sparkles off the board's jets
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

// the trail's seven bands (the universe send-off, depart-stage.js, flies on it)
const RAINBOW = ['#ff2a4d', '#ff7a00', '#ffcc00', '#22c55e', '#0ea5ff', '#4f46e5', '#a43cf5'];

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
export function burstPool(geo, mat, N, { colors, gravity = 0, drag = 0, face = false, swell = false } = {}) {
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
        const k = e.age / e.life, sc = swell ? e.s * 0.65 * (0.6 + k * 1.2) * (1 - smooth(span(k, 0.5, 1)))   // dust: puffs up as it thins
          : e.s * Math.min(1, e.age * 14) * (k > 0.7 ? 1 - smooth((k - 0.7) / 0.3) : 1);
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

export function party(canvas, { theme = 'orange', onEvent, character } = {}) {
  const T = THEMES[theme], renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  // the same light as the guide's scene, so the two Maxes look the same at the hand-over
  scene.environment = renderer.env; scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.1);
  key.position.set(-1.6, 7, 4.4); rim.position.set(3, 4, -4); scene.add(new THREE.HemisphereLight('#ffffff', '#ffd2a8', 0.85), key, rim, key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 1024); key.shadow.radius = 3.5; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004;
  const KEY = V(-1.6, 7, 4.4).normalize();

  /* Max: craft (his middle; where he is and which way he faces) > spin > squash (from his feet) */
  const mascot = figure(character); mascot.theme(theme, true);
  const craft = new THREE.Group(), spin = new THREE.Group(), squash = new THREE.Group();
  craft.add(spin); spin.add(squash); squash.position.y = -MID; squash.add(mascot.object); scene.add(craft); craft.visible = false;

  /* the board's flames: three layers in each jet */
  const fire = flameGeometry(40, 6), fm = ['#ff4a10', '#ff9d00', '#ffe26a'].map(c => plastic(new THREE.Color(c).multiplyScalar(0.45), { emissive: c, emissiveIntensity: 0.65, clearcoat: 0 }));

  /* sparkles, stars, confetti, smoke, the "pow", the twinkle and his shadow */
  const sparkGeo = new THREE.ShapeGeometry(sparkleShape(1, 0.26));
  const sparks = burstPool(sparkGeo, new THREE.MeshBasicMaterial({ toneMapped: false, side: THREE.DoubleSide }), 240, { colors: WARM, drag: 2.2, face: true });
  const starGeo = new THREE.ExtrudeGeometry(starShape(1, 0.48), { depth: 0.3, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 3 }); starGeo.center();
  const stars = burstPool(starGeo, plastic('#ffc21a', { emissive: '#ff9d00', emissiveIntensity: 0.25, metalness: 0.15 }), 40, { gravity: 9, drag: 1.2 });
  const confetti = burstPool(new THREE.BoxGeometry(1, 0.55, 0.06), new THREE.MeshStandardMaterial({ roughness: 0.45, side: THREE.DoubleSide, toneMapped: false }), 260, { colors: CONFETTI, gravity: 7, drag: 2.4 });
  const puffGeo = new THREE.IcosahedronGeometry(1, 3), puffMat = new THREE.MeshStandardMaterial({ color: '#efe9e4', roughness: 1 });
  const smoke = burstPool(puffGeo, puffMat, 40, { drag: 3.5 });
  [sparks, stars, confetti, smoke].forEach(b => scene.add(b.mesh));

  const pow = new THREE.Mesh(new THREE.ShapeGeometry(starShape(1, 0.62)), new THREE.MeshBasicMaterial({ color: '#ffd84a', toneMapped: false, transparent: true, depthWrite: false }));
  const powIn = new THREE.Mesh(new THREE.ShapeGeometry(starShape(0.62, 0.6)), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false, transparent: true, depthWrite: false }));
  powIn.position.z = 0.01; pow.add(powIn); scene.add(pow); pow.visible = false;

  const twinkle = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: '#ffc21a', toneMapped: false, side: THREE.DoubleSide }));
  const twinkleIn = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false, side: THREE.DoubleSide }));
  twinkleIn.scale.setScalar(0.55); twinkleIn.position.z = 0.01; twinkle.add(twinkleIn); scene.add(twinkle); twinkle.visible = false;

  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobMap(), transparent: true, depthWrite: false, opacity: 0 }));
  blob.renderOrder = -1; scene.add(blob);

  /* the hello's things, in the spot's own frame: ride sits on Max's middle, turned the way this camera sees the page's
     Max and scaled to his size there; ground is its floor, in his units (feet at 0, he is about 2.4 tall). rider is
     where his feet are and which way he faces; craft copies it each frame. */
  const ride = new THREE.Group(), ground = new THREE.Group(), rider = new THREE.Object3D();
  ground.position.y = -MID; ride.add(ground); ground.add(rider); scene.add(ride); ride.visible = false;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 20), new THREE.ShadowMaterial({ color: '#5a3a24', opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; ground.add(floor);
  const board = phone(0, '#2a211d'); ground.add(board);
  const boardJets = [-0.3, 0.3].map(z => {
    const j = new THREE.Group(); j.position.set(-1.28, 0, z); j.rotation.z = Math.PI / 2;
    [1, 0.68, 0.4].forEach((s, i) => { const m = new THREE.Mesh(fire, fm[i]); m.scale.setScalar(s); m.position.set(0, -(1 - s) * 0.9, i * 0.2); j.add(m); });
    board.add(j); return j;
  });
  [-0.3, 0.3].forEach(z => { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.2, 24), plastic('#5a4a42', { metalness: 0.4 })); n.rotation.z = -Math.PI / 2; n.position.set(-1.27, 0, z); board.add(n); });
  // the jets' flames: flame 0..1.3 (how hard they burn)
  const burnJets = flame => {
    boardJets.forEach((j, i) => { const f = (0.34 + 0.05 * Math.sin(clock * 31 + i)) * flame; j.visible = f > 0.02; j.scale.set(0.2 + 0.03 * Math.sin(clock * 27 + i), f, 0.2); j.position.x = -1.36 - f * 0.9; });
    exhaust.material.opacity = 0.35 * Math.min(1, flame);
  };
  const exhaust = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap(), depthWrite: false, transparent: true, color: '#ff9a3a', toneMapped: false, opacity: 0.35 }));
  exhaust.position.set(-1.9, 0, 0); exhaust.scale.setScalar(2.2); board.add(exhaust);
  const STREAKS = 14, streaks = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.03, 1, 3, 8), new THREE.MeshBasicMaterial({ color: '#ffb36b', transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false }), STREAKS);
  streaks.frustumCulled = false; ground.add(streaks);
  const dust = burstPool(puffGeo, puffMat, 40, { drag: 3.5, swell: true }); ground.add(dust.mesh);
  // what casts a shadow in the hello (everything of Max, as on the page's own Max, and the board)
  const casters = []; [mascot.object, board].forEach(g => g.traverse(m => { if (m.isMesh) casters.push(m); }));
  const castShadows = on => casters.forEach(m => { m.castShadow = on; });
  castShadows(false);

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
  /* the hello's frame on the spot; the key light keeps its direction but comes along, its shadow over the window's width */
  function placeRide(spot) {
    ride.position.copy(spot.mid); ride.quaternion.copy(spot.align); ride.scale.setScalar(spot.s);
    key.target.position.copy(spot.feet); key.position.copy(spot.feet).addScaledVector(KEY, 20);
    const c = key.shadow.camera, w = halfW + Math.abs(spot.feet.x) + 2 * spot.s, h = 5 * spot.s + 0.3 * w;
    Object.assign(c, { left: -w, right: w, top: h, bottom: -h, near: 1, far: 45 }); c.updateProjectionMatrix();
  }
  /* the window's left and right edges, in the hello's units, from the spot */
  const edges = spot => [(-halfW - spot.mid.x) / spot.s, (halfW - spot.mid.x) / spot.s];

  /* flying on the board. at: Max's middle; vel: which way they go. The board's nose follows vel (flattened, so it never
     stands on end), banked into the turn; roll: a barrel roll about its length. Max stands on it and turns round on it
     to keep facing the camera. g: their size. */
  const qWant = new THREE.Quaternion(), qBoard = new THREE.Quaternion(), qTurn = new THREE.Quaternion(), mtx = new THREE.Matrix4();
  const bx = V(), by = V(), bz = V(), lastX = V(1, 0, 0), velS = V(), accS = V(), side = V(), tmpV = V(), XAXIS = V(1, 0, 0);
  let flip = 0, flipTo = 0;
  const TIP = 0.25, tipEuler = new THREE.Euler();
  function basis(vel, dt) {                      // the board's frame from where it's going and how that's changing
    if (velS.lengthSq() === 0) velS.copy(vel);   // a new flight: no turn yet
    if (dt > 0) { accS.lerp(side.subVectors(vel, velS).divideScalar(dt), 1 - Math.exp(-6 * dt)); velS.copy(vel); }
    bx.set(vel.x, vel.y * 0.45, vel.z * 0.35); if (bx.lengthSq() < 1e-6) bx.copy(lastX); bx.normalize(); lastX.copy(bx);
    side.copy(accS).addScaledVector(bx, -accS.dot(bx)).clampLength(0, 40);
    by.copy(UP).addScaledVector(side, 0.025).normalize();
    bz.crossVectors(bx, by).normalize(); by.crossVectors(bz, bx);
    return qWant.setFromRotationMatrix(mtx.makeBasis(bx, by, bz));
  }
  function surf(at, vel, roll, rate, dt, g) {
    basis(vel, dt);
    // he turns round on the board when its front (z) turns away from the camera; not mid-roll
    const facing = bz.dot(tmpV.subVectors(camera.position, at).normalize());
    if (facing < -0.25) flipTo = Math.PI; else if (facing > 0.25) flipTo = 0;
    flip += (flipTo - flip) * (1 - Math.exp(-9 * dt));
    qWant.multiply(qTurn.setFromAxisAngle(XAXIS, roll));
    if (rate >= 1) qBoard.copy(qWant); else qBoard.slerp(qWant, 1 - Math.exp(-rate * dt));
    craft.position.copy(at); craft.quaternion.copy(qBoard).multiply(qTurn.setFromAxisAngle(UP, flip)); spin.rotation.set(0, 0, 0);
    // the board under his feet, tipped a little towards the camera so its screen shows (as in the hello)
    board.quaternion.copy(qBoard).multiply(qTurn.setFromAxisAngle(XAXIS, TIP * Math.cos(flip))); board.scale.setScalar(g);
    board.position.copy(at).addScaledVector(tmpV.set(0, 1, 0).applyQuaternion(qBoard), -(MID + 0.1) * g);
  }
  /* the board on its own, flying off: nose along vel */
  function soar(vel, rate, dt) { basis(vel, dt); board.quaternion.slerp(qWant, 1 - Math.exp(-rate * dt)); }
  /* smoke and sparkles off the jets while they burn hard */
  function exhaustFx(g) {
    if (!board.visible || thrust < 0.5) return;
    board.updateMatrixWorld(true);
    const tail = board.localToWorld(emitAt.set(-1.75, 0, 0)), back = tmpV.set(-1, 0, 0).applyQuaternion(board.quaternion);
    sparkle(tail, g, 2);
    if (rnd(clock * 57) < 0.45) smoke.emit(tail.clone(), back.clone().multiplyScalar((2 + rnd(clock * 5) * 2) * g).add(V(0, rnd(clock * 9) * g, 0)), { life: 0.45 + rnd(clock * 3) * 0.3, s: (0.12 + rnd(clock * 7) * 0.1) * g, spin: 1 });
  }
  /* a ring of dust kicked up round his feet */
  function dustRing(at, s) {
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; smoke.emit(at.clone().add(V(Math.cos(a) * 0.3 * s, 0.1 * s, Math.sin(a) * 0.2 * s)), V(Math.cos(a) * 5.5 * s, (0.4 + rnd(i) * 0.9) * s, Math.sin(a) * 2.5 * s), { life: 0.75 + rnd(i) * 0.3, s: (0.24 + rnd(i * 3) * 0.16) * s, spin: 1 }); }
  }

  /* --------------------------------------------------------------------------------- the two shows */
  let run = null, clock = 0, shake = 0, thrust = 0, sq = 0, sqV = 0, grow = 1;
  const gaze = { x: 0, y: 0 };
  const BIG = () => (camera.aspect < 0.8 ? 1.22 : 1.5);   // how much bigger he is in flight than standing on his spot
  const fire1 = (name, f) => { if (!run.fired.has(name)) { run.fired.add(name); f?.(); } };
  const ev = name => onEvent?.(name);

  function boom(at, s, big) {
    // stars and confetti fly out, the "pow" flashes
    for (let i = 0; i < (big ? 22 : 10); i++) { const n = big ? 22 : 10, a = i / n * Math.PI * 2 + rnd(i) * 0.3, up = 0.5 + rnd(i + 3) * 0.8; stars.emit(at.clone().addScaledVector(UP, MID * s), V(Math.cos(a) * 7.5 * s, up * 8.5 * s, Math.sin(a) * 3.5 * s), { life: 1.2 + rnd(i) * 0.5, s: (0.2 + rnd(i + 7) * 0.13) * s, spin: 7 }); }
    if (big) for (let i = 0; i < 200; i++) { const a = rnd(i * 1.7) * Math.PI * 2, sp = 3.5 + rnd(i * 2.3) * 8.5; confetti.emit(at.clone().addScaledVector(UP, MID * s * 0.8), V(Math.cos(a) * sp * 0.8 * s, (7 + rnd(i * 3.1) * 9) * s, Math.sin(a) * sp * 0.5 * s), { life: 1.8 + rnd(i) * 1.0, s: (0.11 + rnd(i * 4.9) * 0.07) * s, spin: 12 }); }
    for (let i = 0; i < 26; i++) { const a = rnd(i * 9.1) * Math.PI * 2, sp = 3 + rnd(i * 4.4) * 5; sparks.emit(at.clone().addScaledVector(UP, MID * s), V(Math.cos(a) * sp * s, Math.sin(a) * sp * s, 0), { life: 0.5 + rnd(i) * 0.4, s: (0.08 + rnd(i * 2) * 0.1) * s }); }
    run.pow = { t: 0, at: at.clone().addScaledVector(UP, MID * s).add(V(0, 0, -0.9 * s)), s: s * (big ? 1 : 0.7) };
    shake = big ? 1 : 0.7;
  }

  function sparkle(at, s, n = 2) { for (let i = 0; i < n; i++) { const r = rnd(clock * 91 + i * 13); sparks.emit(at.clone().add(V((r - 0.5) * 0.9 * s, (rnd(r * 7) - 0.5) * 0.9 * s, 0)), V((rnd(r * 3) - 0.5) * 2 * s, (rnd(r * 5) - 0.5) * 2 * s, 0), { life: 0.45 + r * 0.4, s: (0.06 + rnd(r * 11) * 0.09) * s }); } }

  /* arrive: a swoop round the window, a corkscrew down round the spot, a hop off the board, and a landing */
  const FLY = 2.2, HOP = 0.4, HANDOVER = 0.9, OFF = 1.0;
  function planArrive(spot) {
    const { mid, s } = spot, hw = halfW, hh = VIEW / 2, R0 = Math.min(hw * 0.62, 6.2 * s), top = Math.min(mid.y + 3.2, hh * 0.92);
    const hover = mid.clone().addScaledVector(UP, 1.0 * s);
    const z = clamp(camera.aspect, 0.5, 1);         // on a narrow phone he swoops less close, or he'd fill it
    const pts = [V(-hw - 4, -hh - 2.5, 3 * z), V(-hw * 0.04, hh * 0.62, 1), V(hw * 0.6, hh * 0.32, -3.5), V(hw * 0.04, -hh * 0.72, 7.5 * z), V(-R0 * 1.25 + mid.x, top * 0.65, 2 * z)];
    const swoop = pts.length - 1, M = 18, TURNS = 1.25;
    for (let j = 0; j <= M; j++) {
      const f = j / M, th = -Math.PI / 2 + f * TURNS * Math.PI * 2, r = R0 * (1 - f) ** 1.15;
      pts.push(V(mid.x + Math.sin(th) * r, lerp(top, hover.y, smooth(f)), Math.cos(th) * r * 0.85));
    }
    const path = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    path.arcLengthDivisions = 600;
    return { path, hover, helixAt: swoop / (pts.length - 1) };
  }

  /* leave: shades on, the board zips in and he hops on, it lights up, blasts off in a corkscrew, then away into the distance */
  const SHADES = 0.45, BOARD_IN = 0.4, HOP_ON = [0.08, 0.45], CROUCH = 1.2, AWAY = 1.2, GONE = 0.86, RISE = 0.55;
  const riding = spot => spot.mid.clone().addScaledVector(UP, RISE * spot.s);   // his middle, standing on the board above his spot
  // a point far away that still shows at (sx, sy) on the plane z = 0, so things recede towards it, up into the sky
  const far = (sx, sy, z) => V(sx * (D - z) / D, sy * (D - z) / D, z);
  function planLeave(spot) {
    const mid = riding(spot), { s } = spot, hw = halfW, hh = VIEW / 2, R1 = Math.min(hw * 0.3, 2.8 * s), topY = hh * 0.9;
    const pts = [mid.clone()], M = 18;
    for (let j = 1; j <= M; j++) { const f = j / M, th = Math.PI / 2 + f * 1.25 * Math.PI * 2, r = R1 * smooth(Math.min(1, f * 1.6)); pts.push(V(mid.x + Math.sin(th) * r, lerp(mid.y, topY, f ** 0.8), Math.cos(th) * r * 0.85)); }
    pts.push(far(hw * 0.5, hh * 1.02, -4), far(hw * 0.5, hh * 0.86, -40), far(hw * 0.42, hh * 0.78, -160));
    const path = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); path.arcLengthDivisions = 800;
    return { path };
  }

  const vel = V(), prev = V(), pos = V(), emitAt = V(), tmpQ = new THREE.Quaternion();

  /* arrive: once he hops off, the board flies on by itself, up and away into the sky */
  function freeBoard(r) {
    const g = r.spot.s, p0 = board.position.clone(), nose = V(1, 0, 0).applyQuaternion(board.quaternion).setY(0);
    if (nose.lengthSq() < 1e-4) nose.set(1, 0, 0); nose.normalize();
    const dir = Math.sign(nose.x) || 1, kick = p0.clone().addScaledVector(nose, 2.4 * g).addScaledVector(UP, 0.8 * g);
    r.boardPath = new THREE.CatmullRomCurve3([p0, kick, far(dir * halfW * 0.55, VIEW / 2 * 0.95, -12), far(dir * halfW * 0.45, VIEW / 2 * 0.85, -110)], false, 'centripetal');
  }
  function flyBoard(r, bt, dt) {
    if (!r.boardPath || !board.visible) return;
    const k = Math.min(1, bt / OFF), u = k * k;
    prev.copy(board.position); board.position.copy(r.boardPath.getPointAt(u)); vel.subVectors(board.position, prev).divideScalar(Math.max(dt, 1e-3));
    soar(vel, 10, dt); board.scale.setScalar(r.spot.s);
    thrust = lerp(thrust, 1.3, 1 - Math.exp(-10 * dt));
    if (k >= 1) board.visible = false;
  }

  /* hello: ride in (easing to a stop, the board turning into a skid), hop off with a spin, land, hand over */
  const RIDE = 1.75, LEAP = 1.95, LAND = 2.6, SETTLE = 0.65, ORIGIN = V(), STILL = new THREE.Quaternion(), o3 = new THREE.Object3D();
  function leap(r, x) {
    r.leapt = true; r.x0 = x; r.from.copy(rider.position); r.fromQ.copy(rider.quaternion);
    mascot.set('leap'); sqV += 7;
  }
  function stepHello(r) {
    const t = r.t;
    // the page may have moved while the scene was being built: look again as he sets off
    fire1('whoosh', () => { const rect = r.where(); if (rect) { r.spot = spotOf(rect); placeRide(r.spot); } ev('whoosh'); });
    const [left, right] = edges(r.spot);

    // the board
    let x, y, yaw, pitch, roll = 0.22, flame;
    if (r.leapt) {
      // kicked away as he jumps, then it lights up and shoots off to the right
      const h = t - LEAP;
      x = r.x0 + 0.9 * h + 26 * Math.max(0, h - 0.45) ** 2;
      y = 0.42 + 2.2 * h * Math.exp(-3.2 * h) + 0.6 * Math.max(0, h - 0.45);
      yaw = -1.03 + 0.85 * smooth(span(h, 0.25, 0.6)); pitch = 0.18 - 0.3 * smooth(span(h, 0.3, 0.7)); roll = 0.22 + Math.PI * 2 * smooth(span(h, 0, 0.5));
      flame = h < 0.4 ? 0.1 : 1.3;
      if (h > 0.4) fire1('pass', () => ev('pass'));
      if (h > 0.4 && h < 0.5 && rnd(clock * 33) < 0.8) dust.emit(V(x - 1.3, y, 0), V(-2 - rnd(clock) * 2, rnd(clock * 5) * 1.2, rnd(clock * 8) - 0.5), { life: 0.5, s: 0.2, spin: 0 });
    } else {
      // in from beyond the left edge, bobbing, then a skid: it turns side on and sprays dust ahead
      const k = 1 - (1 - span(t, 0, RIDE)) ** 3, brake = smooth(span(t, RIDE - 0.55, RIDE));
      x = lerp(left - 3.5, -0.55, k);
      y = 0.42 + (0.08 * Math.sin(clock * 9) + 0.1 * Math.sin(Math.PI * span(t, 0.2, 0.9))) * (1 - brake);
      yaw = -0.18 + 0.12 * Math.sin(t * 5) * (1 - brake) - 0.85 * brake; pitch = 0.06 - 0.06 * brake + 0.24 * Math.sin(Math.PI * span(t, RIDE - 0.55, RIDE + 0.25));
      flame = 1 - brake * 0.92;
      if (brake > 0.05 && brake < 0.98 && rnd(clock * 50) < 0.55) dust.emit(V(x + 1, 0.08, 0.2 + (rnd(clock) - 0.5) * 0.6), V(1.6 + rnd(clock * 3) * 1.6, 0.6 + rnd(clock * 7) * 0.8, (rnd(clock * 9) - 0.5) * 1.2), { life: 0.55 + rnd(clock * 2) * 0.3, s: 0.22 + rnd(clock * 4) * 0.18, spin: 0 });
      if (t >= LEAP) leap(r, x);
    }
    board.position.set(x, y, 0); board.rotation.set(roll, yaw, pitch, 'ZYX'); board.visible = !r.noBoard && x < right + 5;
    burnJets(flame);

    // speed lines behind it while it goes fast
    const c = r.leapt ? (t - LEAP > 0.45 ? 1 : 0) : 1 - smooth(span(t, RIDE - 0.7, RIDE - 0.1));
    for (let i = 0; i < STREAKS; i++) {
      const len = 0.6 + rnd(i) * 1.4, f = (clock * 9 + rnd(i + 5) * 6) % 6;
      o3.position.set(x - 2.2 - f * 0.9, 0.25 + rnd(i + 9) * 2.6, -0.6 + rnd(i + 2) * 1.2); o3.rotation.set(0, 0, Math.PI / 2);
      o3.scale.set(1, Math.max(1e-3, len * c * (1 - f / 6)), 1); o3.updateMatrix(); streaks.setMatrixAt(i, o3.matrix);
    }
    streaks.instanceMatrix.needsUpdate = true; streaks.visible = c > 0.01 && board.visible;

    // Max: standing on the board, then up and round in a full turn onto his spot
    if (!r.leapt) {
      board.updateMatrix(); rider.position.set(0, 0.1, 0).applyMatrix4(board.matrix); rider.quaternion.copy(board.quaternion); rider.rotateX(-0.2);
      gaze.x = 0.5; gaze.y = 0.05;
    } else {
      const h = span(t, LEAP, LAND);
      if (h < 1) {
        rider.position.lerpVectors(r.from, ORIGIN, h); rider.position.y += 1.7 * Math.sin(Math.PI * h);
        rider.quaternion.slerpQuaternions(r.fromQ, STILL, smooth(h)).multiply(tmpQ.setFromAxisAngle(UP, smooth(h) * Math.PI * 2));
      } else {
        rider.position.set(0, 0, 0); rider.quaternion.identity();
        if (!r.landed) {
          // look once more, so he lands exactly where the page's Max will be
          const rect = r.where(); if (rect) { r.spot = spotOf(rect); placeRide(r.spot); }
          r.landed = true; r.landT = t; sqV -= 12; mascot.set('wave'); mascot.poke(); ev('land'); r.cb.land?.();
          for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; dust.emit(V(Math.cos(a) * 0.4, 0.08, Math.sin(a) * 0.3), V(Math.cos(a) * 3.2, 0.3 + rnd(i) * 0.6, Math.sin(a) * 1.6), { life: 0.6 + rnd(i) * 0.25, s: 0.2 + rnd(i * 3) * 0.12, spin: 0 }); }
        }
      }
      gaze.x = r.landed ? 0 : 0.3; gaze.y = 0;
    }
    rider.updateWorldMatrix(true, false); rider.getWorldPosition(craft.position); rider.getWorldQuaternion(craft.quaternion);
    craft.position.add(prev.set(0, MID * r.spot.s, 0).applyQuaternion(craft.quaternion)); spin.rotation.set(0, 0, 0);
    if (r.landed && t - r.landT > SETTLE) fire1('done', () => { craft.visible = false; r.cb.done?.(); });
  }

  function stepRun(dt) {
    const r = run; r.t += dt; const t = r.t, s = r.spot.s;
    if (r.kind === 'hello') { stepHello(r); return; }

    if (r.kind === 'arrive') {
      if (t < FLY) {
        // riding the board round the window and down the corkscrew
        const kk = t / FLY, u = 1 - (1 - kk) ** 1.55;
        grow = lerp(BIG(), 1, smooth(span(u, 0.84, 1)));
        prev.copy(craft.position); pos.copy(r.path.getPointAt(u)); vel.subVectors(pos, prev).divideScalar(Math.max(dt, 1e-3));
        if (kk < 0.02) vel.copy(r.path.getTangentAt(u));
        const roll = smooth(span(u, 0.2, 0.33)) * Math.PI * 2 - smooth(span(u, 0.5, 0.6)) * Math.PI * 2;
        surf(pos, vel, roll, kk < 0.02 ? 1 : 12, dt, s * grow);
        thrust = lerp(thrust, u > 0.95 ? 0.3 : 1, 1 - Math.exp(-10 * dt));
        fire1('whoosh', () => ev('whoosh'));
        if (u > 0.5) fire1('pass', () => ev('pass'));
        if (u > r.helixAt) fire1('spiral', () => ev('spiral'));
      } else if (!r.landed) {
        // he hops off, up and round in a full turn onto his spot; the board flies on
        fire1('hop', () => {
          const rect = r.where(); if (rect) r.spot = spotOf(rect);      // the page may have moved: land exactly on it
          r.from = craft.position.clone(); r.fromQ = craft.quaternion.clone(); grow = 1;
          mascot.set('leap'); sqV += 6; freeBoard(r);
        });
        const h = span(t, FLY, FLY + HOP);
        craft.position.lerpVectors(r.from, r.spot.mid, h); craft.position.y += 0.9 * s * Math.sin(Math.PI * h);
        craft.quaternion.slerpQuaternions(r.fromQ, r.spot.align, smooth(h)).multiply(tmpQ.setFromAxisAngle(UP, smooth(h) * Math.PI * 2));
        spin.rotation.set(0, 0, 0);
        if (h >= 1) {
          craft.position.copy(r.spot.mid); craft.quaternion.copy(r.spot.align);
          r.landed = true; r.landT = t; sqV -= 6; mascot.set('celebrating'); mascot.poke();
          boom(r.spot.feet, s, true); dustRing(r.spot.feet, s); ev('land'); r.cb.land?.();
        }
      } else {
        craft.position.copy(r.spot.mid); craft.quaternion.slerp(r.spot.align, 1 - Math.exp(-16 * dt)); spin.rotation.set(0, 0, 0);
        if (t - r.landT > HANDOVER) fire1('done', () => { craft.visible = false; r.cb.done?.(); });
      }
      if (t >= FLY) flyBoard(r, t - FLY, dt);
      const near = 1 - span(craft.position.distanceTo(r.spot.mid), 0.1 * s, 2.5 * s);
      blob.material.opacity = 0.17 * (r.landed && !craft.visible ? 0 : near);
      exhaustFx(t < FLY ? s * grow : s);
    } else {
      // leave
      const ride0 = riding(r.spot), boardY = ride0.y - (MID + 0.1) * s;
      if (t < CROUCH) {
        if (t >= SHADES) fire1('swap', () => {
          craft.visible = true; board.visible = true; r.cb.swap?.(); ev('whoosh');
          board.position.set(-halfW - 3.5 * s, boardY, r.spot.mid.z); qBoard.identity(); board.quaternion.identity(); board.scale.setScalar(s);
        });
        // the board zips in from the left and stops under his spot
        if (board.visible) {
          const b = easeOut(span(t, SHADES, SHADES + BOARD_IN));
          board.position.set(lerp(-halfW - 3.5 * s, r.spot.mid.x, b), boardY, r.spot.mid.z);
          qBoard.setFromEuler(tipEuler.set(0, 0, 0.12 * Math.sin(Math.PI * b))); board.quaternion.copy(qBoard).multiply(tmpQ.setFromAxisAngle(XAXIS, TIP));
          if (b < 1) thrust = 0.9 * (1 - b) + 0.15;
        }
        // he hops up and lands on it
        const h = span(t, SHADES + HOP_ON[0], SHADES + HOP_ON[1]);
        craft.position.lerpVectors(r.spot.mid, ride0, smooth(h)); craft.position.y += 0.75 * s * Math.sin(Math.PI * h);
        craft.quaternion.slerpQuaternions(r.spot.align, qBoard, smooth(h)); spin.rotation.set(0, 0, 0); vel.set(0, 0, 0);
        if (h > 0 && h < 1) fire1('hopOn', () => { sqV += 5; });
        if (h >= 1) {
          fire1('onBoard', () => { sqV -= 5; mascot.set('surfcool'); mascot.poke(); });
          // crouched on it while the jets splutter into life
          const c = smooth(span(t, SHADES + HOP_ON[1], CROUCH));
          sq += (-0.16 * c - sq) * (1 - Math.exp(-18 * dt)); sqV = 0;
          thrust = 0.25 + 0.2 * Math.sin(t * 60) * Math.sin(t * 23) + 0.35 * c;
          fire1('ignite', () => ev('ignite'));
          craft.position.x += (rnd(t * 300) - 0.5) * 0.05 * s * c; craft.position.y += (rnd(t * 410) - 0.5) * 0.03 * s * c;
          board.position.set(craft.position.x, craft.position.y - (MID + 0.1) * s, r.spot.mid.z);
        }
        blob.material.opacity = craft.visible ? 0.17 * (1 - span(craft.position.y - r.spot.mid.y, 0, 1.2 * s)) : 0;
      } else {
        fire1('launch', () => { sq = -0.2; sqV = 9; ev('launch'); boom(r.spot.feet, s, false); dustRing(r.spot.feet, s); flip = flipTo = 0; velS.set(0, 0, 0); accS.set(0, 0, 0); });
        const kk = clamp((t - CROUCH) / AWAY, 0, 1), u = kk ** 1.75;
        grow = lerp(1, BIG(), smooth(span(kk, 0, 0.3)));
        prev.copy(craft.position); pos.copy(r.path.getPointAt(u)); vel.subVectors(pos, prev).divideScalar(Math.max(dt, 1e-3));
        if (vel.lengthSq() < 1e-6) vel.copy(UP);
        surf(pos, vel, smooth(span(u, 0.55, 0.75)) * Math.PI * 2, 12, dt, s * grow);
        thrust = lerp(thrust, 1.25, 1 - Math.exp(-12 * dt));
        blob.material.opacity = 0.17 * (1 - span(craft.position.y - r.spot.mid.y, 0, 1.2 * s));
        if (kk >= GONE) fire1('gone', () => r.cb.gone?.());
        if (kk >= 1) fire1('twinkle', () => { craft.visible = false; board.visible = false; r.twinkle = { t: 0, at: craft.position.clone() }; ev('twinkle'); });
      }
      exhaustFx(s * grow);
    }
  }

  function stepFx(dt) {
    // Max's size and squash, and the board's jets
    if (run) craft.scale.setScalar(run.spot.s * grow);
    if (run && run.kind !== 'hello') burnJets(thrust);
    sqV += -sq * 230 * dt; sqV *= Math.exp(-10 * dt); sq = clamp(sq + sqV * dt, -0.32, 0.32);
    squash.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5);
    burn(fire, clock * 1.8, 0.9);
    mascot.lookAt(gaze.x, gaze.y); mascot.update(dt, camera);

    [sparks, stars, confetti, smoke, dust].forEach(b => b.update(dt, camera, clock));

    const r = run;
    // the "pow" behind him
    if (r?.pow) {
      const e = r.pow, kk = e.t / 0.42; e.t += dt; pow.visible = kk < 1;
      if (pow.visible) { pow.position.copy(e.at); pow.quaternion.copy(camera.quaternion); pow.rotateZ(kk * 0.6); pow.scale.setScalar(e.s * 1.7 * outBack(Math.min(1, kk * 2.5)) * (1 - smooth(span(kk, 0.55, 1)))); pow.material.opacity = powIn.material.opacity = 1 - smooth(span(kk, 0.6, 1)); }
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

  const busy = () => run && (!run.over || sparks.live || stars.live || confetti.live || smoke.live || dust.live || pow.visible || twinkle.visible);
  // the show is over (only its leftovers still fly): leave once he's a twinkle; arrive and hello once he's handed over
  // and the board has gone
  const finished = r => (r.kind === 'leave' ? r.fired.has('twinkle') : r.fired.has('done') && !board.visible);
  let last = 0, raf = 0, active = false;
  const frame = now => {
    const dt = clamp((now - last) / 1000, 0, 0.05); last = now;
    if (renderer.ready) { clock += dt; if (run && !run.over) stepRun(dt); stepFx(dt); }
    if (run && !run.over) {
      const t = run.t;
      if (finished(run)) run.over = true;
      if (t > 8) run.over = true;
    }
    renderer.render(scene, camera);
    if (busy()) raf = requestAnimationFrame(frame); else stop();
  };
  function go() { if (active) return; active = true; resize(); last = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() {
    active = false; cancelAnimationFrame(raf); craft.visible = false; board.visible = false; blob.material.opacity = 0; ride.visible = false; dust.clear(); castShadows(false);
    [pow, twinkle].forEach(m => { m.visible = false; }); [sparks, stars, confetti, smoke].forEach(b => b.clear());
    renderer.render(scene, camera); run = null;
  }
  const ro = new ResizeObserver(() => { const w = W, h = H; resize(); if ((w !== W || h !== H) && run && !run.over) api.skip(); });   // the spot moved: hurry
  resize(); craft.visible = false;
  mascot.set('happy', true); mascot.still(); renderer.render(scene, camera);
  // build every program now (all the hidden parts too), long before the show
  [craft, pow, twinkle, ride].forEach(m => { m.visible = true; });
  renderer.softStart(scene, camera);
  [craft, pow, twinkle, ride].forEach(m => { m.visible = false; });
  ro.observe(canvas);

  function begin(kind, where, cb) {
    if (run) stop();
    resize(); const spot = spotOf(where());
    run = { kind, t: 0, spot, where, cb, fired: new Set(), over: false, landed: false };
    gaze.x = gaze.y = 0; castShadows(kind === 'hello'); ride.visible = kind === 'hello'; blob.material.opacity = 0;
    // the board: the hello's floor holds it; in the other shows it flies about the window
    (kind === 'hello' ? ground : scene).add(board); board.visible = kind === 'arrive'; board.position.set(0, 0, 0); board.quaternion.identity(); board.scale.setScalar(1);
    qBoard.identity(); flip = flipTo = 0; lastX.set(1, 0, 0); velS.set(0, 0, 0); accS.set(0, 0, 0);
    sq = 0; sqV = 0; thrust = 0; grow = kind === 'arrive' ? BIG() : 1;
    craft.scale.setScalar(spot.s);
    return run;
  }

  const api = {
    arrive(where, cb = {}) {
      const r = begin('arrive', where, cb); Object.assign(r, planArrive(r.spot));
      craft.position.copy(r.path.getPointAt(0)); craft.visible = true; mascot.set('surf', true); go();
    },
    leave(where, cb = {}) {
      const r = begin('leave', where, cb); Object.assign(r, planLeave(r.spot));
      craft.position.copy(r.spot.mid); craft.quaternion.copy(r.spot.align); craft.visible = false;
      mascot.set('celebrating', true); mascot.set('cool'); go();
    },
    hello(where, cb = {}) {
      const r = begin('hello', where, cb); Object.assign(r, { leapt: false, x0: 0, from: V(), fromQ: new THREE.Quaternion(), noBoard: false });
      placeRide(r.spot); craft.visible = true; mascot.set('surf', true); mascot.still(); go();
    },
    /** hurry: an arrival hops off the board onto the spot from wherever he is; a departure is over; a hello lands him
        at once (the board vanishes if he was still riding it); a second skip hands over */
    skip() {
      const r = run; if (!r || r.over) return;
      if (r.kind === 'hello') {
        if (r.landed) { r.t = Math.max(r.t, r.landT + SETTLE); return; }
        if (!r.leapt) { leap(r, board.position.x); r.noBoard = true; }
        r.t = Math.max(r.t, LAND); return;
      }
      if (r.kind === 'arrive') { if (!r.landed && r.t < FLY) r.t = FLY; else if (r.landed) r.t = Math.max(r.t, r.landT + HANDOVER); }
      else {
        if (!r.fired.has('swap')) { r.fired.add('swap'); r.cb.swap?.(); }
        craft.visible = false; board.visible = false; r.over = true; r.fired.add('twinkle');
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
