// Max surfs a rocket-powered phone through the clouds, from morning to night, doing tricks. Transparent canvas; the
// page paints the sky and is told the time of day.
//   const m = fly(canvas, { theme, still, onPhase });  m.trick();  m.destroy();
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createMascot } from './mascot.js';
import { createParts, face } from './parts.js';
import { flameGeometry, burn, glowMap } from './streak-stage.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const mod = (v, n) => ((v % n) + n) % n;
// w, h: units that must fit; me: Max's height and size; top: how high things may float without crossing the words
const WIDE = { w: 9.6, h: 5.6, me: [-1.5, 0.68], top: 0.2, span: 8.2, sun: 3.75, debris: 1 };
const TALL = { w: 4.6, h: 8, me: [-2, 0.82], top: 0.7, span: 5, sun: 1.45, debris: 0.85 };
// morning, day, evening, night: key light, how bright, fill, cloud
const LIGHT = [['#ffd9b0', 2, '#ffe9d6', '#fff3e6'], ['#ffffff', 2.2, '#dff2ff', '#ffffff'], ['#ffb070', 2, '#ffd0c0', '#ffd9cc'], ['#a9b8ff', 1.35, '#5a5fc0', '#5b5fa8']].map(([a, b, c, d]) => [new THREE.Color(a), b, new THREE.Color(c), new THREE.Color(d)]);
const PHASE = 5.2;
const plastic = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.3, specularIntensity: 0.5, toneMapped: false, ...o });

function screenArt(kind) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'), box = (X, Y, W, H, r, f) => { x.fillStyle = f; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); };
  const bolt = (X, Y, s, f) => { x.fillStyle = f; x.beginPath(); [[8, -56], [-36, 10], [-5, 10], [-12, 56], [36, -14], [4, -14]].forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](X + a * s, Y + b * s)); x.fill(); };
  const [bg, card, ink] = [['#FF9A2E', '#ffffff', '#24150C'], ['#DDF3FF', '#2B8CFF', '#ffffff'], ['#EBDFFF', '#8B4DFF', '#ffffff'], ['#D8FBE8', '#12B76A', '#ffffff']][kind];
  x.fillStyle = bg; x.fillRect(0, 0, 1024, 512); box(70, 60, 700, 34, 17, '#ffffff99'); box(70, 60, 420, 34, 17, kind ? card : '#24150C');
  if (!kind) { box(70, 135, 270, 300, 40, card); bolt(205, 285, 2, '#FF8303'); box(380, 135, 270, 300, 40, card); x.fillStyle = '#ff3346'; x.beginPath(); x.arc(515, 270, 72, Math.PI, 0); x.rect(443, 270, 144, 70); x.fill(); box(428, 335, 174, 26, 10, '#ff3346'); box(690, 135, 270, 300, 40, '#24150C'); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(785, 220); x.lineTo(785, 350); x.lineTo(895, 285); x.fill(); }
  else { [0, 1, 2].forEach(i => box(70 + i * 305, 140, 275, 300, 44, card)); bolt(207, 290, 1.8, ink); x.lineWidth = 26; x.strokeStyle = ink; x.beginPath(); x.arc(512, 290, 66, 0, 7); x.stroke(); x.beginPath(); x.moveTo(745, 290); x.lineTo(790, 290); x.lineTo(805, 235); x.lineTo(830, 345); x.lineTo(850, 290); x.lineTo(890, 290); x.lineJoin = 'round'; x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function phone(kind, body) {
  const g = new THREE.Group(), shell = new THREE.Mesh(new RoundedBoxGeometry(2.5, 0.16, 1.25, 6, 0.08), plastic(body, { roughness: 0.25, clearcoat: 0.8 })); g.add(shell);
  const s = new THREE.Shape(), w = 1.17, h = 0.545, r = 0.13; s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
  const geo = new THREE.ShapeGeometry(s, 10), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w) / (2 * w), (p.getY(i) + h) / (2 * h));
  const scr = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: screenArt(kind), toneMapped: false })); scr.rotation.x = -Math.PI / 2; scr.position.y = 0.0815; g.add(scr);
  const cam = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.05, 0.5, 4, 0.02), plastic('#3a2f2a')); cam.position.set(0.85, -0.09, -0.25); g.add(cam);
  for (const [a, b] of [[-0.1, -0.1], [0.1, 0.1]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 24), plastic('#0c0c10', { roughness: 0.1 })); l.position.set(0.85 + a, -0.12, -0.25 + b); g.add(l); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g;
}

