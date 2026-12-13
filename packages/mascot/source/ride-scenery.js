// The worlds Max rides through on his way into a lesson (ride-stage.js), one for each universe, built from its own
// part and painted in its colours. Everything is laid out along `lane`, the line he rides from just behind where he
// starts to the universe's planet, so it all streams past him.
// Kept sparse and calm on purpose (the owner asked for a slow, simple ride with little on screen):
//   battery   Battery Planet: a few giant batteries rising out of a sea of cloud, their tops softly glowing
//   wire      Wire World: copper wires arching over the way, a little current pulsing along them
//   led       LED Land: a night field of huge LEDs on a glowing grid, lighting up one after another as he comes
//   resistor  Resistor Rock: a canyon of rock in layers of the resistor colour bands, two giant resistors bridging it
// sceneries() -> { battery, wire, led, resistor }, each { group, layout(look), fade(a), update(t, at, dt, fx, riding) }
//   look: { c, c2, dk: THREE.Color, day }; at: where Max is; fx: the stage's embers (for sparks); riding: he's off
// They use the scene's fog to come out of the haze; their glows and clouds (no fog) follow fade(a) instead.
import * as THREE from 'three';
import { clouds } from './sky-day.js';
import { glowMap } from './warp-stage.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const h2 = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
function n2(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  return lerp(lerp(h2(ix, iy), h2(ix + 1, iy), ux), lerp(h2(ix, iy + 1), h2(ix + 1, iy + 1), ux), uy);
}
const fbm2 = (x, y) => n2(x, y) * 0.55 + n2(x * 2.1 + 5.2, y * 2.1 + 3.1) * 0.3 + n2(x * 4.3 + 1.7, y * 4.3 + 7.3) * 0.15;

export const PZ = -230, PR = 9, PY = 2;      // the universe's planet: how far in, how big, how high
/** The middle of the way at depth z: a gentle weave that settles straight as the planet nears. */
export function lane(z, out = V()) {
  const k = 1 - smooth(span(-z, 140, 212));
  return out.set(2.5 * Math.sin(z * 0.025) * k, PY + 0.9 * Math.sin(z * 0.017 + 1.2) * k, z);
}

const plastic = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.4, specularIntensity: 0.5, ...o });
const Z = V(0, 0, 1), O = new THREE.Object3D(), tmp = V(), white = new THREE.Color('#ffffff');
function put(mesh, i, x, y, z, sx, sy = sx, sz = sx, q = null) {
  O.position.set(x, y, z); if (q) O.quaternion.copy(q); else O.quaternion.identity(); O.scale.set(sx, sy, sz);
  O.updateMatrix(); mesh.setMatrixAt(i, O.matrix);
}
const inst = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; for (let i = 0; i < n; i++) m.setColorAt(i, white); return m; };
const glowPoints = (n, o) => {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  if (o.vertexColors) geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const mat = new THREE.PointsMaterial({ map: glowMap(), transparent: true, depthWrite: false, toneMapped: false, fog: false, ...o });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false;
  return { pts, mat, pos: geo.attributes.position, col: geo.attributes.color };
};

/* a sea of cloud below the way (and a few high ones), for the day worlds */
function cloudSea(n, seed) {
  const set = clouds(n, () => ({ pos: V(), size: 10 }));
  set.puffs.forEach((c, i) => {
    const z = lerp(-4, -236, rnd(i * 3.1 + seed)), L = lane(z), high = i % 6 === 0;
    c.s.position.set(L.x + (rnd(i * 5.7 + seed) - 0.5) * (high ? 130 : 110), high ? L.y + 11 + rnd(i * 2.3) * 16 : L.y - 13 - rnd(i * 4.9 + seed) * 5, z);
    const s = (high ? 12 : 22) + rnd(i * 8.3 + seed) * 18; c.s.scale.set(s * (c.flip ? -1 : 1), s * 0.62, 1);
  });
  return { group: set.group, mat: set.mat, paint(look) { set.mat.color.copy(white).lerp(look.c, 0.08); } };
}

