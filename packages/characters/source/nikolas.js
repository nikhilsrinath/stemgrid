/* Nikolas, as a StemGrid vinyl collectible: a big round head under a molded crown of royal-blue spikes, chunky orange
   ski goggles with a smoked lens (big determined eyes glaring through), round ears, a tiny frown, a navy hoodie with a
   rolled hood, orange drawstrings, an orange chest print and a kangaroo pocket, navy shorts with orange piping and
   chunky navy high-tops with orange laces on white soles.

   createNikolas() -> { object, update(dt, size), pose(name), rest(), poses, name, tagline, talk(on), lookAt(x, y), poke(), moods }
   Feet stand on y = 0 and he faces +z; he is about 2.9 units tall. Poses: 'idle', 'wave', 'clear' (the lens clears
   and he grins), 'cheer' (arms up, hopping), and for the app's guide 'smile' and 'think'. talk, lookAt, poke and
   moods (Max's moods -> his poses) let him stand in for Max as the learner's guide (packages/mascot buddy.js).
   Everything is built from code, so nothing needs loading. */
import * as THREE from 'three';
import { V, lerp, smooth, pw, sculpt, ellipsoid, ribbon, shell, cord, lathe, mesh, vinyl, cloth } from './kit.js';

const bell = v => Math.exp(-v * v);
const spow = (v, e) => Math.sign(v) * Math.abs(v) ** e;

const COL = {
  skin: '#f7d3c0', blush: '#f2a994', inner: '#eeb3a0', hair: '#1f5ae6', orange: '#ff6b1c', lens: '#1c1416',
  navy: '#1d2263', navySheen: '#4c56a8', navyDk: '#181c55', shorts: '#1b205c', shoe: '#1f2568', sole: '#f6f4f0',
  clip: '#e4e4ea', strap: '#2a2a33', iris: '#3a2418', mouth: '#7a2a2c',
};

/* a soft rounded box (a superellipsoid-like blob) */
const blob = (rx, ry, rz, e = 0.6, seg = 48) => sculpt(d => V(spow(d.x, e) * rx, spow(d.y, e) * ry, spow(d.z, e) * rz), seg);

