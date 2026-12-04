// Parts go in, robots come out. Parts rain into a box; Max ducks in after them, the lid shuts, the box rattles, and
// out shoots a robot, with Max popping up behind it. Four robots make a party, then they fly off. Transparent canvas.
//   const m = box(canvas, { theme, still });  m.cheer(true);  m.destroy();
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createMascot } from './mascot.js';
import { createParts } from './parts.js';
import { glowMap } from './streak-stage.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k, rnd = n => { const v = Math.sin(n * 127.1 + 3.7) * 43758.5; return v - Math.floor(v); };
// in units, floor at 0: where the robots end up, how big they are, where the hills begin, end, and how high they get
const WIDE = { w: 10, h: 5.7, spots: [-2.15, 2.15, -3.75, 3.75], bot: 0.6, hill: [1.55, 4.1, 1.15], box: 0.92, low: 1 };
const TALL = { w: 4.3, h: 7.2, spots: [-1.55, 1.55, -1.85, 1.85], zs: [0.75, 0.75, -0.9, -0.9], ups: [0, 0, 0, 0], bot: 0.46, hill: [1.15, 3, 1.5], box: 0.86, low: 1.5 };
const plastic = (c, o) => new THREE.MeshPhysicalMaterial({ color: new THREE.Color(c).multiplyScalar(0.85), roughness: 0.42, clearcoat: 0.2, clearcoatRoughness: 0.35, specularIntensity: 0.5, toneMapped: false, ...o });

/* a robot: [part, x, y, z, turn, size]; the arms hang from the shoulders */
const BUILDS = [
  { head: ['chip', 0, 2.36, 0.02, 0, 1.42], body: ['battery', 0, 1.24, 0, 0, 1.22], chest: ['buzzer', 0, 1.24, 0.36, 0, 0.52], hat: ['led', 0, 3.17, 0, 0, 0.5] },
  { head: ['buzzer', 0, 2.36, 0, 0, 1.45], body: ['battery', 0, 1.24, 0, 0, 1.22], chest: ['chip', 0, 1.3, 0.34, 0, 0.6], hat: ['motor', 0, 3.1, 0, 0, 0.42] },
  { head: ['led', 0, 2.46, 0, 0, 1.4], body: ['chip', 0, 1.28, 0, 0, 1.35], chest: ['buzzer', 0, 1.28, 0.24, 0, 0.55], hat: null },
  { head: ['battery', 0, 2.4, 0, Math.PI / 2, 1.5], body: ['buzzer', 0, 1.22, 0, 0, 1.45], chest: ['chip', 0, 1.22, 0.3, 0, 0.6], hat: ['led', 0, 2.98, 0, 0, 0.45] },
];
function robot(b) {
  const g = new THREE.Group(), list = [], get = n => createParts(n)[0];
  const put = (p, [, x, y, z, r, s], keepFace) => { p.body.position.set(0, 0, 0); p.g.position.set(x, y, z); p.g.rotation.z = r; p.g.scale.setScalar(s); p.y = y; g.add(p.g); if (!keepFace) p.body.traverse(o => { if (o.name === 'Face') o.visible = false; }); list.push(p); return p; };
  const head = put(get(b.head[0]), b.head, true), body = put(get(b.body[0]), b.body), hat = b.hat && put(get(b.hat[0]), b.hat);
  put(get(b.chest[0]), b.chest);
  if (b.head[0] === 'battery') head.body.traverse(o => { if (o.name === 'Face') { o.rotation.z = -Math.PI / 2; o.position.y = 0; o.scale.setScalar(1.15); } });
  const legs = [0, 1].map(i => put(get('motor'), ['', i ? 0.3 : -0.3, 0.52, 0, Math.PI, 0.64]));
  const arms = [0, 1].map(i => put(get('resistor'), ['', i ? 0.8 : -0.8, 1.3, 0.06, 0, 0.78]));
  return { g, list, head, body, hat, legs, arms, chipBody: b.body[0] === 'chip' || b.body[0] === 'buzzer' };
}