/* ---------------------------------------------------------------- Battery Planet */
function batteries() {
  const N = 16, group = new THREE.Group();
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 48), band = new THREE.CylinderGeometry(1.012, 1.012, 1, 48, 1, true);
  const capGeo = new THREE.LatheGeometry([[1, 0], [0.995, 0.05], [0.93, 0.115], [0.78, 0.14], [0, 0.14]].map(([x, y]) => new THREE.Vector2(x, y)), 48);
  const nubGeo = new THREE.CylinderGeometry(0.34, 0.38, 0.3, 32);
  const bodyMat = plastic('#ffffff', { roughness: 0.3, clearcoat: 0.9 }), topMat = plastic('#ffffff', { roughness: 0.26, clearcoat: 1 });
  const bandMat = plastic('#ffffff', { roughness: 0.3 }), metal = plastic('#e2e6ee', { metalness: 0.9, roughness: 0.2, clearcoat: 0 });
  // a white + on each, turned to the way
  const pc = document.createElement('canvas'); pc.width = pc.height = 128;
  { const x = pc.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(52, 18, 24, 92, 8); x.roundRect(18, 52, 92, 24, 8); x.fill(); }
  const plusTex = new THREE.CanvasTexture(pc); plusTex.colorSpace = THREE.SRGBColorSpace;
  const plusMat = new THREE.MeshBasicMaterial({ map: plusTex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.92 });
  const body = inst(cyl, bodyMat, N), top = inst(cyl, topMat, N), ring = inst(band, bandMat, N), cap = inst(capGeo, metal, N), nub = inst(nubGeo, metal, N);
  const plus = inst(new THREE.PlaneGeometry(1, 1), plusMat, N);
  const glow = glowPoints(N, { size: 9, blending: THREE.NormalBlending });
  const sea = cloudSea(56, 1.3);
  group.add(body, top, ring, cap, nub, plus, glow.pts, sea.group);

  const towers = [], q = new THREE.Quaternion();
  for (let i = 0; i < N; i++) {
    const side = i % 2 ? 1 : -1, z = -24 - i * 12 - rnd(i * 1.7) * 3, L = lane(z);
    // the first ones stand back, clear of where Max waits for his board
    const R = 1.9 + rnd(i * 2.3) * 1.7, H = 18 + rnd(i * 3.1) * 26, off = 8 + R + rnd(i * 4.7) * 14 + (i % 3 === 2 ? 16 : 0) + (z > -50 ? 7 : 0);
    const x = L.x + side * off, tp = L.y - 3 + rnd(i * 5.3) * 13, bot = tp - H;
    put(body, i, x, bot + H * 0.34, z, R, H * 0.68, R); put(top, i, x, bot + H * 0.84, z, R, H * 0.32, R);
    put(ring, i, x, bot + H * 0.68, z, R, 0.55, R); put(cap, i, x, tp, z, R); put(nub, i, x, tp + 0.29 * R, z, R);
    const d = V(L.x - x, 0, 16).normalize(); q.setFromUnitVectors(Z, d);
    put(plus, i, x + d.x * R * 1.03, bot + H * 0.84, z + d.z * R * 1.03, R * 0.95, R * 0.95, 1, q);
    glow.pos.setXYZ(i, x, tp + 0.5 * R, z);
    towers.push({ x, y: tp + 0.45 * R, z, R });
  }
  glow.pos.needsUpdate = true;
  const cTmp = new THREE.Color();
  return {
    group,
    layout(look) {
      for (let i = 0; i < N; i++) {
        body.setColorAt(i, cTmp.copy(look.dk).lerp(new THREE.Color('#1c1922'), 0.72));
        top.setColorAt(i, cTmp.copy(i % 3 === 1 ? look.c2 : look.c));
        ring.setColorAt(i, i % 3 === 1 ? white : cTmp.copy(look.c2).lerp(white, 0.2));
      }
      body.instanceColor.needsUpdate = top.instanceColor.needsUpdate = ring.instanceColor.needsUpdate = true;
      glow.mat.color.copy(look.c).lerp(white, 0.55); sea.paint(look);
    },
    fade(a) { sea.mat.opacity = a * 0.96; glow.mat.opacity = a * 0.85; plusMat.opacity = 0.92 * Math.min(1, a * 1.5); },
    update(t) { glow.mat.size = 9 + Math.sin(t * 2.5) * 1.2; },
  };
}