/* a curved patch of a body of revolution, with uvs (for printed graphics) */
function band(r, zs, y0, y1, t0, t1, segY = 24, segT = 64) {
  const pos = [], uv = [], idx = [], W = segT + 1;
  for (let i = 0; i <= segY; i++) {
    const y = lerp(y0, y1, i / segY), R = r(y);
    for (let j = 0; j <= segT; j++) { const t = lerp(t0, t1, j / segT); pos.push(Math.sin(t) * R, y, Math.cos(t) * R * zs); uv.push(j / segT, i / segY); }
  }
  for (let i = 0; i < segY; i++) for (let j = 0; j < segT; j++) { const a = i * W + j; idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

function rng(seed) { return () => { seed |= 0; seed = seed + 0x6d2b79f5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------------------------------------------------------------- the head */
const HEAD_Y = 2.0, HEAD_S = 1.17, A = 0.5, B = 0.49, C = 0.47;

function headPoint(d) {                                 // unit direction -> point on the skin
  const lo = Math.max(0, -d.y);
  const k = 1 - 0.08 * lo ** 2.2;                      // a wide, soft chin
  const cheek = bell((d.y + 0.38) / 0.28) * 0.045 * Math.max(0, d.z + 0.3);   // round baby cheeks
  let z = d.z; if (z > 0) z *= 0.95;
  return V(d.x * k * A * (1 + cheek), d.y * B * (d.y < 0 ? 1.13 : 1), z * C * k * (1 + cheek * 0.6));
}

/* where the hair starts (normalised height) for a front-ness c: 1 front, 0 side, -1 back */
const hairline = c => c >= 0 ? lerp(0.12, 0.42, smooth(0, 1, c)) : lerp(0.12, -0.46, smooth(0, 1, -c));

/* the spikes: rings of soft cones round the crown, a little uneven like a hand-sculpted toy */
const SPIKES = (() => {
  const r = rng(7), out = [];
  const rings = [[0.26, 12, 0.33, 0.3], [0.66, 10, 0.31, 0.31], [1.04, 7, 0.21, 0.3], [1.38, 3, 0.16, 0.32]];
  rings.forEach(([e, n, h, w], ri) => {
    const step = Math.PI * 2 / n;
    for (let k = 0; k < n; k++) {
      const az = k * step + ri * step * 0.5 + 0.13 + (r() - 0.5) * 0.12, el = e + (r() - 0.5) * 0.06;
      const d = V(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az));
      if (d.y < hairline(Math.cos(az)) + 0.07) continue;
      out.push({ d, h: h * (0.88 + r() * 0.24), w: w * (0.92 + r() * 0.16) });
    }
  });
  out.push({ d: V(0.05, 1, -0.08).normalize(), h: 0.15, w: 0.3 });
  return out;
})();

function hairBase(d) {
  const h = Math.hypot(d.x, d.z) || 1e-6, T = hairline(d.z / h);
  return lerp(-0.06, 0.04 + 0.045 * smooth(-0.2, 1, d.y), smooth(T - 0.02, T + 0.07, d.y));
}
function hairOffset(d) {
  const h = Math.hypot(d.x, d.z) || 1e-6, T = hairline(d.z / h);
  const K = 45, tau = 0.14, top = Math.sqrt(1 + tau * tau), norm = top - tau;
  let acc = 0;
  for (const s of SPIKES) {
    const dot = d.dot(s.d); if (dot < Math.cos(s.w * 1.02)) continue;
    const u = Math.acos(Math.min(1, dot)) / s.w, g = (top - Math.sqrt(u * u + tau * tau)) / norm;
    if (g > 0) acc += Math.exp(K * s.h * g ** 1.15) - 1;
  }
  const sp = acc > 0 ? Math.log(1 + acc) / K : 0;
  return hairBase(d) + sp * smooth(T - 0.15, T + 0.02, d.y);
}

/* the goggles wrap round the face on a curved band: (u = angle round the head, v = height) -> point */
const G = { Uw: 1.08, Vh: 0.25, v0: -0.01, Rx: 0.585, Rz: 0.55, kv: 0.55 };
const gWrap = (u, v) => { const s = G.kv * v * v; return V(Math.sin(u) * (G.Rx - s), v + G.v0, Math.cos(u) * (G.Rz - s)); };
const gNorm = (u, v) => V(Math.sin(u) / G.Rx, v * 1.6, Math.cos(u) / G.Rz).normalize();
function gOutline(a) {                                  // the lens outline: a wide superellipse with a nose notch
  const ca = Math.cos(a), sa = Math.sin(a), n = 3.4;
  const u = G.Uw * spow(ca, 2 / n);
  let v = G.Vh * spow(sa, 2 / n) * (1 - 0.1 * (u / G.Uw) ** 2);
  if (sa < 0) v += 0.11 * bell(u / 0.2) * Math.min(1, -sa * 1.6);
  return [u, v];
}

/* at(x, y): the point on a surface straight ahead of (x, y) looking back along -z, and its triangle's normal: the same
   as raycasting the mesh (front faces, nearest hit), but the triangles are bucketed in a grid over x, y first, so each
   lookup tests a few instead of all of them (raycasting the whole head took seconds, and faces are placed by hundreds). */
function frontCaster(geo) {
  const pos = geo.attributes.position, idx = geo.index, N = 96;
  geo.computeBoundingBox();
  const { min, max } = geo.boundingBox, sx = N / (max.x - min.x), sy = N / (max.y - min.y);
  const cells = Array.from({ length: N * N }, () => []);
  const tris = idx ? idx.count / 3 : pos.count / 3, vi = (t, k) => idx ? idx.getX(t * 3 + k) : t * 3 + k;
  const cl = v => Math.max(0, Math.min(N - 1, v));
  for (let t = 0; t < tris; t++) {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let k = 0; k < 3; k++) { const i = vi(t, k), x = pos.getX(i), y = pos.getY(i); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    for (let cy = cl(Math.floor((y0 - min.y) * sy)); cy <= cl(Math.floor((y1 - min.y) * sy)); cy++)
      for (let cx = cl(Math.floor((x0 - min.x) * sx)); cx <= cl(Math.floor((x1 - min.x) * sx)); cx++) cells[cy * N + cx].push(t);
  }
  const ray = new THREE.Ray(), a = V(), b = V(), c = V(), hit = V(), best = V(), n = V();
  return (x, y) => {
    ray.set(V(x, y, 3), V(0, 0, -1));
    let near = Infinity;
    for (const t of cells[cl(Math.floor((y - min.y) * sy)) * N + cl(Math.floor((x - min.x) * sx))]) {
      a.fromBufferAttribute(pos, vi(t, 0)); b.fromBufferAttribute(pos, vi(t, 1)); c.fromBufferAttribute(pos, vi(t, 2));
      if (!ray.intersectTriangle(a, b, c, true, hit)) continue;
      const d = 3 - hit.z; if (d < near) { near = d; best.copy(hit); THREE.Triangle.getNormal(a, b, c, n); }
    }
    return { p: best.clone(), n: n.clone() };
  };
}

function buildHead(mat) {
  const head = new THREE.Group(); head.name = 'head'; head.position.y = HEAD_Y; head.scale.setScalar(HEAD_S);

  // skin, with blushed cheeks painted into the vertex colours
  const g = sculpt(headPoint, 128);
  const pos = g.attributes.position, col = [], skin = new THREE.Color(COL.skin), blush = new THREE.Color(COL.blush), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) / A, y = pos.getY(i) / B, z = pos.getZ(i);
    const w = z > 0 ? Math.max(bell((x - 0.56) / 0.2) * bell((y + 0.5) / 0.17), bell((x + 0.56) / 0.2) * bell((y + 0.5) / 0.17)) : 0;
    c.copy(skin).lerp(blush, Math.min(0.6, w * 0.6)); col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const skinV = mat.skin.clone(); skinV.vertexColors = true; skinV.color.set('#ffffff');
  const face = mesh(g, skinV, head); face.name = 'skin';

  // hair: the head pushed out into a molded crown of spikes, tucked away where there is no hair
  const hair = mesh(sculpt(d => headPoint(d).addScaledVector(d, hairOffset(d)), 240), mat.hair, head); hair.name = 'hair';

  const at = frontCaster(g);
  const along = (fn, n0, n1, steps = 28) => Array.from({ length: steps + 1 }, (_, i) => fn(lerp(n0, n1, i / steps), i / steps));

  // big round ears
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group(); ear.position.set(sx * 0.45, -0.27, -0.03); ear.rotation.set(0, sx * -0.35, sx * -0.1); ear.scale.setScalar(0.78); head.add(ear);
    mesh(ellipsoid(0.08, 0.125, 0.115), mat.skin, ear, { pos: [sx * 0.04, 0, 0] });
    mesh(ellipsoid(0.035, 0.08, 0.07), mat.inner, ear, { pos: [sx * 0.093, -0.005, 0.01] });
  }

  /* eyes (behind the lens): big, set wide and low, with a flat top lid slanting down to the nose for his determined
     glare. Each eye is a glossy dome laid on the skin; a morph target opens it into a round happy eye when he grins. */
  const EW = 0.105, EB = 0.1, eyes = [];
  const eyeOutline = (a, happy) => {                    // local (x outward, y up) round the eye centre
    const x = EW * Math.cos(a), sa = Math.sin(a);
    if (sa <= 0) return [x, EB * sa];
    const k = x / EW;                                   // -1 at the inner corner, 1 at the outer
    return happy ? [x, (0.09 + 0.006 * k) * sa ** 0.8] : [x, Math.max(0.012, 0.052 + 0.04 * k) * sa ** 0.3];
  };
  for (const sx of [-1, 1]) {
    const C2 = [sx * 0.245, -0.07], c = at(C2[0], C2[1]).p;
    const eye = new THREE.Group(); eye.position.copy(c); head.add(eye);
    const toHead = (lx, ly) => at(C2[0] + sx * lx, C2[1] + ly);
    // the dome: a polar grid from the centre to the outline, built twice (glaring, happy) with the same topology
    const NA = 72, NR = 10, dome = happy => {
      const pos = [], uv = [];
      const put = (lx, ly, r) => {
        const { p, n } = toHead(lx, ly); p.addScaledVector(n, 0.003 + 0.03 * Math.sqrt(Math.max(0, 1 - r * r))).sub(c);
        pos.push(p.x, p.y, p.z); uv.push((sx * lx / EW + 1) / 2, (ly + EB) / (EB + 0.095));
      };
      put(0, 0, 0);
      for (let i = 1; i <= NR; i++) for (let j = 0; j < NA; j++) { const r = i / NR, [x, y] = eyeOutline(j / NA * Math.PI * 2, happy); put(x * r, y * r, r); }
      return { pos, uv };
    };
    const idx = [];
    for (let j = 0; j < NA; j++) idx.push(0, 1 + j, 1 + (j + 1) % NA);
    for (let i = 1; i < NR; i++) for (let j = 0; j < NA; j++) { const a = 1 + (i - 1) * NA + j, b = 1 + (i - 1) * NA + (j + 1) % NA; idx.push(a, a + NA, b, b, a + NA, b + NA); }
    if (sx < 0) idx.reverse();
    const glare = dome(false), happy = dome(true);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(glare.pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(glare.uv, 2)); g.setIndex(idx);
    g.computeVertexNormals();
    const h = g.clone(); h.setAttribute('position', new THREE.Float32BufferAttribute(happy.pos, 3)); h.computeVertexNormals();
    g.morphAttributes.position = [h.attributes.position]; g.morphAttributes.normal = [h.attributes.normal];
    const tex = eyeTexture();
    const ball = mesh(g, new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.04 }), eye);
    // a thick dark lid line along the top edge, morphing with the eye
    const lid = happy => ribbon(Array.from({ length: 33 }, (_, i) => {
      const [x, y] = eyeOutline(lerp(0.02, Math.PI - 0.02, i / 32), happy), { p, n } = toHead(x * 1.02, y + 0.004);
      p.addScaledVector(n, 0.006).sub(c); return { p, n, w: 0.012 + 0.004 * Math.sin(i / 32 * Math.PI), d: 0.012 };
    }), 14);
    const lg = lid(false); lg.morphAttributes.position = [lid(true).attributes.position];
    const lash = mesh(lg, mat.lash, eye);
    eyes.push({ eye, tex, morphs: [ball, lash] });
  }

  // brows: thick slanted bars over the eyes, low at the middle for the glare, lifted and softened when he grins
  const brows = [-1, 1].map(sx => {
    const mid = at(sx * 0.25, 0.085).p, grp = new THREE.Group(); grp.position.copy(mid); head.add(grp);
    const s = along((x, t) => { const { p, n } = at(sx * x, 0.085 + 0.006 * Math.sin(t * Math.PI)); p.sub(mid); return { p, n, w: 0.03 * Math.min(1, Math.sin(t * Math.PI) * 2.2 + 0.25), d: 0.016 }; }, 0.155, 0.345, 24);
    mesh(ribbon(s), mat.brow, grp);
    return { sx, grp, y: mid.y };
  });

  // a tiny button nose under the goggles' notch
  { const t = at(0, -0.285); mesh(ellipsoid(0.04, 0.03, 0.03), mat.skin, head, { pos: t.p.clone().addScaledVector(t.n, -0.008).toArray() }); }

  // mouth: a tiny frown, and an open grin printed on for the happy poses
  const frown = mesh(ribbon(along(u => { const { p, n } = at(u * 0.052, -0.4 + 0.016 * (1 - u * u)); return { p, n, w: 0.0075, d: 0.006 }; }, -1, 1, 20)), mat.lip, head);
  const grin = decal(at, 0, -0.405, 0.15, 0.08, mouthTexture(), head);
  grin.visible = false;
  // the grin hangs from a pivot at the mouth, so it can open and close when he talks
  const mouth = new THREE.Group(); mouth.position.copy(at(0, -0.405).p); head.add(mouth);
  mouth.add(grin); grin.position.copy(mouth.position).negate();

  // the strap round the back of the head, between the side clips (it runs under the spikes)
  {
    const tS = G.Uw + 0.06, tE = Math.PI * 2 - tS, y = G.v0, s = [];
    for (let i = 0; i <= 64; i++) {
      const t = lerp(tS, tE, i / 64), d = V(Math.sin(t), y / B, Math.cos(t)).normalize();
      const p = headPoint(d).addScaledVector(d, Math.max(0, hairBase(d)));
      const r = Math.hypot(p.x, p.z) + 0.016 + 0.065 * (bell((t - tS) / 0.22) + bell((t - tE) / 0.22));
      const n = V(Math.sin(t), 0, Math.cos(t));
      s.push({ p: V(Math.sin(t) * r, y, Math.cos(t) * r), n, w: 0.048, d: 0.012 });
    }
    mesh(ribbon(s, 12), mat.strap, head);
  }

  const goggles = buildGoggles(mat); head.add(goggles.group);
  return { head, eyes, brows, frown, grin, mouth, goggles };
}

