import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { drawFace, FACE_W, FACE_H } from './face.js';
import { THEMES } from './themes.js';
import { EMOTIONS, MOVES, LOOP, rest } from './emotions.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const va = a => new THREE.Vector3(a[0], a[1], a[2]);
const lerp = (a, b, k) => a + (b - a) * k;
const lerpA = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const outBack = k => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
const QE = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));

/* ---------------------------------------------------------------- shapes */
const P = 2.6;                                       // how boxy the head is (2 = round)
const HEAD = { a: 0.98, b: 0.71, c: 0.76 };
const SCREEN = { x: 0.755, y: 0.49, cy: -0.02, n: 3.2 };

function superellipsoid(a, b, c, p, seg = 72) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7));
  const pos = g.attributes.position, nor = g.attributes.normal, n = V();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const r = (Math.abs(x / a) ** p + Math.abs(y / b) ** p + Math.abs(z / c) ** p) ** (-1 / p);
    pos.setXYZ(i, x * r, y * r, z * r);
    const d = (v, e) => Math.sign(v) * Math.abs(v * r / e) ** (p - 1) / e;
    n.set(d(x, a), d(y, b), d(z, c)).normalize();
    nor.setXYZ(i, n.x, n.y, n.z);
  }
  return g;
}
const headZ = (x, y) => HEAD.c * Math.max(0, 1 - Math.abs(x / HEAD.a) ** P - Math.abs(y / HEAD.b) ** P) ** (1 / P);
function outline(th, k = 1) {                        // the screen's rounded-rectangle edge
  const c = Math.cos(th), s = Math.sin(th), e = 2 / SCREEN.n;
  return [Math.sign(c) * Math.abs(c) ** e * SCREEN.x * k, Math.sign(s) * Math.abs(s) ** e * SCREEN.y * k];
}
function screenGeometry() {
  const R = 24, T = 128, pos = [], uv = [], nor = [], idx = [], n = V();
  for (let r = 0; r <= R; r++) for (let i = 0; i <= T; i++) {
    const [x, y0] = outline(i / T * Math.PI * 2, r / R), y = y0 + SCREEN.cy, z = headZ(x, y);
    pos.push(x, y, z + 0.012);
    uv.push(x / (2 * SCREEN.x) + 0.5, y0 / (2 * SCREEN.y) + 0.5);
    const d = (v, e) => Math.sign(v) * Math.abs(v / e) ** (P - 1) / e;
    n.set(d(x, HEAD.a), d(y, HEAD.b), d(z, HEAD.c)).normalize(); nor.push(n.x, n.y, n.z);
    if (r < R && i < T) { const a = r * (T + 1) + i, b = a + T + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}
function lathe(pts, seg = 48) {
  return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
}
function tube(points, r, closed = false, seg = 64) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => V(...p)), closed, 'centripetal'), seg, r, 12, closed);
}
function polyTube(points, r) {                       // straight pieces with round joints
  const g = new THREE.Group();
  points.forEach((p, i) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12)); s.position.set(...p); g.add(s);
    if (!i) return;
    const a = V(...points[i - 1]), b = V(...p), c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 16));
    c.position.copy(a).lerp(b, 0.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); g.add(c);
  });
  return g;
}
const paint = (g, m) => { g.traverse(o => { if (o.isMesh) { o.material = m; o.castShadow = true; } }); return g; };

/* A soft arm or leg: one skinned tube over a row of bones laid along a curve, so it bends with no joints showing. */
class Limb {
  constructor(name, parent, mat, L, radius, n = 7) {
    this.L = L; this.n = n; this.bones = [];
    for (let i = 0; i < n; i++) {
      const b = new THREE.Bone(); b.name = `${name}_${i}`; b.position.y = -L * i / (n - 1);
      parent.add(b); this.bones.push(b);
    }
    const prof = [], N = 26, r0 = radius(0), r1 = radius(1);
    for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; prof.push([Math.max(1e-4, r0 * Math.sin(a)), r0 * Math.cos(a)]); }
    for (let i = 1; i <= N; i++) prof.push([radius(i / N), -L * i / N]);
    for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI / 2; prof.push([Math.max(1e-4, r1 * Math.cos(a)), -L - r1 * Math.sin(a)]); }
    const g = lathe(prof.reverse(), 28), p = g.attributes.position, si = [], sw = [];
    for (let i = 0; i < p.count; i++) {
      const f = Math.min(n - 1.0001, Math.max(0, -p.getY(i) / L * (n - 1))), k = Math.floor(f), w = f - k, s = w * w * (3 - 2 * w);
      si.push(k, k + 1, 0, 0); sw.push(1 - s, s, 0, 0);
    }
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    this.mesh = new THREE.SkinnedMesh(g, mat);
    this.mesh.name = name; this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    parent.add(this.mesh); parent.updateMatrixWorld(true);
    this.mesh.bind(new THREE.Skeleton(this.bones));
  }
  // from a to b, bulging towards pole; returns the direction at the end
  pose(a, b, pole) {
    const ab = b.clone().sub(a), d = ab.length(), dir = ab.clone().normalize();
    const side = pole.clone().addScaledVector(dir, -pole.dot(dir));
    if (side.lengthSq() < 1e-6) side.set(0, 0, 1);
    side.normalize();
    const bulge = Math.sqrt(Math.max(0, (this.L / 2) ** 2 - (d / 2) ** 2)) * 0.95 + 0.02;
    const c = a.clone().lerp(b, 0.5).addScaledVector(side, bulge * 1.7);
    const T = V(), prev = V(0, -1, 0), q = new THREE.Quaternion(), step = new THREE.Quaternion();
    for (let i = 0; i < this.n; i++) {
      const u = i / (this.n - 1), w = 1 - u;
      this.bones[i].position.set(0, 0, 0).addScaledVector(a, w * w).addScaledVector(c, 2 * u * w).addScaledVector(b, u * u);
      T.set(0, 0, 0).addScaledVector(c, 2 * w).addScaledVector(a, -2 * w).addScaledVector(b, 2 * u).addScaledVector(c, -2 * u).normalize();
      step.setFromUnitVectors(prev, T); q.premultiply(step); prev.copy(T);
      this.bones[i].quaternion.copy(q);
    }
    return prev.clone();
  }
}

