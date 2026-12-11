// Max rides into a universe on his board: the start of every lesson on /learn (Start, Practise again). Slow and
// simple, one camera all the way (the owner's ask): we watch him from behind as he rides into the universe. On one
// canvas over the whole window, about 6 s:
//   board  (0 to 1.6 s):   the page gives way to the universe's sky, its world coming out of the haze behind him. His
//                          board glides in, glowing, and settles at his feet; he hops on.
//   turn   (1.6 to 2.4):   he turns round, his back to us.
//   ride   (2.2 to 5.35):  he rides off into the universe through its own world (ride-scenery.js: battery towers,
//                          copper wire arches, a field of LEDs lighting up, a striped canyon), the camera following
//                          close behind him; near the planet it lets him go on alone, and he rides into it.
//   arrive (5.3 to 6.0):   the planet's light fills the window and settles into the lesson's colour.
//   const r = ride(canvas, { onEvent });
//   r.play(where, { color, color2, dark, end, day, world }, { swap, done });
//     where: () => DOMRect of the page Max's spot; colours: the universe's; end: the colour the window ends on;
//     day: a day universe; world: which world to ride through ('battery', 'wire', 'led', 'resistor'; any other:
//     just its sky); swap: hide the page's Max now; done: the window is all `end`, open the lesson
//   r.skip(); r.clear() (the lesson won't open after all: show the page again); r.destroy();
// onEvent(name) is for sounds: whoosh, hop, land, launch, twinkle.
import * as THREE from 'three';
import { figure } from './buddy.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import { frameGuide } from './guide-stage.js';
import { skyDome, embers, makeBoard, makePlanet } from './skate-stage.js';
import { sceneries, lane, PZ, PR, PY } from './ride-scenery.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const VIEW = 10;                 // world units from the top of the window to the bottom, on the plane z = 0
const MID = 1.15;                // Max's middle, in his own units above his feet
const DECK = 0.27;               // the board's top above the ground
const UP = V(0, 1, 0);
// story time (s)
const BOARD = [0.3, 1.25], HOP = 1.3, ON = 1.62, TURN = [1.6, 2.4], GO = 2.2, HOLD = 4.5, ARRIVE = 5.35, FLARE = 5.3, END = 6.0;
const PLANET = V(0, PY, PZ), GATE = V(0, PY + PR * 0.1, PZ + PR * 0.97);   // where he goes into the planet
// how far along the way he is: a gentle start, then a steady glide
const A0 = 0.35;
const along = τ => { const k = span(τ, GO, ARRIVE); return (k < A0 ? k * k / (2 * A0) : A0 / 2 + (k - A0)) / (1 - A0 / 2); };