export function fly(canvas, { theme = 'orange', still = false, onPhase } = {}) {
  const T = THEMES[theme], renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.45;
  const key = new THREE.DirectionalLight('#ffffff', 2), hemi = new THREE.HemisphereLight('#ffffff', T.bounce, 0.8), rim = new THREE.DirectionalLight(T.rim, 1.1);
  key.position.set(2.5, 6, 4.5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004; Object.assign(key.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 1, far: 16 }); rim.position.set(-3, 3, -4); scene.add(hemi, key, rim);

  /* Max and the phone */
  const mascot = createMascot(); mascot.theme(theme, true);
  const craft = new THREE.Group(), board = phone(0, '#2a211d'), rider = new THREE.Group(); rider.add(mascot.object); craft.add(board, rider); scene.add(craft); board.traverse(o => { if (o.isMesh) o.receiveShadow = true; });
  const fire = flameGeometry(56, 8), glow = glowMap(), fm = ['#ff4a10', '#ff9d00', '#ffe26a'].map(c => plastic(new THREE.Color(c).multiplyScalar(0.45), { emissive: c, emissiveIntensity: 0.6 })), jets = [-0.3, 0.3].map(z => {
    const j = new THREE.Group(); j.position.set(-1.28, 0, z); [1, 0.68, 0.4].forEach((s, i) => { const m = new THREE.Mesh(fire, fm[i]); m.scale.setScalar(s); m.position.set(0, -(1 - s) * 0.9, i * 0.2); j.add(m); }); j.rotation.z = Math.PI / 2; board.add(j); return j;
  });
  const nozzles = [-0.3, 0.3].map(z => { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.2, 24), plastic('#5a4a42', { metalness: 0.4 })); n.rotation.z = -Math.PI / 2; n.position.set(-1.27, 0, z); board.add(n); return n; });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: '#ff7a1a', toneMapped: false, opacity: 0.5 })); halo.position.set(-1.9, 0, 0); halo.scale.setScalar(2.6); board.add(halo);

  /* things that fly past */
  const coinMat = plastic('#ffb300', { metalness: 0.2, emissive: '#ff9500', emissiveIntensity: 0.2 }), boltG = new THREE.ExtrudeGeometry(new THREE.Shape([[0.08, 0.5], [-0.32, -0.09], [-0.05, -0.09], [-0.1, -0.5], [0.32, 0.12], [0.04, 0.12]].map(p => new THREE.Vector2(...p))), { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }); boltG.translate(0, 0, -0.06);
  const coin = () => { const g = new THREE.Group(), c = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.16, 48), coinMat), b = new THREE.Mesh(boltG, plastic('#fff3cf', { emissive: '#ffffff', emissiveIntensity: 0.15 })); c.rotation.x = Math.PI / 2; b.scale.set(0.8, 0.8, 1.6); g.add(c, b); return g; };
  const puff = () => { const g = new THREE.Group(); [1, 0.68, 0.4].forEach((s, i) => { const m = new THREE.Mesh(fire, fm[i]); m.scale.setScalar(s * 0.55); m.position.set(0, -(1 - s) * 0.5, i * 0.12); g.add(m); }); return g; };
  const parts = createParts();
  const flock = [...parts.map(p => [p.g, 0.62]), [coin(), 0.5], [coin(), 0.42], [puff(), 0.75], [phone(1, '#1660c4'), 0.5], [phone(2, '#5b2bb8'), 0.46], [phone(3, '#0b7a4b'), 0.44]]
    .map(([g, s], i, all) => { scene.add(g); return { g, s, u: ((i * 7) % all.length) / all.length, lane: ((i * 5) % all.length) / (all.length - 1), z: i % 3 === 0 ? -2.6 : -1.3, v: 0.8 + (i % 4) * 0.12, r: i * 1.3, isPhone: i > 8 }; });

  /* clouds: far ones drifting, and a fast floor of them along the bottom */
  const cloudMat = new THREE.MeshStandardMaterial({ roughness: 1, color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.25 }), PUFFS = 150, clouds = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 22, 16), cloudMat, PUFFS), o = new THREE.Object3D(); clouds.frustumCulled = false; scene.add(clouds);
  const rnd = n => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v); }, puffs = [];
  for (let c = 0; c < 8; c++) for (let i = 0; i < 6; i++) puffs.push({ floor: false, u: c / 8 + rnd(c) * 0.06, y: rnd(c + 9), z: -5 - 2.5 * rnd(c + 20), dx: (i - 2.5) * 0.42, dy: 0.22 * Math.sin(i * 2.1 + c), r: 0.3 + 0.28 * Math.sin((i + 0.5) / 6 * Math.PI) + 0.08 * rnd(i + c), v: 0.35 });
  while (puffs.length < PUFFS) { const i = puffs.length, back = i % 2; puffs.push({ floor: true, u: i / (PUFFS - 48) + rnd(i) * 0.02, y: 0, z: back ? -2.4 : 1.1, dx: 0, dy: 0.25 * rnd(i + 5) + (back ? 0.22 : -0.1), r: 0.42 + 0.35 * rnd(i + 3), v: back ? 0.9 : 1.5 }); }
  const N = 26, lines = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.012, 1, 3, 8), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.65, depthWrite: false, toneMapped: false }), N); lines.frustumCulled = false; scene.add(lines);
  const sp = new Float32Array(150 * 3); for (let i = 0; i < 150; i++) { sp[i * 3] = (rnd(i + 1) - 0.5) * 26; sp[i * 3 + 1] = (rnd(i + 400) - 0.4) * 12; sp[i * 3 + 2] = -10; }
  const starG = new THREE.BufferGeometry(); starG.setAttribute('position', new THREE.BufferAttribute(sp, 3)); const stars = new THREE.Points(starG, new THREE.PointsMaterial({ map: glow, size: 0.22, color: '#ffffff', transparent: true, depthWrite: false, opacity: 0, toneMapped: false })); scene.add(stars);

  /* sun and moon */
  const orb = (color, e) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(0.62, 48, 32), plastic(color, { emissive: e, emissiveIntensity: 0.35, roughness: 0.6 }))); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: e, transparent: true, depthWrite: false, opacity: 0.6, toneMapped: false })); h.scale.setScalar(4); h.position.z = -0.7; g.add(h); g.userData.tick = face(g, 0.6, 0.02, 1.5); scene.add(g); return g; };
  const sun = orb('#ffc21a', '#ffb000'), moon = orb('#e8e6ff', '#b9b8ff'); for (const [x, y, r] of [[-0.3, 0.32, 0.12], [0.36, -0.26, 0.15], [0.34, 0.34, 0.07]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), plastic('#c3c0ee')); m.scale.z = 0.35; m.position.set(x, y, Math.sqrt(0.385 - x * x - y * y)); m.lookAt(x * 3, y * 3, 2); moon.add(m); }

  let L = WIDE, clock = 0, day = PHASE * 0.4, phase = -1, t = 0, trick = null, tricks = 0, next = 2.2, seen = false, ink = 0, boost = 0, want = -1, lx = 0;
  const cur = [LIGHT[0][0].clone(), LIGHT[0][1], LIGHT[0][2].clone(), LIGHT[0][3].clone()], TRICKS = ['flip', 'loop', 'spin'], LONG = { flip: 1, loop: 1.5, spin: 0.95 };
  function start(n) { if (trick) return; trick = n; t = 0; boost = 1; mascot.set(n === 'flip' ? 'leap' : 'surf'); }

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  function resize() {
    const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; L = camera.aspect < 1 ? TALL : WIDE;
    const f = 2 * Math.tan(15 * Math.PI / 180), d = Math.max(L.h / f, L.w / (f * camera.aspect)); half = d * f / 2; wide = half * camera.aspect;
    camera.position.set(0, 0.5, d); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }
  let half = 2.8, wide = 4.8;

  function step(dt) {
    clock += dt; day += dt; t += dt;
    const ph = Math.floor(day / PHASE) % 4; if (ph !== phase) { phase = ph; onPhase?.(ph); }
    const k2 = 1 - Math.exp(-1.6 * dt), tl = LIGHT[phase]; cur[0].lerp(tl[0], k2); cur[1] += (tl[1] - cur[1]) * k2; cur[2].lerp(tl[2], k2); cur[3].lerp(tl[3], k2);
    key.color.copy(cur[0]); key.intensity = cur[1]; hemi.color.copy(cur[2]); cloudMat.color.copy(cur[3]); cloudMat.emissive.copy(cur[3]); ink += ((phase === 3 ? 1 : 0) - ink) * k2; stars.material.opacity = ink * 0.95; scene.environmentIntensity = 0.45 - 0.2 * ink; stars.rotation.z = clock * 0.01;

    /* the ride */
    if (seen && !trick && t > next) { start(TRICKS[tricks++ % 3]); next = 2.6; }
    let k = 0; if (trick) { k = clamp(t / LONG[trick], 0, 1); if (k >= 1) { const was = trick; trick = null; t = 0; mascot.set(was === 'spin' ? 'surf' : 'surfcool'); mascot.poke(); } }
    const e = smooth(k), swx = 0.55 * Math.sin(clock * 0.7) * (L === WIDE ? 1 : 0.35), swy = 0.13 * Math.sin(clock * 1.7) + 0.06 * Math.sin(clock * 3.1), vx = Math.cos(clock * 0.7);
    boost *= Math.exp(-1.1 * dt);
    let x = swx, y = L.me[0] + swy, rz = 0.1 + 0.1 * Math.sin(clock * 1.7 + 1) - 0.06 * vx, hop = 0, flip = 0, yaw = -0.2 + 0.12 * Math.sin(clock * 0.9), spin = 0;
    if (trick === 'flip') { hop = 1.05 * Math.sin(Math.PI * k); flip = -e * Math.PI * 2; }
    if (trick === 'loop') { const a = e * Math.PI * 2, R = L === WIDE ? 0.62 : 0.55; x += Math.sin(a) * R * 1.5; y += (1 - Math.cos(a)) * R; rz += a; }
    if (trick === 'spin') { spin = e * Math.PI * 2; y += 0.25 * Math.sin(Math.PI * k); }
    craft.position.set(x, y, 0); craft.rotation.set(0.34, yaw + spin, rz, 'ZYX'); craft.scale.setScalar(L.me[1]);
    board.rotation.x = flip; rider.position.y = 0.06 + hop; rider.rotation.x = -0.22;
    burn(fire, clock * 1.8, 0.9); const F = (0.34 + 0.05 * Math.sin(clock * 31)) * (1 + 0.8 * boost); jets.forEach((j, i) => { j.scale.set(0.2 + 0.03 * Math.sin(clock * 27 + i), F * (1 + 0.08 * Math.sin(clock * 19 + i * 2)), 0.2); j.position.x = -1.36 - F * 0.9; }); halo.material.opacity = 0.35 + 0.3 * boost;
    lx += ((trick ? 0.3 : want > -1 ? want : 0.55) - lx) * (1 - Math.exp(-6 * dt)); mascot.lookAt(lx, 0.05); mascot.update(dt, camera);

    const run = clock * 1.5 + dist; dist += dt * boost * 4;
    flock.forEach((f, i) => {
      const S = wide * 2 + 5 - f.z * 0.6, px = wide + 2.5 - f.z * 0.3 - mod(run * 0.62 * f.v + f.u * S, S), lo = -half + 0.75, y0 = lerp(lo, L.top, f.lane) + 0.12 * Math.sin(clock * 1.2 + f.r);
      f.g.position.set(px, y0, f.z); f.g.rotation.set(f.isPhone ? 0.7 + 0.5 * Math.sin(clock * 0.5 + f.r) : 0.25 * Math.sin(clock + f.r), clock * (f.isPhone ? 0.5 : 0.35) * (i % 2 ? 1 : -1) + f.r, 0.5 * Math.sin(clock * 0.8 + f.r)); if (i < 6 || i === 8) f.g.rotation.y = 0.5 * Math.sin(clock * 0.9 + f.r); f.g.scale.setScalar(f.s * L.debris);
    });
    parts.forEach((p, i) => { p.power += ((Math.abs(p.g.position.x - x) < 1.6 ? 1 : 0) - p.power) * (1 - Math.exp(-6 * dt)); p.tick(clock, p.power); });
    puffs.forEach((p, i) => {
      const S = (wide + 3 - p.z * 0.4) * 2, px = S / 2 - mod(run * p.v * 0.9 + p.u * S, S);
      o.position.set(px + p.dx, p.floor ? -half - 0.18 + p.dy + p.z * 0.12 : lerp(-half * 0.5, L.top + 0.6, p.y) + p.dy, p.z); o.rotation.set(0, 0, 0); o.scale.set(p.r * 1.15, p.r * 0.85, p.r); o.updateMatrix(); clouds.setMatrixAt(i, o.matrix);
    }); clouds.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < N; i++) { const S = wide * 2 + 6; o.position.set(wide + 3 - mod(run * (3.4 + rnd(i)) + rnd(i + 50) * S, S), lerp(-half + 0.4, L.top + 0.2, rnd(i + 80)), -1.8 + rnd(i + 30) * 2); o.rotation.set(0, 0, Math.PI / 2); o.scale.set(1, (0.35 + 0.5 * rnd(i + 7)) * (1 + boost * 1.2), 1); o.updateMatrix(); lines.setMatrixAt(i, o.matrix); } lines.instanceMatrix.needsUpdate = true; lines.material.opacity = 0.3 + 0.3 * boost;
    const d = mod(day / PHASE, 4), arc = s => Math.sin(Math.PI * clamp(s, 0, 1)), sy = lerp(-half - 1.6, L === WIDE ? 1.25 : 0.95, arc((d + 0.35) / 3.1) ** 0.6), my = lerp(-half - 1.6, L === WIDE ? 1.35 : 0.95, arc((d - 2.85) / 1.25) ** 0.6);
    sun.position.set(L.sun, sy, -3.5); moon.position.set(-L.sun, my, -3.5); sun.userData.tick(clock, phase < 2 ? 1 : 0); moon.userData.tick(clock, 0); sun.rotation.z = 0.1 * Math.sin(clock); moon.rotation.z = -0.1 * Math.sin(clock * 0.8);
    scene.updateMatrixWorld(true);
  }
  let dist = 0;

  const click = () => start(TRICKS[tricks++ % 3]), move = e => { if (e.pointerType === 'touch') return; want = clamp((e.clientX / innerWidth) * 2 - 1, -0.9, 0.9); }; canvas.addEventListener('click', click); canvas.addEventListener('pointermove', move);
  let last = 0, running = false, raf = 0, near = false;
  const frame = now => { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame); };
  const gate = () => { const g = near && !document.hidden && !still; if (g === running) return; running = g; cancelAnimationFrame(raf); if (g) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => { resize(); if (still) step(0.001); renderer.render(scene, camera); });
  const io = new IntersectionObserver(es => { const r = es[es.length - 1].intersectionRatio; near = r > 0.002; if (r > 0.45) seen = true; gate(); }, { threshold: [0, 0.002, 0.01, 0.5] });
  resize(); mascot.set('surf', true); mascot.still(); step(0); if (still) { day = PHASE * 1.5; for (let i = 0; i < 60; i++) step(0.03); }
  renderer.render(scene, camera); renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate);

  return {
    trick: click, get state() { return { phase, trick }; },
    destroy() {
      near = false; gate(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate); canvas.removeEventListener('click', click); canvas.removeEventListener('pointermove', move);
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); renderer.dispose();
    },
  };
}
