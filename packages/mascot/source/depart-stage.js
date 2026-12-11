// Max leaves a finished universe: the show after a universe's ending project (the lesson player's Finale), on one
// canvas over the whole window, about 9.5 s. Story time runs at normal speed except in the jump's bullet time.
//   reveal  (0 to 1.6 s):  deep space; the camera drifts in from a wide orbit to the universe's planet, where Max stands
//                          on the north pole waving. Its four rings light one by one.
//   charge  (1.6 to 3 s):  two happy hops, then he crouches with battery eyes while sparks spiral off the rings into
//                          him; the camera pushes in to a low hero angle and starts to shake.
//   jump    (3 to 3.45 s): he springs off the planet. Shockwaves roll over the planet and out through its rings, and
//                          time slows right down while the camera orbits him in mid-air through a backflip.
//   blast   (3.45 to 6 s): rocket boots light and time snaps back; he blasts away in a corkscrew, then rocket-surfs
//                          up and away on his rainbow with his shades on, the planet falling away below.
//   goodbye (6 to 7.4 s):  the camera swings round in front of him: he turns back and waves, the planet small behind.
//   warp    (7.4 to 9.2 s): he turns to the next universe's planet, far off, and warps to it through streaking
//                          stars; the window floods with light.
//   const d = depart(canvas, { onEvent });
//   d.play({ color, color2, dark, next, day }, { done });   // the universe's colours; next: the next universe's colour;
//                                                          // day: a day universe, so it all happens in its bright blue
//                                                          // sky among the clouds (sky-day.js), not in night space
//   d.skip(); d.busy; d.destroy();
// done: the window is all light (the page fades the canvas out). onEvent(name) is for sounds: ring, hop, charge,
// launch, slow, ignite, whoosh, wave, warp, flash.
import * as THREE from 'three';
import { figure } from './buddy.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import { flameGeometry, burn } from './streak-stage.js';
import { rainbowTrail, burstPool, sparkleShape } from './party-stage.js';
import { daySky, clouds } from './sky-day.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const smoother = k => k * k * k * (k * (k * 6 - 15) + 10);
const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const PR = 6;                    // the planet's radius
const S = 0.62;                  // Max's size on it
const MID = 1.15;                // Max's middle, in his own units above his feet
const UP = V(0, 1, 0);
const POLE = V(0, PR, 0);
const RINGS = [0.45, 0.72, 0.99, 1.26];
const HOPS = [[1.7, 2.08, 0.75], [2.12, 2.55, 1.05]];
const CROUCH = 2.62, JUMP = 3.05, SLOW = [3.1, 3.44], BOOST = 3.46, SURF = 4.35, LOOK = 6.0, TURN = 7.15, WARP = 7.45, FLASH = 8.75, END = 9.2;
const D1 = V(0.42, 0.2, -1).normalize();          // where the next universe is
const SPACE = [8, 7, 26];
const plastic = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.4, specularIntensity: 0.5, toneMapped: false, ...o });
const rgb = hex => { const c = new THREE.Color(hex); return [Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255)]; };

/* the planet's skin: soft bands in its colours, like a gas giant */
function paintPlanet(cv, c, c2, dk) {
  const x = cv.getContext('2d'), W = cv.width, H = cv.height;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, dk); g.addColorStop(0.22, c2); g.addColorStop(0.5, c); g.addColorStop(0.78, c2); g.addColorStop(1, dk);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 18; i++) {
    const y = rnd(i * 3.7) * H, h = 4 + rnd(i * 5.1) * 18;
    x.globalAlpha = 0.12 + rnd(i * 7.3) * 0.18; x.fillStyle = i % 3 ? '#ffffff' : dk;
    x.beginPath(); x.moveTo(0, y);
    for (let px = 0; px <= W; px += 16) x.lineTo(px, y + Math.sin(px / W * Math.PI * 4 + i) * h * 0.35);
    x.lineTo(W, y + h); x.lineTo(0, y + h); x.closePath(); x.fill();
  }
  x.globalAlpha = 1;
}
function glowMap() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
function starShape(r = 1, k = 0.46) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, q = i % 2 ? r * k : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
  return s;
}

