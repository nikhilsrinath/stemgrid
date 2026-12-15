// The learner's character goes into a universe from the Universes map (/universes): a short show, about 2 s, on one
// transparent canvas over the whole window, so the map stays in view behind it. Calm and simple, one camera (the
// page's), at the owner's request ("a smooth 2-3 second animation with our character"):
//   board  (0 to 0.6 s):   his board glides in under his feet, glowing in the universe's colour; he hops on.
//   fly    (0.6 to 1.55):  he rides it in one smooth arc to the planet the learner tapped (which the page is moving to
//                          the middle of the window meanwhile: `to` is asked again every frame), leaving a soft trail.
//   dive   (1.55 to 1.9):  he dives into the planet, getting smaller as he goes in, and it lets out a puff of light.
//   const e = enter(canvas, { onEvent, character });
//   e.play(where, to, { color, color2, dark, day }, { swap, enter, done });
//     where: () => DOMRect of the page Max's spot; to: () => DOMRect of the tapped planet; colours: its universe's;
//     day: a day universe (painted light, not added); swap: hide the page's Max now; enter: he is going into the
//     planet (the page fills the window with its light); done: the show is over
//   e.skip(); e.destroy();
// onEvent(name) is for sounds: whoosh, hop, land, launch, twinkle.
import * as THREE from 'three';
import { figure } from './buddy.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import { frameGuide } from './guide-stage.js';
import { embers, makeBoard } from './skate-stage.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const inOut = k => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);   // a soft start and a soft landing
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const VIEW = 10;                 // world units from the top of the window to the bottom, on the plane z = 0
const MID = 1.15;                // his middle, in his own units above his feet
const DECK = 0.27;               // the board's top above the ground
const UP = V(0, 1, 0), SIDE = V(1, 0, 0);
// story time (s)
const BOARD = [0.05, 0.42], HOP = 0.4, ON = 0.6, FLY = 0.6, DIVE = 1.55, IN = 1.72, END = 1.95;

