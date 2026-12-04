// A daily streak, in 3D: Max tosses a spark onto each day of the week, the day catches fire, and the big flame
// grows with the count. Every seventh day it burns blue. Transparent canvas, made for a dark page.
//   const m = streak(canvas, { theme, still, onHot });  m.add();  m.destroy();
import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { createMascot } from './mascot.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import digits from './digits.json';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const outBack = k => 1 + 2.6 * (k - 1) ** 3 + 1.6 * (k - 1) ** 2;
const MAX_DAYS = 28, TOSS = 0.5, GAP = 0.75, PARTY = 3.4;
// in units, floor at 0: where Max, the flame and the row of days stand
const WIDE = { w: 9.8, h: 5.5, me: [-3.4, 0.95], fire: [-1.05, 1.15], row: -1.95, gap: 0.6, lift: 0 };
const TALL = { w: 4.9, h: 8, me: [-1.22, 1], fire: [0.95, 1.3], row: 0, gap: 0.62, lift: 0.35 };
const HOT = ['#ff3d0a', '#ffb000', '#ff8a00', '#ffd93d'], BLUE = ['#1250ff', '#35c9ff', '#25a5ff', '#c9f7ff'];   // outside tip, outside base, middle, heart

/* the flame: a silhouette puffed up into a cushion, whose tongues lick as it burns */
const EDGE = [[0, -1], [0.5, -0.9], [0.84, -0.5], [0.92, 0], [0.86, 0.4], [0.74, 0.78], [0.46, 0.56], [0.34, 0.92], [0.02, 1.5], [-0.22, 0.98], [-0.5, 0.56], [-0.76, 0.22], [-0.9, -0.12], [-0.84, -0.5], [-0.5, -0.9]];
export function flameGeometry(A = 88, R = 12) {
  const line = new THREE.CatmullRomCurve3(EDGE.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(A).slice(0, A);
  const P = [], I = [], cy = -0.3;
  const ring = (side, r) => { const s = Math.sin(r / R * Math.PI / 2), z = Math.cos(r / R * Math.PI / 2); for (const p of line) P.push(p.x * s, cy + (p.y - cy) * s, side * 0.5 * z * (1 - 0.35 * Math.max(0, s * p.y))); };
  P.push(0, cy, 0.5); for (let r = 1; r <= R; r++) ring(1, r); for (let r = R - 1; r >= 1; r--) ring(-1, r); P.push(0, cy, -0.5);
  const rings = R * 2 - 1, end = P.length / 3 - 1, at = (r, a) => 1 + r * A + a % A;
  for (let a = 0; a < A; a++) { I.push(0, at(0, a), at(0, a + 1), end, at(rings - 1, a + 1), at(rings - 1, a)); for (let r = 0; r < rings - 1; r++) I.push(at(r, a), at(r + 1, a), at(r + 1, a + 1), at(r, a), at(r + 1, a + 1), at(r, a + 1)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); g.userData.rest = Float32Array.from(P); return g;
}
export function burn(g, t, amp) {
  const p = g.attributes.position.array, o = g.userData.rest;
  for (let i = 0; i < p.length; i += 3) {
    const x = o[i], y = o[i + 1], k = Math.max(0, (y + 0.85) / 2.35), q = k * k * amp;
    p[i] = x * (1 + 0.05 * amp * Math.sin(t * 5 + y * 2.5)) + q * (0.3 * Math.sin(t * 4.2 - y * 2.6) + 0.12 * Math.sin(t * 9.1 - y * 5 + x * 3));
    p[i + 1] = y + q * (0.16 * Math.sin(t * 6.3 + x * 4.5) + 0.08 * Math.sin(t * 11 + x * 7)); p[i + 2] = o[i + 2] + q * 0.1 * Math.sin(t * 5 - y * 3);
  }
  g.attributes.position.needsUpdate = true; g.computeVertexNormals();
}
export const glowMap = () => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), r = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.45)'); r.addColorStop(0.6, 'rgba(255,255,255,.1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
};
function label(ch) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.font = "800 84px 'Bricolage Grotesque', system-ui, sans-serif"; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(ch, 64, 70); const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}