/** A banded planet with its glow, for this universe and the next. */
function makePlanet(r, glowTex) {
  const skin = document.createElement('canvas'); skin.width = 512; skin.height = 256;
  const tex = new THREE.CanvasTexture(skin); tex.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.78, emissive: '#ffffff', emissiveIntensity: 0.14 });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 72, 48), mat); ball.rotation.z = 0.28; g.add(ball);
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false, opacity: 0.7 });
  const glow = new THREE.Sprite(glowMat); glow.scale.setScalar(r * 4.2); glow.renderOrder = -1; g.add(glow);
  return {
    g, ball, mat, glowMat,
    paint(c, c2, dk) { paintPlanet(skin, c, c2, dk); tex.needsUpdate = true; mat.emissive.set(c); glowMat.color.set(c); },
  };
}

export function depart(canvas, { onEvent, character } = {}) {
  const T = THEMES.orange, renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffffff', 2.2), rim = new THREE.DirectionalLight(T.rim, 1.2);
  key.position.set(-6, 10, 8); rim.position.set(6, 4, -8); scene.add(new THREE.HemisphereLight('#ffffff', '#ffd2a8', 0.8), key, rim);
  const glowTex = glowMap();

  /* the universe's planet, its four rings (one per lesson), a bead running round each ring, and the shockwaves */
  const home = makePlanet(PR, glowTex); scene.add(home.g);
  const rings = new THREE.Group(); rings.rotation.set(Math.PI / 2 - 0.32, 0, 0.18); scene.add(rings);
  const ringMats = [], ringMeshes = [], beads = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.15, toneMapped: false, depthWrite: false });
    const R = PR * (1.42 + i * 0.17);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.075, 8, 200), m); rings.add(ring); ringMats.push(m); ringMeshes.push(ring);
    const b = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false, opacity: 0 }));
    b.scale.setScalar(1.1); rings.add(b); beads.push({ s: b, R, a: rnd(i * 3.3) * Math.PI * 2, w: 0.5 + i * 0.12 });
  }
  const waveMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, toneMapped: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
  const groundWave = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 96), waveMat); groundWave.rotation.x = -Math.PI / 2; groundWave.position.copy(POLE).y += 0.04; scene.add(groundWave);
  const ringWaveMat = waveMat.clone();
  const ringWave = new THREE.Mesh(new THREE.TorusGeometry(PR * 1.9, 0.16, 8, 200), ringWaveMat); rings.add(ringWave);

  /* the next universe, far off where he's going */
  const next = makePlanet(14, glowTex); scene.add(next.g);

  /* Max: craft (his middle) > spin (about his own length) > squash (from his feet) */
  const mascot = figure(character); mascot.theme('orange', true);
  const craft = new THREE.Group(), spin = new THREE.Group(), squash = new THREE.Group();
  craft.add(spin); spin.add(squash); squash.position.y = -MID; squash.add(mascot.object); scene.add(craft); craft.scale.setScalar(S);
  const fire = flameGeometry(40, 6), fm = ['#ff4a10', '#ff9d00', '#ffe26a'].map(c => plastic(new THREE.Color(c).multiplyScalar(0.45), { emissive: c, emissiveIntensity: 0.65, clearcoat: 0 }));
  const jets = [-0.24, 0.24].map(x => {
    const j = new THREE.Group(); j.position.set(x, 0.02, 0.04);
    [1, 0.66, 0.38].forEach((s, i) => { const m = new THREE.Mesh(fire, fm[i]); m.scale.setScalar(s); m.position.set(0, (1 - s) * 0.9, 0.01 * i); m.rotation.z = Math.PI; j.add(m); });
    squash.add(j); return j;
  });
  // his aura while he charges
  const auraMat = new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false, opacity: 0 });
  const aura = new THREE.Sprite(auraMat); aura.scale.setScalar(3.4); craft.add(aura);

  const trail = rainbowTrail(); scene.add(trail.mesh);
  const sparks = burstPool(new THREE.ShapeGeometry(sparkleShape(1, 0.26)), new THREE.MeshBasicMaterial({ toneMapped: false, side: THREE.DoubleSide }), 320,
    { colors: ['#ffffff', '#ffd23a', '#ff9d00', '#ffffff', '#ffe68f'], drag: 1.2, face: true });
  const stars = burstPool(new THREE.ShapeGeometry(starShape(1)), new THREE.MeshBasicMaterial({ toneMapped: false, side: THREE.DoubleSide }), 90,
    { colors: ['#ff2a4d', '#ffcc00', '#22c55e', '#0ea5ff', '#a43cf5', '#ffffff'], drag: 1.4, gravity: 2, face: true });
  scene.add(sparks.mesh, stars.mesh);

  /* far stars all round, and warp streaks for the end */
  const starPos = new Float32Array(1400 * 3);
  for (let i = 0; i < 1400; i++) {
    const u = rnd(i * 1.7) * 2 - 1, a = rnd(i * 2.3) * Math.PI * 2, r = 700 + rnd(i * 3.1) * 300, q = Math.sqrt(1 - u * u);
    starPos.set([Math.cos(a) * q * r, u * r, Math.sin(a) * q * r], i * 3);
  }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: '#ffffff', size: 1.8, sizeAttenuation: false, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const starField = new THREE.Points(starGeo, starMat); starField.frustumCulled = false; scene.add(starField);
  /* in a day universe, clouds instead of stars: a sea of them under the planet, a ring far off on the horizon, and
     a trail of them along the way to the next universe that he tears through when he warps */
  const PATH = V(13, PR + 19, -15), sideX = V().crossVectors(D1, UP).normalize(), sideY = V().crossVectors(sideX, D1).normalize();
  const sky2 = clouds(96, i => {
    if (i < 26) {         // the sea below
      const a = rnd(i * 3.9) * Math.PI * 2, r = 11 + rnd(i * 4.4) * 60;
      return { pos: V(Math.cos(a) * r, -PR - 4 - rnd(i * 5.5) * 6, Math.sin(a) * r), size: 16 + rnd(i * 6.6) * 22 };
    }
    if (i < 52) {         // the horizon
      const a = rnd(i * 7.1) * Math.PI * 2, r = 170 + rnd(i * 2.7) * 90;
      return { pos: V(Math.cos(a) * r, -30 + rnd(i * 8.3) * 60, Math.sin(a) * r), size: 50 + rnd(i * 9.1) * 60 };
    }
    const d = 14 + rnd(i * 1.9) * 290, a = rnd(i * 6.3) * Math.PI * 2, r = 7 + rnd(i * 3.3) * 26;   // the way ahead
    return { pos: PATH.clone().addScaledVector(D1, d).addScaledVector(sideX, Math.cos(a) * r).addScaledVector(sideY, Math.sin(a) * r * 0.8), size: 10 + rnd(i * 4.8) * 16 };
  });
  scene.add(sky2.group);
  const NS = 320;
  const streakMat = new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, opacity: 0, depthWrite: false });
  const streaks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.07, 1), streakMat, NS); streaks.frustumCulled = false; scene.add(streaks);
  const rods = Array.from({ length: NS }, (_, i) => ({ a: rnd(i * 1.3) * Math.PI * 2, r: 2.5 + rnd(i * 2.9) ** 0.7 * 26, d: rnd(i * 4.1) * 300 }));
  const rodColor = new THREE.Color();

  /* the camera and its flash */
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 3000);
  const flashMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false });
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), flashMat); flash.position.z = -0.3; flash.renderOrder = 999; camera.add(flash); scene.add(camera);

  function resize() {
    const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H;
    // a tall window sees less across: pull the camera's field a little wider so Max and the planet still fit
    narrow = W / H < 1 ? clamp(1 / (W / H), 1, 1.8) : 1;
    camera.updateProjectionMatrix();
  }
  let narrow = 1;

  /* ---- where Max is, story time τ ---- */
  const P0 = V(), P1 = V(), P2 = V(), P3 = V(), L = V(), NP = V(), tmp = V(), tmp2 = V();
  function bez(k, out) {
    const a = 1 - k;
    return out.set(0, 0, 0).addScaledVector(P0, a * a * a).addScaledVector(P1, 3 * a * a * k).addScaledVector(P2, 3 * a * k * k).addScaledVector(P3, k * k * k);
  }
  const jumpAt = τ => { const d = τ - JUMP; return POLE.y + MID * S + 9.5 * d - 5 * d * d; };
  /** Max's middle at story time τ */
  function maxAt(τ, out) {
    if (τ < JUMP) {
      let y = 0; for (const [a, b, h] of HOPS) { const k = span(τ, a, b); if (k > 0 && k < 1) y += 4 * k * (1 - k) * h; }
      return out.copy(POLE).addScaledVector(UP, MID * S + y);
    }
    if (τ < BOOST) return out.set(0, jumpAt(τ), 0);
    if (τ < LOOK) {
      const k = smoother(span(τ, BOOST, LOOK)), a = k * Math.PI * 2 * 2.2, w = Math.sin(Math.PI * k) * 1.1 * (1 - k * 0.6);
      bez(k, out); return out.add(tmp.set(Math.cos(a) * w, 0, Math.sin(a) * w));
    }
    if (τ < WARP) return out.copy(P3).addScaledVector(D1, 2.6 * (1 - (1 - span(τ, LOOK, WARP)) ** 2));
    return out.copy(L).addScaledVector(D1, 300 * span(τ, WARP, FLASH + 0.3) ** 2.3);
  }

  /* ---- the shots: each gives the camera's place, what it looks at and its field; a new shot blends in from the last ---- */
  const M = V(), Mv = V(), camPos = V(), camLook = V();
  const SHOTS = [
    { at: 0, blend: 0, f: (τ, o) => {           // wide, drifting in round the planet
      const k = smooth(span(τ, 0, 1.6)), a = -1.05 + 0.55 * k, R = lerp(42, 30, k);
      o.pos.set(Math.sin(a) * R, lerp(10, 6.5, k), Math.cos(a) * R); o.look.set(0, lerp(1.5, 3.5, k), 0); o.fov = 34;
    } },
    { at: 1.2, blend: 0.85, f: (τ, o) => {      // on Max on the pole, pushing in to a low hero angle
      const k = smooth(span(τ, 1.5, 3.0));
      o.pos.copy(POLE).add(tmp2.set(lerp(-3.6, -1.6, k), lerp(1.6, 0.2, k), lerp(4.8, 2.6, k)));
      o.look.copy(M).addScaledVector(UP, lerp(0.15, 0.45, k)); o.fov = lerp(36, 44, k);
    } },
    { at: SLOW[0] - 0.04, blend: 0.14, f: (τ, o) => {   // bullet time: round him in mid-air
      const k = smooth(span(τ, SLOW[0], SLOW[1] + 0.02)), a = Math.atan2(-1.6, 2.6) + k * Math.PI * 1.15, R = 4.4;
      o.pos.set(M.x + Math.sin(a) * R, M.y + 0.35 + Math.sin(k * Math.PI) * 0.9, M.z + Math.cos(a) * R); o.look.copy(M); o.fov = 40;
    } },
    { at: BOOST, blend: 0.3, f: (τ, o) => {      // from below and behind as he blasts off
      o.pos.copy(M).add(tmp2.set(1.6, -3.4, 4.4)); o.look.copy(M).addScaledVector(Mv, 0.12); o.fov = 52;
    } },
    { at: SURF, blend: 0.75, f: (τ, o) => {      // wide side tracking: Max rocket-surfing away, the planet below
      const k = smooth(span(τ, SURF, LOOK));
      o.pos.copy(M).add(tmp2.set(lerp(-7, -11, k), lerp(-1, -2.5, k), lerp(6.5, 9, k)));
      o.look.copy(M).addScaledVector(tmp.copy(M).negate().normalize(), lerp(1.2, 2.6, k)); o.fov = 44;
    } },
    { at: LOOK - 0.1, blend: 0.9, f: (τ, o) => { // in front of him, looking back past him at the planet
      o.pos.copy(M).addScaledVector(D1, 6.2).addScaledVector(UP, 1.2); o.look.copy(M).lerp(tmp.set(0, 2, 0), 0.1); o.fov = 38;
    } },
    { at: TURN + 0.1, blend: 0.55, f: (τ, o) => { // behind him, chasing him to the next universe
      const k = span(τ, WARP, FLASH);
      o.pos.copy(M).addScaledVector(D1, -5).addScaledVector(UP, 1.4); o.look.copy(NP); o.fov = 46 + 30 * smooth(k);
    } },
  ];
  const sa = { pos: V(), look: V(), fov: 36 }, sb = { pos: V(), look: V(), fov: 36 };
  const arc = V();
  function shoot(τ) {
    let i = 0; while (i + 1 < SHOTS.length && τ >= SHOTS[i + 1].at) i++;
    const cur = SHOTS[i]; cur.f(τ, sb);
    const k = i ? smooth(span(τ, cur.at, cur.at + cur.blend)) : 1;
    if (k < 1) {
      // a cut swings round in an arc, sideways of the straight line, so the camera never passes through Max
      SHOTS[i - 1].f(τ, sa); camPos.lerpVectors(sa.pos, sb.pos, k); camLook.lerpVectors(sa.look, sb.look, k); camera.fov = lerp(sa.fov, sb.fov, k);
      arc.subVectors(sb.pos, sa.pos); const far = arc.length();
      if (far > 1e-3) { arc.cross(UP); if (arc.lengthSq() < 1e-6) arc.set(1, 0, 0); camPos.addScaledVector(arc.normalize(), Math.sin(Math.PI * k) * far * 0.45); }
    }
    else { camPos.copy(sb.pos); camLook.copy(sb.look); camera.fov = sb.fov; }
    camera.fov = Math.min(100, camera.fov * narrow ** 0.6);
  }

  /* ---- facing: up along `up`, front turned towards `toward` (or belly-down, for flying head first) ---- */
  const bx = V(), by = V(), bz = V(), basis = new THREE.Matrix4(), qWant = new THREE.Quaternion();
  function face(up, toward, out) {
    by.copy(up).normalize(); bz.copy(toward).addScaledVector(by, -toward.dot(by));
    if (bz.lengthSq() < 1e-6) bz.set(0, 0, 1).addScaledVector(by, -by.z);
    bz.normalize(); bx.crossVectors(by, bz).normalize(); bz.crossVectors(bx, by);
    return out.setFromRotationMatrix(basis.makeBasis(bx, by, bz));
  }

  /* ---- the run ---- */
  let run = null, clock = 0, thrust = 0, sq = 0, sqV = 0, shake = 0;
  const ev = name => onEvent?.(name);
  const once = (name, f) => { if (!run.fired.has(name)) { run.fired.add(name); f?.(); } };
  const prevM = V(), emitAt = V(), qFlip = new THREE.Quaternion(), X = V(1, 0, 0), tC = new THREE.Color(), flashC = new THREE.Color();

  function sky(a) {
    if (run.day) { canvas.style.background = daySky(a, run.tone); return; }
    const [r, g, b] = run.tone;
    canvas.style.background = `radial-gradient(80% 70% at 50% 40%, rgba(${r},${g},${b},${(0.16 * a).toFixed(3)}), rgba(${r},${g},${b},0) 70%), rgba(${SPACE},${a.toFixed(3)})`;
  }

  function step(dt) {
    const r = run;
    // bullet time: the jump plays at a fifth of the speed
    const slow = smooth(span(r.τ, SLOW[0] - 0.05, SLOW[0] + 0.02)) * (1 - smooth(span(r.τ, SLOW[1] - 0.03, SLOW[1] + 0.04)));
    const rate = 1 - 0.8 * slow, sdt = dt * rate;
    r.τ += sdt; const τ = r.τ;
    const a = smooth(span(r.t += dt, 0, 0.35)); sky(a);

    prevM.copy(M); maxAt(τ, M); Mv.subVectors(M, prevM).divideScalar(Math.max(sdt, 1e-4));

    /* the planet turns; the rings light one by one, flare at the jump and keep glowing */
    home.ball.rotation.y += sdt * 0.12; next.ball.rotation.y += sdt * 0.1;
    home.mat.opacity = 1; home.glowMat.opacity = (r.day ? 0.25 : 0.75) * a;   // a strong glow muddies a day sky
    RINGS.forEach((at, i) => {
      const lit = smooth(span(τ, at, at + 0.25)), hit = Math.max(0, 1 - Math.abs(τ - at - 0.05) / 0.3), boom = Math.max(0, 1 - Math.abs(τ - JUMP - 0.05) / 0.35);
      if (τ >= at) once(`ring${i}`, () => ev('ring'));
      ringMats[i].opacity = a * lerp(0.14, 0.95, lit);
      ringMats[i].color.copy(r.c).lerp(tC.set('#ffffff'), Math.max(hit, boom) * 0.85);
      ringMeshes[i].scale.setScalar(1 + 0.08 * hit + 0.1 * boom);
    });
    const charge = smooth(span(τ, CROUCH - 0.15, JUMP));
    beads.forEach((b, i) => {
      b.a += sdt * b.w * (1 + 6 * charge); const lit = smooth(span(τ, RINGS[i], RINGS[i] + 0.3));
      b.s.position.set(Math.cos(b.a) * b.R, Math.sin(b.a) * b.R, 0); b.s.material.opacity = lit * a; b.s.material.color.copy(r.c).lerp(tC.set('#ffffff'), 0.5);
    });

    /* shockwaves when he jumps: over the ground, then out through the rings */
    const gw = span(τ, JUMP, JUMP + 0.32), rw = span(τ, JUMP + 0.02, JUMP + 0.42);
    groundWave.scale.setScalar(0.3 + 11 * (1 - (1 - gw) ** 2)); waveMat.opacity = gw > 0 && gw < 1 ? (1 - gw) * 0.95 : 0; waveMat.color.copy(r.c).lerp(tC.set('#ffffff'), 0.5);
    ringWave.scale.setScalar(0.7 + 1.6 * (1 - (1 - rw) ** 2)); ringWaveMat.opacity = rw > 0 && rw < 1 ? (1 - rw) * 0.8 : 0; ringWaveMat.color.copy(r.c);

    /* Max: moods, hops and squash, the jump and backflip, then flight */
    if (τ > 0.05) once('wave0', () => mascot.set('wave'));
    if (τ > HOPS[0][0]) once('hop0', () => { mascot.set('excited'); ev('hop'); sqV = 5; });
    if (τ > HOPS[1][0]) once('hop1', () => { ev('hop'); sqV = 6; });
    if (τ > CROUCH) once('charge', () => { mascot.set('charging'); ev('charge'); });
    if (τ < JUMP) {
      for (const [a0, b0] of HOPS) if (Math.abs(τ - b0) < 0.02) sqV = -4;
      if (τ > CROUCH) sq += (-0.24 * smooth(span(τ, CROUCH, JUMP - 0.08)) - sq) * (1 - Math.exp(-16 * dt)), sqV = 0;
      // sparks from the rings stream into him
      if (τ > CROUCH - 0.15) for (let i = 0; i < 3; i++) {
        const q = rnd(clock * 53 + i * 7.7), ring = ringMeshes[Math.floor(q * 4)], an = rnd(q * 13) * Math.PI * 2, R = PR * (1.42 + Math.floor(q * 4) * 0.17);
        const from = tmp.set(Math.cos(an) * R, Math.sin(an) * R, 0).applyMatrix4(ring.matrixWorld).clone();
        const life = 0.45; sparks.emit(from, tmp2.subVectors(M, from).divideScalar(life), { life, s: 0.12 + rnd(q * 5) * 0.1 });
      }
    }
    if (τ >= JUMP) once('jump', () => {
      ev('launch'); mascot.set('leap'); sqV = 9; sq = -0.2;
      for (let i = 0; i < 70; i++) { const an = rnd(i * 9.1) * Math.PI * 2, sp = 4 + rnd(i * 4.4) * 9; sparks.emit(POLE.clone().addScaledVector(UP, 0.2), V(Math.cos(an) * sp, 1 + rnd(i) * 5, Math.sin(an) * sp), { life: 0.6 + rnd(i) * 0.6, s: 0.08 + rnd(i * 2) * 0.14 }); }
      for (let i = 0; i < 40; i++) { const an = rnd(i * 3.1) * Math.PI * 2, sp = 4 + rnd(i * 6.4) * 5; stars.emit(POLE.clone().addScaledVector(UP, 0.3), V(Math.cos(an) * sp, 1 + rnd(i * 2) * 3, Math.sin(an) * sp), { life: 1 + rnd(i) * 0.6, s: 0.05 + rnd(i * 3) * 0.06, spin: 6 }); }
    });
    if (τ >= SLOW[0]) once('slow', () => ev('slow'));
    if (τ >= BOOST) once('boost', () => { ev('ignite'); setTimeout(() => ev('whoosh'), 120); });
    if (τ >= SURF) once('surf', () => mascot.set('surfcool'));
    if (τ >= LOOK + 0.25) once('waveBye', () => { mascot.set('wave'); ev('wave'); });
    if (τ >= TURN) once('turn', () => mascot.set('excited'));
    if (τ >= WARP) once('warp', () => { ev('warp'); mascot.set('leap'); });
    if (τ >= FLASH) once('flash', () => ev('flash'));

    // which way he faces
    shoot(τ);
    let up = UP, toward = tmp2.subVectors(camPos, M);
    if (τ >= BOOST && τ < LOOK) up = tmp.copy(UP).lerp(Mv.lengthSq() > 1e-4 ? tmp.copy(Mv).normalize() : UP, 0.45).normalize();
    if (τ >= LOOK && τ < TURN) up = tmp.copy(UP).addScaledVector(D1, 0.15).normalize();
    if (τ >= TURN) {
      // turn to the next universe and go head first, belly down
      const k = smooth(span(τ, TURN, WARP + 0.1));
      up = tmp.copy(UP).lerp(D1, k).normalize(); toward = tmp2.copy(camPos).sub(M).lerp(V(0, -1, 0), k);
    }
    face(up, toward, qWant);
    const flip = τ >= SLOW[0] - 0.02 && τ < BOOST + 0.05 ? smooth(span(τ, SLOW[0] - 0.02, SLOW[1])) : 0;
    if (flip > 0) qWant.multiply(qFlip.setFromAxisAngle(X, -flip * Math.PI * 2));
    craft.quaternion.slerp(qWant, τ < JUMP + 0.01 || flip > 0 ? 1 : 1 - Math.exp(-9 * dt));
    craft.position.copy(M);
    spin.rotation.y = τ >= BOOST ? smooth(span(τ, BOOST + 0.15, BOOST + 0.9)) * Math.PI * 2 : 0;

    auraMat.opacity = charge * (0.55 + 0.25 * Math.sin(clock * 30)) * (1 - span(τ, JUMP, JUMP + 0.3)); auraMat.color.copy(r.c);
    shake = 0.05 * charge * (τ < JUMP ? 1 : 0) + 0.12 * Math.max(0, 1 - Math.abs(τ - JUMP) / 0.15) + 0.06 * Math.max(0, 1 - Math.abs(τ - BOOST) / 0.25);
    thrust = lerp(thrust, τ < BOOST ? 0 : τ < SURF ? 1.3 : τ < LOOK ? 0.95 : τ < TURN ? 0.3 : 1.4, 1 - Math.exp(-10 * dt));

    /* the camera, with a little shake on the big moments */
    camera.position.copy(camPos).add(tmp.set((rnd(clock * 91) - 0.5) * shake, (rnd(clock * 57) - 0.5) * shake, 0));
    camera.lookAt(camLook); camera.updateProjectionMatrix(); camera.updateMatrixWorld();

    /* the next universe ahead */
    next.g.visible = τ > SURF; next.glowMat.opacity = (r.day ? 0.35 : 0.8) * smooth(span(τ, LOOK, TURN + 0.5));

    /* trail and sparkles off his boots */
    if (thrust > 0.25) {
      emitAt.set(0, -MID * 0.78, 0).applyQuaternion(craft.quaternion).multiplyScalar(S).add(craft.position);
      trail.thick(0.13 * S * 1.6); trail.lay(emitAt, Mv.lengthSq() > 1e-6 ? Mv : UP, camera.position, clock, 0.1);
      for (let i = 0; i < 2; i++) { const q = rnd(clock * 91 + i * 13); sparks.emit(emitAt.clone().add(V((q - 0.5) * 0.5, (rnd(q * 7) - 0.5) * 0.5, (rnd(q * 3) - 0.5) * 0.5)), V((rnd(q * 3) - 0.5) * 2, -1 - rnd(q * 5) * 2, (rnd(q * 9) - 0.5) * 2), { life: 0.4 + q * 0.35, s: 0.06 + rnd(q * 11) * 0.08 }); }
    }

    /* warp streaks along the way to the next universe */
    const w = smooth(span(τ, WARP, WARP + 0.5)), f = smooth(span(τ, FLASH, FLASH + 0.35));
    streakMat.opacity = w * (1 - f); starMat.opacity = r.day ? 0 : a * 0.85 * (1 - w * 0.6);
    sky2.mat.opacity = r.day ? a * (1 - f) : 0;
    if (w > 0) {
      const sp = span(τ, WARP, FLASH) ** 1.3, len = 1 + sp * 26;
      bx.crossVectors(D1, UP).normalize(); by.crossVectors(bx, D1).normalize();
      for (let i = 0; i < NS; i++) {
        const rd = rods[i]; rd.d -= sdt * (40 + sp * 380); if (rd.d < -10) rd.d += 300;
        o.position.copy(camera.position).addScaledVector(D1, rd.d).addScaledVector(bx, Math.cos(rd.a) * rd.r).addScaledVector(by, Math.sin(rd.a) * rd.r);
        o.lookAt(tmp.copy(o.position).add(D1)); o.scale.set(1, 1, len); o.updateMatrix(); streaks.setMatrixAt(i, o.matrix);
      }
      streaks.instanceMatrix.needsUpdate = true;
    }

    /* the flash: the window floods with light */
    flashMat.opacity = f; flashMat.color.copy(flashC);
    if (τ >= END) once('done', () => { r.over = true; r.cb.done?.(); });
  }
  const o = new THREE.Object3D();

  function stepFx(dt) {
    sqV += -sq * 220 * dt; sqV *= Math.exp(-9 * dt); sq = clamp(sq + sqV * dt, -0.32, 0.32);
    squash.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5);
    burn(fire, clock * 1.8, 0.9);
    jets.forEach((j, i) => { const F = thrust * (0.95 + 0.12 * Math.sin(clock * 37 + i * 2) + 0.06 * Math.sin(clock * 71 + i)); j.visible = F > 0.02; j.scale.set(0.2 * Math.min(1, thrust * 2 + 0.3), 0.42 * F, 0.2 * Math.min(1, thrust * 2 + 0.3)); });
    mascot.lookAt(0, 0); mascot.update(dt, camera);
    trail.update(clock); sparks.update(dt, camera, clock); stars.update(dt, camera, clock);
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
  camera.position.set(0, 10, 42); camera.lookAt(0, 2, 0);
  const cast = [craft, home.g, rings, next.g, streaks, starField, groundWave, sky2.group];
  cast.forEach(m => { m.visible = false; });
  renderer.softStart(scene, camera);
  ro.observe(canvas);

  return {
    play({ color = '#f7c948', color2 = '#ff9f1c', dark = '#c9921a', next: nextColor = '#e8833a', day = false } = {}, cb = {}) {
      cancelAnimationFrame(raf);
      run = { t: 0, τ: 0, cb, fired: new Set(), over: false, tone: rgb(color), c: new THREE.Color(color), day };
      resize();
      home.paint(color, color2, dark);
      const n = new THREE.Color(nextColor);
      next.paint(nextColor, '#' + n.clone().lerp(new THREE.Color('#ffffff'), 0.25).getHexString(), '#' + n.clone().multiplyScalar(0.6).getHexString());
      flashC.set(color).lerp(new THREE.Color('#ffffff'), 0.6);
      // the flight path: up off the pole, curving away towards where the next universe is
      P0.set(0, jumpAt(BOOST), 0); P1.copy(P0).add(V(0, 7, 0)); P2.set(7, PR + 14, -5); P3.set(13, PR + 19, -15);
      L.copy(P3).addScaledVector(D1, 2.6);              // where he is when the warp starts
      NP.copy(P3).addScaledVector(D1, 330); next.g.position.copy(NP);
      rods.forEach((rd, i) => { rodColor.set(i % 3 ? (day && i % 2 ? '#4aa3e3' : '#ffffff') : color); streaks.setColorAt(i, rodColor); });
      streaks.instanceColor.needsUpdate = true;
      trail.clear(); sparks.clear(); stars.clear(); thrust = 0; sq = 0; sqV = 0; spin.rotation.set(0, 0, 0);
      maxAt(0, M); craft.position.copy(M); prevM.copy(M);
      shoot(0); face(UP, tmp2.subVectors(V(-3.6, 0, 4.8), V()), craft.quaternion);
      cast.forEach(m => { m.visible = true; }); next.g.visible = false;
      mascot.set('wave', true);
      active = true; last = performance.now(); raf = requestAnimationFrame(frame);
    },
    /** hurry: straight to the flash */
    skip() {
      const r = run; if (!r || r.over || r.τ >= FLASH) return;
      ['jump', 'boost', 'surf', 'waveBye', 'turn', 'warp', 'slow', 'charge', 'hop0', 'hop1', 'ring0', 'ring1', 'ring2', 'ring3'].forEach(k => r.fired.add(k));
      trail.clear(); sparks.clear(); stars.clear(); craft.visible = false; r.τ = FLASH; r.t = 1;
    },
    get busy() { return !!run && !run.over; },
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect(); run = null;
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); renderer.dispose();
    },
  };
}