/* ---------------------------------------------------------------- mascot */
export function createMascot() {
  const M = {
    skin: new THREE.MeshPhysicalMaterial({ name: 'skin', color: '#00b6d6', roughness: 0.4, clearcoat: 0.22, clearcoatRoughness: 0.35 }),
    sole: new THREE.MeshPhysicalMaterial({ name: 'sole', color: '#0a86b4', roughness: 0.6 }),
    dark: new THREE.MeshPhysicalMaterial({ name: 'dark', color: '#141c2e', roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.25 }),
    glow: new THREE.MeshStandardMaterial({ name: 'glow', color: '#0b3550', emissive: '#3fe3ff', emissiveIntensity: 1.1 }),
    gold: new THREE.MeshPhysicalMaterial({ name: 'gold', color: '#ffab00', roughness: 0.35, clearcoat: 0.5, emissive: '#ff9500', emissiveIntensity: 0.22 }),
    red: new THREE.MeshPhysicalMaterial({ color: '#ff2f45', roughness: 0.25, clearcoat: 0.8, emissive: '#ff1030', emissiveIntensity: 0.15 }),
    blue: new THREE.MeshPhysicalMaterial({ color: '#1496dd', roughness: 0.4, clearcoat: 0.4 }),
    water: new THREE.MeshPhysicalMaterial({ color: '#3fd0ff', roughness: 0.1, clearcoat: 1, emissive: '#1aa9f0', emissiveIntensity: 0.3 }),
    slate: new THREE.MeshPhysicalMaterial({ color: '#5a6886', roughness: 0.45 }),
    shine: new THREE.MeshStandardMaterial({ color: '#bff4ff', emissive: '#8fe9ff', emissiveIntensity: 0.6 }),
    screen: new THREE.MeshStandardMaterial({ color: '#05222e', emissive: '#19b9e6', emissiveIntensity: 0.6 }),
    frame: new THREE.MeshStandardMaterial({ color: '#232c44', roughness: 0.7 }),
    white: new THREE.MeshStandardMaterial({ color: '#f4fbff', roughness: 0.5 }),
  };
  const object = new THREE.Group(); object.name = 'Mascot';
  const rig = new THREE.Group(); rig.name = 'Rig'; object.add(rig);
  const add = (parent, geo, mat, name) => {
    const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; if (name) m.name = name; parent.add(m); return m;
  };

  /* torso (pivot at the hips) */
  const torso = new THREE.Group(); torso.name = 'Torso'; rig.add(torso);
  const bodyGeo = superellipsoid(0.43, 0.46, 0.39, 2.25, 56);
  { const p = bodyGeo.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = 1 - 0.2 * (p.getY(i) / 0.46); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
    bodyGeo.computeVertexNormals();
    // close the shading seam where the sphere's ends meet
    const n = bodyGeo.attributes.normal, w = bodyGeo.parameters.widthSegments + 1;
    for (let r = 0; r * w < n.count; r++) { const a = r * w, b = a + w - 1, v = V().fromBufferAttribute(n, a).add(V().fromBufferAttribute(n, b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } }
  const body = add(torso, bodyGeo, M.skin, 'Body'); body.position.y = 0.29;
  const NECK = V(0, 0.64, 0), SHOULDER = V(0.3, 0.47, 0.02), HIP = V(0.2, 0.06, 0.02), TORSO_Y = 0.3, HEAD_UP = 0.6;

  /* head (pivot at the neck) */
  const head = new THREE.Group(); head.name = 'Head'; rig.add(head);
  const skull = new THREE.Group(); skull.name = 'Skull'; skull.position.y = HEAD_UP; head.add(skull);
  const shell = add(skull, superellipsoid(HEAD.a, HEAD.b, HEAD.c, P, 96), M.skin, 'Shell');
  const faceCanvas = document.createElement('canvas'); faceCanvas.width = 720; faceCanvas.height = Math.round(720 * FACE_H / FACE_W);
  const faceCtx = faceCanvas.getContext('2d', { willReadFrequently: true })   /* kept in memory: it's uploaded often */;
  const faceTex = new THREE.CanvasTexture(faceCanvas); faceTex.colorSpace = THREE.SRGBColorSpace; faceTex.generateMipmaps = false; faceTex.minFilter = THREE.LinearFilter;
  const faceMat = new THREE.MeshPhysicalMaterial({ name: 'face', color: '#020306', roughness: 0.3, specularIntensity: 0.45, emissive: '#ffffff', emissiveMap: faceTex, emissiveIntensity: 1 });
  const screen = add(skull, screenGeometry(), faceMat, 'Screen'); screen.castShadow = false;
  const rimPts = []; for (let i = 0; i < 160; i++) { const [x, y0] = outline(i / 160 * Math.PI * 2), y = y0 + SCREEN.cy; rimPts.push([x, y, headZ(x, y) + 0.004]); }
  add(skull, tube(rimPts, 0.052, true, 320), M.skin, 'Rim');

  const antennae = [];
  for (const s of [-1, 1]) {
    const ear = new THREE.Group(); ear.name = s < 0 ? 'Ear_L' : 'Ear_R';
    ear.position.set(s * (HEAD.a - 0.03), -0.04, 0); ear.rotation.z = -s * Math.PI / 2; skull.add(ear);
    add(ear, lathe([[0.0001, -0.06], [0.3, -0.06], [0.335, -0.02], [0.335, 0.06], [0.305, 0.105], [0.25, 0.125], [0.0001, 0.125]]), M.dark);
    const ring = add(ear, new THREE.TorusGeometry(0.185, 0.03, 16, 56), M.glow); ring.rotation.x = Math.PI / 2; ring.position.y = 0.125;
    add(ear, lathe([[0.0001, 0.155], [0.09, 0.15], [0.13, 0.12]].reverse()), M.dark);

    const ant = new THREE.Group(); ant.name = s < 0 ? 'Antenna_L' : 'Antenna_R';
    const ax = s * 0.5; ant.position.set(ax, HEAD.b * (1 - Math.abs(ax / HEAD.a) ** P) ** (1 / P) - 0.02, 0); skull.add(ant);
    add(ant, lathe([[0.0001, 0.09], [0.045, 0.085], [0.075, 0.04], [0.1, -0.02], [0.1, -0.06]].reverse()), M.dark);
    add(ant, new THREE.CylinderGeometry(0.024, 0.028, 0.2, 14), M.dark).position.y = 0.14;
    add(ant, new THREE.SphereGeometry(0.085, 28, 20), M.dark).position.y = 0.27;
    antennae.push({ g: ant, s, base: -s * 0.2, x: 0, z: 0, vx: 0, vz: 0 });
  }

  /* limbs */
  const limbs = {}, hands = {}, feet = {}, fingers = {};
  for (const k of ['l', 'r']) {
    const s = k === 'l' ? -1 : 1, K = k.toUpperCase();
    limbs[k + 'a'] = new Limb('Arm_' + K, rig, M.skin, 0.56, u => lerp(0.15, 0.132, u));
    limbs[k + 'l'] = new Limb('Leg_' + K, rig, M.skin, 0.34, u => lerp(0.185, 0.155, u), 5);

    // mitten hand: fingers towards -y, palm towards -z, thumb on the inner side
    const h = new THREE.Group(); h.name = 'Hand_' + K; rig.add(h);
    add(h, superellipsoid(0.17, 0.17, 0.145, 2.2, 32), M.skin).position.y = -0.05;
    fingers[k] = [];
    for (let i = 0; i < 3; i++) {
      const f = new THREE.Group(); f.name = `Finger_${K}${i}`; f.position.set((i - 1) * 0.082, -0.125, 0.0); f.rotation.z = (i - 1) * 0.16;
      add(f, new THREE.CapsuleGeometry(0.068, 0.05, 8, 18), M.skin).position.y = -0.015; h.add(f); fingers[k].push(f);
    }
    const th = add(h, new THREE.CapsuleGeometry(0.052, 0.08, 8, 18), M.skin, 'Thumb_' + K);
    th.position.set(-s * 0.145, -0.03, 0.02); th.rotation.z = -s * 0.75;
    hands[k] = h;

    const f = new THREE.Group(); f.name = 'Foot_' + K; rig.add(f);
    add(f, superellipsoid(0.195, 0.125, 0.25, 2.5, 40), M.skin).position.z = 0.03;
    const sole = add(f, superellipsoid(0.135, 0.02, 0.18, 2.3, 32), M.sole); sole.position.set(0, -0.116, 0.03);
    feet[k] = f;
  }

  /* ---------------------------------------------------------- props */
  let paintHat;
  const props = {};
  const prop = (name, parent, build) => { const g = new THREE.Group(); g.name = 'Prop_' + name; build(g); g.visible = false; parent.add(g); props[name] = { g, k: 0 }; };
  prop('glasses', skull, g => {
    // pixel sunglasses: rows of blocks bent around the face
    const px = 0.062, rows = [
      '########################', '########################', '.##########..##########.',
      '.##########..##########.', '..########....########..', '...######......######...'];
    const shine = new Set(['1,3', '1,4', '2,4', '2,5', '2,7', '3,5', '3,6', '3,8', '1,15', '1,16', '2,16', '2,17', '2,19', '3,17', '3,18', '3,20']);
    const geo = new THREE.BoxGeometry(px * 1.01, px * 1.01, 0.07);
    const mats = [M.frame, M.shine];
    rows.forEach((row, r) => [...row].forEach((c, i) => {
      if (c !== '#') return;
      const x = (i - 11.5) * px, y = 0.24 - r * px;
      const m = new THREE.Mesh(geo, mats[shine.has(`${r},${i}`) ? 1 : 0]); m.castShadow = true;
      m.position.set(x, y, headZ(x, y) + 0.06); m.rotation.y = Math.atan2(headZ(x - 0.02, y) - headZ(x + 0.02, y), 0.04); g.add(m);
    }));
  });
  prop('hat', skull, g => {
    const c = document.createElement('canvas'); c.width = 16; c.height = 128; const x = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    paintHat = T => { for (let i = 0; i < 5; i++) { x.fillStyle = i % 2 ? T.hatB : T.hatA; x.fillRect(0, i * 25.6, 16, 26); } tex.needsUpdate = true; };
    paintHat(THEMES.blue);
    add(g, new THREE.ConeGeometry(0.27, 0.6, 40, 1, true), new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.4, side: THREE.DoubleSide })).position.y = 0.3;
    add(g, new THREE.SphereGeometry(0.085, 24, 18), M.gold).position.y = 0.62;
    g.position.set(0.16, HEAD.b - 0.05, 0.02); g.rotation.z = -0.2;
  });
  prop('laptop', rig, g => {
    const base = add(g, new RoundedBoxGeometry(0.96, 0.045, 0.56, 4, 0.02), M.slate); base.position.set(0, 0.03, 0.78);
    add(g, new RoundedBoxGeometry(0.86, 0.012, 0.28, 2, 0.005), M.dark).position.set(0, 0.056, 0.74);
    const lid = new THREE.Group(); lid.position.set(0, 0.05, 1.07); lid.rotation.x = 0.28; g.add(lid);
    add(lid, new RoundedBoxGeometry(0.96, 0.54, 0.04, 4, 0.02), M.slate).position.y = 0.27;
    const sc = add(lid, new THREE.PlaneGeometry(0.88, 0.46), M.screen);
    sc.position.set(0, 0.27, -0.022); sc.rotation.y = Math.PI;
  });
  prop('cable', rig, g => {
    add(g, tube([[0.18, 0.42, -0.36], [0.42, 0.42, -0.52], [0.72, 0.3, -0.42], [0.82, 0.12, -0.15], [0.66, 0.045, 0.06], [0.9, 0.045, 0.3], [1.5, 0.045, 0.2], [2.1, 0.045, -0.5]], 0.042, false, 120), M.dark);
    const plug = add(g, new THREE.CylinderGeometry(0.09, 0.07, 0.16, 24), M.dark); plug.position.set(0.18, 0.42, -0.36); plug.rotation.set(Math.PI / 2, 0, -0.5);
  });

  /* -------------------------------------------------------- effects (float round the head, not in the .glb) */
  const fxRoot = new THREE.Group(); fxRoot.name = 'FX'; rig.add(fxRoot);
  const fx = {};
  const effect = (name, build) => { const g = new THREE.Group(); g.visible = false; fxRoot.add(g); fx[name] = { g, k: 0, ...build(g) }; };
  const sparks = (x, y, z, dir) => g => {
    const bits = [-0.55, 0, 0.55].map(a => {
      const m = add(g, new THREE.CapsuleGeometry(0.04, 0.16, 8, 16), M.gold); m.receiveShadow = false;
      const ang = dir + a; m.userData = { ang }; m.rotation.z = ang - Math.PI / 2; return m;
    });
    g.position.set(x, y, z);
    return { tick(t) { bits.forEach((m, i) => { const p = (t * 1.5 + i * 0.12) % 1, d = 0.16 + 0.12 * p; m.position.set(Math.cos(m.userData.ang) * d, Math.sin(m.userData.ang) * d, 0); const s = Math.sin(Math.PI * p) ** 0.6; m.scale.setScalar(0.35 + 0.65 * s); }); } };
  };
  effect('sparkL', sparks(-1.18, 0.42, 0.1, 2.75));
  effect('sparkR', sparks(1.02, 0.72, 0.1, 0.75));
  effect('sparkPoint', sparks(1.12, -0.42, 0.6, 0.5));
  effect('waves', g => {
    const arcs = [0, 1, 2].map(i => { const r = 0.2 + i * 0.09, m = add(g, new THREE.TorusGeometry(r, 0.018, 10, 30, 1.5), M.white); m.rotation.z = Math.PI - 0.75; return m; });
    g.position.set(-1.12, 0.05, 0);
    return { tick(t) { arcs.forEach((m, i) => m.scale.setScalar(0.85 + 0.2 * Math.sin(t * 9 - i * 1.2))); } };
  });
  const billboard = [];
  const glyph = (g, o) => { billboard.push(o); g.add(o); return o; };
  effect('question', g => {
    const q = new THREE.Group();
    q.add(new THREE.Mesh(tube([[-0.14, 0.2, 0], [-0.1, 0.32, 0], [0.02, 0.37, 0], [0.14, 0.3, 0], [0.15, 0.18, 0], [0.04, 0.08, 0], [0.0, -0.04, 0]], 0.05)));
    for (const [x, y, r] of [[-0.14, 0.2, 0.05], [0, -0.04, 0.05], [0, -0.17, 0.062]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 16)); m.position.set(x, y, 0); q.add(m); }
    glyph(g, paint(q, M.gold)); g.position.set(0.98, 0.82, 0.1);
    return { tick(t) { q.position.y = 0.05 * Math.sin(t * 2.5); q.userData.rz = -0.15 + 0.15 * Math.sin(t * 1.8); } };
  });
  effect('exclaim', g => {
    const q = new THREE.Group();
    q.add(new THREE.Mesh(lathe([[0.0001, -0.02], [0.04, 0], [0.055, 0.06], [0.1, 0.36], [0.085, 0.42], [0.0001, 0.45]], 28)));
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.065, 20, 16)); d.position.y = -0.13; q.add(d);
    glyph(g, paint(q, M.gold)); g.position.set(1.02, 0.72, 0.1);
    return { tick(t) { const p = (t * 1.5) % 1; q.scale.setScalar(1 + 0.2 * Math.exp(-p * 5) * Math.cos(p * 20)); q.userData.rz = -0.28 + 0.06 * Math.sin(t * 20) * Math.exp(-p * 4); } };
  });
  effect('star', g => {
    const s = new THREE.Shape(); s.moveTo(0, 0.26);
    for (const [cx, cy, x, y] of [[0.04, 0.04, 0.2, 0], [0.04, -0.04, 0, -0.26], [-0.04, -0.04, -0.2, 0], [-0.04, 0.04, 0, 0.26]]) s.quadraticCurveTo(cx, cy, x, y);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 4 }));
    const q = new THREE.Group(); m.position.z = -0.02; q.add(m); glyph(g, paint(q, M.gold)); g.position.set(1.2, 0.55, 0.15);
    return { tick(t) { const p = (t * 0.7) % 1; q.scale.setScalar(0.25 + 0.8 * Math.sin(Math.PI * p)); q.userData.rz = p * 1.5; } };
  });
  effect('cloud', g => {
    const pts = []; for (let i = 0; i < 80; i++) { const a = i / 80 * Math.PI * 2, r = 0.2 + 0.065 * Math.abs(Math.sin(a * 2.5)); pts.push([Math.cos(a) * r * 1.15, Math.sin(a) * r, 0]); }
    const q = new THREE.Group(); q.add(new THREE.Mesh(tube(pts, 0.026, true, 160)));
    q.add(polyTube([[-0.16, -0.22, 0], [-0.24, -0.32, 0]], 0.026));
    glyph(g, paint(q, M.white)); g.position.set(1.02, 0.8, 0.1);
    return { tick(t) { q.scale.setScalar(1 + 0.1 * Math.sin(t * 7)); q.position.x = 0.015 * Math.sin(t * 31); } };
  });
  effect('tear', g => {
    const drops = [0, 1].map(i => { const m = add(g, lathe([[0.0001, -0.075], [0.04, -0.068], [0.066, -0.035], [0.07, 0], [0.045, 0.06], [0.02, 0.11], [0.0001, 0.16]], 24), M.water); m.userData.i = i; return m; });
    return { head: true, tick(t) { drops.forEach((m, i) => { const p = (t / 2 + i * 0.5) % 1; const x = i ? -0.37 : 0.37, y = -0.08 - 0.42 * p * p; m.position.set(x, y, headZ(x, y) + 0.06 - 0.02 * p); m.scale.setScalar(p < 0.2 ? p / 0.2 : Math.max(0.001, 1 - Math.max(0, (p - 0.85) / 0.15))); }); } };
  });
  effect('zzz', g => {
    const zs = [0, 1, 2].map(() => glyph(g, paint(polyTube([[-0.1, 0.11, 0], [0.1, 0.11, 0], [-0.1, -0.11, 0], [0.1, -0.11, 0]], 0.032), M.gold)));
    g.position.set(0.6, 0.5, 0.1);
    return { tick(t) { zs.forEach((z, i) => { const p = (t / 4 + i / 3) % 1; z.position.set(0.55 * p + 0.06 * Math.sin(p * 9), 0.95 * p, 0); z.scale.setScalar((0.5 + 0.75 * p) * Math.min(1, p * 6, (1 - p) * 5)); z.userData.rz = -0.2 + 0.2 * Math.sin(p * 8); }); } };
  });
  effect('hearts', g => {
    const s = new THREE.Shape(); s.moveTo(0, -0.2); s.bezierCurveTo(-0.34, 0.04, -0.2, 0.3, 0, 0.12); s.bezierCurveTo(0.2, 0.3, 0.34, 0.04, 0, -0.2);
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.05, bevelSegments: 6, curveSegments: 20 }); geo.translate(0, 0, -0.03);
    const hs = [0, 1, 2, 3].map(() => { const q = new THREE.Group(); q.add(new THREE.Mesh(geo)); return glyph(g, paint(q, M.red)); });
    return { tick(t) { hs.forEach((z, i) => { const p = (t / 4 + i / 4) % 1, sd = i % 2 ? -1 : 1; z.position.set(sd * (1.0 + 0.14 * Math.sin(p * 8 + i)), 0.25 + 1.0 * p, 0.15); z.scale.setScalar((0.55 + (i % 3) * 0.2) * Math.min(1, p * 6, (1 - p) * 5)); z.userData.rz = sd * -0.25 + 0.2 * Math.sin(p * 9); }); } };
  });
  effect('confetti', g => {
    const N = 70, cols = ['#ffab00', '#ff3d71', '#7c4dff', '#2fd15b', '#18c5f4', '#ff7a1a'];
    const m = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.026, 0.06, 4, 10), new THREE.MeshStandardMaterial({ roughness: 0.4 }), N); m.frustumCulled = false; g.add(m);
    const seeds = Array.from({ length: N }, (_, i) => { const r = n => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5; return v - Math.floor(v); }; m.setColorAt(i, new THREE.Color(cols[i % cols.length])); return [r(1), r(2), r(3), r(4)]; });
    const o = new THREE.Object3D();
    return { ground: true, tick(t) { seeds.forEach(([a, b, c, d], i) => {
      const p = (t / 4 * (1 + (i % 2)) + d) % 1, ang = a * 6.283, rad = 0.8 + 1.1 * b;
      o.position.set(Math.cos(ang) * rad + 0.1 * Math.sin(t * 3 + i), 3 - 3 * p, Math.sin(ang) * rad * 0.8);
      o.rotation.set(t * 3 * (c + 0.3) + i, t * 2 + i, t * 4 * b); o.scale.setScalar(Math.min(1, p * 8, (1 - p) * 8)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; } };
  });

  fxRoot.traverse(o => { o.castShadow = o.receiveShadow = false; });

  /* ------------------------------------------------------- animation */
  const NUM = ['y', 'x', 'rx', 'ry', 'rz', 'sq', 'point'], ARR = ['t', 'tp', 'h', 'hp', 'le', 're', 'lf', 'rf', 'lfr', 'rfr', 'lk', 'rk'];
  let emo = EMOTIONS[0], faceNow = emo.face, clock = 0, from = null, mix = 1, sinceSwitch = 9;
  let jig = 0, jigV = 0, blinkAt = 2, gaze = { x: 0, y: 0 }, look = { x: 0, y: 0 }, spin = 0, shown = null, faceSig = '';
  const tmpQ = new THREE.Quaternion();

  function apply(p) {                                // p: all numbers; hands already in rig space (lhw, rhw) if blended
    rig.position.set(p.x, p.y, 0); rig.rotation.set(p.rx, p.ry + spin, p.rz);
    const sq = p.sq + jig; rig.scale.set(1 - sq * 0.55, 1 + sq, 1 - sq * 0.55);
    torso.position.set(p.tp[0], TORSO_Y + p.tp[1], p.tp[2]); torso.rotation.set(...p.t); torso.updateMatrix();
    head.position.copy(NECK).applyMatrix4(torso.matrix).add(va(p.hp));
    head.rotation.set(p.h[0] + look.y, p.h[1] + look.x, p.h[2]); head.updateMatrix();
  }
  const toRig = (v, space) => {
    const w = va(v);
    if (space === 't') w.applyMatrix4(torso.matrix);
    if (space === 'h') w.add(V(0, HEAD_UP, 0)).applyMatrix4(head.matrix);
    return w;
  };
  function solve(p) {
    for (const k of ['l', 'r']) {
      const s = k === 'l' ? -1 : 1;
      const sh = V(SHOULDER.x * s, SHOULDER.y, SHOULDER.z).applyMatrix4(torso.matrix), hand = p[k + 'hw'];
      const dir = limbs[k + 'a'].pose(sh, hand, va(p[k + 'e']));
      // hand frame: fingers along the arm, knuckles facing out from the body
      const y = dir.clone().negate(), out = hand.clone().sub(sh).setY(0).add(V(0, 0, 0.6)).normalize();
      const x = y.clone().cross(out); if (x.lengthSq() < 1e-4) x.set(1, 0, 0); x.normalize();
      const z = x.clone().cross(y).normalize();
      hands[k].quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); hands[k].position.copy(hand);
      const pt = k === 'r' ? p.point : 0;
      fingers[k].forEach((f, i) => f.scale.set(1, i === 0 && pt ? 1 + 1.5 * pt : 1 - 0.3 * pt, 1));

      feet[k].position.set(...p[k + 'f']); feet[k].rotation.set(...p[k + 'fr'], 'YXZ'); feet[k].updateMatrix();
      const hip = V(HIP.x * s, HIP.y, HIP.z).applyMatrix4(torso.matrix), ankle = V(0, 0.03, -0.06).applyMatrix4(feet[k].matrix);
      limbs[k + 'l'].pose(hip, ankle, va(p[k + 'k']));
    }
  }
  const wrap = (p, o) => { p.lhw = toRig(p.lh, p.lhs); p.rhw = toRig(p.rh, p.rhs); return p; };

  function wobble(dt) {                              // antennae spring after the head
    const acc = { x: head.rotation.z * 1.0, z: head.rotation.x * 1.0, y: rig.position.y };
    for (const a of antennae) {
      a.px ??= acc.x; a.pz ??= acc.z; a.py ??= acc.y;
      a.vx += -(acc.x - a.px) * 26 - a.x * 160 * dt; a.vz += -(acc.z - a.pz) * 26 - a.z * 160 * dt - (acc.y - a.py) * 8;
      const d = Math.exp(-6 * dt); a.vx *= d; a.vz *= d;
      a.x = THREE.MathUtils.clamp(a.x + a.vx * dt, -0.6, 0.6); a.z = THREE.MathUtils.clamp(a.z + a.vz * dt, -0.6, 0.6);
      a.px = acc.x; a.pz = acc.z; a.py = acc.y;
      a.g.rotation.set(a.z, 0, a.base + a.x);
    }
  }

  /* colours: every themed material, plus the face's ink, fades to the chosen theme */
  const ink = { ink: new THREE.Color(), mouth: new THREE.Color(), halo: new THREE.Color() };
  const paints = [[M.skin.color, 'skin'], [M.sole.color, 'sole'], [M.dark.color, 'dark'], [M.slate.color, 'slate'], [M.gold.color, 'gold'], [M.gold.emissive, 'goldE'], [M.glow.color, 'glow'], [M.glow.emissive, 'glowE'],
    [M.frame.color, 'frame'], [M.shine.color, 'shine'], [M.shine.emissive, 'shineE'], [M.screen.color, 'screen'], [M.screen.emissive, 'screenE'], [ink.ink, 'ink'], [ink.mouth, 'mouth'], [ink.halo, 'halo']]
    .map(([c, key]) => ({ c, key, from: new THREE.Color(), to: new THREE.Color() }));
  let tint = 1, brand, talking = false;
  const fadePaint = k => { for (const p of paints) p.c.lerpColors(p.from, p.to, k); };

  const api = {
    theme(name, instant = false) {
      const T = THEMES[name]; brand = T.brand; tint = instant ? 1 : 0; paintHat(T); M.skin.specularIntensity = T.sheen; M.skin.clearcoat = T.coat;
      if (M.skin.toneMapped !== T.film) { M.skin.toneMapped = T.film; M.skin.needsUpdate = true; }   // tone mapping would wash the bright orange out
      for (const p of paints) { p.from.copy(p.c); p.to.set(T[p.key]); }
      if (instant) fadePaint(1);
    },
    object, emotions: EMOTIONS, pickables: [shell, screen, body], head,
    get emotion() { return emo.id; },
    set(id, instant = false) {
      const next = EMOTIONS.find(e => e.id === id) ?? MOVES.find(e => e.id === id); if (!next) return;
      from = instant ? null : shown; mix = instant ? 1 : 0; sinceSwitch = instant ? 9 : 0;
      emo = next; clock = 0; if (!instant) jigV -= 1.3; else faceNow = emo.face;
    },
    talk(on) { talking = on; },                      // the mouth chatters
    still() { jig = jigV = 0; },
    poke() { jigV += jigV > 0 ? 2 : 3.2; blinkAt = 0.01; },
    twirl() { if (!api.twirling) api.twirling = 1e-4; },
    lookAt(x, y) { gaze.x = x; gaze.y = y; },        // -1..1
    update(dt, camera) {
      dt = Math.min(Math.max(dt, 0), 0.05); clock += dt; sinceSwitch += dt; mix = Math.min(1, mix + dt / 0.6);
      jigV += -jig * 190 * dt; jigV *= Math.exp(-7 * dt); jig = THREE.MathUtils.clamp(jig + jigV * dt, -0.22, 0.22);
      if (api.twirling) { api.twirling = Math.min(1, api.twirling + dt / 0.9); const k = api.twirling; spin = k * k * (3 - 2 * k) * Math.PI * 2; if (k >= 1) { api.twirling = 0; spin = 0; } }
      if (tint < 1) { tint = Math.min(1, tint + dt / 0.5); fadePaint(tint * tint * (3 - 2 * tint)); }
      const follow = emo.id === 'sleepy' ? 0 : 1, f = 1 - Math.exp(-6 * dt);
      look.x += (gaze.x * 0.28 * follow - look.x) * f; look.y += (gaze.y * 0.16 * follow - look.y) * f;

      const p = emo.pose(clock);
      if (from && mix < 1) {
        const k = outBack(mix), a = { ...p };
        for (const n of NUM) a[n] = lerp(from[n], p[n], k);
        for (const n of ARR) a[n] = lerpA(from[n], p[n], k);
        apply(a); wrap(p);
        for (const h of ['lhw', 'rhw']) {            // arms swing outwards on the way, not through the body
          a[h] = from[h].clone().lerp(p[h], k); const s = Math.sin(Math.PI * mix);
          a[h].x += (h === 'lhw' ? -1 : 1) * 0.16 * s; a[h].z += 0.14 * s;
        }
        solve(a); shown = a;
      } else { apply(p); wrap(p); solve(p); shown = p; }
      wobble(dt);

      // props and effects pop in and out
      for (const [name, e] of [...Object.entries(props), ...Object.entries(fx)]) {
        const on = (emo.props ?? []).includes(name) || (emo.fx ?? []).includes(name);
        e.k = THREE.MathUtils.clamp(e.k + dt * (on ? (sinceSwitch > 0.2 ? 3.2 : 0) : -7), 0, 1);
        e.g.visible = e.k > 0; e.g.scale.setScalar(Math.max(0.001, on ? outBack(e.k) : e.k));
        if (e.tick && e.g.visible) e.tick(clock);
      }
      fxRoot.position.copy(skull.position).applyMatrix4(head.matrix);
      fxRoot.quaternion.identity();
      fx.tear.g.quaternion.copy(head.quaternion);
      fx.confetti.g.position.copy(fxRoot.position).negate();
      if (camera) {
        object.updateMatrixWorld(true);
        for (const q of billboard) { q.parent.getWorldQuaternion(tmpQ).invert(); q.quaternion.copy(tmpQ).multiply(camera.quaternion).multiply(QE(0, 0, q.userData.rz ?? 0)); }
      }

      // face: the eyes shut, change, and open again
      let eye = 1, mouth = 1;
      if (sinceSwitch < 0.13) { eye = mouth = 1 - sinceSwitch / 0.13; }
      else { if (faceNow !== emo.face) faceNow = emo.face; if (sinceSwitch < 0.4) eye = mouth = outBack((sinceSwitch - 0.13) / 0.27); }
      blinkAt -= dt;
      if (blinkAt < 0) { const b = -blinkAt / 0.16; if (b >= 1) blinkAt = 1.8 + Math.random() * 3; else if (['round', 'big', 'angry', 'focus', 'wink'].includes(faceNow.eyes)) eye *= Math.abs(1 - 2 * b); }
      const L = faceNow.look ?? [0, 0];
      paintFace({ t: clock, eye, mouth, gx: L[0] + look.x / 0.28 * 34, gy: L[1] + look.y / 0.16 * 24 });
    },
    resetFace() { faceSig = ''; },
    /* every emotion as a looping clip, plus the model, as one .glb */
    async exportGLB() {
      const keep = emo.id, seen = [rig, torso, head, ...antennae.map(a => a.g), ...Object.values(hands), ...Object.values(feet), ...fingers.r, ...Object.values(limbs).flatMap(l => l.bones)];
      const clips = [], FPS = 24, N = LOOP * FPS; jig = jigV = 0; spin = 0; look.x = look.y = 0; gaze.x = gaze.y = 0; api.twirling = 0;
      for (const e of EMOTIONS) {
        api.set(e.id, true);
        const rec = seen.map(() => ({ p: [], q: [], s: [] })), times = [];
        for (let i = 0; i < N; i++) api.update(1 / FPS);                      // one loop to settle the antennae
        for (let i = 0; i <= N; i++) {
          if (i) api.update(1 / FPS);
          times.push(i / FPS);
          seen.forEach((o, j) => { const r = rec[j]; r.p.push(...o.position.toArray()); r.q.push(...o.quaternion.toArray()); r.s.push(...o.scale.toArray()); });
        }
        const tracks = seen.flatMap((o, j) => {
          const out = [new THREE.QuaternionKeyframeTrack(o.name + '.quaternion', times, rec[j].q), new THREE.VectorKeyframeTrack(o.name + '.position', times, rec[j].p)];
          if (o === rig || fingers.r.includes(o)) out.push(new THREE.VectorKeyframeTrack(o.name + '.scale', times, rec[j].s));
          return out;
        });
        clips.push(new THREE.AnimationClip(e.name, LOOP, tracks));
      }
      api.set('happy', true); api.update(0.001);
      const hidden = [fxRoot, ...Object.values(props).map(p => p.g)], was = hidden.map(o => o.visible);
      hidden.forEach(o => { o.visible = false; });
      const lit = M.skin.color.clone(); M.skin.color.set(brand);
      const buf = await new GLTFExporter().parseAsync(object, { binary: true, onlyVisible: true, animations: clips });
      M.skin.color.copy(lit);
      hidden.forEach((o, i) => { o.visible = was[i]; });
      api.set(keep, true);
      return buf;
    },
  };
  function paintFace(o) {
    o.ink = '#' + ink.ink.getHexString(); o.mouthInk = '#' + ink.mouth.getHexString(); o.halo = '#' + ink.halo.getHexString();
    const face = talking ? { ...faceNow, mouth: 'open' } : faceNow;
    if (talking) o.mouth *= 0.22 + 0.5 * Math.abs(Math.sin(o.t * 11)) + 0.28 * Math.abs(Math.sin(o.t * 6.3));
    const sig = [o.ink, face.eyes, face.mouth, o.eye.toFixed(2), o.mouth.toFixed(2), o.gx.toFixed(0), o.gy.toFixed(0), /laugh|gasp|sleep/.test(faceNow.mouth) || /heart|battery/.test(faceNow.eyes) ? o.t.toFixed(2) : ''].join();
    if (sig === faceSig) return;
    faceSig = sig; drawFace(faceCtx, face, o); faceTex.needsUpdate = true;
  }
  api.theme('blue', true);
  shown = wrap(Object.assign(rest()));
  return api;
}
