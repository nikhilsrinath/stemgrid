/* Shared building blocks for StemGrid's collectible characters: soft vinyl-toy shapes made from code, so every
   character is light, sharp at any size and easy to restyle. */
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const lerp = (a, b, k) => a + (b - a) * k;
export const clamp01 = k => Math.min(1, Math.max(0, k));
export const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const ease = k => k * k * (3 - 2 * k);

/* piecewise-linear lookup: pts = [[x, y], ...] sorted by x */
export function pw(pts, x) {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    if (x <= x1) { const [x0, y0] = pts[i - 1], t = (x - x0) / (x1 - x0); return lerp(y0, y1, ease(t)); }
  }
  return pts[pts.length - 1][1];
}

/* a sphere whose every point is moved by fn(unit direction) -> Vector3, with smooth welded normals */
export function sculpt(fn, seg = 96) {
  let g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75));
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  g = mergeVertices(g, 1e-5);
  const pos = g.attributes.position, d = V();
  for (let i = 0; i < pos.count; i++) {
    d.set(pos.getX(i), pos.getY(i), pos.getZ(i)).normalize();
    const p = fn(d);
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  g.computeVertexNormals();
  return g;
}

export function ellipsoid(rx, ry, rz, seg = 40) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7));
  g.scale(rx, ry, rz);
  return g;
}

/* A soft cord with its own width (w, across the surface) and depth (d, out of it), laid on a surface.
   samples: [{ p: point on the surface, n: surface normal, w, d }]. The ends are closed with rounded caps. */
export function ribbon(samples, radial = 18) {
  const pos = [], idx = [], n = samples.length;
  const T = V(), B = V(), N = V(), c = V();
  for (let i = 0; i < n; i++) {
    const s = samples[i], a = samples[Math.max(0, i - 1)].p, b = samples[Math.min(n - 1, i + 1)].p;
    T.copy(b).sub(a).normalize(); N.copy(s.n).normalize();
    B.crossVectors(N, T).normalize(); N.crossVectors(T, B).normalize();
    c.copy(s.p).addScaledVector(N, s.d * 0.55);
    for (let j = 0; j < radial; j++) {
      const t = j / radial * Math.PI * 2;
      pos.push(...c.clone().addScaledVector(B, Math.cos(t) * s.w).addScaledVector(N, Math.sin(t) * s.d).toArray());
    }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < radial; j++) {
    const a = i * radial + j, b = i * radial + (j + 1) % radial, a2 = a + radial, b2 = b + radial;
    idx.push(a, b, a2, b, b2, a2);
  }
  // end caps: a fan to a point pushed a little past each end
  for (const [i, dir] of [[0, -1], [n - 1, 1]]) {
    const s = samples[i], o = samples[i - dir].p;
    const tip = s.p.clone().add(s.p.clone().sub(o).setLength(Math.min(s.w, s.d) * 0.9)).addScaledVector(s.n.clone().normalize(), s.d * 0.55);
    const k = pos.length / 3; pos.push(...tip.toArray());
    for (let j = 0; j < radial; j++) {
      const a = i * radial + j, b = i * radial + (j + 1) % radial;
      dir < 0 ? idx.push(k, b, a) : idx.push(k, a, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/* Part of a garment: a surface of revolution (radius r(y), squashed to zs in depth) over the angles range(y) -> [from, to]
   (0 = straight ahead, going round through +x). Drawn from both sides, so open edges read as cloth. */
export function shell(r, zs, y0, y1, range, segY = 64, segT = 96, out = 0) {
  const pos = [], idx = [], W = segT + 1;
  for (let i = 0; i <= segY; i++) {
    const y = lerp(y0, y1, i / segY), R = r(y) + (typeof out === 'function' ? out(y, 0) : out), [a, b] = range(y);
    for (let j = 0; j <= segT; j++) {
      const t = lerp(a, b, j / segT), o = typeof out === 'function' ? out(y, (t - a) / (b - a || 1)) - out(y, 0) : 0;
      pos.push(Math.sin(t) * (R + o), y, Math.cos(t) * (R + o) * zs);
    }
  }
  for (let i = 0; i < segY; i++) for (let j = 0; j < segT; j++) {
    const a = i * W + j, b = a + 1, c = a + W, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/* a round tube through points (for rolled cloth edges, seams, lash lines) */
export function cord(points, radius, closed = false, seg = 96) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, closed, 'centripetal'), seg, radius, 10, closed);
}

/* a solid of revolution from [radius, y] pairs */
export function lathe(pts, seg = 48) {
  return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
}

export function mesh(geo, mat, parent, { pos, rot, scale } = {}) {
  const m = new THREE.Mesh(geo, mat);
  if (pos) m.position.set(...pos);
  if (rot) m.rotation.set(...rot);
  if (scale) typeof scale === 'number' ? m.scale.setScalar(scale) : m.scale.set(...scale);
  m.castShadow = true; m.receiveShadow = true;
  parent?.add(m);
  return m;
}

/* vinyl-toy materials */
export function vinyl(color, o = {}) {
  return new THREE.MeshPhysicalMaterial({ color, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.4, ...o });
}
export function cloth(color, sheen, o = {}) {
  return new THREE.MeshPhysicalMaterial({ color, roughness: 0.68, sheen: 0.55, sheenColor: sheen, sheenRoughness: 0.55, ...o });
}