export function box(canvas, { theme = 'orange', still = false } = {}) {
  const T = THEMES[theme], renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.45;
  const key = new THREE.DirectionalLight('#ffffff', 2), rim = new THREE.DirectionalLight(T.rim, 1);
  key.position.set(-2.2, 8, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 1024); key.shadow.radius = 6; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0005; Object.assign(key.shadow.camera, { left: -6, right: 6, top: 5, bottom: -4, near: 1, far: 18 });
  rim.position.set(3, 4, -4); const spill = new THREE.PointLight('#ffd24a', 0, 5, 1.6); scene.add(new THREE.HemisphereLight('#ffffff', T.bounce, 0.75), key, rim, spill);

  /* the valley: an orange plate with StemGrid's holes, curving up at both sides */
  const dots = document.createElement('canvas'); dots.width = dots.height = 64; { const x = dots.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#c9c9c9'; x.beginPath(); x.arc(32, 32, 9, 0, 7); x.fill(); }
  const holes = new THREE.CanvasTexture(dots); holes.wrapS = holes.wrapT = THREE.RepeatWrapping; holes.anisotropy = 8; holes.repeat.set(1, 1);
  const NX = 120, NZ = 10, gp = new Float32Array((NX + 1) * (NZ + 1) * 3), guv = new Float32Array((NX + 1) * (NZ + 1) * 2), gi = []; for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const p = i * (NZ + 1) + j, q = p + NZ + 1; gi.push(p, p + 1, q, q, p + 1, q + 1); }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(gp, 3)); gg.setAttribute('uv', new THREE.BufferAttribute(guv, 2)); gg.setIndex(gi);
  const ground = new THREE.Mesh(gg, new THREE.MeshPhysicalMaterial({ color: '#ea7500', map: holes, roughness: 0.7, specularIntensity: 0.2, toneMapped: false, side: THREE.DoubleSide })); ground.receiveShadow = true; scene.add(ground);
  let L = WIDE; const height = x => L.hill[2] * smooth(clamp((Math.abs(x) - L.hill[0]) / (L.hill[1] - L.hill[0]), 0, 1));
  function lay() { let n = 0; for (let i = 0; i <= NX; i++) { const x = (i / NX - 0.5) * 24; for (let j = 0; j <= NZ; j++, n++) { const z = -1.9 + j / NZ * 9; gp.set([x, height(x) - 0.22 * Math.max(0, z - 2) * Math.max(0, z - 2) - 0.25 * Math.max(0, -z - 1.1), z], n * 3); guv.set([x / 0.36, z / 0.36], n * 2); } } gg.attributes.position.needsUpdate = gg.attributes.uv.needsUpdate = true; gg.computeVertexNormals(); }

  /* the box */
  const crate = new THREE.Group(), blue = plastic('#2b7bff'), deep = plastic('#1553c9'), inside = plastic('#0d2a66'), W = 2.1, H = 1.15, D = 1.5, wall = 0.12; scene.add(crate);
  const slab = (w, h, d, m, x, y, z, p = crate) => { const s = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(w, h, d) * 0.45), m); s.position.set(x, y, z); s.castShadow = s.receiveShadow = true; p.add(s); return s; };
  slab(W, H, wall, blue, 0, H / 2, D / 2); slab(W, H, wall, inside, 0, H / 2, -D / 2); slab(wall, H, D, deep, -W / 2 + wall / 2, H / 2, 0); slab(wall, H, D, deep, W / 2 - wall / 2, H / 2, 0);
  slab(W + 0.12, 0.2, 0.2, deep, 0, H - 0.06, D / 2 + 0.01); slab(W + 0.12, 0.2, 0.2, deep, 0, 0.1, D / 2 + 0.01); for (const s of [-1, 1]) slab(0.2, 0.2, D + 0.1, deep, s * (W / 2), H - 0.06, 0);
  const lid = new THREE.Group(); lid.position.set(0, H + 0.06, -D / 2); crate.add(lid); slab(W + 0.2, 0.2, D + 0.2, blue, 0, 0.04, D / 2, lid); slab(0.7, 0.14, 0.14, deep, 0, 0.06, D + 0.1, lid);
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.1, 48), plastic('#ffffff')); seal.rotation.x = Math.PI / 2; seal.position.set(0, 0.53, D / 2 + 0.07); crate.add(seal);
  const boltG = new THREE.ExtrudeGeometry(new THREE.Shape([[0.06, 0.28], [-0.18, -0.05], [-0.03, -0.05], [-0.06, -0.28], [0.18, 0.07], [0.02, 0.07]].map(p => new THREE.Vector2(...p))), { depth: 0.05, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 3 }), boltM = plastic('#FF8303', { emissive: '#ff8303', emissiveIntensity: 0.1 }), bolt = new THREE.Mesh(boltG, boltM); bolt.position.set(0, 0.53, D / 2 + 0.12); bolt.scale.setScalar(0.85); crate.add(bolt);
  const glow = glowMap(), beam = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 0.75, 2.6, 40, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { a: { value: 0 } }, vertexShader: 'varying float h; void main(){ h = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform float a; varying float h; void main(){ gl_FragColor = vec4(1.0, 0.82, 0.25, a * pow(1.0 - h, 1.6)); }' })); beam.position.set(0, H + 1.25, 0); beam.scale.z = 0.7; crate.add(beam);

  const mascot = createMascot(); mascot.theme(theme, true); const me = new THREE.Group(); me.add(mascot.object); crate.add(me);
  const rain = createParts(); rain.forEach(p => { scene.add(p.g); p.g.traverse(o => { if (o.isMesh && !o.userData.nohit) o.castShadow = true; }); });
  const blobM = () => new THREE.MeshBasicMaterial({ map: glow, color: '#8a3c00', transparent: true, depthWrite: false, opacity: 0.55, toneMapped: false });
  const bots = BUILDS.map((b, i) => { const r = robot(b); scene.add(r.g); r.g.visible = false; const s = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.8), blobM()); s.rotation.x = -Math.PI / 2; scene.add(s); return { ...r, shadow: s, mode: 'in', t: 0, hop: 0, hopV: 0, ph: i * 1.3, gone: 0 }; });

  /* sparks, smoke, confetti */
  const N = 90, cols = ['#ff3d71', '#7c4dff', '#2fd15b', '#18c5f4', '#ffb300', '#2b7bff'], conf = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.06, 0.016), new THREE.MeshStandardMaterial({ roughness: 0.5, toneMapped: false, side: THREE.DoubleSide }), N), o = new THREE.Object3D(); conf.frustumCulled = false; scene.add(conf);
  for (let i = 0; i < N; i++) conf.setColorAt(i, new THREE.Color(cols[i % 6]));
  const S = 26, sparks = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.07), new THREE.MeshBasicMaterial({ color: '#ffb300', toneMapped: false }), S); sparks.frustumCulled = false; scene.add(sparks);
  const P = 14, smoke = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 18, 14), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.3 }), P); smoke.frustumCulled = false; scene.add(smoke);

  let clock = 0, t = 0, mode = 'gather', seen = false, n = 0, open = 1, openV = 0, up = 0, upV = 0, jolt = 0, joltV = 0, pop = 9, work = 0, cheering = false, knock = 0, shown = 0;
  const times = { gather: 2.3, duck: 0.45, work: 1.5, burst: 2, party: 3.4, leave: 1.6 };
  function enter(m) {
    mode = m; t = 0;
    if (m === 'gather') mascot.set(['excited', 'happy', 'surprised', 'excited'][n % 4]);
    if (m === 'burst') { pop = 0; openV = 22; joltV = 5; upV = 2; const r = bots[n]; r.mode = 'fly'; r.t = 0; r.gone = 0; r.g.visible = true; n++; mascot.set('win'); }
    if (m === 'party') { mascot.set('celebrating'); pop = 0; }
    if (m === 'leave') mascot.set('wave');
  }
  function advance() {
    if (mode === 'gather') enter('duck'); else if (mode === 'duck') enter('work'); else if (mode === 'work') enter('burst'); else if (mode === 'burst') enter(n >= 4 ? 'party' : 'gather');
    else if (mode === 'party') enter('leave'); else { bots.forEach(b => { b.mode = 'in'; b.g.visible = false; }); n = 0; enter('gather'); }
  }

  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 80);
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; L = camera.aspect < 1 ? TALL : WIDE; lay();
    const f = 2 * Math.tan(12 * Math.PI / 180), d = Math.max(L.h / f, L.w / (f * camera.aspect)), mid = d * f / 2 - L.low;
    camera.position.set(0, mid + 1.7, d); camera.lookAt(0, mid, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }

  function step(dt) {
    clock += dt; if (seen) t += dt * (cheering && mode !== 'burst' ? 1.5 : 1); pop += dt;
    if (seen && t > times[mode]) advance();
    const shut = mode === 'duck' ? t > 0.22 : mode === 'work', ducked = mode === 'duck' || mode === 'work';
    openV += ((shut ? 0 : 1) - open) * 190 * dt; openV *= Math.exp(-11 * dt); open += openV * dt; if (open < 0) { open = 0; if (openV < -2) joltV -= 2.5; openV *= -0.3; }
    upV += ((ducked ? -0.1 : seen ? 1 : 0) - up) * 130 * dt; upV *= Math.exp(-9.5 * dt); up += upV * dt;
    joltV += -jolt * 220 * dt; joltV *= Math.exp(-8 * dt); jolt = clamp(jolt + joltV * dt, -0.22, 0.25);
    work += ((mode === 'work' ? 1 : 0) - work) * (1 - Math.exp(-12 * dt));
    if (mode === 'work' && (knock -= dt) < 0) { knock = 0.16 + 0.14 * rnd(clock); joltV += 2.2 * (rnd(clock * 3) > 0.5 ? 1 : -1); }
    const B = L.box; crate.scale.set(B * (1 - jolt * 0.5), B * (1 + jolt), B * (1 - jolt * 0.5)); crate.position.set(work * 0.03 * Math.sin(clock * 61), work * 0.09 * Math.abs(Math.sin(clock * 17)), 0); crate.rotation.z = work * 0.05 * Math.sin(clock * 23); crate.rotation.y = 0.04 * Math.sin(clock * 0.8);
    lid.rotation.x = -open * 2.5 - work * 0.07 * Math.abs(Math.sin(clock * 29));
    const flash = Math.max(work * (0.35 + 0.2 * Math.sin(clock * 31)), pop < 1.2 && mode === 'burst' ? (1 - pop / 1.2) * 0.9 : 0, mode === 'gather' ? 0.22 : 0); beam.material.uniforms.a.value = open > 0.2 ? flash * 0.75 : 0; beam.visible = open > 0.2; spill.position.set(0, 1.5 * B, 0.2); spill.intensity = flash * 16; boltM.emissiveIntensity = 0.1 + work * (0.6 + 0.4 * Math.sin(clock * 25));
    me.position.set(0, lerp(-1.75, 0.62, up), -0.05); me.scale.setScalar(0.68); me.visible = up > 0.02;
    if (mode === 'gather') mascot.lookAt(Math.sin(clock * 2.1) * 0.8, -0.7); else if (mode === 'burst') mascot.lookAt(clamp((L.spots[n - 1] ?? 0) / 2.5, -1, 1), 0.1); else mascot.lookAt(0, 0);
    mascot.update(dt, camera);

    /* parts raining in */
    rain.forEach((p, i) => {
      const s = i % 2 ? 1 : -1, k = mode === 'gather' && seen ? clamp((t - 0.35 - i * 0.22) / 0.85, 0, 1) : 0, wide = camera.aspect * (L.h / 2) + 0.8, x0 = s * Math.min(wide, 5.6), y0 = 1.5 + 0.3 * (i >> 1);
      p.g.visible = k > 0 && k < 1; if (!p.g.visible) return;
      const e = k; p.g.position.set(lerp(x0, s * 0.34, e), lerp(y0, 1.0 * B, e * e) + 1.35 * 4 * e * (1 - e) * 0.62, 0.35); p.g.rotation.set(0, 0.5 * Math.sin(clock * 3 + i), s * e * 6); p.g.scale.setScalar(0.55 * Math.min(1, (1 - e) * 5) * Math.min(1, e * 6)); p.power = 0.7; p.tick(clock, p.power);
      if (k > 0.94) joltV += dt * 14;
    });

    /* robots */
    bots.forEach((b, i) => {
      const x = L.spots[i], z = L.zs ? L.zs[i] : 0.35, y = height(x), g = L.bot; b.t += dt; let px = x, py = y, pz = z, s = g, ry = 0, rz = 0;
      if (b.mode === 'fly') { const k = clamp(b.t / 1.05, 0, 1), e = smooth(k); px = x * e; pz = lerp(0.95, z, e); py = lerp(0.7 * B, y, k) + 4 * k * (1 - k) * (L === WIDE ? 1.5 : 1.9); s = g * lerp(0.35, 1, Math.min(1, k * 2)); rz = -Math.sign(x) * e * Math.PI * 2; if (k >= 1) { b.mode = 'stand'; b.hopV = -3.4; b.t = 0; } }
      if (mode === 'leave' && b.mode === 'stand') { const k = clamp((t - i * 0.12) / 1.1, 0, 1); py += 3.2 * k * k * k; s = g * (1 - smooth(clamp(k * 1.35 - 0.35, 0, 1))); ry = k * 5; }
      b.hopV += -b.hop * 170 * dt; b.hopV *= Math.exp(-7 * dt); b.hop = clamp(b.hop + b.hopV * dt, -0.25, 0.25);
      const dance = mode === 'party' || mode === 'leave' || cheering, j = b.mode === 'stand' ? Math.abs(Math.sin(clock * (dance ? 6 : 2.2) + b.ph)) * (dance ? 0.3 : 0.04) : 0;
      b.g.visible = b.mode !== 'in' && s > 0.01; b.shadow.visible = b.mode === 'stand' && b.g.visible; if (!b.g.visible) return;
      b.g.position.set(px, py + j * g, pz); b.g.rotation.set(0, b.mode === 'fly' ? 0 : -Math.sign(x) * 0.25 + ry + (dance ? 0.25 * Math.sin(clock * 3 + b.ph) : 0), rz + (dance ? 0.08 * Math.sin(clock * 6 + b.ph) : 0)); b.g.scale.set(s * (1 - b.hop * 0.5), s * (1 + b.hop), s * (1 - b.hop * 0.5));
      b.shadow.position.set(x, y + 0.02, z + 0.02); b.shadow.rotation.set(-Math.PI / 2, Math.atan2(height(x + 0.05) - height(x - 0.05), 0.1) * -1, 0); b.shadow.scale.setScalar(g * 1.5 * (1 - j * 0.6)); b.shadow.material.opacity = 0.6 * Math.min(1, s / g);
      const fly = b.mode === 'fly' || mode === 'leave';
      b.list.forEach(p => { const want = p === b.head || p === b.hat ? 1 : b.legs.includes(p) ? (fly ? 1 : dance ? 0.5 : 0.12) : b.arms.includes(p) || p.name === 'battery' ? 0 : 0.15; p.power += (want - p.power) * (1 - Math.exp(-8 * dt)); p.tick(clock, p.power); });
      b.arms.forEach((p, q) => { const sd = q ? 1 : -1, up = dance || fly || (b.t < 2.6 && q === 1), a = up ? 0.8 + 0.4 * Math.sin(clock * 9 + b.ph + q) : -1.0 + 0.06 * Math.sin(clock * 2 + b.ph); p.aim = (p.aim ?? a) + (a - (p.aim ?? a)) * (1 - Math.exp(-10 * dt)); p.g.position.set(sd * (0.36 + (b.chipBody ? 0.14 : 0) + Math.cos(p.aim) * 0.44), 1.56 + Math.sin(p.aim) * 0.44, 0.06); p.g.rotation.z = sd * p.aim; });
      b.head.g.position.x = 0.05 * Math.sin(clock * 3 + b.ph); if (b.hat) b.hat.g.position.x = b.head.g.position.x;
    });

    /* bits */
    conf.visible = pop < 2.8; const py = 1.3 * B;
    if (conf.visible) { for (let i = 0; i < N; i++) { const a = rnd(i) * 6.283, r = 0.4 + rnd(i + 99) * 2.4, vy = 3.2 + rnd(i + 200) * 3.2; o.position.set(Math.cos(a) * r * pop, py + vy * pop - 3 * pop * pop, 0.4 + Math.sin(a) * r * 0.5 * pop); o.rotation.set(i + pop * 7, i * 2 + pop * 5, pop * 4); o.scale.setScalar((0.6 + rnd(i + 50) * 0.8) * clamp(2.8 - pop, 0, 1)); o.updateMatrix(); conf.setMatrixAt(i, o.matrix); } conf.instanceMatrix.needsUpdate = true; }
    for (let i = 0; i < S; i++) { const p = (clock * (1.4 + rnd(i)) + rnd(i + 9)) % 1, a = rnd(i + Math.floor(clock * (1.4 + rnd(i)) + rnd(i + 9)) * 7) * 6.283; o.position.set(Math.cos(a) * (1 + p * 1.1) * B, (H + 0.05 + Math.abs(Math.sin(a * 3)) * 0.9 * p - 0.6 * p * p) * B, 0.5 + Math.sin(a) * 0.6); o.rotation.set(p * 9, p * 7, i); o.scale.setScalar(Math.max(0.001, work * (1 - p) * 1.3)); o.updateMatrix(); sparks.setMatrixAt(i, o.matrix); } sparks.instanceMatrix.needsUpdate = true; sparks.visible = work > 0.02;
    for (let i = 0; i < P; i++) { const k = clamp(pop / 0.9, 0, 1), a = i / P * 6.283; o.position.set(Math.cos(a) * (1 + k * 1.3) * B, 0.2 + k * 0.35, 0.3 + Math.sin(a) * (0.7 + k * 0.7) * B); o.rotation.set(0, 0, 0); o.scale.setScalar(Math.max(0.001, mode === 'burst' ? Math.sin(Math.PI * Math.min(1, k + 0.06)) * (0.7 + rnd(i)) : 0.001)); o.updateMatrix(); smoke.setMatrixAt(i, o.matrix); } smoke.instanceMatrix.needsUpdate = true; smoke.visible = mode === 'burst' && pop < 0.9;
    scene.updateMatrixWorld(true);
  }

  const click = () => { if (!still && (mode === 'gather' || mode === 'party')) t = 99; joltV += 3; mascot.poke(); }; canvas.addEventListener('click', click);
  let last = 0, running = false, raf = 0, near = false;
  const frame = now => { const dt = clamp((now - last) / 1000, 0, 0.034); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame); };
  const gate = () => { const g = near && !document.hidden && !still; if (g === running) return; running = g; cancelAnimationFrame(raf); if (g) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => { resize(); if (still) step(0.001); renderer.render(scene, camera); });
  const io = new IntersectionObserver(es => { const r = es[es.length - 1].intersectionRatio; near = r > 0.002; if (r > 0.4) seen = true; gate(); }, { threshold: [0, 0.002, 0.01, 0.45] });
  resize(); mascot.set('excited', true); mascot.still();
  if (still) { seen = true; for (let i = 0; i < 1400 && !(mode === 'party' && t > 1.2); i++) step(0.03); } else step(0);
  renderer.render(scene, camera); renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate);

  return {
    cheer(on) { if (on === cheering || still) return; cheering = on; if (on) { joltV += 2.5; bots.forEach(b => { b.hopV += 3; }); mascot.poke(); } },
    get state() { return { mode, robots: n }; },
    destroy() {
      near = false; gate(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate); canvas.removeEventListener('click', click);
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); renderer.dispose();
    },
  };
}