/* ---------------------------------------------------------------- Wire World */
function wires() {
  const N = 7, P = 2, group = new THREE.Group();
  const core = new THREE.TorusGeometry(1, 0.03, 10, 120, Math.PI);
  const coat = new THREE.TorusGeometry(1, 0.046, 14, 120, Math.PI * 0.74); coat.rotateZ(Math.PI * 0.13);
  const ferGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.24, 20);
  const copper = plastic('#e3894c', { metalness: 0.85, roughness: 0.26, clearcoat: 0 }), coatMat = plastic('#ffffff', { roughness: 0.32, clearcoat: 0.8 });
  const metal = plastic('#e2e6ee', { metalness: 0.9, roughness: 0.2, clearcoat: 0 });
  const arches = inst(core, copper, N), coats = inst(coat, coatMat, N), fers = inst(ferGeo, metal, N * 2);
  const pulses = inst(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), N * P);
  const halo = glowPoints(N * P, { size: 5, blending: THREE.NormalBlending });
  const sea = cloudSea(56, 4.1);
  group.add(arches, coats, fers, pulses, halo.pts, sea.group);

  const mats = [];
  for (let i = 0; i < N; i++) {
    const z = -30 - i * 26 - rnd(i * 2.2) * 4, L = lane(z), R = 10 + rnd(i * 3.3) * 4;
    O.position.set(L.x, L.y - R * 0.36, z); O.rotation.set(0, (rnd(i * 4.4) - 0.5) * 0.25, (rnd(i * 5.5) - 0.5) * 0.35); O.scale.setScalar(R); O.updateMatrix();
    arches.setMatrixAt(i, O.matrix); coats.setMatrixAt(i, O.matrix);
    const m = O.matrix.clone(); mats.push(m);
    [-1, 1].forEach((sx, j) => { const e = new THREE.Matrix4().makeTranslation(sx, -0.1, 0); fers.setMatrixAt(i * 2 + j, m.clone().multiply(e)); });
  }
  const cTmp = new THREE.Color();
  return {
    group,
    layout(look) {
      for (let i = 0; i < N; i++) coats.setColorAt(i, i % 3 === 0 ? cTmp.copy(look.c2) : i % 3 === 1 ? cTmp.copy(look.c) : cTmp.set('#2f7de1'));
      coats.instanceColor.needsUpdate = true;
      for (let i = 0; i < N * P; i++) pulses.setColorAt(i, cTmp.copy(white).lerp(look.c, 0.25));
      pulses.instanceColor.needsUpdate = true;
      halo.mat.color.copy(look.c).lerp(white, 0.35); sea.paint(look);
    },
    fade(a) { sea.mat.opacity = a * 0.96; halo.mat.opacity = a * 0.9; },
    update(t) {
      let n = 0;
      // current running round each arch
      for (let i = 0; i < N; i++) for (let k = 0; k < P; k++) {
        const th = ((t * 0.35 + k / P + i * 0.37) % 1) * Math.PI;
        tmp.set(Math.cos(th), Math.sin(th), 0).applyMatrix4(mats[i]);
        put(pulses, n, tmp.x, tmp.y, tmp.z, 0.42); halo.pos.setXYZ(n, tmp.x, tmp.y, tmp.z); n++;
      }
      pulses.instanceMatrix.needsUpdate = true; halo.pos.needsUpdate = true;
    },
  };
}