export function enter(canvas, { onEvent, character } = {}) {
  const T = THEMES.orange, renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  // the same light as the guide's scene, so the two look the same at the hand-over
  scene.environment = renderer.env; scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.1), hemi = new THREE.HemisphereLight('#ffffff', '#ffd2a8', 0.85);
  key.position.set(-1.6, 7, 4.4); rim.position.set(3, 4, -4); scene.add(hemi, key, rim);
  const glowLight = new THREE.PointLight('#ffffff', 0, 0, 1.3); scene.add(glowLight);

  /* the character on its board: craft (at its feet) > squash (from its feet) > the figure, and craft > lift > board */
  const mascot = figure(character); mascot.theme('orange', true);
  const craft = new THREE.Group(), squash = new THREE.Group(), lift = new THREE.Group();
  craft.add(squash); squash.add(mascot.object); craft.add(lift); scene.add(craft);
  const board = makeBoard(); board.group.rotation.y = Math.PI / 2; lift.add(board.group);
  const fx = embers(260); scene.add(fx.mesh);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200), D = VIEW / 2 / Math.tan(15 * Math.PI / 180);
  const CAM0 = V(0, 0, D);
  let W = 1, H = 1, k = 0.01;
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; k = VIEW / H;
    camera.position.copy(CAM0); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }
  const world = (px, py, out = V()) => out.set((px - W / 2) * k, (H / 2 - py) * k, 0);

  /* where the page's figure stands (the ride's sums): its feet, its size and the turn that makes this camera see it as
     the guide's camera does */
  const gcam = new THREE.PerspectiveCamera(22, 1, 0.1, 60); frameGuide(gcam);
  function spotOf(rect) {
    const at = (y) => { const v = V(0, y, 0).project(gcam); return [rect.left + (v.x + 1) / 2 * rect.width, rect.top + (1 - v.y) / 2 * rect.height]; };
    const [fx0, fy] = at(0), [, hy] = at(MID * 2);
    const s = (fy - hy) / (MID * 2) * k, feet = world(fx0, fy);
    const seen = V(0, MID, 0).sub(gcam.position).normalize(), now = feet.clone().addScaledVector(UP, MID * s).sub(CAM0).normalize();
    return { feet, s, align: new THREE.Quaternion().setFromUnitVectors(seen, now) };
  }

  /* ---- the run ---- */
  let run = null, clock = 0, sq = 0, sqV = 0, glowOn = 0;
  const ev = name => onEvent?.(name);
  const once = (name, f) => { if (!run.fired.has(name)) { run.fired.add(name); f?.(); } };
  const pos = V(), goal = V(), ctrl = V(), rear = V(), tmp = V(), tmp2 = V();
  const qTurn = new THREE.Quaternion(), qFly = new THREE.Quaternion(), qSpin = new THREE.Quaternion(), qPitch = new THREE.Quaternion(), white = new THREE.Color('#ffffff');

  /* the planet's middle and size in the world, from the page (it moves while he flies) */
  function target() {
    const r = run.to?.();
    if (r && r.width) { world(r.left + r.width / 2, r.top + r.height / 2, goal); run.gr = r.height * k * 0.27; }
    return goal;
  }

  function step(dt) {
    const r = run; r.τ += dt;
    const τ = r.τ, s = r.spot.s, f0 = r.spot.feet;
    if (τ > 0.03) once('swap', () => r.cb.swap?.());
    target();

    if (τ < FLY) {
      // the board glides in from his side and settles at his feet; he hops on
      pos.copy(f0); r.scl = s;
      const g = smooth(span(τ, BOARD[0], BOARD[1]));
      board.group.visible = true;
      lift.position.set(lerp(-3.2 * r.dir, 0.05, g), DECK + 0.4 * (1 - g) + Math.sin(clock * 3.2) * 0.04, lerp(0.6, 0, g));
      lift.rotation.y = (1 - g) * 0.5 * r.dir;
      once('whoosh', () => { ev('whoosh'); mascot.set('excited'); mascot.lookAt(r.dir * 0.6, 0.2); });
      const hop = span(τ, HOP, ON);
      if (τ > HOP) once('hop', () => { ev('hop'); sqV = 4; });
      squash.position.y = lerp(0, DECK, smooth(hop)) + Math.sin(Math.PI * hop) * 0.6;
      if (τ > ON - 0.02) once('on', () => { ev('land'); sqV = -3; });
      // he turns towards where he's going as he lands on the board
      craft.quaternion.copy(r.spot.align).slerp(qTurn, smooth(span(τ, HOP, ON)));
    } else if (τ < DIVE) {
      // one arc, up and over to the planet, coming a little towards us on the way
      once('launch', () => { ev('launch'); mascot.set('surf'); mascot.lookAt(0, 0); });
      const u = inOut(span(τ, FLY, DIVE));
      ctrl.copy(f0).lerp(goal, 0.5).addScaledVector(UP, 2.4 + Math.abs(goal.x - f0.x) * 0.12); ctrl.z += 1.2;
      // a quadratic curve from his feet, through the bend, to just above the planet's middle
      tmp.copy(goal).addScaledVector(UP, (r.gr ?? 1) * 0.15);
      pos.set(0, 0, 0).addScaledVector(f0, (1 - u) ** 2).addScaledVector(ctrl, 2 * u * (1 - u)).addScaledVector(tmp, u * u);
      r.scl = s * (1 + 0.22 * Math.sin(Math.PI * u)) * lerp(1, 0.6, smooth(span(u, 0.55, 1)));
      lift.position.set(0, DECK + Math.sin(clock * 3.2) * 0.03, 0); lift.rotation.y = 0; squash.position.y = DECK;
      // leaning into the climb, then nosing down towards the planet
      qPitch.setFromAxisAngle(SIDE, lerp(-0.18, 0.42, smooth(span(u, 0.25, 0.95))));   // about his own side: + is nose down
      qFly.copy(qTurn).multiply(qPitch);
      craft.quaternion.copy(qFly);
      // a soft trail of light off the board's tail
      board.group.localToWorld(rear.set(-0.6, 0, 0));
      for (let i = 0; i < 2; i++) {
        const q = rnd(clock * 37 + i * 3.3);
        fx.emit(rear, tmp2.set((rnd(q * 3) - 0.5) * 0.5, (rnd(q * 5) - 0.3) * 0.5, (rnd(q * 7) - 0.5) * 0.5).multiplyScalar(r.scl),
          { life: 0.5 + q * 0.35, s0: 0.2 * r.scl, s1: 0.6 * r.scl, g: 0.2, drag: 2 });
      }
    } else {
      // into the planet: smaller and smaller, with a turn, and gone
      const d = smooth(span(τ, DIVE, IN));
      pos.copy(goal).addScaledVector(UP, (r.gr ?? 1) * 0.15 * (1 - d));
      r.scl = s * 0.6 * (1 - d);
      qSpin.setFromAxisAngle(UP, d * Math.PI * 1.2);
      craft.quaternion.copy(qFly).premultiply(qSpin);
      if (τ > DIVE + 0.12) once('enter', () => { ev('twinkle'); r.cb.enter?.(); });
      if (τ >= IN) once('in', () => {
        craft.visible = false;
        for (let i = 0; i < 26; i++) { const q = rnd(i * 7.7), an = q * Math.PI * 2; fx.emit(goal, tmp2.set(Math.cos(an) * 2.6, Math.sin(an) * 2.6, 0.6), { life: 0.45 + q * 0.3, s0: 0.35, s1: 1.1, g: 0, drag: 2.2 }); }
      });
    }
    craft.position.copy(pos); craft.scale.setScalar(Math.max(1e-4, r.scl));

    /* the board's glow */
    glowOn = lerp(glowOn, τ < IN ? 1 : 0, 1 - Math.exp(-6 * dt));
    board.wheelMat.emissive.copy(r.A.c); board.wheelMat.emissiveIntensity = glowOn * 1.4; board.rimMat.color.copy(r.A.c).lerp(white, 0.25);
    board.group.localToWorld(rear.set(-0.3, 0, 0));
    glowLight.position.copy(rear).addScaledVector(UP, 0.4 * r.scl); glowLight.color.copy(r.A.c);
    glowLight.intensity = glowOn * (r.A.day ? 1.2 : 3) * r.scl * r.scl;

    if (τ >= END) once('done', () => { r.over = true; r.cb.done?.(); });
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
    else if (run?.over) { fx.update(dt); scene.updateMatrixWorld(true); }
    renderer.render(scene, camera);
    // after the end, the last sparks fade out for a moment, then it stops drawing
    if (run && (!run.over || (run.tail -= dt) > 0)) raf = requestAnimationFrame(frame); else active = false;
  };
  const ro = new ResizeObserver(() => { resize(); if (!active) renderer.render(scene, camera); });
  resize(); mascot.set('happy', true); mascot.still();
  const cast = [craft, fx.mesh];
  cast.forEach(x => { x.visible = false; });
  renderer.softStart(scene, camera);
  ro.observe(canvas);

  const api = {
    play(where, to, { color = '#f7c948', color2 = '#ff9f1c', dark = '#c9921a', day = false } = {}, cb = {}) {
      const rect = where?.();
      if (!rect) { cb.swap?.(); cb.enter?.(); cb.done?.(); return; }
      cancelAnimationFrame(raf);
      const A = { c: new THREE.Color(color), c2: new THREE.Color(color2), dk: new THREE.Color(dark), day: !!day };
      run = { τ: 0, cb, to, fired: new Set(), over: false, tail: 0.6, A, spot: null, scl: 1, gr: 1, dir: 1 };
      resize();
      const spot = run.spot = spotOf(rect);
      run.scl = spot.s;
      target();
      run.dir = goal.x >= spot.feet.x ? 1 : -1;
      // facing the way he'll fly (three-quarters on, so we still see his face), from the page's own turn
      qTurn.copy(spot.align).multiply(new THREE.Quaternion().setFromAxisAngle(UP, run.dir * 1.05));
      qFly.copy(qTurn);
      fx.fireA.copy(A.c).lerp(white, 0.3); fx.fireB.copy(A.c2);
      fx.mat.blending = day ? THREE.NormalBlending : THREE.AdditiveBlending;
      fx.clear(); sq = 0; sqV = 0; glowOn = 0;
      lift.position.set(-3.2 * run.dir, DECK + 0.4, 0.6); squash.position.set(0, 0, 0);
      pos.copy(spot.feet);
      craft.position.copy(spot.feet); craft.quaternion.copy(spot.align); craft.scale.setScalar(spot.s);
      cast.forEach(x => { x.visible = true; }); board.group.visible = false;
      mascot.set('happy', true); mascot.lookAt(0, 0);
      active = true; last = performance.now(); raf = requestAnimationFrame(frame);
    },
    /** hurry: straight to the dive */
    skip() {
      const r = run; if (!r || r.over || r.τ >= DIVE) return;
      once('swap', () => r.cb.swap?.());
      ['whoosh', 'hop', 'on', 'launch'].forEach(n => r.fired.add(n));
      r.τ = DIVE;
    },
    get busy() { return !!run && !run.over; },
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect(); run = null;
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); renderer.dispose();
    },
  };
  return api;
}