export function ride(canvas, { onEvent, character } = {}) {
  const T = THEMES.orange, renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  // the same light as the guide's scene, so the two Maxes look the same at the hand-over
  scene.environment = renderer.env; scene.environmentIntensity = 0.55;
  const fog = new THREE.Fog('#000000', 1, 2); scene.fog = fog;   // the world comes out of the haze
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.1), hemi = new THREE.HemisphereLight('#ffffff', '#ffd2a8', 0.85);
  key.position.set(-1.6, 7, 4.4); rim.position.set(3, 4, -4); scene.add(hemi, key, rim);
  const glowLight = new THREE.PointLight('#ffffff', 0, 0, 1.3); scene.add(glowLight);

  /* Max on his board: craft (at his feet) > squash (from his feet) > Max, and craft > lift > the board, its length
     along the way he faces, so from behind he rides it straight ahead */
  const mascot = figure(character); mascot.theme('orange', true);
  const craft = new THREE.Group(), squash = new THREE.Group(), lift = new THREE.Group();
  craft.add(squash); squash.add(mascot.object); craft.add(lift); scene.add(craft);
  const board = makeBoard(); board.group.rotation.y = Math.PI / 2; lift.add(board.group);

  const fx = embers(500); scene.add(fx.mesh);
  const sky = skyDome(); scene.add(sky.mesh);
  const planet = makePlanet(PR); planet.group.position.copy(PLANET); scene.add(planet.group);
  const worlds = sceneries();
  Object.values(worlds).forEach(w => { w.group.visible = false; scene.add(w.group); });

  /* stars by night */
  const NST = 1200, starPos = new Float32Array(NST * 3), starCol = new Float32Array(NST * 3);
  for (let i = 0; i < NST; i++) {
    const u = rnd(i * 1.1) * 2 - 1, a = rnd(i * 2.2) * Math.PI * 2, q = Math.sqrt(1 - u * u);
    starPos.set([Math.cos(a) * q * 800, u * 800, Math.sin(a) * q * 800], i * 3);
  }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3)); starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starMat = new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const stars = new THREE.Points(starGeo, starMat); stars.frustumCulled = false; stars.renderOrder = -9; scene.add(stars);

  /* the light at the end: a sheet in front of the camera that fills the window */
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 2600), D = VIEW / 2 / Math.tan(15 * Math.PI / 180);
  const flashMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false });
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), flashMat); flash.position.z = -0.3; flash.renderOrder = 999; camera.add(flash); scene.add(camera);
  const CAM0 = V(0, 0, D);
  // only the world is in the haze: Max, his board, the planet and the sky stay clear
  [craft, planet.group, stars, camera].forEach(o => o.traverse(x => [x.material].flat().forEach(m => { if (m) m.fog = false; })));

  let W = 1, H = 1, k = 0.01;
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; k = VIEW / H;
    if (!run) { camera.position.copy(CAM0); camera.fov = 30; camera.lookAt(0, 0, 0); }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }
  const world = (px, py) => V((px - W / 2) * k, (H / 2 - py) * k, 0);

  /* where the page's Max stands (the same sums as the skate): his feet, his size and the turn that makes this camera
     see him as the guide's camera does */
  const gcam = new THREE.PerspectiveCamera(22, 1, 0.1, 60); frameGuide(gcam);
  function spotOf(rect) {
    const at = (y) => { const v = V(0, y, 0).project(gcam); return [rect.left + (v.x + 1) / 2 * rect.width, rect.top + (1 - v.y) / 2 * rect.height]; };
    const [fx0, fy] = at(0), [, hy] = at(MID * 2);
    const s = (fy - hy) / (MID * 2) * k, feet = world(fx0, fy);
    const seen = V(0, MID, 0).sub(gcam.position).normalize(), now = feet.clone().addScaledVector(UP, MID * s).sub(CAM0).normalize();
    return { feet, s, align: new THREE.Quaternion().setFromUnitVectors(seen, now) };
  }

  /* his front along fwd, his up towards up */
  const bx = V(), by = V(), bz = V(), basis = new THREE.Matrix4();
  function facing(fwd, up, out) {
    by.copy(up).normalize(); bz.copy(fwd).addScaledVector(by, -fwd.dot(by)); if (bz.lengthSq() < 1e-6) bz.set(0, 0, -1);
    bz.normalize(); bx.crossVectors(by, bz).normalize();
    return out.setFromRotationMatrix(basis.makeBasis(bx, by, bz));
  }

  /* ---- the run ---- */
  let run = null, clock = 0, sq = 0, sqV = 0, glowOn = 0;
  const ev = name => onEvent?.(name);
  const once = (name, f) => { if (!run.fired.has(name)) { run.fired.add(name); f?.(); } };
  const pos = V(), prev = V(), tan = V(), upv = V(), tmp = V(), tmp2 = V(), rear = V(), M = V(), Ts = V(0, 0, -1);
  const camPos = V(), camLook = V(), pagePos = V(), pageLook = V(), qRide = new THREE.Quaternion(), qBack = new THREE.Quaternion();
  const flashC = new THREE.Color(), endC = new THREE.Color(), cTmp = new THREE.Color(), white = new THREE.Color('#ffffff');

  function step(dt) {
    const r = run; r.t += dt; r.τ += dt;
    const τ = r.τ, s = r.spot.s, day = r.A.day;
    if (r.t > 0.04) once('swap', () => r.cb.swap?.());
    const a = smooth(span(r.t, 0, 0.4));                               // the page gives way to the universe's sky
    const f = smooth(span(τ, FLARE, FLARE + 0.4));                     // and at the end, to the planet's light
    sky.u.uA.value = a; sky.u.uT.value = clock;
    fx.mat.blending = day ? THREE.NormalBlending : THREE.AdditiveBlending;

    /* the world, slowly out of the haze */
    const reveal = smooth(span(r.t, 0.3, 1.8));
    fog.far = lerp(2, 330, reveal); fog.near = fog.far * 0.3;
    if (r.w) { r.w.group.visible = r.t > 0.28; r.w.fade(reveal * (1 - f)); r.w.update(clock, pos, dt, fx, τ > GO); }

    /* the planet waits ahead; its rings brighten as he reaches it */
    planet.fade(a, day); planet.ball.rotation.y += dt * 0.12;
    planet.flare(0.6 * smooth(span(τ, ARRIVE - 0.5, ARRIVE)));

    /* Max and his board */
    prev.copy(pos);
    if (τ < GO) {
      pos.copy(r.spot.feet); r.scl = s;
      // the board glides in from his side, glowing, and settles at his feet
      const g = smooth(span(τ, BOARD[0], BOARD[1]));
      board.group.visible = τ > BOARD[0];
      lift.position.set(lerp(-5, 0.05, g), DECK + 0.5 * (1 - g) + Math.sin(clock * 3.2) * 0.04, lerp(0.8, 0, g));
      lift.rotation.y = (1 - g) * 0.6;
      if (τ > BOARD[0]) once('whoosh', () => { ev('whoosh'); mascot.lookAt(-0.7, 0.4); });
      if (τ > BOARD[1] - 0.15) once('look', () => { mascot.set('excited'); mascot.lookAt(0, 0); });
      // he hops on
      const hop = span(τ, HOP, ON);
      if (τ > HOP) once('hop', () => { ev('hop'); sqV = 4; });
      squash.position.y = lerp(0, DECK, smooth(hop)) + Math.sin(Math.PI * hop) * 0.55;
      if (τ > ON) once('on', () => { ev('land'); sqV = -4; mascot.set('happy'); });
      // and turns his back to us
      const turn = smooth(span(τ, TURN[0], TURN[1]));
      craft.quaternion.copy(r.spot.align).slerp(qBack, turn);
    } else if (τ < ARRIVE) {
      // the ride: off down the way into the universe
      once('launch', () => { ev('launch'); mascot.set('surf'); });
      const u = along(τ);
      r.curve.getPointAt(u, pos); r.curve.getTangentAt(u, tan);
      r.scl = lerp(s, 1, smooth(span(τ, GO, GO + 1.2)));
      lift.position.set(0, DECK + Math.sin(clock * 3.2) * 0.03, 0); lift.rotation.y = 0; squash.position.y = DECK;
      upv.copy(UP).applyAxisAngle(tan, -tan.x * 0.6);                  // leaning a little into the weave
      facing(tan, upv, qRide);
      craft.quaternion.copy(qBack).slerp(qRide, smooth(span(τ, GO, GO + 0.6)));
    } else {
      once('arrive', () => {
        ev('twinkle'); craft.visible = false;
        for (let i = 0; i < 30; i++) { const q = rnd(i * 7.7), an = q * Math.PI * 2; fx.emit(GATE, tmp2.set(Math.cos(an) * 3, Math.sin(an) * 3, 1), { life: 0.6 + q * 0.4, s0: 0.5, s1: 1.6, g: 0, drag: 1.5 }); }
      });
      pos.copy(GATE);
    }
    craft.position.copy(pos); craft.scale.setScalar(r.scl);
    craft.updateMatrixWorld(true);
    M.set(0, MID, 0).applyQuaternion(craft.quaternion).multiplyScalar(r.scl).add(pos);
    tmp.subVectors(pos, prev);
    if (τ >= GO && τ < ARRIVE && tmp.lengthSq() > 1e-6) Ts.lerp(tmp.normalize(), 1 - Math.exp(-4 * dt)).normalize();

    /* the board's glow and a soft trail of light off its tail */
    glowOn = lerp(glowOn, τ > BOARD[0] && τ < ARRIVE ? 1 : 0, 1 - Math.exp(-5 * dt));
    board.wheelMat.emissive.copy(r.A.c); board.wheelMat.emissiveIntensity = glowOn * 1.4; board.rimMat.color.copy(r.A.c).lerp(white, 0.25);
    board.group.localToWorld(rear.set(-0.6, 0, 0));
    if (τ > GO + 0.2 && τ < ARRIVE) for (let i = 0; i < 2; i++) {
      const q = rnd(clock * 37 + i * 3.3);
      fx.emit(rear, tmp2.set((rnd(q * 3) - 0.5) * 0.6, (rnd(q * 5) - 0.2) * 0.6, (rnd(q * 7) - 0.5) * 0.6).multiplyScalar(r.scl), { life: 0.7 + q * 0.4, s0: 0.22 * r.scl, s1: 0.7 * r.scl, g: 0.3, drag: 2 });
    }
    glowLight.position.copy(rear).addScaledVector(UP, 0.4 * r.scl); glowLight.color.copy(r.A.c);
    glowLight.intensity = glowOn * (day ? 1.5 : 4) * r.scl * r.scl;

    /* the camera: the page's framing, easing in behind him as he rides off, following close; near the planet it
       stays where it is and watches him ride on into it */
    pagePos.copy(CAM0).lerp(M, 0.08 * smooth(span(τ, 0.2, GO))); pageLook.set(0, 0, 0).lerp(M, 0.6 * smooth(span(τ, 0.4, GO)));
    const c = r.scl;
    // a little above him, looking past him, so he rides low in the window with the planet ahead in view
    camPos.copy(M).addScaledVector(Ts, -7 * c).addScaledVector(UP, 2.5 * c);
    camLook.copy(M).addScaledVector(Ts, 14).addScaledVector(UP, 1.4 * c);
    const follow = smooth(span(τ, GO - 0.1, GO + 1.3));
    camPos.lerpVectors(pagePos, camPos, follow); camLook.lerpVectors(pageLook, camLook, follow);
    if (τ >= HOLD) {
      once('hold', () => { r.hold = camPos.clone(); r.holdLook = camLook.clone(); });
      const h = smooth(span(τ, HOLD, HOLD + 0.5));
      camPos.lerp(r.hold, h); camLook.lerpVectors(r.holdLook, tmp.copy(PLANET).lerp(GATE, 0.5), smooth(span(τ, HOLD, ARRIVE)));
    }
    camera.position.copy(camPos); camera.up.copy(UP); camera.lookAt(camLook);
    camera.fov = lerp(30, 46, follow); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    sky.mesh.position.copy(camera.position); stars.position.copy(camera.position);

    /* the light: the planet's colour fills the window, then settles into the lesson's colour */
    const settle = smooth(span(τ, END - 0.3, END - 0.05));
    flashMat.opacity = f; flashMat.color.copy(flashC).lerp(endC, settle);
    if (τ >= END) once('done', () => { canvas.style.background = r.end; r.over = true; r.cb.done?.(); });
    starMat.opacity = a * (day ? 0 : 0.9) * (1 - f);
  }

  function stepFx(dt) {
    sqV += -sq * 230 * dt; sqV *= Math.exp(-10 * dt); sq = clamp(sq + sqV * dt, -0.3, 0.3);
    squash.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5);
    mascot.update(dt, camera);
    fx.update(dt);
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
  // build every program now (every world's too), long before the show; until it starts the canvas draws nothing
  const cast = [craft, planet.group, stars, sky.mesh, fx.mesh];
  cast.forEach(x => { x.visible = false; });
  renderer.softStart(scene, camera);
  ro.observe(canvas);

  const look = u => ({ c: new THREE.Color(u.color), c2: new THREE.Color(u.color2), dk: new THREE.Color(u.dark), day: !!u.day });

  const api = {
    play(where, { color = '#f7c948', color2 = '#ff9f1c', dark = '#c9921a', end = '#0f0d1c', day = false, world: kind } = {}, cb = {}) {
      const rect = where?.();
      if (!rect) { cb.swap?.(); cb.done?.(); return; }
      cancelAnimationFrame(raf);
      const A = look({ color, color2, dark, day });
      run = { t: 0, τ: 0, cb, fired: new Set(), over: false, A, end, spot: null, scl: 1, w: worlds[kind] ?? null, hold: null, holdLook: null };
      resize(); camera.position.copy(CAM0); camera.fov = 30; camera.lookAt(0, 0, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      const spot = run.spot = spotOf(rect);
      run.scl = spot.s;
      qBack.copy(spot.align).multiply(new THREE.Quaternion().setFromAxisAngle(UP, Math.PI));
      planet.paint({ color, color2, dark });
      fx.fireA.copy(A.c).lerp(white, 0.3); fx.fireB.copy(A.c2);

      /* the sky (both halves of the skate's dome in this universe's colours), its stars and its haze */
      const U = sky.u;
      for (const p of ['a', 'b']) { U[p + 'C'].value.copy(A.c); U[p + 'C2'].value.copy(A.c2); U[p + 'Dk'].value.copy(A.dk); U[p + 'Day'].value = day ? 1 : 0; }
      U.uMix.value = 0;
      for (let i = 0; i < NST; i++) { cTmp.copy(white).lerp(i % 2 ? A.c2 : A.c, rnd(i * 4.4) * 0.6); starCol.set([cTmp.r, cTmp.g, cTmp.b], i * 3); }
      starGeo.attributes.color.needsUpdate = true;
      if (day) fog.color.setRGB(0.95, 0.97, 1).lerp(A.c, 0.3);
      else fog.color.setRGB(0.006, 0.005, 0.02).add(cTmp.copy(A.dk).multiplyScalar(0.05)).add(cTmp.copy(A.c).multiplyScalar(0.05));

      /* the way: from his spot, gently up and into the universe, to the planet */
      const f0 = spot.feet, pts = [f0.clone(), f0.clone().add(V(0, 0.5, -4)), f0.clone().lerp(lane(-14), 0.6).setZ(-14)];
      for (const z of [-34, -64, -96, -128, -160, -190, -210]) pts.push(lane(z));
      pts.push(GATE.clone());
      run.curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');

      Object.values(worlds).forEach(w => { w.group.visible = false; });
      run.w?.layout(A); run.w?.fade(0);
      flashC.copy(A.c).lerp(white, 0.55); endC.set(end);
      fx.clear(); sq = 0; sqV = 0; glowOn = 0;
      lift.position.set(-5, DECK + 0.5, 0.8); squash.position.set(0, 0, 0);
      pos.copy(spot.feet); prev.copy(pos); Ts.set(0, 0, -1);
      craft.position.copy(spot.feet); craft.quaternion.copy(spot.align); craft.scale.setScalar(spot.s);
      canvas.style.opacity = '1'; canvas.style.background = '';
      cast.forEach(x => { x.visible = true; }); board.group.visible = false;
      mascot.set('happy', true); mascot.lookAt(0, 0);
      active = true; last = performance.now(); raf = requestAnimationFrame(frame);
    },
    /** hurry: straight to the planet's light */
    skip() {
      const r = run; if (!r || r.over || r.τ >= ARRIVE) return;
      once('swap', () => r.cb.swap?.());
      ['whoosh', 'look', 'hop', 'on', 'launch'].forEach(n => r.fired.add(n));
      if (!r.hold) { r.hold = camera.position.clone(); r.holdLook = camLook.clone(); r.fired.add('hold'); }
      r.t = Math.max(r.t, 1.8); r.τ = ARRIVE;
    },
    /** the lesson isn't opening after all: leave the canvas empty, so the page shows again */
    clear() {
      if (!run) return;
      run.over = true; cancelAnimationFrame(raf); active = false;
      flashMat.opacity = 0; sky.u.uA.value = 0; cast.forEach(x => { x.visible = false; });
      Object.values(worlds).forEach(w => { w.group.visible = false; }); fx.clear();
      canvas.style.background = ''; canvas.style.opacity = ''; renderer.render(scene, camera);
    },
    get busy() { return !!run && !run.over; },
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect(); run = null;
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); renderer.dispose();
    },
  };
  return api;
}