/* a little printed patch that follows the face (uvs over a grid of points found on the skin) */
function decal(at, cx, cy, w, h, tex, parent) {
  const N = 12, pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
    const { p, n } = at(cx + (j / N - 0.5) * w, cy + (i / N - 0.5) * h); p.addScaledVector(n, 0.003);
    pos.push(p.x, p.y, p.z); uv.push(j / N, i / N);
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j; idx.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return mesh(g, new THREE.MeshPhysicalMaterial({ map: tex, alphaTest: 0.5, roughness: 0.4, clearcoat: 0.4, polygonOffset: true, polygonOffsetFactor: -2 }), parent);
}

function canvasTex(w, h, draw) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/* the eye: almost all dark iris (the lid cuts its top), a thin white at the edges, two catch-lights */
function eyeTexture() {
  const t = canvasTex(256, 256, (x, S) => {
    x.fillStyle = '#fbf8f4'; x.fillRect(0, 0, S, S);
    const cx = S * 0.5, cy = S * 0.42, rx = S * 0.42, ry = S * 0.55;
    const g = x.createRadialGradient(cx, cy + ry * 0.3, 0, cx, cy, ry);
    g.addColorStop(0, '#4a2c1e'); g.addColorStop(0.55, '#2a170f'); g.addColorStop(1, '#120906');
    x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#070303'; x.beginPath(); x.ellipse(cx, cy + 6, rx * 0.5, ry * 0.5, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#fff'; x.beginPath(); x.ellipse(cx + rx * 0.38, cy + ry * 0.05, rx * 0.2, ry * 0.15, -0.5, 0, Math.PI * 2); x.fill();
    x.globalAlpha = 0.8; x.beginPath(); x.ellipse(cx - rx * 0.4, cy - ry * 0.5, rx * 0.08, ry * 0.06, 0, 0, Math.PI * 2); x.fill();
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

function mouthTexture() {
  return canvasTex(256, 128, (x) => {
    x.beginPath(); x.moveTo(36, 22); x.quadraticCurveTo(128, 40, 220, 22); x.bezierCurveTo(212, 92, 170, 120, 128, 120); x.bezierCurveTo(86, 120, 44, 92, 36, 22); x.closePath();
    x.fillStyle = COL.mouth; x.fill(); x.save(); x.clip();
    x.fillStyle = '#f07c84'; x.beginPath(); x.ellipse(128, 124, 62, 34, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#fffaf6'; x.beginPath(); x.moveTo(40, 18); x.quadraticCurveTo(128, 36, 216, 18); x.lineTo(214, 34); x.quadraticCurveTo(128, 54, 42, 34); x.fill();
    x.restore();
  });
}

function buildGoggles(mat) {
  const group = new THREE.Group(); group.name = 'goggles';

  // the smoked lens: a fan from the centre to the outline, bulging forward, darker at the top
  const NA = 128, NR = 16, pos = [], col = [], idx = [], c = new THREE.Color(), top = new THREE.Color('#0e0a0b'), bot = new THREE.Color('#4a2e2a');
  const push = (u, v, r) => {
    const p = gWrap(u, v).addScaledVector(gNorm(u, v), 0.035 * (1 - r * r) - 0.006);
    pos.push(p.x, p.y, p.z); c.copy(bot).lerp(top, smooth(-0.25, 0.22, v)); col.push(c.r, c.g, c.b);
  };
  push(0, 0, 0);
  for (let i = 1; i <= NR; i++) for (let j = 0; j < NA; j++) { const r = i / NR, [u, v] = gOutline(j / NA * Math.PI * 2); push(u * r, v * r, r); }
  for (let j = 0; j < NA; j++) idx.push(0, 1 + j, 1 + (j + 1) % NA);
  for (let i = 1; i < NR; i++) for (let j = 0; j < NA; j++) {
    const a = 1 + (i - 1) * NA + j, b = 1 + (i - 1) * NA + (j + 1) % NA;
    idx.push(a, a + NA, b, b, a + NA, b + NA);
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); lg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  lg.setIndex(idx); lg.computeVertexNormals();
  const lens = mesh(lg, mat.lens, group); lens.name = 'lens'; lens.castShadow = false;

  // the chunky frame round the lens, and the body of the goggles reaching back to the face
  const ring = Array.from({ length: NA + 3 }, (_, j) => { const [u, v] = gOutline(j / NA * Math.PI * 2); return { u, v, p: gWrap(u, v), n: gNorm(u, v) }; });
  mesh(ribbon(ring.map(({ p, n }) => ({ p, n, w: 0.05, d: 0.048 })), 20), mat.frame, group);
  {
    const P = [], I = [], M = NA + 1;
    for (let j = 0; j <= NA; j++) {
      const { p } = ring[j], d = p.clone().normalize(), q = headPoint(d).multiplyScalar(0.985);
      for (let k = 0; k <= 4; k++) { const t = k / 4, m = p.clone().lerp(q, t).addScaledVector(d, 0.02 * Math.sin(t * Math.PI)); P.push(m.x, m.y, m.z); }
    }
    for (let j = 0; j < NA; j++) for (let k = 0; k < 4; k++) { const a = j * 5 + k, b = a + 5; I.push(a, b, a + 1, b, b + 1, a + 1); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); sg.setIndex(I); sg.computeVertexNormals();
    mesh(sg, mat.frameBack, group);
    void M;
  }
  // side clips where the strap joins
  for (const sx of [-1, 1]) {
    const u = sx * (G.Uw + 0.035), p = gWrap(u, 0), n = gNorm(u, 0), clip = new THREE.Group();
    clip.position.copy(p).addScaledVector(n, 0.004); clip.lookAt(clip.position.clone().add(n)); group.add(clip);
    mesh(blob(0.038, 0.072, 0.045, 0.55, 32), mat.clip, clip);
    mesh(blob(0.022, 0.05, 0.02, 0.5, 24), mat.strap, clip, { pos: [0, 0, 0.032] });
  }
  return { group, lens };
}

/* ---------------------------------------------------------------- the body */
const ZS = 0.78;
const hoodR = y => pw([[0.56, 0.392], [0.68, 0.405], [0.78, 0.42], [0.95, 0.428], [1.12, 0.422], [1.24, 0.41], [1.32, 0.385], [1.39, 0.33], [1.45, 0.24], [1.5, 0.14]], y);
const onHood = (y, t, out = 0) => { const r = hoodR(y) + out; return V(Math.sin(t) * r, y, Math.cos(t) * r * ZS); };

function buildBody(mat) {
  const body = new THREE.Group(); body.name = 'body';
  const torso = new THREE.Group(); torso.name = 'torso'; body.add(torso);

  // the hoodie, with a small V at the neck, a ribbed waistband and a seam above it
  const neckGap = y => pw([[1.26, 0], [1.33, 0.32], [1.46, 0.6]], y);
  mesh(shell(hoodR, ZS, 0.665, 1.5, y => [neckGap(y), Math.PI * 2 - neckGap(y)], 72, 128), mat.hoodie, torso);
  mesh(shell(y => hoodR(0.67) - 0.006 - 0.012 * smooth(0.64, 0.56, y), ZS, 0.56, 0.675, () => [-Math.PI, Math.PI], 10, 288, (y, k) => 0.004 * Math.cos(k * Math.PI * 2 * 72)), mat.rib, torso);
  mesh(cord(Array.from({ length: 49 }, (_, i) => onHood(0.67, i / 48 * Math.PI * 2, 0.002)), 0.012, true), mat.hoodie, torso);
  mesh(cord(Array.from({ length: 49 }, (_, i) => onHood(0.56, i / 48 * Math.PI * 2, -0.018)), 0.012, true), mat.rib, torso);

  // neck, showing in the V
  mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.32, 32), mat.skin, body, { pos: [0, 1.46, 0.02] });

  // the hood: a thick roll round the neck crossing at the front, and its bulk lying behind
  {
    const s = [];
    for (let i = 0; i <= 64; i++) {
      const f = lerp(0.36, Math.PI * 2 - 0.36, i / 64), a = Math.min(f, Math.PI * 2 - f), e = bell(a / 0.75);
      const p = V(Math.sin(f) * 0.27 * (1 - 0.62 * e), 1.45 + 0.05 * (1 - Math.cos(f)) / 2 - 0.15 * e, lerp(Math.cos(f) * 0.23 - 0.02, 0.27, e));
      s.push({ p, n: V(Math.sin(f), 0.55, Math.cos(f)), w: 0.085 + 0.02 * (1 - e), d: 0.07 });
    }
    mesh(ribbon(s, 20), mat.hoodie, torso);
    mesh(sculpt(d => V(d.x * 0.29, d.y * 0.2 - 0.04 * d.z, d.z * 0.14), 48), mat.hoodie, torso, { pos: [0, 1.5, -0.27], rot: [0.45, 0, 0] });
  }

  // drawstrings with white tips
  for (const sx of [-1, 1]) {
    const pts = Array.from({ length: 14 }, (_, i) => { const k = i / 13, y = lerp(1.36, 0.99 + (sx > 0 ? 0.01 : 0), k); return onHood(y, sx * (0.2 - 0.025 * k), 0.026 + 0.045 * (1 - k) ** 3); });
    mesh(cord(pts, 0.017, false, 48), mat.orange, torso);
    const end = pts[13], dir = end.clone().sub(pts[12]).normalize();
    const tip = mesh(new THREE.CapsuleGeometry(0.02, 0.045, 6, 16), mat.aglet, torso, { pos: end.clone().addScaledVector(dir, 0.04).toArray() });
    tip.quaternion.setFromUnitVectors(V(0, 1, 0), dir);
  }

  // the chest print
  mesh(band(y => hoodR(y) + 0.003, ZS, 0.99, 1.23, -0.64, 0.64), new THREE.MeshPhysicalMaterial({ map: printTexture(), alphaTest: 0.45, roughness: 0.6, sheen: 0.3, sheenColor: '#ffd2b0', polygonOffset: true, polygonOffsetFactor: -2 }), torso);

  // the kangaroo pocket: a raised panel, wider at the bottom, with rolled edges
  {
    const pw0 = y => lerp(0.8, 0.52, (y - 0.7) / 0.25);
    mesh(shell(y => hoodR(y) + 0.004, ZS, 0.7, 0.95, y => [-pw0(y), pw0(y)], 16, 48, (y, k) => 0.016 * Math.sin(k * Math.PI) ** 0.4 * Math.sin(((y - 0.7) / 0.25) * Math.PI) ** 0.3), mat.hoodie, torso);
    const edge = (y, t) => onHood(y, t, 0.008);
    mesh(cord(Array.from({ length: 25 }, (_, i) => edge(0.95, lerp(-0.52, 0.52, i / 24))), 0.008), mat.hoodie, torso);
    mesh(cord(Array.from({ length: 25 }, (_, i) => edge(0.7, lerp(-0.8, 0.8, i / 24))), 0.008), mat.hoodie, torso);
    for (const sx of [-1, 1]) mesh(cord(Array.from({ length: 14 }, (_, i) => { const y = lerp(0.7, 0.95, i / 13); return edge(y, sx * pw0(y)); }), 0.011), mat.hoodie, torso);
  }

  // shorts: a waist under the hoodie and two wide legs, with orange piping down the sides
  mesh(shell(() => 0.375, ZS, 0.46, 0.64, () => [-Math.PI, Math.PI], 4, 64), mat.shorts, body);
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(sx * 0.175, 0, 0); body.add(leg);
    mesh(lathe([[0.18, 0.37], [0.182, 0.45], [0.17, 0.56]], 48), mat.shorts, leg, { scale: [1, 1, 0.92] });
    mesh(new THREE.TorusGeometry(0.179, 0.012, 10, 48), mat.shorts, leg, { pos: [0, 0.372, 0], rot: [Math.PI / 2, 0, 0], scale: [1, 0.92, 1] });
    const a = sx * 1.25;
    mesh(cord([V(Math.sin(a) * 0.188, 0.37, Math.cos(a) * 0.188 * 0.92), V(Math.sin(a) * 0.19, 0.46, Math.cos(a) * 0.19 * 0.92), V(Math.sin(a) * 0.18, 0.56, Math.cos(a) * 0.18 * 0.92)], 0.011, false, 12), mat.orange, leg);
    mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.16, 24), mat.skin, leg, { pos: [0, 0.34, 0] });

    // chunky high-tops
    const shoe = new THREE.Group(); shoe.position.set(sx * 0.015, 0, 0.02); leg.add(shoe);
    mesh(blob(0.17, 0.048, 0.245, 0.55), mat.sole, shoe, { pos: [0, 0.048, 0.05] });
    mesh(blob(0.158, 0.105, 0.22, 0.7), mat.shoe, shoe, { pos: [0, 0.13, 0.055] });
    mesh(new THREE.CylinderGeometry(0.128, 0.138, 0.2, 40), mat.shoe, shoe, { pos: [0, 0.22, -0.035] });
    mesh(new THREE.TorusGeometry(0.122, 0.032, 14, 40), mat.shoe, shoe, { pos: [0, 0.322, -0.035], rot: [Math.PI / 2, 0, 0] });
    mesh(blob(0.07, 0.09, 0.03, 0.6, 32), mat.shoe, shoe, { pos: [0, 0.24, 0.1], rot: [-0.3, 0, 0] });
    for (const [y, z] of [[0.205, 0.128], [0.255, 0.11]]) mesh(new THREE.CapsuleGeometry(0.016, 0.12, 6, 12), mat.orange, shoe, { pos: [0, y, z], rot: [-0.3, 0, Math.PI / 2] });
    mesh(blob(0.03, 0.05, 0.015, 0.6, 24), mat.orange, shoe, { pos: [0, 0.31, -0.168] });
  }

  // arms: puffy sleeves, ribbed cuffs, little fists
  const arms = [-1, 1].map(sx => {
    const shoulder = new THREE.Group(); shoulder.position.set(sx * 0.37, 1.27, 0); torso.add(shoulder);
    mesh(new THREE.SphereGeometry(0.14, 28, 18), mat.hoodie, shoulder);
    mesh(lathe([[0.137, 0.02], [0.142, -0.1], [0.135, -0.22], [0.126, -0.31]], 32), mat.hoodie, shoulder);
    const elbow = new THREE.Group(); elbow.position.y = -0.3; shoulder.add(elbow);
    mesh(new THREE.SphereGeometry(0.127, 28, 18), mat.hoodie, elbow);
    mesh(lathe([[0.127, 0], [0.132, -0.1], [0.138, -0.19], [0.13, -0.245], [0.112, -0.265]], 32), mat.hoodie, elbow);
    const cg = new THREE.CylinderGeometry(0.108, 0.104, 0.075, 96, 2), cp = cg.attributes.position;
    for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), z = cp.getZ(i), k = 1 + 0.035 * Math.cos(Math.atan2(x, z) * 30); cp.setX(i, x * k); cp.setZ(i, z * k); }
    cg.computeVertexNormals();
    mesh(cg, mat.rib, elbow, { pos: [0, -0.29, 0] });
    const hand = new THREE.Group(); hand.position.y = -0.33; elbow.add(hand);
    mesh(ellipsoid(0.072, 0.085, 0.082), mat.skin, hand, { pos: [0, -0.07, 0] });
    for (let i = 0; i < 4; i++) mesh(new THREE.CapsuleGeometry(0.026, 0.06, 6, 12), mat.skin, hand, { pos: [sx * -0.038, -0.045 - i * 0.034, 0.012], rot: [Math.PI / 2, 0, 0] });
    mesh(new THREE.CapsuleGeometry(0.026, 0.045, 6, 12), mat.skin, hand, { pos: [sx * -0.012, -0.06, 0.07], rot: [0.5, 0, sx * -0.5] });
    shoulder.rotation.set(0, 0, sx * 0.12); elbow.rotation.set(-0.1, 0, 0);
    return { sx, shoulder, elbow, hand };
  });

  return { body, torso, arms };
}

