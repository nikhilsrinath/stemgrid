// The last screen: Max at the centre of an atom. He stands on a floating plate while the six parts circle him on three
// tilted orbits like electrons, each trailing a little comet tail. His eyes follow the pointer and now and then he
// waves. cheer(true) (the page's button is being reached for) spins the orbits up, powers every part and gets Max
// cheering; a tap on the scene makes him jump. Transparent canvas.
//   const m = orbit(canvas, { theme, still });  m.cheer(on); m.destroy();
import * as THREE from 'three';
import { createMascot } from './mascot.js';
import { createParts } from './parts.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const outBack = k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
const HUES = { led: '#ff6374', motor: '#4d9dff', buzzer: '#a06cff', battery: '#ffc93c', resistor: '#ff9a5c', chip: '#2fc584' };

const ME = 0.92, MID = 1.0;                              // Max's size; how far above his feet the atom is centred (his middle)
const RINGS = [{ r: 2.0, z: 0, tilt: 0.34, speed: 0.55 }, { r: 2.1, z: Math.PI / 3, tilt: 0.3, speed: -0.45 }, { r: 2.2, z: -Math.PI / 3, tilt: 0.38, speed: 0.38 }];   // flat ellipses crossing like an atom's
const WIDE = { h: 7.6, at: 0.33 }, TALL = { w: 5.8, at: 0.3 };   // view height (or width) in world units; where the atom sits (from the bottom)
const TAIL = 14;

