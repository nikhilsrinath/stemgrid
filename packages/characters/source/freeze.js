/* The streak freeze, as a 3D collectible: a chunky block of clear ice with a flame frozen glowing inside it, a puffy
   cap of snow dripping over its edges, and ice shards and sparkles drifting round it. Same shape as nikolas.js:
   createFreeze() -> { object, update(dt), pose(id), rest(), poses, name, tagline }. It floats with its middle at
   y = 1.5 (where the showroom camera looks) and is about 2.4 units tall. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, lerp, sculpt, vinyl } from './kit.js';

const COL = {
  ice: '#7fd0ff', iceDeep: '#1f8fe8', frost: '#eaf8ff', snow: '#f7fcff', snowShade: '#cfeaff',
  flame: '#ff3d0f', flameMid: '#ff8f00', flameCore: '#ffe14d', shard: '#bfeaff',
};
const SIZE = 1.62, MID = 1.5;

/* a flame: a chunky toy flame with a tall tip leaning right and a little tongue on the left, extruded with soft
   rounded edges. s = size, d = thickness */
function flameGeo(s, d) {
  const sh = new THREE.Shape();
  sh.moveTo(0, -0.5);
  sh.bezierCurveTo(0.4, -0.5, 0.52, -0.18, 0.43, 0.08);
  sh.bezierCurveTo(0.36, 0.3, 0.2, 0.42, 0.16, 0.7);
  sh.bezierCurveTo(0.02, 0.5, -0.1, 0.4, -0.1, 0.22);
  sh.bezierCurveTo(-0.16, 0.3, -0.24, 0.36, -0.3, 0.46);
  sh.bezierCurveTo(-0.48, 0.22, -0.52, -0.04, -0.42, -0.24);
  sh.bezierCurveTo(-0.34, -0.42, -0.2, -0.5, 0, -0.5);
  const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.07, bevelSegments: 8, curveSegments: 32 });
  g.translate(0, 0, -d / 2); g.scale(s, s, 1); g.computeVertexNormals();
  return g;
}

/* a puffy pillow of snow: square-ish from above, soft and lumpy on top */
function snowGeo(half, thick) {
  return sculpt(d => {
    const sq = v => Math.sign(v) * Math.pow(Math.abs(v), 0.32);
    const x = sq(d.x) * half, z = sq(d.z) * half;
    const lump = d.y > 0 ? 0.035 * (Math.sin(x * 7.1) + Math.cos(z * 6.3) + Math.sin((x + z) * 4.7)) : 0;
    return V(x, d.y * thick + lump * Math.max(0, d.y), z);
  }, 96);
}