/* the orange print on his chest, a little worn like a real screen print */
function printTexture() {
  return canvasTex(1024, 470, (x, w, h) => {
    x.fillStyle = COL.orange; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = "900 330px 'Arial Black', Impact, 'Helvetica Neue', sans-serif";
    const m = x.measureText('NIKO'), s = Math.min(1, (w * 0.86) / m.width);
    x.save(); x.translate(w / 2, h / 2 + 10); x.scale(s, 1.25); x.transform(1, 0, -0.14, 1, 0, 0); x.fillText('NIKO', 0, 0); x.restore();
    x.globalCompositeOperation = 'destination-out';
    const r = rng(3);
    for (let i = 0; i < 900; i++) { x.globalAlpha = 0.25 + r() * 0.5; x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 3.5, 0, Math.PI * 2); x.fill(); }
  });
}

/* ---------------------------------------------------------------- the character */
/* Arms: [shoulder x (- forward), shoulder z (out: + for L, - for R), elbow x (- bends up), shoulder y (twist)]; L is his
   left (+x). head: [x (+ down), y (+ to his left), z (tilt)]. mood: 0 stern, 1 grinning. clear: the lens clears. hop: bouncing.
   wink: his left eye shut. sad: brows up in the middle. crouch: hunched forward. glow: the lens lights up. shake: the head
   shakes with laughter. gasp: a small open mouth. turn: the body turned (for riding a board, side on). */
