// Max flies into a universe: the start of every lesson on /learn. On one canvas over the whole window, about 4 s:
//   lift   (0 to 0.75 s): the page gives way to deep space at once (the show is a scene of its own). Max, standing exactly where the page's Max stands, crouches,
//                         his rocket boots light, and he turns away and lifts off.
//   warp   (0.75 to 3 s): he rockets into the screen, rainbow trail behind him, towards the universe's planet growing
//                         out of the dark, while the stars stretch into warp streaks rushing past.
//   arrive (3 to 3.9 s):  he dives into the planet in a burst of sparks, its rings flare, the camera plunges after
//                         him, and the window floods with the planet's light and settles into the lesson's colour.
//   const w = warp(canvas, { onEvent });
//   w.play(where, { color, color2, dark, end, day }, { swap, done });
//     where: () => DOMRect of the page Max's spot; colours: the planet's; end: the colour the window ends on;
//     day: a day universe, so the flight is through a bright blue sky and its clouds (sky-day.js), not night space
//     swap: hide the page's Max now (this one is drawn in his place); done: the window is all `end`: open the lesson
//   w.skip(); w.destroy();
// onEvent(name) is for sounds: ignite, launch, whoosh, pass, twinkle.
import * as THREE from 'three';
import { figure } from './buddy.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import { flameGeometry, burn } from './streak-stage.js';
import { frameGuide } from './guide-stage.js';
import { rainbowTrail, burstPool, sparkleShape } from './party-stage.js';
import { daySky, clouds } from './sky-day.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const VIEW = 10;                 // world units from the top of the window to the bottom, on the plane z = 0
const MID = 1.15;                // Max's middle, in his own units above his feet
const UP = V(0, 1, 0);
const LIFT = 0.75, WARP = 3.0, FLARE = 3.28, END = 3.9;
const PZ = -300, PY = 0.9, PR = 9;  // the planet: how far into the screen, how high, how big
const CHASE = 4.6;               // how far behind Max the camera rides once it follows him
const SPACE = [8, 7, 26];        // the page's deep space
const plastic = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.4, specularIntensity: 0.5, toneMapped: false, ...o });

/* the planet's skin: soft bands in its colours, like a gas giant */
export function paintPlanet(cv, c, c2, dk) {
  const x = cv.getContext('2d'), W = cv.width, H = cv.height;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, dk); g.addColorStop(0.22, c2); g.addColorStop(0.5, c); g.addColorStop(0.78, c2); g.addColorStop(1, dk);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 16; i++) {
    const y = rnd(i * 3.7) * H, h = 4 + rnd(i * 5.1) * 18;
    x.globalAlpha = 0.12 + rnd(i * 7.3) * 0.18; x.fillStyle = i % 3 ? '#ffffff' : dk;
    x.beginPath(); x.moveTo(0, y);
    for (let px = 0; px <= W; px += 16) x.lineTo(px, y + Math.sin(px / W * Math.PI * 4 + i) * h * 0.35);
    x.lineTo(W, y + h); x.lineTo(0, y + h); x.closePath(); x.fill();
  }
  x.globalAlpha = 1;
}
export function glowMap() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
const rgb = hex => { const c = new THREE.Color(hex); return [Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255)]; };

