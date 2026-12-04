// Little electronics characters that float round the mascot. tick(t, p): p = power 0..1.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const plastic = (color, o) => new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color).multiplyScalar(0.8), roughness: 0.42, specularIntensity: 0.5, clearcoat: 0.15, clearcoatRoughness: 0.35, toneMapped: false, ...o });
const INK = new THREE.MeshPhysicalMaterial({ color: '#1d1512', roughness: 0.25, clearcoat: 0.6 });
const WHITE = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
const METAL = new THREE.MeshStandardMaterial({ color: '#b9c0cb', roughness: 0.25, metalness: 0.75 });
const GOLD = new THREE.MeshStandardMaterial({ color: '#f5b52a', roughness: 0.3, metalness: 0.5 });
const mesh = (parent, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), seg);

export function face(parent, z, y = 0, k = 1) {
  const f = new THREE.Group(); f.name = 'Face'; f.position.set(0, y, z); f.scale.setScalar(k); parent.add(f);
  const eyes = [-1, 1].map(s => {
    const e = new THREE.Group(); e.position.x = s * 0.12; f.add(e);
    mesh(e, new THREE.SphereGeometry(0.062, 20, 16), INK).scale.set(0.85, 1.1, 0.5);
    mesh(e, new THREE.SphereGeometry(0.02, 12, 10), WHITE, 0.018, 0.026, 0.026); return e;
  });
  const smile = mesh(f, new THREE.TorusGeometry(0.06, 0.016, 8, 20, Math.PI * 0.8), INK, 0, -0.06, 0.008); smile.rotation.z = Math.PI * 1.1;
  const open = mesh(f, new THREE.SphereGeometry(0.066, 20, 16), INK, 0, -0.1, 0); open.scale.set(1, 1, 0.3);
  const seed = Math.random() * 4;
  return (t, p) => {
    const b = (t + seed) % 3.4, blink = b < 0.14 ? Math.abs(1 - b / 0.07) : 1;
    eyes.forEach(e => e.scale.set(1 + 0.12 * p, Math.max(0.08, blink) * (1 + 0.15 * p), 1));
    smile.visible = p <= 0.5; open.visible = p > 0.5;
  };
}
const leg = (g, mat, pts, r = 0.03) => mesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 24, r, 10), mat);
function halo(g, color, size) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), r = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, color + 'dd'); r.addColorStop(0.45, color + '55'); r.addColorStop(1, color + '00'); x.fillStyle = r; x.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const m = mesh(g, new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }), 0, 0.1, -0.3);
  m.userData.nohit = true; return m;
}