const REST = { L: [0, 0.12, -0.1, 0], R: [0, -0.12, -0.1, 0], head: [0, 0, 0], mood: 0, clear: 0, hop: 0, wink: 0, sad: 0, crouch: 0, glow: 0, shake: 0, gasp: 0, turn: 0 };
const SCALARS = ['mood', 'clear', 'hop', 'wink', 'sad', 'crouch', 'glow', 'shake', 'gasp', 'turn'];
const pose = p => ({ ...REST, ...p, L: [...(p.L ?? REST.L), 0, 0, 0, 0].slice(0, 4), R: [...(p.R ?? REST.R), 0, 0, 0, 0].slice(0, 4) });
const POSES = {
  idle:     pose({}),
  smile:    pose({ head: [-0.03, 0, 0.03], mood: 1 }),
  think:    pose({ R: [-0.9, -0.3, -2.2], head: [0.02, 0.12, 0.08] }),
  wave:     pose({ R: [0, -2.6, -0.35], head: [0.04, -0.12, -0.06], mood: 1 }),
  clear:    pose({ L: [0, 0.16, -0.1], R: [0, -0.16, -0.1], head: [-0.06, 0.08, 0.07], mood: 1, clear: 1 }),
  cheer:    pose({ L: [0, 2.5, -0.25], R: [0, -2.5, -0.25], head: [-0.14, 0, 0], mood: 1, hop: 1 }),
  excited:  pose({ L: [-0.5, 0.55, -1.9], R: [-0.5, -0.55, -1.9], head: [-0.08, 0, 0], mood: 1, hop: 0.6 }),
  laugh:    pose({ L: [-0.55, 0.3, -1.35, -0.4], R: [-0.55, -0.3, -1.35, 0.4], head: [-0.26, 0, 0.06], mood: 1, shake: 1 }),
  wink:     pose({ R: [-0.45, -0.25, -2.0], head: [-0.04, -0.08, -0.12], mood: 1, wink: 1, clear: 0.85 }),
  love:     pose({ L: [-0.75, 0.05, -2.05, -0.55], R: [-0.75, -0.05, -2.05, 0.55], head: [-0.05, 0, -0.16], mood: 1, clear: 0.6 }),
  cool:     pose({ L: [-0.3, 0.1, -1.7, -1.15], R: [-0.3, -0.1, -1.7, 1.15], head: [-0.08, -0.15, 0] }),
  curious:  pose({ R: [-0.9, -0.3, -2.2], head: [0.04, 0.18, 0.22], mood: 0.6, clear: 0.5, crouch: 0.3 }),
  surprised: pose({ L: [-0.4, 1.5, -1.3], R: [-0.4, -1.5, -1.3], head: [-0.12, 0, 0], mood: 0.45, clear: 1, gasp: 1 }),
  sad:      pose({ L: [-0.15, 0.05, -0.2], R: [-0.15, -0.05, -0.2], head: [0.12, 0, 0.08], mood: 0.45, sad: 1, crouch: 0.3, clear: 0.8 }),
  win:      pose({ L: [-0.5, 0.5, -1.9], R: [0, -2.75, -0.15], head: [-0.12, 0, 0], mood: 1, hop: 0.5 }),
  leap:     pose({ L: [0, 2.0, -0.1], R: [0, -2.0, -0.1], head: [-0.1, 0, 0], mood: 1 }),
  charging: pose({ L: [0.55, 0.3, -0.7], R: [0.55, -0.3, -0.7], head: [0.1, 0, 0], crouch: 1, glow: 1 }),
  present:  pose({ R: [-1.0, -0.95, -0.45], head: [0, -0.22, -0.05], mood: 1 }),
  surf:     pose({ L: [-0.1, 1.25, -0.25], R: [-0.1, -1.25, -0.25], head: [-0.05, -0.25, 0], mood: 1, crouch: 0.45, turn: 0.35, gasp: 0.6 }),
  surfcool: pose({ L: [-0.1, 1.15, -0.3], R: [-1.1, -0.5, -0.5], head: [-0.05, -0.25, 0], crouch: 0.4, turn: 0.35 }),
};