/* a soft radial glow, drawn into a canvas, for sprites */
function glowTex(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, inner); g.addColorStop(0.35, outer); g.addColorStop(1, outer.replace(/[\d.]+\)$/, '0)'));  // fade out in its own colour, not through white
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
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 30); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(200,240,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const POSES = {
  idle: { glow: 1, orbit: 1, speed: 1 },
  glow: { glow: 1.8, orbit: 0.86, speed: 2.4 },
};

export function createFreeze() {
  const object = new THREE.Group(); object.name = 'Streak freeze';
  const block = new THREE.Group(); block.position.y = MID; block.rotation.set(0.1, 0, -0.07); object.add(block);

  /* the flame, glowing from inside the ice */
  const flame = new THREE.Group(); flame.position.y = -0.18; block.add(flame);
  // lit by itself and kept out of tone mapping, so it stays a hot, saturated orange instead of washing out pale
  const fire = color => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color).multiplyScalar(0.35), emissive: color, emissiveIntensity: 0.85,
    roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15, toneMapped: false,
  });
  const layers = [
    new THREE.Mesh(flameGeo(0.98, 0.22), fire(COL.flame)),
    new THREE.Mesh(flameGeo(0.64, 0.2), fire(COL.flameMid)),
    new THREE.Mesh(flameGeo(0.34, 0.18), fire(COL.flameCore)),
  ];
  layers[1].position.set(0.02, -0.13, 0.13); layers[2].position.set(0.03, -0.23, 0.24);
  // the same inner layers on the back, so the flame looks right from every side
  for (const i of [1, 2]) { const b = layers[i].clone(); b.position.z *= -1; layers.push(b); }
  for (const l of layers) flame.add(l);
  // its glow: a hot halo drawn over the ice's front, so it shines through it rather than being tinted blue,
  // and a wide warm aura behind the whole block
  const glowMat = new THREE.SpriteMaterial({ map: glowTex('rgba(255,240,170,0.75)', 'rgba(255,150,40,0.5)'), depthWrite: false, depthTest: false, toneMapped: false });
  const glow = new THREE.Sprite(glowMat); glow.scale.setScalar(1.9); glow.renderOrder = 7; flame.add(glow);
  const auraMat = new THREE.SpriteMaterial({ map: glowTex('rgba(255,190,70,0.6)', 'rgba(255,130,20,0.26)'), depthWrite: false, toneMapped: false });
  const aura = new THREE.Sprite(auraMat); aura.scale.setScalar(3.4); aura.renderOrder = 0; aura.position.y = 0.05; block.add(aura);
  const warm = new THREE.PointLight('#ff9a3c', 6, 3.8, 1.2); warm.position.y = 0.1; flame.add(warm);

  /* tiny air bubbles caught in the ice */
  const bubbleMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.1, transparent: true, opacity: 0.7, clearcoat: 1 });
  for (const [x, y, z, r] of [[0.48, 0.42, 0.42, 0.05], [0.56, 0.28, 0.5, 0.03], [-0.5, -0.45, 0.4, 0.045], [-0.42, 0.5, -0.3, 0.035], [0.4, -0.52, -0.42, 0.04], [0.62, -0.1, 0.2, 0.025]]) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), bubbleMat); b.position.set(x, y, z); block.add(b);
  }

  /* the ice: a milky core for depth, then its back faces, then its glossy front */
  const box = new RoundedBoxGeometry(SIZE, SIZE, SIZE, 8, 0.3);
  const core = new THREE.Mesh(new RoundedBoxGeometry(SIZE * 0.9, SIZE * 0.9, SIZE * 0.9, 6, 0.26),
    new THREE.MeshPhysicalMaterial({ color: COL.frost, roughness: 0.9, transparent: true, opacity: 0.08, depthWrite: false, side: THREE.BackSide }));
  core.renderOrder = 1; block.add(core);
  const back = new THREE.Mesh(box, new THREE.MeshPhysicalMaterial({
    color: COL.iceDeep, roughness: 0.15, transparent: true, opacity: 0.34, side: THREE.BackSide, depthWrite: false,
  }));
  back.renderOrder = 3; block.add(back);
  const front = new THREE.Mesh(box, new THREE.MeshPhysicalMaterial({
    color: COL.ice, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.16, depthWrite: false,
    clearcoat: 1, clearcoatRoughness: 0.04, ior: 1.31, specularIntensity: 1, envMapIntensity: 1.6,
  }));
  front.renderOrder = 4; block.add(front);

  /* the snow cap, with drips over the edges */
  const snowMat = vinyl(COL.snow, { roughness: 0.62, clearcoat: 0.15, sheen: 1, sheenColor: new THREE.Color(COL.snowShade), sheenRoughness: 0.5 });
  const snow = new THREE.Mesh(snowGeo(SIZE / 2 + 0.02, 0.14), snowMat); snow.position.y = SIZE / 2 + 0.02; block.add(snow);
  for (const [x, z, len, r] of [[0.38, 1, 0.16, 0.11], [-0.3, 1, 0.06, 0.09], [1, -0.28, 0.18, 0.11], [1, 0.4, 0.05, 0.085], [-1, 0.12, 0.14, 0.1], [-0.1, -1, 0.1, 0.1]]) {
    const drip = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), snowMat); drip.scale.set(r * 1.15, r + len, r * 1.15);
    const ex = Math.abs(x) === 1 ? x * (SIZE / 2 - 0.02) : x, ez = Math.abs(z) === 1 ? z * (SIZE / 2 - 0.02) : z;
    drip.position.set(ex, SIZE / 2 - len / 2 - 0.08, ez); block.add(drip);
  }

  /* ice shards orbiting round the block */
  const shardMat = new THREE.MeshPhysicalMaterial({
    color: COL.shard, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.85, iridescence: 0.5, emissive: '#5cc8ff', emissiveIntensity: 0.15,
  });
  const shardGeo = new THREE.OctahedronGeometry(1, 0);
  const shards = [[0, 0.55, 1.0], [2.1, -0.35, 0.8], [4.2, 0.2, 0.9]].map(([phase, y, s]) => {
    const m = new THREE.Mesh(shardGeo, shardMat); m.scale.set(0.11 * s, 0.24 * s, 0.11 * s); object.add(m);
    return { m, phase, y };
  });

  /* sparkles that twinkle on and off */
  const starMat = new THREE.SpriteMaterial({ map: starTex(), depthWrite: false, transparent: true });
  const stars = [[-1.12, 2.55, 0.5, 0], [1.2, 2.35, 0.3, 1.7], [1.05, 0.55, 0.6, 3.1], [-1.05, 0.85, 0.7, 4.4]].map(([x, y, z, phase]) => {
    const s = new THREE.Sprite(starMat.clone()); s.position.set(x, y, z); s.renderOrder = 6; object.add(s);
    return { s, phase };
  });

  let poseName = 'idle', time = 0;
  const cur = { ...POSES.idle };

  function update(dt) {
    time += dt;
    const P = POSES[poseName], k = 1 - Math.exp(-dt * 4);
    for (const key in cur) cur[key] = lerp(cur[key], P[key], k);

    // a slow float and a gentle rock
    block.position.y = MID + Math.sin(time * 1.5) * 0.07;
    block.rotation.x = 0.1 + Math.sin(time * 0.9) * 0.03;
    block.rotation.z = -0.07 + Math.sin(time * 1.1 + 1) * 0.03;

    // the frozen flame still flickers, just a little
    const f = Math.sin(time * 7.3) * 0.5 + Math.sin(time * 11.1 + 2) * 0.3;
    layers.forEach((l, i) => {
      const j = [1, 2, 3, 2, 3][i]; l.scale.set(1 + f * 0.02 * j, 1 + f * 0.035 * j + (cur.glow - 1) * 0.12, 1);
      l.material.emissiveIntensity = [0.8, 0.9, 1, 0.9, 1][i] * (0.8 + cur.glow * 0.2 + f * 0.05);
    });
    glow.scale.setScalar((2.3 + f * 0.08) * (0.85 + cur.glow * 0.15));
    glowMat.opacity = Math.min(1, 0.8 + (cur.glow - 1) * 0.25 + f * 0.04);
    aura.scale.setScalar((3.3 + f * 0.08) * (0.9 + cur.glow * 0.1));
    auraMat.opacity = Math.min(1, 0.8 + (cur.glow - 1) * 0.25);
    warm.intensity = 6 * cur.glow + f * 0.4;

    // shards circle and tumble
    const R = 1.42 * cur.orbit;
    for (const s of shards) {
      const a = s.phase + time * 0.55 * cur.speed;
      s.m.position.set(Math.cos(a) * R, MID + s.y + Math.sin(time * 1.3 + s.phase) * 0.1, Math.sin(a) * R);
      s.m.rotation.set(time * 0.8 + s.phase, time * 1.2, 0.3);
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
    poses: [{ id: 'idle', name: 'Chill' }, { id: 'glow', name: 'Glow' }],
    name: 'Streak freeze', tagline: 'Miss a day and your streak stays safe',
  };
}
