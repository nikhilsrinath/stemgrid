/* The heart, as a 3D collectible: a puffy, glossy candy-red heart with a gold lightning bolt set in its front (one
   lesson's worth of energy), a soft pink aura, little hearts circling it and sparkles. Same shape as nikolas.js:
   createHeart() -> { object, update(dt), pose(id), rest(), poses, name, tagline }. It floats with its middle at
   y = 1.5 (where the showroom camera looks) and is about 2 units tall. Poses: Float, and Beat (it thumps). */
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { lerp, vinyl } from './kit.js';

const COL = {
  red: '#f0102c', redDeep: '#a00018',
  gold: '#ffb400', goldDeep: '#ff8a00', mini: '#ff3d5a',
};
const MID = 1.5;

/* a heart outline, about 2 wide and 1.9 tall, centred */
function heartShape(s = 1) {
  const sh = new THREE.Shape();
  sh.moveTo(0, -0.95 * s);
  sh.bezierCurveTo(-0.35 * s, -0.62 * s, -1.02 * s, -0.22 * s, -1.0 * s, 0.32 * s);
  sh.bezierCurveTo(-0.98 * s, 0.74 * s, -0.66 * s, 0.98 * s, -0.48 * s, 0.98 * s);
  sh.bezierCurveTo(-0.22 * s, 0.98 * s, -0.06 * s, 0.84 * s, 0, 0.62 * s);
  sh.bezierCurveTo(0.06 * s, 0.84 * s, 0.22 * s, 0.98 * s, 0.48 * s, 0.98 * s);
  sh.bezierCurveTo(0.66 * s, 0.98 * s, 0.98 * s, 0.74 * s, 1.0 * s, 0.32 * s);
  sh.bezierCurveTo(1.02 * s, -0.22 * s, 0.35 * s, -0.62 * s, 0, -0.95 * s);
  return sh;
}

/* a puffy heart: extruded with a deep, round bevel so it reads like a soft vinyl pillow */
function heartGeo(s, depth, bevel) {
  const g = new THREE.ExtrudeGeometry(heartShape(s), {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.78, bevelSegments: 14, curveSegments: 48,
  });
  g.translate(0, 0, -depth / 2);
  return smoothGeo(g);
}
/* welds the extrusion's seams so it shades as one smooth surface, not facets */
function smoothGeo(g) {
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  const m = mergeVertices(g, 1e-4); m.computeVertexNormals();
  return m;
}

/* a chunky lightning bolt, extruded with soft edges */
function boltGeo(s, d) {
  const sh = new THREE.Shape();
  [[0.14, 0.62], [-0.36, -0.06], [-0.04, -0.06], [-0.16, -0.62], [0.36, 0.1], [0.04, 0.1], [0.14, 0.62]]
    .forEach(([x, y], i) => (i ? sh.lineTo(x * s, y * s) : sh.moveTo(x * s, y * s)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.045, bevelSegments: 6 });
  g.translate(0, 0, -d / 2); g.computeVertexNormals();   // crisp edges: not welded
  return g;
}

/* a soft radial glow, drawn into a canvas, for sprites */
function glowTex(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, inner); g.addColorStop(0.35, outer); g.addColorStop(1, outer.replace(/[\d.]+\)$/, '0)'));
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/* a four-point twinkle */
function starTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff'; x.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 - Math.PI / 2, r = i % 2 ? 12 : 62;
    x.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
  }
  x.closePath(); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const POSES = {
  idle: { beat: 0.25, orbit: 1, speed: 1, glow: 1 },
  beat: { beat: 1, orbit: 1.1, speed: 2.2, glow: 1.5 },
};