export function createNikolas() {
  const mat = {
    skin: vinyl(COL.skin, { roughness: 0.5, clearcoat: 0.2 }),
    inner: vinyl(COL.inner, { roughness: 0.6 }),
    hair: vinyl(COL.hair, { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 }),
    brow: vinyl('#3a2a28', { roughness: 0.5 }),
    eyeWhite: vinyl('#fbf8f4', { roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }),
    lip: vinyl('#9a5a52', { roughness: 0.5 }),
    lash: vinyl('#1e1414', { roughness: 0.4 }),
    lens: new THREE.MeshPhysicalMaterial({ color: '#ffffff', vertexColors: true, roughness: 0.04, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.93, emissive: '#3aa0ff', emissiveIntensity: 0 }),
    frame: vinyl(COL.orange, { roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
    frameBack: vinyl('#e65a14', { roughness: 0.45, clearcoat: 0.3, side: THREE.DoubleSide }),
    clip: vinyl(COL.clip, { roughness: 0.3, clearcoat: 0.7 }),
    strap: vinyl(COL.strap, { roughness: 0.6, side: THREE.DoubleSide }),
    hoodie: cloth(COL.navy, COL.navySheen, { side: THREE.DoubleSide }),
    rib: cloth(COL.navyDk, COL.navySheen, { side: THREE.DoubleSide }),
    shorts: cloth(COL.shorts, COL.navySheen, { side: THREE.DoubleSide }),
    orange: vinyl(COL.orange, { roughness: 0.4, clearcoat: 0.4 }),
    aglet: vinyl('#f5f5f7', { roughness: 0.25, clearcoat: 0.8 }),
    shoe: vinyl(COL.shoe, { roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.25 }),
    sole: vinyl(COL.sole, { roughness: 0.45, clearcoat: 0.3 }),
  };

  const object = new THREE.Group(); object.name = 'Nikolas';
  const { body, torso, arms } = buildBody(mat); object.add(body);
  const { head, eyes, brows, frown, grin, mouth, goggles } = buildHead(mat); torso.add(head);
  const lensDark = new THREE.Color('#ffffff'), lensClear = new THREE.Color('#bfe6ff');

  let poseName = 'idle', blinkAt = 2, blinkT = -1, lookT = 0, time = 0, talking = false, jaw = 0;
  const gaze = { x: 0, y: 0 }, gazeAt = { x: 0, y: 0 };
  const look = V(), lookTo = V(), cur = JSON.parse(JSON.stringify(POSES.idle));

  function update(dt) {
    time += dt;
    const P = POSES[poseName], k = 1 - Math.exp(-dt * 7);
    for (const s of ['L', 'R']) for (let i = 0; i < 4; i++) cur[s][i] = lerp(cur[s][i], P[s][i], k);
    for (let i = 0; i < 3; i++) cur.head[i] = lerp(cur.head[i], P.head[i], k);
    for (const key of SCALARS) cur[key] = lerp(cur[key], P[key], 1 - Math.exp(-dt * (key === 'clear' ? 4 : key === 'wink' || key === 'gasp' ? 16 : 9)));

    // breathing, a gentle sway, and hopping when he cheers
    const br = Math.sin(time * 1.9);
    torso.position.y = br * 0.006; torso.scale.set(1 + br * 0.004, 1, 1 + br * 0.006);
    torso.rotation.z = Math.sin(time * 0.7) * 0.012;
    torso.rotation.x = cur.crouch * 0.22 + cur.shake * Math.abs(Math.sin(time * 9)) * -0.05;
    body.position.y = cur.hop * Math.abs(Math.sin(time * 5.5)) * 0.1;
    body.scale.y = 1 - cur.crouch * 0.05;
    body.rotation.y = cur.turn;

    for (const a of arms) {
      const c = a.sx < 0 ? cur.R : cur.L, cheer = cur.hop * Math.sin(time * 11) * 0.12 * a.sx;
      a.shoulder.rotation.set(c[0], c[3], c[1] + a.sx * Math.sin(time * 1.9 + 1) * 0.012 + cheer);
      a.elbow.rotation.set(c[2], 0, 0); a.hand.rotation.set(0, 0, 0);
    }
    if (poseName === 'wave') { const R = arms[0]; R.elbow.rotation.z = Math.sin(time * 9) * 0.35; R.hand.rotation.y = -1.5; }

    // he turns his head towards what he's looking at (lookAt), and nods along while he talks
    const g = 1 - Math.exp(-dt * 6); gaze.x = lerp(gaze.x, gazeAt.x, g); gaze.y = lerp(gaze.y, gazeAt.y, g);
    jaw = talking ? 0.5 + 0.5 * Math.abs(Math.sin(time * 13) * Math.sin(time * 4.7 + 1)) : lerp(jaw, 0, 1 - Math.exp(-dt * 14));
    head.rotation.set(cur.head[0] + Math.sin(time * 0.9) * 0.02 + gaze.y * 0.08 + (talking ? Math.sin(time * 6) * 0.025 : 0) + cur.shake * Math.sin(time * 18) * 0.05,
      cur.head[1] + Math.sin(time * 0.45) * 0.08 * (1 - Math.abs(gaze.x)) + gaze.x * 0.4, cur.head[2] + Math.sin(time * 0.6) * 0.03);
    head.position.y = HEAD_Y + br * 0.004;

    // the face: stern under the goggles, grinning when happy
    // talking: the grin opens and closes; otherwise a full grin when happy, the frown when not
    // gasp: a small round open mouth (the grin, narrowed); laughing: it opens wide in time with the shake
    const open = talking || jaw > 0.05, gasp = !open && cur.gasp > 0.4;
    frown.visible = !open && !gasp && cur.mood < 0.5; grin.visible = !frown.visible;
    if (open) mouth.scale.set(1 - jaw * 0.12, 0.3 + jaw * 0.8, 1);
    else if (gasp) mouth.scale.set(0.45 + 0.1 * (1 - cur.gasp), 0.75 + 0.35 * cur.gasp, 1);
    else mouth.scale.set(1, 1 + cur.shake * 0.25 * Math.abs(Math.sin(time * 18)), 1);
    for (const b of brows) {
      b.grp.rotation.z = b.sx * (lerp(lerp(0.36, -0.08, cur.mood), -0.15, cur.gasp) * (1 - cur.sad) - 0.4 * cur.sad);
      b.grp.position.y = b.y + 0.025 * cur.mood + 0.03 * cur.gasp + 0.015 * cur.sad;
    }
    goggles.lens.material.opacity = lerp(0.93, 0.16, cur.clear);
    goggles.lens.material.color.copy(lensDark).lerp(lensClear, cur.clear);
    goggles.lens.material.emissiveIntensity = 0.12 * cur.clear + (0.45 + 0.2 * Math.sin(time * 14)) * cur.glow;

    lookT -= dt; if (lookT <= 0) { lookT = 1.2 + Math.random() * 2.4; lookTo.set((Math.random() - 0.5) * 0.02, (Math.random() - 0.5) * 0.012, 0); }
    look.lerp(V(lookTo.x + gaze.x * 0.03, lookTo.y - gaze.y * 0.02, 0), 1 - Math.exp(-dt * 18));
    blinkAt -= dt; if (blinkAt <= 0) { blinkT = 0; blinkAt = 2.5 + Math.random() * 3; }
    let lid = 1;
    if (blinkT >= 0) { blinkT += dt; const u = blinkT / 0.16; lid = u < 1 ? 1 - Math.sin(u * Math.PI) * 0.92 : 1; if (u >= 1) blinkT = -1; }
    eyes.forEach((e, i) => {                          // eyes[1] is his left eye, the one he winks
      e.tex.offset.set(-look.x * 4, -look.y * 4); e.eye.scale.y = lid * (i === 1 ? 1 - cur.wink * 0.88 : 1);
      for (const m of e.morphs) m.morphTargetInfluences[0] = cur.mood;
    });
  }

  return {
    object, update,
    /** instant: jump straight to it, without easing (a scene starting in that pose) */
    pose(name, instant = false) { if (!POSES[name]) return; poseName = name; if (instant) Object.assign(cur, JSON.parse(JSON.stringify(POSES[name]))); },
    /** his mouth moves while on is true (he's saying a line) */
    talk(on) { talking = on; },
    /** look towards a point: x, y from -1 to 1 (0, 0 is straight ahead; y down is positive) */
    lookAt(x, y) { gazeAt.x = Math.max(-1, Math.min(1, x)); gazeAt.y = Math.max(-1, Math.min(1, y)); },
    /** a quick blink, when he's tapped */
    poke() { blinkAt = 0.01; },
    /** what each of Max's moods looks like on him, so he can stand in for Max in the app (the onboard bundle's guide) */
    moods: {
      happy: 'smile', excited: 'excited', laughing: 'laugh', winking: 'wink', cool: 'cool', thinking: 'think',
      curious: 'curious', surprised: 'surprised', sad: 'sad', love: 'love', celebrating: 'cheer', charging: 'charging',
      wave: 'wave', leap: 'leap', present: 'present', win: 'win', surf: 'surf', surfcool: 'surfcool',
    },
    /* jump straight to the resting pose with eyes open (used before exporting the model) */
    rest() {
      poseName = 'idle'; Object.assign(cur, JSON.parse(JSON.stringify(POSES.idle)));
      blinkT = -1; lookTo.set(0, 0, 0); look.set(0, 0, 0); time = 0; update(0);
      for (const e of eyes) e.eye.scale.y = 1;
    },
    get current() { return poseName; },
    poses: [{ id: 'idle', name: 'Hello' }, { id: 'wave', name: 'Wave' }, { id: 'clear', name: 'Clear lens' }, { id: 'cheer', name: 'Cheer' }],
    name: 'Nikolas', tagline: 'Builds anything with a battery',
  };
}