export function orbit(canvas, { theme = 'orange', still = false } = {}) {
  const T = THEMES[theme], renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.5;
  const key = new THREE.DirectionalLight('#ffffff', 2.2), rim = new THREE.DirectionalLight('#ffb050', 2.2), fill = new THREE.PointLight('#ff8a1c', 6, 9, 1.6);
  key.position.set(-3, 6, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 20 }); rim.position.set(4, 3, -5); fill.position.set(0, -0.6, 1.6);
  scene.add(new THREE.HemisphereLight('#ffe2c4', '#3a1606', 0.9), key, rim, fill);

  const atom = new THREE.Group(); scene.add(atom);                 // everything, centred on Max's middle

  /* a soft orange glow behind Max */
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, '#ff9a2ecc'); g.addColorStop(0.4, '#ff6a0044'); g.addColorStop(1, '#ff6a0000'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })); glow.position.z = -2.6; atom.add(glow);

  /* the plate he stands on: a hex of StemGrid plate with its hole grid, and a glowing rim */
  const hexShape = r => { const s = new THREE.Shape(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, p = [Math.cos(a) * r, Math.sin(a) * r]; i ? s.lineTo(...p) : s.moveTo(...p); } s.closePath(); return s; };
  const plateGeo = new THREE.ExtrudeGeometry(hexShape(1.05), { depth: 0.16, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 4 }); plateGeo.translate(0, 0, -0.08); plateGeo.rotateX(-Math.PI / 2);
  const holeTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#ff8a14'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#c45a00'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.beginPath(); x.arc(16 + i * 32, 16 + j * 32, 7, 0, 7); x.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.9, 0.9); return t; })();
  const plateMat = new THREE.MeshPhysicalMaterial({ map: holeTex, roughness: 0.45, clearcoat: 0.3, color: '#ffffff' });
  const plate = new THREE.Mesh(plateGeo, plateMat); plate.castShadow = plate.receiveShadow = true;
  const plateRim = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.03, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffb35c', transparent: true, opacity: 0.8, toneMapped: false })); plateRim.rotation.x = Math.PI / 2; plateRim.rotation.z = Math.PI / 6 - Math.PI / 6;
  const base = new THREE.Group(); base.add(plate, plateRim); base.position.y = -MID * ME - 0.13; atom.add(base);

  /* Max */
  const mascot = createMascot(); mascot.theme(theme, true); mascot.set('happy', true); mascot.still();
  const rider = new THREE.Group(); rider.add(mascot.object); rider.scale.setScalar(ME); rider.position.y = -MID * ME;
  mascot.object.traverse(o => { if (o.isMesh) o.castShadow = true; }); atom.add(rider);

  /* three orbits, two parts on each, each part with a comet tail */
  const rings = RINGS.map(R => {
    const outer = new THREE.Group(), inner = new THREE.Group(); outer.rotation.z = R.z; inner.rotation.x = R.tilt; outer.add(inner); atom.add(outer);
    const line = new THREE.Mesh(new THREE.TorusGeometry(R.r, 0.011, 6, 160), new THREE.MeshBasicMaterial({ color: '#ffc27a', transparent: true, opacity: 0.32, toneMapped: false, depthWrite: false }));
    line.rotation.x = Math.PI / 2; inner.add(line);
    return { ...R, outer, inner, line, a: Math.random() * 6.283 };
  });
  const parts = createParts();
  const riders = parts.map((p, i) => {
    p.g.traverse(o => { if (o.isMesh && !o.userData.nohit) o.castShadow = true; }); atom.add(p.g);
    return { p, ring: rings[i % 3], off: Math.floor(i / 3) * Math.PI + i * 0.4, hue: new THREE.Color(HUES[p.name]), ph: Math.random() * 6 };
  });
  const tails = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, opacity: 0.9, depthWrite: false }), riders.length * TAIL);
  tails.frustumCulled = false; riders.forEach((r, i) => { for (let j = 0; j < TAIL; j++) tails.setColorAt(i * TAIL + j, r.hue.clone().lerp(new THREE.Color('#ffffff'), 0.35)); }); atom.add(tails);

  /* sparks for a tap, and motes drifting up */
  const SP = 90, sparks = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.045, 0), new THREE.MeshBasicMaterial({ toneMapped: false }), SP);
  sparks.frustumCulled = false; const white = new THREE.Color('#ffffff'); for (let i = 0; i < SP; i++) sparks.setColorAt(i, white); atom.add(sparks);
  const pool = Array.from({ length: SP }, () => ({ life: 0, max: 1, p: new THREE.Vector3(), v: new THREE.Vector3(), s: 1, r: 0, g: 0 })); let spi = 0;
  const spark = (p, v, max, s, g, c) => { spi = (spi + 1) % SP; const q = pool[spi]; q.p.copy(p); q.v.copy(v); q.max = q.life = max; q.s = s; q.g = g; q.r = Math.random() * 6; sparks.setColorAt(spi, c); };
  const tmpC = new THREE.Color(), tmpV = new THREE.Vector3(), tmpP = new THREE.Vector3();
  const burst = (at, n) => { for (let i = 0; i < n; i++) { const u = Math.random() * 6.283, w = Math.random() * 2 - 1, h = Math.sqrt(1 - w * w), k = 1.6 + Math.random() * 2; spark(at, tmpV.set(Math.cos(u) * h * k, Math.abs(w) * k + 1, Math.sin(u) * h * k * 0.6), 0.8 + Math.random() * 0.5, 0.8 + Math.random() * 0.8, 4, tmpC.copy(riders[i % 6].hue).lerp(white, 0.3)); } };

  /* camera */
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 80);
  function resize() {
    const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H;
    const f = 2 * Math.tan(12 * Math.PI / 180), L = camera.aspect < 1 ? TALL : WIDE, vh = L.h ?? L.w / camera.aspect, d = vh / f;
    const look = (0.5 - L.at) * vh;                                  // put the atom's centre L.at of the way up the screen
    camera.position.set(0, look + 1.2, d); camera.lookAt(0, look, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }

  /* pointer: Max looks where it is */
  let gx = 0, gy = 0;
  const onMove = e => { const r = canvas.getBoundingClientRect(); if (!r.width) return; gx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1); gy = clamp(-(e.clientY - (r.top + r.height * 0.62)) / (r.height / 2), -1, 1); };
  addEventListener('pointermove', onMove, { passive: true });

  let clock = 0, seen = false, rose = 0, near = false, hype = 0, cheering = false, spin = 1, waveIn = 3.5, moodT = 0, landed = false, jump = 9;
  const o = new THREE.Object3D();

  function step(dt) {
    clock += dt; if (seen) rose = Math.min(1, rose + dt / 1.6);
    hype += ((cheering ? 1 : 0) - hype) * (1 - Math.exp(-4 * dt)); spin = lerp(1, 3.2, hype);

    /* Max drops onto his plate, then idles: looks at the pointer, waves now and then */
    const drop = still ? 1 : clamp(rose * 1.7 - 0.25, 0, 1), fall = (1 - drop) ** 2 * 5;
    if (!landed && drop >= 1) { landed = true; mascot.poke(); waveIn = 0.4; }
    jump += dt; const hop = jump < 0.6 ? Math.sin(Math.PI * jump / 0.6) * 0.45 : 0;
    rider.position.y = -MID * ME + fall + hop + 0.04 * Math.sin(clock * 1.8);
    rider.rotation.y = 0.25 * gx + 0.06 * Math.sin(clock * 0.7);
    base.position.y = -MID * ME - 0.13 + 0.04 * Math.sin(clock * 1.8);
    base.rotation.y = clock * 0.15; base.scale.setScalar(Math.max(0.001, still ? 1 : outBack(clamp(rose * 2, 0, 1))));
    if (!cheering && landed) {
      waveIn -= dt; moodT -= dt;
      if (waveIn <= 0) { mascot.set('wave'); moodT = 2.2; waveIn = 7 + Math.random() * 3; }
      if (moodT < 0 && mascot.emotion !== 'happy') mascot.set('happy');
    }
    mascot.lookAt(cheering ? 0 : gx * 0.9, cheering ? 0.2 : gy * 0.7); mascot.update(dt, camera);
    rider.visible = drop > 0 || still;

    /* orbits and parts */
    rings.forEach((R, i) => {
      R.a += R.speed * spin * dt;
      const k = still ? 1 : outBack(clamp(rose * 1.8 - 0.3 - i * 0.12, 0, 1));
      R.outer.scale.setScalar(Math.max(0.001, k)); R.outer.rotation.z = R.z + 0.08 * Math.sin(clock * 0.3 + i);
      R.line.material.opacity = (0.28 + 0.45 * hype) * clamp(k, 0, 1);
    });
    atom.updateMatrixWorld(true);
    riders.forEach((r, i) => {
      const R = r.ring, a = R.a + r.off, p = r.p;
      R.inner.localToWorld(tmpP.set(Math.cos(a) * R.r, 0, Math.sin(a) * R.r)); atom.worldToLocal(tmpP);
      const front = clamp((tmpP.z + 1) / 2, 0, 1), show = still ? 1 : clamp(rose * 1.8 - 0.4 - i * 0.06, 0, 1);
      p.g.position.copy(tmpP); p.g.scale.setScalar(Math.max(0.001, 0.5 * outBack(show) * (1 + p.poke)));
      p.g.rotation.set(0.1 * Math.sin(clock * 1.3 + r.ph), -0.3 * Math.sin(a) + 0.2 * Math.sin(clock * 0.8 + r.ph), p.tilt * 0.6);
      p.power += ((hype > 0.3 ? 1 : 0.15 + 0.5 * front * front) - p.power) * (1 - Math.exp(-5 * dt));
      p.pokeV += -p.poke * 160 * dt; p.pokeV *= Math.exp(-7 * dt); p.poke = clamp(p.poke + p.pokeV * dt, -0.25, 0.3); p.tick(clock, p.power);
      for (let j = 0; j < TAIL; j++) {
        const b = a - Math.sign(R.speed) * (j + 1) * 0.07;
        R.inner.localToWorld(tmpV.set(Math.cos(b) * R.r, 0, Math.sin(b) * R.r)); atom.worldToLocal(tmpV);
        o.position.copy(tmpV); o.scale.setScalar(Math.max(0.001, (1 - j / TAIL) * (0.8 + 0.8 * hype) * show)); o.updateMatrix(); tails.setMatrixAt(i * TAIL + j, o.matrix);
      }
    });
    tails.instanceMatrix.needsUpdate = true;
    glow.material.opacity = (0.75 + 0.25 * hype + 0.05 * Math.sin(clock * 2)) * (still ? 1 : rose); glow.scale.setScalar(1 + 0.15 * hype);
    plateRim.material.opacity = 0.5 + 0.5 * hype;
    fill.intensity = 5 + 6 * hype;

    /* motes and sparks */
    if (!still && seen && Math.random() < dt * (6 + 14 * hype)) { const u = Math.random() * 6.283, rr = 1 + Math.random() * 2.4; spark(tmpP.set(Math.cos(u) * rr, -1.6 + Math.random() * 0.6, Math.sin(u) * rr * 0.5 - 0.6), tmpV.set(0, 0.35 + Math.random() * 0.5, 0), 3 + Math.random() * 2, 0.5 + Math.random() * 0.5, -0.02, tmpC.set(Math.random() < 0.5 ? '#ffb35c' : '#fff1d6')); }
    pool.forEach((q, i) => {
      if (q.life <= 0) o.scale.setScalar(0);
      else { q.life -= dt; q.v.y -= q.g * dt; q.v.multiplyScalar(Math.exp(-1.4 * dt)); q.p.addScaledVector(q.v, dt); const k = clamp(q.life / q.max, 0, 1); o.position.copy(q.p); o.rotation.set(q.r + clock * 3, q.r + clock * 2, 0); o.scale.setScalar(Math.max(0.001, q.s * Math.min(1, k * 3, (1 - k) * 10 + 0.2))); }
      o.updateMatrix(); sparks.setMatrixAt(i, o.matrix);
    });
    sparks.instanceMatrix.needsUpdate = true; sparks.instanceColor.needsUpdate = true;
  }

  const click = () => { jump = 0; mascot.poke(); mascot.set('excited'); moodT = 1.4; burst(tmpP.set(0, 0.3, 0.5), 22); riders.forEach(r => { r.p.pokeV += 3; }); };
  canvas.addEventListener('click', click);

  let last = 0, running = false, raf = 0;
  const frame = now => { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame); };
  const gate = () => { const g = near && !document.hidden && !still; if (g === running) return; running = g; cancelAnimationFrame(raf); if (g) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => { resize(); step(0); renderer.render(scene, camera); });
  const io = new IntersectionObserver(es => { const r = es[es.length - 1].intersectionRatio; near = r > 0.002; if (r > 0.4) seen = true; gate(); }, { threshold: [0, 0.002, 0.01, 0.45] });
  resize(); if (still) { seen = true; rose = 1; landed = true; } step(0);
  renderer.render(scene, camera); renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate);

  return {
    cheer(on) {
      if (on === cheering) return; cheering = on;
      if (on) { mascot.set('win'); jump = 0; mascot.poke(); riders.forEach(r => { r.p.pokeV += 4; }); } else { mascot.set('happy'); moodT = 0; }
      if (still) { hype = on ? 1 : 0; step(0); renderer.render(scene, camera); }
    },
    destroy() {
      near = false; gate(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate);
      canvas.removeEventListener('click', click); removeEventListener('pointermove', onMove);
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose?.(); m?.dispose?.(); } }); renderer.dispose();
    },
  };
}