export function createHeart() {
  const object = new THREE.Group(); object.name = 'Heart';
  const body = new THREE.Group(); body.position.y = MID; body.rotation.set(0.06, -0.18, 0.08); object.add(body);

  /* the heart */
  const red = vinyl(COL.red, { roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 });
  red.emissive = new THREE.Color(COL.redDeep); red.emissiveIntensity = 0.12;
  const heart = new THREE.Mesh(heartGeo(0.92, 0.36, 0.4), red); body.add(heart);

  /* the bolt, set into its front, and a hint of it on the back */
  const gold = new THREE.MeshPhysicalMaterial({
    color: COL.gold, metalness: 0.15, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08,
    emissive: COL.goldDeep, emissiveIntensity: 0.35, toneMapped: false,
  });
  const bolt = new THREE.Mesh(boltGeo(0.86, 0.14), gold); bolt.position.set(0.02, 0.02, 0.5); bolt.rotation.z = -0.08; body.add(bolt);
  const boltBack = bolt.clone(); boltBack.position.z = -0.5; boltBack.rotation.y = Math.PI; body.add(boltBack);

  /* glossy highlights on its upper left lobe */
  const shineMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.75, depthWrite: false });
  const shine = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), shineMat);
  shine.scale.set(0.17, 0.075, 0.02); shine.position.set(-0.56, 0.64, 0.6); shine.rotation.z = 0.7; body.add(shine);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), shineMat);
  dot.scale.setScalar(0.038); dot.position.set(-0.76, 0.42, 0.6); body.add(dot);

  /* the aura */
  const auraMat = new THREE.SpriteMaterial({ map: glowTex('rgba(255,150,170,0.55)', 'rgba(255,60,90,0.22)'), depthWrite: false, toneMapped: false });
  const aura = new THREE.Sprite(auraMat); aura.scale.setScalar(3.4); aura.renderOrder = 0; aura.position.set(0, MID, -0.6); object.add(aura);
  const warm = new THREE.PointLight('#ff6b80', 3, 3.5, 1.4); warm.position.set(0, MID, 1.2); object.add(warm);

  /* little hearts circling it */
  const miniMat = vinyl(COL.mini, { roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 });
  const miniGeo = heartGeo(0.18, 0.06, 0.08);
  const minis = [[0, 0.62, 1], [2.2, -0.42, 0.8], [4.3, 0.12, 0.9]].map(([phase, y, s]) => {
    const m = new THREE.Mesh(miniGeo, miniMat); m.scale.setScalar(s); object.add(m);
    return { m, phase, y };
  });

  /* sparkles */
  const starMat = new THREE.SpriteMaterial({ map: starTex(), depthWrite: false, transparent: true, color: '#fff3b0' });
  const stars = [[-1.18, 2.5, 0.4, 0], [1.22, 2.3, 0.3, 1.7], [1.1, 0.6, 0.6, 3.1], [-1.1, 0.8, 0.7, 4.4]].map(([x, y, z, phase]) => {
    const s = new THREE.Sprite(starMat.clone()); s.position.set(x, y, z); s.renderOrder = 6; object.add(s);
    return { s, phase };
  });

  let poseName = 'idle', time = 0;
  const cur = { ...POSES.idle };

  function update(dt) {
    time += dt;
    const P = POSES[poseName], k = 1 - Math.exp(-dt * 4);
    for (const key in cur) cur[key] = lerp(cur[key], P[key], k);

    // a slow float and rock, and a heartbeat: two quick thumps, then a rest
    body.position.y = MID + Math.sin(time * 1.5) * 0.07;
    body.rotation.y = -0.18 + Math.sin(time * 0.8) * 0.12;
    body.rotation.z = 0.08 + Math.sin(time * 1.1 + 1) * 0.03;
    const ph = (time * 1.1 * cur.speed * 0.6) % 1;
    const thump = Math.exp(-((ph - 0.08) ** 2) / 0.002) + 0.6 * Math.exp(-((ph - 0.24) ** 2) / 0.002);
    const sc = 1 + thump * 0.07 * cur.beat;
    body.scale.set(sc, sc, sc * 0.98);
    red.emissiveIntensity = 0.12 + thump * 0.18 * cur.beat;
    gold.emissiveIntensity = 0.35 + thump * 0.4 * cur.beat;
    aura.scale.setScalar((3.3 + thump * 0.3 * cur.beat) * (0.9 + cur.glow * 0.1));
    auraMat.opacity = Math.min(1, 0.75 + (cur.glow - 1) * 0.3 + thump * 0.15 * cur.beat);
    warm.intensity = 3 * cur.glow + thump * 2 * cur.beat;

    // little hearts circle and bob
    const R = 1.5 * cur.orbit;
    for (const h of minis) {
      const a = h.phase + time * 0.55 * cur.speed;
      h.m.position.set(Math.cos(a) * R, MID + h.y + Math.sin(time * 1.3 + h.phase) * 0.1, Math.sin(a) * R);
      // they keep their faces to the front, rocking a little, so they always read as hearts
      h.m.rotation.set(0.1, 0.2 + Math.sin(time * 1.2 + h.phase) * 0.35, Math.sin(time * 1.7 + h.phase) * 0.25);
    }
    for (const st of stars) {
      const tw = Math.max(0, Math.sin(time * 2.2 * cur.speed + st.phase));
      st.s.scale.setScalar(0.06 + tw ** 3 * 0.3);
      st.s.material.opacity = tw;
    }
  }

  return {
    object, update,
    pose(name) { if (POSES[name]) poseName = name; },
    rest() { poseName = 'idle'; Object.assign(cur, POSES.idle); time = 0.6; update(0); },
    get current() { return poseName; },
    poses: [{ id: 'idle', name: 'Float' }, { id: 'beat', name: 'Beat' }],
    name: 'Heart', tagline: 'One more new lesson today',
  };
}