function led(g) {
  const mat = plastic('#ff3346', { emissive: '#ff2036', emissiveIntensity: 0.1 }), glow = halo(g, '#ff5a4a', 1.7);
  mesh(g, lathe([[0.0001, -0.33], [0.4, -0.33], [0.42, -0.3], [0.42, -0.24], [0.4, -0.2], [0.33, -0.2], [0.33, 0.14], [0.315, 0.24], [0.27, 0.34], [0.2, 0.41], [0.1, 0.455], [0.0001, 0.465]]), mat);
  leg(g, METAL, [[-0.13, -0.3, 0], [-0.14, -0.5, 0], [-0.2, -0.66, 0.06]]); leg(g, METAL, [[0.13, -0.3, 0], [0.14, -0.5, 0], [0.19, -0.74, 0.06]]);
  const f = face(g, 0.325, 0.06);
  return (t, p) => {
    f(t, p); mat.emissiveIntensity = 0.1 + p * (0.4 + 0.15 * Math.sin(t * 9));
    glow.material.opacity = p * (0.85 + 0.15 * Math.sin(t * 9)); glow.scale.setScalar(0.7 + 0.35 * p);
  };
}
function battery(g) {
  const r = 0.29, body = new THREE.Group(); g.add(body);
  mesh(body, new THREE.CapsuleGeometry(r, 0.42, 12, 40), plastic('#ffc21a'));
  mesh(body, new THREE.CylinderGeometry(r + 0.012, r + 0.012, 0.2, 48), plastic('#2a211d'), 0, -0.2, 0);
  mesh(body, new THREE.CylinderGeometry(0.11, 0.12, 0.12, 28), METAL, 0, 0.53, 0);
  const f = face(body, r, 0.12);
  const bolt = new THREE.Shape([[0.02, 0.2], [-0.12, -0.03], [-0.01, -0.03], [-0.04, -0.2], [0.12, 0.05], [0.01, 0.05]].map(p => new THREE.Vector2(...p)));
  const bolts = [-1, 1].map(s => {
    const b = mesh(g, new THREE.ExtrudeGeometry(bolt, { depth: 0.05, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }), plastic('#ff8303', { emissive: '#ff8303', emissiveIntensity: 0.35 }), s * 0.55, 0.12, 0);
    b.userData.nohit = true; return b;
  });
  return (t, p) => {
    f(t, p); body.scale.set(1 - 0.05 * p * Math.sin(t * 12), 1 + 0.07 * p * Math.sin(t * 12), 1);
    bolts.forEach((b, i) => { const k = p * (0.75 + 0.35 * Math.sin(t * 10 + i * 3)); b.visible = k > 0.02; b.scale.setScalar(Math.max(0.001, k)); b.rotation.z = (i ? -1 : 1) * 0.25; });
  };
}
function motor(g) {
  mesh(g, new THREE.CapsuleGeometry(0.31, 0.24, 12, 40), plastic('#2b8cff'));
  mesh(g, new THREE.CylinderGeometry(0.318, 0.318, 0.08, 48), plastic('#1660c4'), 0, -0.1, 0).position.y = -0.14;
  mesh(g, new THREE.CylinderGeometry(0.035, 0.035, 0.24, 16), METAL, 0, 0.5, 0);
  const prop = new THREE.Group(); prop.position.y = 0.6; g.add(prop);
  mesh(prop, new THREE.SphereGeometry(0.075, 20, 16), plastic('#ffd23a'));
  for (let i = 0; i < 3; i++) {
    const a = new THREE.Group(); a.rotation.y = i / 3 * Math.PI * 2; prop.add(a);
    const b = mesh(a, new THREE.SphereGeometry(0.2, 24, 16), plastic('#ff5a3c'), 0.26, 0, 0); b.scale.set(1, 0.14, 0.5); b.rotation.x = 0.35;
  }
  const f = face(g, 0.31, 0.08); let a = 0, lt = 0;
  return (t, p) => { f(t, p); const dt = Math.min(0.05, Math.max(0, t - lt)); lt = t; a += dt * (0.5 + 26 * p); prop.rotation.y = a; g.userData.lift = 0.14 * p; };
}
function buzzer(g) {
  const body = new THREE.Group(); body.rotation.x = Math.PI / 2; g.add(body);
  mesh(body, lathe([[0.0001, -0.17], [0.38, -0.17], [0.42, -0.12], [0.42, 0.06], [0.4, 0.13], [0.33, 0.17], [0.0001, 0.17]], 56), plastic('#8b4dff'));
  const rim = mesh(body, new THREE.TorusGeometry(0.31, 0.022, 12, 56), plastic('#c9a8ff'), 0, 0.17, 0); rim.rotation.x = Math.PI / 2;
  const f = face(g, 0.175, 0.02);
  const arcs = [0, 1, 2, 3].map(i => {
    const m = mesh(g, new THREE.TorusGeometry(0.5, 0.022, 10, 28, 0.9), new THREE.MeshBasicMaterial({ color: '#8b4dff', transparent: true, toneMapped: false }));
    m.rotation.z = (i % 2 ? Math.PI : 0) - 0.45; m.userData.nohit = true; return m;
  });
  return (t, p) => {
    f(t, p); g.userData.shake = 0.025 * p * Math.sin(t * 60);
    arcs.forEach((m, i) => { const k = (t * 1.6 + (i >> 1) * 0.5) % 1; m.visible = p > 0.05; m.scale.setScalar(1 + 0.6 * k); m.material.opacity = p * (1 - k); });
  };
}
function chip(g) {
  mesh(g, new RoundedBoxGeometry(0.72, 0.72, 0.2, 5, 0.09), plastic('#12b76a'));
  mesh(g, new RoundedBoxGeometry(0.52, 0.52, 0.06, 5, 0.03), plastic('#0a3d2a'), 0, 0, 0.1);
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
    const o = -0.24 + i * 0.16;
    mesh(g, new THREE.CapsuleGeometry(0.03, 0.1, 6, 12), GOLD, s * 0.41, o, 0).rotation.z = Math.PI / 2;
    mesh(g, new THREE.CapsuleGeometry(0.03, 0.1, 6, 12), GOLD, o, s * 0.41, 0);
  }
  const glow = new THREE.MeshBasicMaterial({ color: '#7dffbe', toneMapped: false });      // a screen face
  const eyes = [-1, 1].map(s => mesh(g, new RoundedBoxGeometry(0.07, 0.12, 0.02, 3, 0.01), glow, s * 0.11, 0.05, 0.14));
  const m = mesh(g, new THREE.TorusGeometry(0.07, 0.018, 8, 20, Math.PI * 0.8), glow, 0, -0.06, 0.14); m.rotation.z = Math.PI * 1.1;
  return (t, p) => {
    const b = (t + 1) % 3 < 0.12 ? 0.15 : 1; eyes.forEach((e, i) => { e.scale.y = b * (1 + 0.3 * p * Math.sin(t * 14 + i * 2)); });
    m.scale.setScalar(1 + 0.35 * p); g.userData.wag = 0.2 * p * Math.sin(t * 5);
  };
}
function resistor(g) {
  mesh(g, lathe([[0.0001, -0.46], [0.16, -0.45], [0.235, -0.36], [0.235, -0.24], [0.19, -0.15], [0.19, 0.15], [0.235, 0.24], [0.235, 0.36], [0.16, 0.45], [0.0001, 0.46]], 40), plastic('#ffb98a')).rotation.z = Math.PI / 2;
  [[-0.31, '#8b4dff', 0.24], [0.31, '#2b8cff', 0.24], [-0.23, '#12b76a', 0.235], [0.23, '#ff3346', 0.235]].forEach(([x, c, r]) => { mesh(g, new THREE.CylinderGeometry(r + 0.006, r + 0.006, 0.05, 40), plastic(c), x, 0, 0).rotation.z = Math.PI / 2; });
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.x = s * 0.44; g.add(a); leg(a, METAL, [[0, 0, 0], [s * 0.16, 0, 0], [s * 0.26, 0.06, 0], [s * 0.3, 0.24, 0]], 0.028); return a; });
  const f = face(g, 0.19, 0.03, 0.85);
  return (t, p) => { f(t, p); arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * p * 0.4 * Math.sin(t * 11); }); g.userData.wag = 0.14 * p * Math.sin(t * 7); };
}

// their tilt, and how the mascot feels when it powers them (where they float: hero-stage.js)
export function createParts(only) {
  return [
    ['led', led, 0.28, 'surprised'], ['motor', motor, -0.24, 'cool'],
    ['buzzer', buzzer, 0.1, 'laughing'], ['battery', battery, -0.3, 'love'],
    ['resistor', resistor, -0.12, 'winking'], ['chip', chip, -0.2, 'celebrating'],
  ].filter(p => !only || only === p[0]).map(([name, make, tilt, mood], i) => {
    const g = new THREE.Group(), body = new THREE.Group(), hit = []; g.add(body);
    const tick = make(body);
    body.traverse(o => { if (o.isMesh && !o.userData.nohit) { o.userData.part = i; hit.push(o); } });
    return { name, g, body, at: new THREE.Vector3(), tilt, mood, hit, tick, power: 0, poke: 0, pokeV: 0 };
  });
}