export function warp(canvas, { onEvent, character } = {}) {
  const T = THEMES.orange, renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  // the same light as the guide's scene, so the two Maxes look the same at the hand-over
  scene.environment = renderer.env; scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.1);
  key.position.set(-1.6, 7, 4.4); rim.position.set(3, 4, -4); scene.add(new THREE.HemisphereLight('#ffffff', '#ffd2a8', 0.85), key, rim);

  /* Max: craft (his middle) > spin (rolls about his own length) > squash (from his feet) */
  const mascot = figure(character); mascot.theme('orange', true);
  const craft = new THREE.Group(), spin = new THREE.Group(), squash = new THREE.Group();
  craft.add(spin); spin.add(squash); squash.position.y = -MID; squash.add(mascot.object); scene.add(craft); craft.visible = false;
  const fire = flameGeometry(40, 6), fm = ['#ff4a10', '#ff9d00', '#ffe26a'].map(c => plastic(new THREE.Color(c).multiplyScalar(0.45), { emissive: c, emissiveIntensity: 0.65, clearcoat: 0 }));
  const jets = [-0.24, 0.24].map(x => {
    const j = new THREE.Group(); j.position.set(x, 0.02, 0.04);
    [1, 0.66, 0.38].forEach((s, i) => { const m = new THREE.Mesh(fire, fm[i]); m.scale.setScalar(s); m.position.set(0, (1 - s) * 0.9, 0.01 * i); m.rotation.z = Math.PI; j.add(m); });
    squash.add(j); return j;
  });
  const trail = rainbowTrail(); scene.add(trail.mesh);
  const sparks = burstPool(new THREE.ShapeGeometry(sparkleShape(1, 0.26)), new THREE.MeshBasicMaterial({ toneMapped: false, side: THREE.DoubleSide }), 220,
    { colors: ['#ffffff', '#ffd23a', '#ff9d00', '#ffffff', '#ffe68f'], drag: 1.6, face: true });
  scene.add(sparks.mesh);

  /* the universe's planet: banded sphere, a glow behind it and four rings (one per lesson, like the page's) */
  const skin = document.createElement('canvas'); skin.width = 512; skin.height = 256; paintPlanet(skin, '#f7c948', '#ff9f1c', '#c9921a');
  const skinTex = new THREE.CanvasTexture(skin); skinTex.colorSpace = THREE.SRGBColorSpace;
  const planet = new THREE.Group(); planet.position.set(0, PY, PZ); scene.add(planet);
  const ballMat = new THREE.MeshStandardMaterial({ map: skinTex, roughness: 0.75, emissive: '#f7c948', emissiveIntensity: 0.16, transparent: true });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(PR, 64, 40), ballMat); ball.rotation.z = 0.32; planet.add(ball);
  const glowMat = new THREE.SpriteMaterial({ map: glowMap(), color: '#f7c948', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false });
  const glow = new THREE.Sprite(glowMat); glow.scale.setScalar(PR * 4.4); glow.renderOrder = -1; planet.add(glow);
  const rings = new THREE.Group(); rings.rotation.set(1.22, 0, -0.3); planet.add(rings);
  const ringMats = [0, 1, 2, 3].map(i => {
    const m = new THREE.MeshBasicMaterial({ color: '#f7c948', transparent: true, opacity: 0.5, toneMapped: false, depthWrite: false });
    rings.add(new THREE.Mesh(new THREE.TorusGeometry(PR * (1.42 + i * 0.16), 0.06, 8, 180), m)); return m;
  });

  /* warp streaks: thin rods that rush towards the camera and stretch with the speed */
  const NS = 380;
  const streakMat = new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, opacity: 0, depthWrite: false });
  const streaks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.06, 1), streakMat, NS); streaks.frustumCulled = false; scene.add(streaks);
  const rods = Array.from({ length: NS }, (_, i) => {
    const a = rnd(i * 1.3) * Math.PI * 2, r = 3 + rnd(i * 2.9) ** 0.7 * 22;
    return { x: Math.cos(a) * r, y: PY + Math.sin(a) * r * 0.7, z: lerp(-330, 18, rnd(i * 4.1)) };
  });
  const rodColor = new THREE.Color();
  /* far stars, still, for depth */
  const starPos = new Float32Array(900 * 3);
  for (let i = 0; i < 900; i++) starPos.set([(rnd(i * 1.1) - 0.5) * 1800, (rnd(i * 2.2) - 0.5) * 1100, -900 - rnd(i * 3.3) * 500], i * 3);
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: '#ffffff', size: 2, sizeAttenuation: false, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const starField = new THREE.Points(starGeo, starMat); starField.frustumCulled = false; scene.add(starField);
  /* in a day universe, clouds instead: a tunnel of them round the way to the planet, rushing past like the streaks */
  const sky2 = clouds(64, i => {
    const a = rnd(i * 5.3) * Math.PI * 2, r = 7 + rnd(i * 6.1) ** 0.8 * 30;
    return { x: Math.cos(a) * r * 1.25, y: PY + Math.sin(a) * r * 0.7 - 2, z0: lerp(-280, -24, rnd(i * 7.7)), size: 9 + rnd(i * 8.9) * 16,
      pos: V(0, 0, -400) };
  });
  scene.add(sky2.group);

  /* the flash: a sheet in front of the camera that fills the window */
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 2600), D = VIEW / 2 / Math.tan(15 * Math.PI / 180);
  const flashMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false });
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), flashMat); flash.position.z = -0.3; flash.renderOrder = 999; camera.add(flash); scene.add(camera);

  let W = 1, H = 1, k = 0.01;
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; k = VIEW / H;
    if (!run || run.t < LIFT) { camera.position.set(0, 0, D); camera.fov = 30; camera.lookAt(0, 0, 0); }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }
  const world = (px, py) => V((px - W / 2) * k, (H / 2 - py) * k, 0);

  /* where the page's Max stands (the same sums as the party stage): his feet, middle, size and the turn that makes
     this camera see him as the guide's camera does */
  const gcam = new THREE.PerspectiveCamera(22, 1, 0.1, 60); frameGuide(gcam);
  function spotOf(rect) {
    const at = (y) => { const v = V(0, y, 0).project(gcam); return [rect.left + (v.x + 1) / 2 * rect.width, rect.top + (1 - v.y) / 2 * rect.height]; };
    const [fx, fy] = at(0), [, hy] = at(MID * 2);
    const s = (fy - hy) / (MID * 2) * k, feet = world(fx, fy), mid = feet.clone().addScaledVector(UP, MID * s);
    const seen = V(0, MID, 0).sub(gcam.position).normalize(), now = mid.clone().sub(camera.position).normalize();
    return { feet, mid, s, align: new THREE.Quaternion().setFromUnitVectors(seen, now) };
  }
  // flying away: back to the camera, head leaning into the screen
  const qAway = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.8, Math.PI, 0, 'XYZ'));

  let run = null, clock = 0, thrust = 0, sq = 0, sqV = 0;
  const ev = name => onEvent?.(name);
  const once = (name, f) => { if (!run.fired.has(name)) { run.fired.add(name); f?.(); } };
  const vel = V(), prev = V(), emitAt = V(), tmpQ = new THREE.Quaternion(), flareC = new THREE.Color(), endC = new THREE.Color();
  const camAt = V(), look = V(), lastCam = V(), o = new THREE.Object3D();
  const GATE = V(0, PY + PR * 0.1, PZ + PR * 0.96);   // where he goes into the planet

  function sky(a) {
    if (run.day) { canvas.style.background = daySky(a, run.tone); return; }
    const [r, g, b] = run.tone;
    // a soft glow in the universe's colour over solid deep space: once it's in, the page underneath is gone
    canvas.style.background = `radial-gradient(90% 70% at 50% 42%, rgba(${r},${g},${b},${(0.2 * a).toFixed(3)}), rgba(${r},${g},${b},0) 72%), rgba(${SPACE},${a.toFixed(3)})`;
  }

  function step(dt) {
    const r = run; r.t += dt; const t = r.t, s = r.spot.s;
    if (t > 0.04) once('swap', () => r.cb.swap?.());
    const a = smooth(span(t, 0, 0.2)); sky(a);   // the page is gone within a fifth of a second

    /* the planet waits ahead, out of the dark; its rings flare as he dives in */
    ball.rotation.y += dt * 0.18;
    ballMat.opacity = a; glowMat.opacity = a * (r.day ? 0.28 : 0.75);   // a strong glow muddies a day sky
    const flare = smooth(span(t, WARP - 0.05, WARP + 0.2));
    ringMats.forEach(m => { m.opacity = a * lerp(0.45, 1, flare); });
    rings.scale.setScalar(1 + 0.14 * flare);

    /* Max */
    let kk = 0;
    if (t < LIFT) {
      // crouch, boots light, turn away and lift off
      const crouch = smooth(span(t, 0.02, 0.26));
      if (t < 0.3) { sq += (-0.18 * crouch - sq) * (1 - Math.exp(-18 * dt)); sqV = 0; }
      if (t > 0.1) once('ignite', () => { ev('ignite'); mascot.set('excited'); });
      if (t > 0.3) once('launch', () => { ev('launch'); sqV = 8; mascot.set('leap'); });
      const up = 1 - (1 - smooth(span(t, 0.3, LIFT))) ** 2;
      prev.copy(craft.position);
      craft.position.copy(r.spot.mid).addScaledVector(UP, 1.2 * s * up);
      if (t < 0.3) craft.position.x += (rnd(t * 300) - 0.5) * 0.04 * s * crouch;
      vel.subVectors(craft.position, prev).divideScalar(Math.max(dt, 1e-3)); if (vel.lengthSq() < 1e-6) vel.copy(UP);
      craft.quaternion.copy(r.spot.align).slerp(qAway, smooth(span(t, 0.3, LIFT)));
      thrust = lerp(thrust, t > 0.3 ? 1.1 : t > 0.1 ? 0.35 : 0, 1 - Math.exp(-12 * dt));
      r.L = craft.position.clone();
    } else if (t < WARP) {
      // into the screen, faster and faster, curving in to the planet
      once('whoosh', () => ev('whoosh'));
      kk = span(t, LIFT, WARP);
      const u = kk ** 1.7, c = smooth(kk);
      prev.copy(craft.position);
      craft.position.set(lerp(r.L.x, GATE.x, c) + Math.sin(kk * Math.PI * 2) * 0.35 * s * (1 - kk), lerp(r.L.y, GATE.y, c) + Math.sin(kk * Math.PI) * 0.5 * s, lerp(r.L.z, GATE.z, u));
      vel.subVectors(craft.position, prev).divideScalar(Math.max(dt, 1e-3));
      craft.quaternion.copy(qAway); spin.rotation.y = smooth(span(kk, 0.3, 0.55)) * Math.PI * 2;
      thrust = lerp(thrust, 1.25, 1 - Math.exp(-10 * dt));
      if (kk > 0.55) once('pass', () => ev('pass'));
    } else {
      kk = 1;
      once('arrive', () => {
        // he dives into the planet: a burst of sparks where he went in
        craft.visible = false; thrust = 0; ev('twinkle');
        for (let i = 0; i < 50; i++) { const an = rnd(i * 9.1) * Math.PI * 2, sp = 4 + rnd(i * 4.4) * 10; sparks.emit(GATE.clone(), V(Math.cos(an) * sp, Math.sin(an) * sp, rnd(i) * 2), { life: 0.45 + rnd(i) * 0.4, s: 0.06 + rnd(i * 2) * 0.12 }); }
      });
    }

    /* the camera: still for the hand-over, then it swings in behind Max and rides with him, and plunges after him */
    if (t >= LIFT) {
      const follow = smooth(span(kk, 0, 0.32)), dive = smooth(span(t, WARP, FLARE + 0.25));
      const chase = lerp(D - r.L.z, CHASE, follow);
      const mx = t < WARP ? craft.position.x : GATE.x, my = t < WARP ? craft.position.y : GATE.y, mz = t < WARP ? craft.position.z : GATE.z;
      camAt.set(lerp(0, mx, follow), lerp(0, my + 0.7 * s, follow), mz + chase);
      if (dive > 0) camAt.lerp(V(GATE.x, GATE.y, PZ + PR * 0.55), dive);
      look.set(lerp(0, GATE.x, follow), lerp(0, PY + 0.4, follow), lerp(0, PZ, follow));
      camera.position.copy(camAt); camera.lookAt(look);
      camera.fov = 30 + 12 * smooth(span(kk, 0.05, 0.45)) + 18 * dive;
      camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    }

    /* the flash: the planet's light fills the window, then quickly settles into the lesson's colour */
    const f = smooth(span(t, FLARE, FLARE + 0.18)), settle = smooth(span(t, END - 0.24, END - 0.06));
    flashMat.opacity = f; flashMat.color.copy(flareC).lerp(endC, settle);
    if (t >= END) once('done', () => { canvas.style.background = r.end; r.over = true; r.cb.done?.(); });

    /* the trail and sparkles come off his boots */
    if (craft.visible && thrust > 0.5) {
      const g = s;
      emitAt.set(0, -MID * 0.78, 0).applyQuaternion(tmpQ.copy(craft.quaternion)).multiplyScalar(g).add(craft.position);
      trail.thick(0.1 * g); trail.lay(emitAt, vel.lengthSq() > 1e-6 ? vel : UP, camera.position, clock, 0.16 * g);
      for (let i = 0; i < 2; i++) { const q = rnd(clock * 91 + i * 13); sparks.emit(emitAt.clone().add(V((q - 0.5) * 0.7 * g, (rnd(q * 7) - 0.5) * 0.7 * g, 0)), V((rnd(q * 3) - 0.5) * 2 * g, (rnd(q * 5) - 0.5) * 2 * g, 0), { life: 0.4 + q * 0.35, s: (0.06 + rnd(q * 11) * 0.08) * g }); }
    }

    /* warp streaks: the stars ahead stretch with how fast we're going, and the ones we pass go round again ahead */
    const sp = t >= LIFT ? lastCam.distanceTo(camera.position) / Math.max(dt, 1e-3) : 0; lastCam.copy(camera.position);
    const len = 0.3 + Math.min(sp, 260) * 0.05, drift = t >= LIFT * 0.6 ? 30 : 0;
    streakMat.opacity = a * Math.min(1, (sp + drift) / 60) * (1 - f);
    starMat.opacity = r.day ? 0 : a * 0.8 * (1 - f);
    sky2.mat.opacity = r.day ? a * (1 - f) : 0;
    const cz = camera.position.z;
    if (r.day) for (const c of sky2.puffs) { c.z += drift * dt; if (c.z > cz + 6) c.z -= 340; c.s.position.set(c.x, c.y, c.z); }
    for (let i = 0; i < NS; i++) {
      const rd = rods[i]; rd.z += drift * dt;
      if (rd.z > cz + 2) rd.z -= 340;
      o.position.set(rd.x, rd.y, rd.z); o.scale.set(1, 1, len); o.updateMatrix(); streaks.setMatrixAt(i, o.matrix);
    }
    streaks.instanceMatrix.needsUpdate = true;
  }

  function stepFx(dt) {
    sqV += -sq * 230 * dt; sqV *= Math.exp(-10 * dt); sq = clamp(sq + sqV * dt, -0.32, 0.32);
    squash.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5);
    burn(fire, clock * 1.8, 0.9);
    jets.forEach((j, i) => { const F = thrust * (0.95 + 0.12 * Math.sin(clock * 37 + i * 2) + 0.06 * Math.sin(clock * 71 + i)); j.visible = F > 0.02; j.scale.set(0.2 * Math.min(1, thrust * 2 + 0.3), 0.42 * F, 0.2 * Math.min(1, thrust * 2 + 0.3)); });
    mascot.lookAt(0, 0); mascot.update(dt, camera);
    trail.update(clock); sparks.update(dt, camera, clock);
    scene.updateMatrixWorld(true);
  }

  let last = 0, raf = 0, active = false;
  const frame = now => {
    const dt = clamp((now - last) / 1000, 0, 0.05); last = now;
    if (renderer.ready && run && !run.over) { clock += dt; step(dt); stepFx(dt); }
    renderer.render(scene, camera);
    if (run && !run.over) raf = requestAnimationFrame(frame); else active = false;
  };
  const ro = new ResizeObserver(() => { resize(); if (!active) renderer.render(scene, camera); });
  resize(); mascot.set('happy', true); mascot.still();
  // build every program now, long before the show; until it starts the canvas draws nothing (it lies over the page)
  const cast = [craft, planet, streaks, starField, sky2.group];
  cast.forEach(m => { m.visible = false; });
  renderer.softStart(scene, camera);
  ro.observe(canvas);

  const api = {
    play(where, { color = '#f7c948', color2 = '#ff9f1c', dark = '#c9921a', end = '#0f0d1c', day = false } = {}, cb = {}) {
      const rect = where?.();
      if (!rect) { cb.swap?.(); cb.done?.(); return; }
      cancelAnimationFrame(raf);
      run = { t: 0, cb, fired: new Set(), over: false, tone: rgb(color), end, day, L: null, spot: null };
      resize(); run.spot = spotOf(rect);
      paintPlanet(skin, color, color2, dark); skinTex.needsUpdate = true;
      ballMat.emissive.set(color); glowMat.color.set(color); ringMats.forEach(m => m.color.set(color));
      flareC.set(color).lerp(new THREE.Color('#ffffff'), 0.55); endC.set(end);
      // by day the streaks are white wind and sky blue (white alone vanishes on the pale sky low down)
      rods.forEach((rd, i) => { rodColor.set(i % 4 ? (day && i % 3 === 0 ? '#4aa3e3' : '#ffffff') : color); streaks.setColorAt(i, rodColor); });
      sky2.puffs.forEach(c => { c.z = c.z0; c.s.position.set(c.x, c.y, c.z); });
      streaks.instanceColor.needsUpdate = true;
      trail.clear(); sparks.clear(); thrust = 0; sq = 0; sqV = 0; spin.rotation.set(0, 0, 0); lastCam.set(0, 0, D);
      rods.forEach((rd, i) => { rd.z = lerp(-330, 18, rnd(i * 4.1)); });
      craft.position.copy(run.spot.mid); craft.quaternion.copy(run.spot.align); craft.scale.setScalar(run.spot.s);
      cast.forEach(m => { m.visible = true; });
      mascot.set('happy', true);
      active = true; last = performance.now(); raf = requestAnimationFrame(frame);
    },
    /** hurry: straight to the flash */
    skip() {
      const r = run; if (!r || r.over || r.t >= FLARE) return;
      once('swap', () => r.cb.swap?.()); r.fired.add('arrive'); craft.visible = false; trail.clear(); thrust = 0;
      if (r.t < LIFT) r.L = craft.position.clone();
      r.t = FLARE;
    },
    get busy() { return !!run && !run.over; },
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect(); run = null;
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); renderer.dispose();
    },
  };
  return api;
}