export function streak(canvas, { theme = 'orange', still = false, onHot } = {}) {
  const T = THEMES[theme], renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.32;
  const key = new THREE.DirectionalLight('#ffe9d8', 1.1), rim = new THREE.DirectionalLight('#ff9a4a', 1.6), fireLight = new THREE.PointLight('#ff8a2a', 0, 9, 1.6);
  key.position.set(-2, 5, 5); rim.position.set(3, 3, -4); scene.add(new THREE.HemisphereLight('#fff0e0', '#5a1d00', 0.55), key, rim, fireLight);
  const mascot = createMascot(); mascot.theme(theme, true); const me = new THREE.Group(), turn = new THREE.Group(); turn.add(mascot.object); me.add(turn); scene.add(me);

  /* flames */
  const geo = flameGeometry(), small = flameGeometry(44, 6), uHot = { value: 0 }, cols = HOT.map((c, i) => [new THREE.Color(c), new THREE.Color(BLUE[i]), new THREE.Color()]);
  const skin = (a, b) => {                              // colour runs from base b to tip a, glowing, brighter where it faces you
    const m = new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.3, specularIntensity: 0.4, toneMapped: false });
    m.onBeforeCompile = s => {
      s.uniforms.uA = { value: cols[a][2] }; s.uniforms.uB = { value: cols[b][2] };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = position.y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH; uniform vec3 uA, uB;')
        .replace('#include <color_fragment>', 'vec3 fl = mix(uB, uA, smoothstep(-0.95, 0.75, vH)); diffuseColor.rgb = fl * 0.42;')
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += fl * (0.46 + 0.2 * abs(normal.z));');
    };
    return m;
  };
  const mats = [skin(0, 1), skin(2, 2), skin(3, 3)], glow = glowMap();
  const spriteMat = o => new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, transparent: true, color: '#ff6a12', opacity: o });
  function flame(g, layers) {
    const f = new THREE.Group();
    [[1, 0], [0.7, 0.2], [0.42, 0.37]].slice(0, layers).forEach(([s, z], i) => { const m = new THREE.Mesh(g, mats[layers === 2 && i ? 2 : i]); const k = layers === 2 && i ? 0.55 : s; m.scale.set(k * (i % 2 ? -1 : 1), k, k); m.position.set(0, -(1 - k) * 0.9, layers === 2 && i ? 0.28 : z); f.add(m); });
    const h = new THREE.Sprite(spriteMat(0.55)); h.scale.setScalar(5); h.position.set(0, 0, -0.8); f.add(h); f.userData.halo = h; scene.add(f); return f;
  }
  const big = flame(geo, 3), spark = flame(small, 2);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: '#ff5a0a', toneMapped: false })); pool.rotation.x = -Math.PI / 2; scene.add(pool);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 10, 90), new THREE.MeshBasicMaterial({ color: '#9fe8ff', transparent: true, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(ring);

  /* the week */
  const discGeo = new THREE.CylinderGeometry(0.26, 0.29, 0.16, 48), faceGeo = new THREE.PlaneGeometry(0.34, 0.34);
  const days = [...'MTWTFSS'].map((ch, i) => {
    const g = new THREE.Group(), mat = new THREE.MeshPhysicalMaterial({ color: '#4a2c1c', roughness: 0.45, clearcoat: 0.3, emissive: '#ff7a00', emissiveIntensity: 0, toneMapped: false });
    const d = new THREE.Mesh(discGeo, mat); d.position.y = 0.08; g.add(d);
    const l = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: label(ch), transparent: true, depthWrite: false, toneMapped: false, color: '#c98f68' })); g.add(l); l.rotation.x = -0.5; l.position.set(0, -0.2, 0.3);
    scene.add(g); const f = flame(small, 2); f.userData.halo.scale.setScalar(3.2); return { g, mat, l, f, on: false, k: 0, v: 0, ph: i * 0.9 };
  });

  /* the count, in solid digits */
  const font = new FontLoader().parse(digits), numMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.3, clearcoat: 0.5, emissive: '#ffffff', emissiveIntensity: 0.35, toneMapped: false }), sideMat = new THREE.MeshPhysicalMaterial({ color: '#a83200', roughness: 0.5, toneMapped: false });
  const glyphs = [...'0123456789'].map(c => { const g = new TextGeometry(c, { font, size: 0.8, depth: 0.16, curveSegments: 10, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.05, bevelSegments: 4 }); g.computeBoundingBox(); const b = g.boundingBox; g.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, 0); g.userData.w = b.max.x - b.min.x; return g; });
  const num = new THREE.Group(), pair = [0, 1].map(() => { const m = new THREE.Mesh(glyphs[0], [numMat, sideMat]); num.add(m); return m; }); scene.add(num);
  const show = n => { const s = String(n), w = [...s].map(c => glyphs[c].userData.w), W = w.reduce((a, b) => a + b, 0) + 0.06 * (s.length - 1); let x = -W / 2; pair.forEach((m, i) => { m.visible = i < s.length; if (i < s.length) { m.geometry = glyphs[s[i]]; m.position.x = x + w[i] / 2; x += w[i] + 0.06; } }); num.userData.s = Math.min(1, 1 / W); };

  /* embers */
  const N = 60, embers = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.035, 1), new THREE.MeshBasicMaterial({ toneMapped: false, color: '#ffffff' }), N); embers.frustumCulled = false; scene.add(embers);
  const seeds = Array.from({ length: N }, (_, i) => [1, 2, 3, 4].map(n => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5; return v - Math.floor(v); })), o = new THREE.Object3D(), eCol = [new THREE.Color(), new THREE.Color()];

  let L = WIDE, clock = 0, day = 0, mode = 'wait', t = 0, seen = false, size = 0, sizeV = 0, hot = 0, hotTo = 0, flip = 1, ringK = 1, burst = 0, queued = 0, wipe = 0, tossed = null, fresh = true;
  const a = new THREE.Vector3(), b = new THREE.Vector3();
  const slot = (i, out) => out.set(L.row + (i - 3) * L.gap, 0.1, 1.75 + 0.1 * Math.abs(i - 3) ** 1.3 * -0.6);
  const goal = () => day === 0 ? 0.28 : day > 7 ? 0.88 + 0.12 * ((day - 1) % 7) / 6 : 0.5 + 0.5 * (day - 1) / 6;
  function land(i) {
    const d = days[i]; d.on = true; d.v = 7; day++; show(day); flip = 0; sizeV += 2.6; burst = 1; fresh = day % 7 !== 0; onHot?.(!fresh); mascot.poke();
    const seven = day % 7 === 0; hotTo = seven ? 1 : 0;
    if (seven) { ringK = 0; days.forEach(e => { e.v += 5; }); }
    mascot.set(seven ? 'celebrating' : ['happy', 'wave', 'excited', 'laughing', 'love', 'excited'][i]);
  }
  function add() { if (mode === 'wait' && day >= 0) t = 9; else queued = Math.min(2, queued + 1); }

  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 80);
  function resize() {
    const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; L = camera.aspect < 1 ? TALL : WIDE;
    const f = 2 * Math.tan(12 * Math.PI / 180), d = Math.max(L.h / f, L.w / (f * camera.aspect)), mid = d * f / 2 - 0.85 - Math.max(0, d * f - L.h) * 0.3 - L.lift;
    camera.position.set(0, mid + 1.1, d); camera.lookAt(0, mid, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }

  function step(dt) {
    clock += dt; t += dt;
    if (mode === 'wait') {
      if (seen && t > (!fresh ? PARTY : day ? GAP : 0.9)) {
        if (!fresh) { mode = 'wipe'; t = 0; wipe = 0; hotTo = 0; fresh = true; onHot?.(false); mascot.set('happy'); if (day >= MAX_DAYS) { day = 0; } }
        else { mode = 'toss'; t = 0; tossed = day % 7; mascot.set('toss'); }
      }
    } else if (mode === 'wipe') {                       // a new week: the row goes out, the fire and the count stay
      while (wipe < 7 && t > wipe * 0.07) { days[wipe].on = false; wipe++; }
      if (!day) show(0);
      if (t > 0.9) { mode = 'wait'; t = 0; }
    } else if (mode === 'toss' && t >= TOSS + 0.22) { land(tossed); mode = 'wait'; t = 0; if (queued) { queued--; t = GAP - 0.15; } }

    burn(geo, clock, 1 + 0.35 * hot); burn(small, clock * 1.15, 1.1);
    hot += (hotTo - hot) * (1 - Math.exp(-9 * dt)); cols.forEach(([x, y, z]) => z.lerpColors(x, y, hot));
    sizeV += (goal() + 0.12 * hot - size) * 120 * dt; sizeV *= Math.exp(-9 * dt); size = clamp(size + sizeV * dt, 0.05, 1.5); burst *= Math.exp(-2.6 * dt);
    const flick = 1 + 0.06 * Math.sin(clock * 13) + 0.04 * Math.sin(clock * 21.7), F = size * L.fire[1], stretch = 1 + clamp(sizeV * 0.06, -0.15, 0.22);
    big.scale.set(F / Math.sqrt(stretch), F * stretch, F); big.position.set(L.fire[0], 0.3 + F * stretch, 0); big.rotation.y = 0.22 * Math.sin(clock * 0.8);
    big.userData.halo.material.opacity = (0.5 + 0.3 * burst) * flick; big.userData.halo.material.color.copy(cols[0][2]);
    fireLight.position.set(L.fire[0] - 0.3, F * 1.2, 1.2); fireLight.intensity = (9 + 14 * size + 16 * burst) * flick; fireLight.color.copy(cols[2][2]); rim.color.copy(cols[2][2]);
    pool.position.set(L.fire[0] - 0.5, 0.01, 0.6); pool.scale.set(7 * (0.5 + size * 0.6), 4.2 * (0.5 + size * 0.6), 1); pool.material.opacity = 0.34 * flick; pool.material.color.copy(cols[0][2]);

    flip = Math.min(1, flip + dt / 0.6); const nk = outBack(flip), ns = F * 0.92 * num.userData.s * (day ? 1 : 0.001);
    num.visible = day > 0; num.position.set(big.position.x, big.position.y - F * 0.28, F * 0.66 + 0.1); num.scale.setScalar(Math.max(0.001, ns * (1 + 0.5 * Math.sin(Math.PI * flip) * 0.6))); num.rotation.set(0, (1 - nk) * Math.PI * 2 + 0.12 * Math.sin(clock * 0.8), 0);
    sideMat.color.set('#a83200').lerp(a1.set('#0a3fbf'), hot);
    ringK = Math.min(1, ringK + dt / 0.9); ring.visible = ringK < 1; ring.position.copy(big.position); ring.scale.setScalar(0.4 + 4.2 * (1 - (1 - ringK) ** 3)); ring.material.opacity = (1 - ringK) * 0.9; ring.lookAt(camera.position);

    days.forEach((d, i) => {
      slot(i, a); d.g.position.copy(a); d.g.position.y = 0.02;
      d.v += ((d.on ? 1 : 0) - d.k) * 150 * dt; d.v *= Math.exp(-9 * dt); d.k = clamp(d.k + d.v * dt, 0, 1.7);
      const s = 0.27 * d.k * (1 + 0.15 * hot); d.f.visible = d.k > 0.02; d.f.scale.set(i % 2 ? -s : s, s * (1 + 0.06 * Math.sin(clock * 9 + d.ph)), s); d.f.position.set(a.x, 0.16 + s, a.z); d.f.rotation.y = 0.35 * Math.sin(clock * 1.7 + d.ph);
      d.f.userData.halo.material.opacity = 0.4 * Math.min(1, d.k) * flick; d.f.userData.halo.material.color.copy(cols[0][2]);
      d.mat.emissiveIntensity = Math.min(1, d.k) * 0.75; d.mat.emissive.copy(cols[2][2]); d.l.material.color.set('#c98f68').lerp(a1.set('#ffffff'), Math.min(1, d.k)); d.l.position.set(0, -0.2, 0.3);
    });
    /* the toss */
    const q = mode === 'toss' ? clamp((t - 0.22) / TOSS, 0, 1) : -1; spark.visible = mode === 'toss' && t > 0.05;
    if (spark.visible) {
      a.set(L.me[0] + 1.0 * L.me[1], 1.35 * L.me[1], 0.6); slot(tossed, b); b.y = 0.35; const s = 0.2 * Math.min(1, t / 0.2);
      spark.position.lerpVectors(a, b, Math.max(0, q)); spark.position.y += 1.6 * 4 * Math.max(0, q) * (1 - Math.max(0, q)); spark.scale.setScalar(s); spark.rotation.z = -clock * 7; spark.userData.halo.material.opacity = 0.7;
    }
    eCol[0].copy(cols[3][2]); eCol[1].copy(cols[0][2]);
    seeds.forEach(([x, y, z, w], i) => {
      const p = (clock * (0.22 + 0.3 * y) + w) % 1, rad = F * (0.3 + 0.6 * x), an = z * 6.283; const on = i < 16 + 30 * size + 14 * burst ? 1 : 0;
      o.position.set(L.fire[0] + Math.cos(an) * rad * (1 - 0.3 * p) + 0.16 * Math.sin(clock * 2 + i), 0.5 * F + p * (2.6 * F + 1.4), Math.sin(an) * rad * 0.6); o.scale.setScalar(Math.max(0.001, on * Math.sin(Math.PI * p) * (0.5 + y) * (1 + burst))); o.updateMatrix(); embers.setMatrixAt(i, o.matrix);
      embers.setColorAt(i, a1.lerpColors(eCol[0], eCol[1], p));
    });
    embers.instanceMatrix.needsUpdate = true; if (embers.instanceColor) embers.instanceColor.needsUpdate = true;

    me.position.set(L.me[0], 0, 0); me.scale.setScalar(L.me[1]); turn.rotation.y = 0.22;
    if (mode === 'toss' && q > 0) mascot.lookAt(clamp((spark.position.x - L.me[0]) / 2.5, -1, 1), 0.6); else mascot.lookAt(0.7, !fresh ? -0.2 : 0.1);
    mascot.update(dt, camera); scene.updateMatrixWorld(true);
  }
  const a1 = new THREE.Color();

  canvas.addEventListener('click', add);
  let last = 0, running = false, raf = 0, near = false;
  const frame = now => { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame); };
  const gate = () => { const g = near && !document.hidden && !still; if (g === running) return; running = g; cancelAnimationFrame(raf); if (g) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => { resize(); if (still) step(0.001); renderer.render(scene, camera); });
  const io = new IntersectionObserver(es => { const r = es[es.length - 1].intersectionRatio; near = r > 0.002; if (r > 0.45) seen = true; gate(); }, { threshold: [0, 0.002, 0.01, 0.5] });
  resize(); show(0); mascot.set('happy', true); mascot.still();
  size = goal();
  if (still) { seen = true; for (let i = 0; i < 400 && !(day === 5 && mode === 'wait' && t > 0.6); i++) step(0.04); } else step(0);
  renderer.render(scene, camera);
  renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate);

  return {
    add, get state() { return { day, mode, hot }; },
    destroy() {
      near = false; gate(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate); canvas.removeEventListener('click', add);
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); renderer.dispose();
    },
  };
}