/* ---------------------------------------------------------------- LED Land */
const LED_VERT = `
#include <common>
#include <fog_pars_vertex>
varying vec3 vN, vV, vCol; varying float vY;
void main() {
  vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * mat3(instanceMatrix) * normal); vV = -mvPosition.xyz; vCol = instanceColor; vY = position.y;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
// the colour says how lit it is: its brightest channel 0.3 (off, dark tinted epoxy) to 1 (glowing, a white-hot die)
const LED_FRAG = `
#include <common>
#include <fog_pars_fragment>
varying vec3 vN, vV, vCol; varying float vY;
void main() {
  vec3 n = normalize(vN), v = normalize(vV);
  float f = 1.0 - abs(dot(n, v)), lum = max(vCol.r, max(vCol.g, vCol.b)), lit = smoothstep(0.3, 1.0, lum);
  vec3 tone = vCol / max(lum, 1e-3);
  float dome = smoothstep(1.4, 3.2, vY), die = exp(-pow((vY - 1.1) * 1.7, 2.0));
  vec3 col = tone * (0.08 + 0.3 * f) + vec3(1.0) * pow(f, 4.0) * 0.16;
  col += tone * lit * (0.75 + 0.9 * dome + 0.4 * f) + vec3(1.0) * lit * (die * 0.85 + dome * 0.15);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
function leds() {
  const N = 32, G = PY - 10, group = new THREE.Group();
  const prof = [[0, 0], [1.18, 0], [1.18, 0.2], [1.0, 0.22], [1.0, 2.2]];
  for (let a = 1; a <= 12; a++) { const an = a / 12 * Math.PI / 2; prof.push([Math.cos(an), 2.2 + Math.sin(an)]); }
  const ledGeo = new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(Math.max(0, x), y)), 40);
  const ledMat = new THREE.ShaderMaterial({ uniforms: THREE.UniformsUtils.clone(THREE.UniformsLib.fog), vertexShader: LED_VERT, fragmentShader: LED_FRAG, fog: true });
  const body = inst(ledGeo, ledMat, N);
  const legs = inst(new THREE.CylinderGeometry(0.09, 0.09, 1, 10), plastic('#dfe3ea', { metalness: 0.9, roughness: 0.25, clearcoat: 0 }), N * 2);
  const halo = glowPoints(N, { size: 15, vertexColors: true, blending: THREE.AdditiveBlending });
  // the ground: dark glass with a glowing grid in the universe's colour
  const gc = document.createElement('canvas'); gc.width = gc.height = 64;
  { const x = gc.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#fff'; x.fillRect(0, 0, 64, 2); x.fillRect(0, 0, 2, 64); }
  const grid = new THREE.CanvasTexture(gc); grid.wrapS = grid.wrapT = THREE.RepeatWrapping; grid.repeat.set(40, 38); grid.anisotropy = 4;
  const groundMat = new THREE.MeshStandardMaterial({ color: '#0b0812', roughness: 0.35, metalness: 0.4, emissive: '#ffffff', emissiveMap: grid, emissiveIntensity: 0.7 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(320, 300), groundMat); ground.rotation.x = -Math.PI / 2; ground.position.set(0, G, -120);
  group.add(ground, body, legs, halo.pts);

  const L0 = [];
  for (let i = 0; i < N; i++) {
    const side = i % 2 ? 1 : -1, row = (i >> 1) % 2, z = -16 - (i >> 1) * 12.5 - rnd(i * 1.9) * 3, L = lane(z);
    const sc = 1.7 + row * 0.85 + rnd(i * 2.7) * 0.6, x = L.x + side * (8 + row * 9 + rnd(i * 3.9) * 3), base = G + (2.5 + rnd(i * 6.1)) * sc;
    L0.push({ x, z, sc, base, on: 0, tone: new THREE.Color() });
    put(legs, i * 2, x - 0.42 * sc, (G + base) / 2, z, sc, base - G, sc); put(legs, i * 2 + 1, x + 0.42 * sc, (G + base) / 2 - 0.25 * sc, z, sc, base - G + 0.5 * sc, sc);
  }
  const c = new THREE.Color();
  return {
    group,
    layout(look) {
      const tones = [look.c, look.c2, c.copy(look.c).lerp(white, 0.45).clone()];
      L0.forEach((l, i) => { const t = tones[Math.floor(rnd(i * 9.1 + 0.3) * 3)]; l.tone.copy(t).multiplyScalar(1 / Math.max(t.r, t.g, t.b, 1e-3)); l.on = 0; });
      groundMat.emissive.copy(look.c).multiplyScalar(0.9);
    },
    fade(a) { halo.mat.opacity = a; },
    update(t, at, dt, fx, riding) {
      L0.forEach((l, i) => {
        // they light as he comes: the nearest first, one after another down the field, and stay lit behind him
        const d = at.z - l.z, want = riding ? clamp(1 - (d - 8) / 34, 0, 1) : 0;
        l.on += (want - l.on) * (1 - Math.exp(-(want > l.on ? 14 : 4) * dt));
        const pop = 1 + 0.14 * Math.sin(Math.PI * clamp(l.on * 1.4, 0, 1));
        put(body, i, l.x, l.base, l.z, l.sc * pop, l.sc * pop, l.sc * pop);
        body.setColorAt(i, c.copy(l.tone).multiplyScalar(lerp(0.3, 1, smooth(l.on))));
        halo.pos.setXYZ(i, l.x, l.base + 2.5 * l.sc, l.z); halo.col.setXYZ(i, l.tone.r * l.on * 0.85, l.tone.g * l.on * 0.85, l.tone.b * l.on * 0.85);
      });
      body.instanceMatrix.needsUpdate = body.instanceColor.needsUpdate = true; halo.pos.needsUpdate = halo.col.needsUpdate = true;
      halo.mat.size = 15;
    },
  };
}

/* ---------------------------------------------------------------- Resistor Rock */
// rock layers in the resistor colour bands: brown, black, red, orange, yellow, violet, grey, and pale stone
const STRATA = ['#6b3f22', '#2a2230', '#b8402f', '#d9772e', '#d9b44a', '#6a4bb0', '#9a8fa8', '#e9dcc4'].map(h => new THREE.Color(h));
const CODES = [['#6b3f22', '#2a2230', '#d9772e'], ['#d9b44a', '#6a4bb0', '#6b3f22'], ['#b8402f', '#b8402f', '#6b3f22'], ['#6b3f22', '#2a2230', '#b8402f']];
function canyon() {
  const group = new THREE.Group(), YB = PY - 18, NZ = 150, NY = 44, Z0 = 8, Z1 = -222, HT = 46;
  const rockMat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.92, side: THREE.DoubleSide });
  const walls = [-1, 1].map(side => {
    const pos = new Float32Array((NZ + 1) * (NY + 1) * 3), col = new Float32Array(pos.length), band = new Uint8Array((NZ + 1) * (NY + 1)), shade = new Float32Array(band.length);
    for (let iz = 0, n = 0; iz <= NZ; iz++) for (let iy = 0; iy <= NY; iy++, n++) {
      const z = lerp(Z0, Z1, iz / NZ), hy = iy / NY * HT, y = YB + hy, L = lane(z);
      // wider at the top, bulging and pitted, with a ledge here and there
      const w = 8.6 + hy * 0.21 + (fbm2(z * 0.09 + side * 9, y * 0.13) - 0.5) * 5.5 + (n2(z * 0.55, y * 0.7) - 0.5) * 0.9 + (Math.sin(y * 0.95 + fbm2(z * 0.03, 1) * 4) > 0.75 ? -0.7 : 0);
      pos.set([L.x + side * w, y + (n2(z * 0.3, y * 0.4) - 0.5) * 0.6, z + (n2(y * 0.3, z * 0.2) - 0.5) * 0.8], n * 3);
      const b = Math.floor((y + (fbm2(z * 0.02 + side, y * 0.05) - 0.5) * 5) / 2.3);
      band[n] = Math.floor(rnd(b * 1.37 + 0.5) * STRATA.length); shade[n] = lerp(0.45, 1, Math.pow(hy / HT, 0.7)) * (0.85 + 0.15 * n2(z * 0.4, y * 0.4));
    }
    const idx = [];
    for (let iz = 0; iz < NZ; iz++) for (let iy = 0; iy < NY; iy++) { const a = iz * (NY + 1) + iy, b = a + NY + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setIndex(idx);
    const mesh = new THREE.Mesh(geo, rockMat); mesh.frustumCulled = false; group.add(mesh);
    return { geo, col, band, shade };
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(44, 240, 22, 60), new THREE.MeshStandardMaterial({ color: '#2a1d2e', roughness: 1, flatShading: true }));
  { const p = floor.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, (n2(p.getX(i) * 0.4, p.getY(i) * 0.4) - 0.5) * 1.6); }
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, YB + 0.4, -107); group.add(floor);

  // giant resistors bridging the canyon, their leads sunk in the rock either side; he rides under them
  const bodyMat = plastic('#e4c99b', { roughness: 0.5, clearcoat: 0.6 }), metal = plastic('#dfe3ea', { metalness: 0.9, roughness: 0.25, clearcoat: 0 });
  const gold = plastic('#e8c15a', { metalness: 0.8, roughness: 0.3, clearcoat: 0 });
  const bodyGeo = new THREE.CapsuleGeometry(1.7, 8.4, 8, 28).rotateZ(Math.PI / 2), bandGeo = new THREE.CylinderGeometry(1.78, 1.78, 0.62, 32).rotateZ(Math.PI / 2);
  const leadGeo = new THREE.CylinderGeometry(0.24, 0.24, 9.5, 14).rotateZ(Math.PI / 2);
  [-80, -160].forEach((z, i) => {
    const g = new THREE.Group(), L = lane(z);
    g.add(new THREE.Mesh(bodyGeo, bodyMat));
    CODES[i].forEach((h, j) => { const b = new THREE.Mesh(bandGeo, plastic(h, { roughness: 0.45 })); b.position.x = -2.9 + j * 1.45; g.add(b); });
    const gb = new THREE.Mesh(bandGeo, gold); gb.position.x = 2.9; g.add(gb);
    [-1, 1].forEach(s => { const l = new THREE.Mesh(leadGeo, metal); l.position.x = s * 10.4; g.add(l); });
    g.position.set(L.x, L.y + 5.6 + rnd(i * 3.3) * 2.4, z); g.rotation.set(0, (rnd(i * 4.4) - 0.5) * 0.35, (rnd(i * 5.5) - 0.5) * 0.16);
    group.add(g);
  });
  // motes of light drifting in the canyon
  const motes = glowPoints(90, { size: 0.9, blending: THREE.AdditiveBlending });
  const M0 = Array.from({ length: 90 }, (_, i) => { const z = lerp(4, -215, rnd(i * 1.3)), L = lane(z); return V(L.x + (rnd(i * 2.7) - 0.5) * 20, L.y + (rnd(i * 3.9) - 0.5) * 18, z); });
  group.add(motes.pts);
  const c = new THREE.Color();
  return {
    group,
    layout(look) {
      for (const w of walls) {
        for (let n = 0; n < w.band.length; n++) { c.copy(STRATA[w.band[n]]).lerp(look.c, 0.2).multiplyScalar(w.shade[n]); w.col.set([c.r, c.g, c.b], n * 3); }
        w.geo.attributes.color.needsUpdate = true;
      }
      floor.material.color.copy(look.dk).lerp(new THREE.Color('#2a1d2e'), 0.75);
      motes.mat.color.copy(look.c2).lerp(white, 0.4);
    },
    fade(a) { motes.mat.opacity = a * 0.8; },
    update(t) {
      M0.forEach((p, i) => motes.pos.setXYZ(i, p.x + Math.sin(t * 0.4 + i) * 0.5, p.y + Math.sin(t * 0.5 + i * 1.7) * 0.4, p.z));
      motes.pos.needsUpdate = true;
    },
  };
}

export function sceneries() {
  return { battery: batteries(), wire: wires(), led: leds(), resistor: canyon() };
}
