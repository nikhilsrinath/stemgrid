// The onboarding's first build: a real breadboard with a 9 V battery, a red wire and a 470 Ω resistor already in
// place, and Max standing on the board. The learner drags the LED into its glowing holes, then joins two glowing
// holes with the black wire; the circuit closes and the LED lights, run every frame by the real solver
// (@stemgrid/circuit). Little yellow dots then show the current going round the loop. Afterwards skip() swaps the
// resistor for a wire (the LED pops, because it really would) and fix() puts things right.
// Everything is in millimetres; Max is scaled up to stand on the board. Transparent canvas, made for a white page.
//   const b = bench(canvas, { theme, still, onEvent });  b.auto();  b.skip();  b.fix();  b.destroy();
//   onEvent(name): 'grab' | 'drop' | 'placed' | 'wire-start' | 'wired' | 'lit' | 'pop' | 'fixed'
import * as THREE from 'three';
import { buildBattery9v, buildBreadboard, buildJumper, buildLed, buildResistor, placeOnBoard, wireCurve, INSERT_DEPTH, RESISTOR_DROP } from '@stemgrid/parts';
import { Circuit, toElements, holeGrid } from '@stemgrid/circuit';
import { createMascot } from './mascot.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import { actor } from './actor.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k);
const outBack = k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
const RED = '#E3121B';

// The circuit, hole by hole. The battery feeds the top rails; the red wire takes + to column 10; the resistor runs
// 10 → 14; the LED sits 14 (anode, the long leg) → 15 (cathode); the black wire takes column 15 back to the − rail.
const PLACEMENTS = {
  bat: { id: 'bat', part: 'battery9v', holes: { pos: 'T+1', neg: 'T-1' } },
  w1: { id: 'w1', part: 'jumper', value: 'red', holes: { a: 'T+8', b: '10a' } },
  r: { id: 'r', part: 'resistor', value: 470, holes: { a: '10c', b: '14c' } },
  led: { id: 'led', part: 'led', value: 'red', holes: { anode: '14e', cathode: '15e' } },
  w2: { id: 'w2', part: 'jumper', value: 'black', holes: { a: '15a', b: 'T-16' } },
  skip: { id: 'r-skip', part: 'jumper', value: 'yellow', holes: { a: '10c', b: '14c' } },
};
const WIRE_ENDS = ['15a', 'T-16'];
const MAX_AT = new THREE.Vector3(27, 0, 2), MAX_SIZE = 13;
const TRAY = new THREE.Vector3(6, 15, 50);
// where the battery stands: left of the board on wide screens, behind it on tall ones
const LAYOUTS = {
  wide: { battery: new THREE.Vector3(-70, -8.5, -14), turn: 0.45, keep: [[-86, 52, -26], [-56, 0, 6]] },
  tall: { battery: new THREE.Vector3(-30, -8.5, -50), turn: 0.12, keep: [[-46, 52, -58], [-16, 52, -58]] },
};

export function bench(canvas, { theme = 'orange', still = false, onEvent = () => {} } = {}) {
  const T = THEMES[theme], renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.85;
  const key = new THREE.DirectionalLight('#ffffff', 1.7), rim = new THREE.DirectionalLight(T.rim, 0.7);
  key.position.set(-50, 170, 110); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.normalBias = 0.6; key.shadow.bias = -0.0005;
  Object.assign(key.shadow.camera, { left: -110, right: 110, top: 110, bottom: -110, near: 20, far: 420 });
  rim.position.set(80, 90, -120); scene.add(new THREE.HemisphereLight('#ffffff', '#ffe0c2', 0.55), key, rim);
  const table = new THREE.Mesh(new THREE.CircleGeometry(170, 64), new THREE.ShadowMaterial({ color: '#4a3222', opacity: 0.14 }));
  table.rotation.x = -Math.PI / 2; table.position.y = -8.5; table.receiveShadow = true; scene.add(table);

  /* ------------------------------------------------------------------ the board and what's already on it */
  const board = buildBreadboard(); scene.add(board.group);
  board.group.traverse(o => { if (o.isMesh) { o.receiveShadow = true; o.castShadow = true; } });
  const hole = h => board.holePosition(h);
  const parts = {};
  const shade = g => g.traverse(o => { if (o.isMesh) o.castShadow = true; });

  const battery = buildBattery9v(); board.group.add(battery.group); parts.bat = battery;
  let layout = null;
  function standBattery(name) {
    if (layout === name) return; layout = name; const L = LAYOUTS[name];
    battery.group.position.copy(L.battery); battery.group.rotation.y = L.turn; board.group.updateMatrixWorld(true);
    const local = h => battery.group.worldToLocal(board.group.localToWorld(hole(h)));
    battery.setLeadEnds(local('T+1'), local('T-1')); shade(battery.group);
  }
  standBattery('tall');

  const jumper = (p, from = hole(p.holes.a), to = hole(p.holes.b)) => { const j = buildJumper(p.value, from, to); board.group.add(j.group); shade(j.group); return j; };
  parts.w1 = jumper(PLACEMENTS.w1);
  const span = (a, b) => Math.hypot(holeGrid(a).x - holeGrid(b).x, holeGrid(a).y - holeGrid(b).y);
  const resistor = () => { const r = buildResistor(470, span('10c', '14c')); placeOnBoard(r, board, PLACEMENTS.r.holes); shade(r.group); return r; };
  parts.r = resistor();
  const rHome = parts.r.group.position.clone(), rTurn = parts.r.group.rotation.clone();

  /* ------------------------------------------------------------------ the LED: waiting in front, its ghost in the holes */
  const newLed = () => { const l = buildLed('red'); placeOnBoard(l, board, PLACEMENTS.led.holes); shade(l.group); return l; };
  let led = newLed();
  const home = { pos: led.group.position.clone(), rot: led.group.rotation.y };     // where placeOnBoard put it
  const ghost = buildLed('red'); placeOnBoard(ghost, board, PLACEMENTS.led.holes);
  const ghostMats = [];
  ghost.group.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); Object.assign(o.material, { transparent: true, opacity: 0.25, depthWrite: false }); ghostMats.push(o.material); } });
  const grabber = new THREE.Mesh(new THREE.SphereGeometry(11, 16, 12), new THREE.MeshBasicMaterial({ visible: false }));
  grabber.position.y = 14; led.group.add(grabber);

  /* glowing hole markers */
  const ringGeo = new THREE.RingGeometry(1.35, 2.4, 40), dotGeo = new THREE.CircleGeometry(5.2, 40);
  const markers = [];
  function marker(h, color = RED) {
    const g = new THREE.Group(); g.position.copy(hole(h)).setY(0.12);
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, toneMapped: false, depthWrite: false }));
    const glow = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.18, toneMapped: false, depthWrite: false }));
    ring.rotation.x = glow.rotation.x = -Math.PI / 2; g.add(glow, ring); board.group.add(g);
    const m = { g, ring, glow, h, on: 0, want: 1, phase: Math.random() }; markers.push(m); return m;
  }
  const ledMarks = ['14e', '15e'].map(h => marker(h));
  const wireMarks = WIRE_ENDS.map(h => marker(h, '#1c9bf0')); wireMarks.forEach(m => { m.want = 0; });

  /* ------------------------------------------------------------------ Max, standing on the board */
  const mascot = createMascot(); mascot.theme(theme, true);
  mascot.object.traverse(o => { if (o.isMesh) o.castShadow = true; });
  const me = actor(mascot); me.root.position.copy(MAX_AT); me.root.scale.setScalar(MAX_SIZE); scene.add(me.root);
  mascot.set('curious', true);

  /* ------------------------------------------------------------------ the solver */
  let stage = 'led', skipped = false, circuit = null, snap = null, glow = 0, litSaid = false, popped = false;
  const live = () => {
    const ids = ['bat', 'w1', skipped ? 'skip' : 'r'];
    if (stage !== 'led') ids.push('led');
    if (stage === 'done') ids.push('w2');
    return ids.map(k => PLACEMENTS[k]);
  };
  const rewire = keep => { circuit = new Circuit(toElements(live()), keep); snap = circuit.solve(); };
  rewire();

  /* ------------------------------------------------------------------ the current, as dots going round the loop */
  const path = new THREE.CurvePath(), up = (h, y = 0.7) => hole(h).setY(y);
  const line = (a, b) => path.add(new THREE.LineCurve3(a, b));
  const TOP = 13.5;
  const wireLeg = (a, b) => { const A = hole(a).setY(TOP), B = hole(b).setY(TOP); line(up(a), A); path.add(wireCurve(A, B, 4)); line(B, up(b)); };
  const ledTop = 22.5;
  line(up('T+1'), up('T+8')); wireLeg('T+8', '10a'); line(up('10a'), up('10c'));
  line(up('10c'), up('10c', RESISTOR_DROP - INSERT_DEPTH)); line(up('10c', RESISTOR_DROP - INSERT_DEPTH), up('14c', RESISTOR_DROP - INSERT_DEPTH)); line(up('14c', RESISTOR_DROP - INSERT_DEPTH), up('14c'));
  line(up('14c'), up('14e')); line(up('14e'), up('14e', ledTop)); line(up('14e', ledTop), up('15e', ledTop)); line(up('15e', ledTop), up('15e'));
  line(up('15e'), up('15a')); wireLeg('15a', 'T-16'); line(up('T-16'), up('T-1'));
  const BEADS = 46, beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.75, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffc928', toneMapped: false, transparent: true }), BEADS);
  beads.frustumCulled = false; beads.visible = false; board.group.add(beads);
  let flow = 0, flowOn = false, flowU = 0;
  const bead = new THREE.Object3D(), at = new THREE.Vector3();

  /* ------------------------------------------------------------------ little tweens */
  const tweens = [];
  const tween = (dur, fn, done) => { tweens.push({ t: 0, dur, fn, done }); };

  /* ------------------------------------------------------------------ steps */
  const ledFrom = new THREE.Vector3(), trayPos = TRAY.clone();
  let dragging = false, dragMoved = 0, ledState = 'tray', downAt = null;      // tray | drag | fly | home
  led.group.position.copy(trayPos);

  function placeLed(from = led.group.position.clone()) {
    if (ledState === 'fly' || ledState === 'home') return;
    ledState = 'fly'; ledFrom.copy(from);
    const over = home.pos.clone().setY(home.pos.y + 16);
    tween(0.42, k => { const e = smooth(k); led.group.position.lerpVectors(ledFrom, over, e); led.group.position.y += 10 * Math.sin(Math.PI * k) * (ledFrom.distanceTo(over) > 20 ? 1 : 0.2); },
      () => tween(0.2, k => { led.group.position.lerpVectors(over, home.pos, k * k); }, () => {
        led.group.position.copy(home.pos); ledState = 'home'; grabber.removeFromParent();
        ghost.group.visible = false; ledMarks.forEach(m => { m.want = 0; }); wireMarks.forEach(m => { m.want = 1; });
        stage = 'wire'; rewire(circuit.getState()); me.hop(0.35, 'happy'); onEvent('placed');
      }));
  }
  function backToTray() {
    ledState = 'fly'; ledFrom.copy(led.group.position);
    tween(0.45, k => { led.group.position.lerpVectors(ledFrom, trayPos, outBack(k)); }, () => { ledState = 'tray'; });
  }

  let wire = null, wireFrom = null;
  const pointerEnd = new THREE.Vector3();
  function startWire(h) {
    wireFrom = h; const a = hole(h); pointerEnd.copy(a).setY(8);
    wire = buildJumper('black', a, pointerEnd); board.group.add(wire.group); shade(wire.group);
    markers.find(m => m.h === h).want = 0.35; onEvent('wire-start');
  }
  function finishWire() {
    const to = WIRE_ENDS.find(h => h !== wireFrom), A = hole(wireFrom), end = pointerEnd.clone(), B = hole(to);
    wireMarks.forEach(m => { m.want = 0; });
    stage = 'wiring';
    tween(0.18, k => { wire.setEnds(A, end.clone().lerp(B, smooth(k))); }, () => {
      wire.setEnds(A, B); parts.w2 = wire; stage = 'done'; rewire(circuit.getState()); onEvent('wired');
    });
  }

  /* ------------------------------------------------------------------ pointer */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  const aim = e => { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(ndc, camera); };
  const onPlane = y => { plane.constant = -y; return ray.ray.intersectPlane(plane, hit) ? hit : null; };    // world = board space (the board sits at the origin)
  const nearHole = (p, list, r) => list.find(h => { const q = hole(h); return Math.hypot(p.x - q.x, p.z - q.z) < r; });
  const drag = new THREE.Vector3();

  function down(e) {
    if (still) return;
    aim(e); downAt = { x: e.clientX, y: e.clientY }; dragMoved = 0;
    if (stage === 'led' && ledState === 'tray' && ray.intersectObject(grabber).length) {
      dragging = true; ledState = 'drag'; drag.copy(led.group.position); canvas.setPointerCapture(e.pointerId); onEvent('grab'); me.mood('excited'); return;
    }
    if (stage === 'wire') {
      const p = onPlane(0); if (!p) return;
      const h = nearHole(p, WIRE_ENDS, 6.5);
      if (!wire && h) { startWire(h); dragging = true; canvas.setPointerCapture(e.pointerId); return; }
      if (wire && h && h !== wireFrom) { finishWire(); return; }
    }
  }
  function move(e) {
    const r = canvas.getBoundingClientRect();
    me.pointer(clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1), clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1));
    if (downAt) dragMoved = Math.max(dragMoved, Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y));
    aim(e);
    if (ledState === 'drag') {
      const p = onPlane(0); if (!p) return;                                         // the legs go where the pointer is on the board
      drag.copy(p).setY(home.pos.y + 16);
      const d = Math.hypot(drag.x - home.pos.x, drag.z - home.pos.z);
      if (d < 9) drag.lerp(home.pos.clone().setY(home.pos.y + 13), 0.7);                     // a magnet near the holes
      canvas.style.cursor = 'grabbing'; return;                                  // the LED follows it every frame (step)
    }
    if (stage === 'wire' && wire) {
      const p = onPlane(0); if (!p) return;
      const other = WIRE_ENDS.find(h => h !== wireFrom), q = hole(other);
      pointerEnd.copy(p).setY(6);
      if (Math.hypot(p.x - q.x, p.z - q.z) < 7) pointerEnd.copy(q).setY(1);
      wire.setEnds(hole(wireFrom), pointerEnd); return;
    }
    // hover cursor
    if (e.pointerType !== 'touch') {
      let can = false;
      if (stage === 'led' && ledState === 'tray') can = ray.intersectObject(grabber).length > 0;
      else if (stage === 'wire') { const p = onPlane(0); can = !!(p && nearHole(p, WIRE_ENDS, 6.5)); }
      canvas.style.cursor = can ? 'pointer' : '';
    }
  }
  function up_(e) {
    const tap = dragMoved < 6; downAt = null;
    if (ledState === 'drag') {
      dragging = false; canvas.style.cursor = '';
      const miss = Math.hypot(drag.x - home.pos.x, drag.z - home.pos.z);
      if (tap || miss < 13) placeLed(); else { backToTray(); onEvent('drop'); me.mood('curious'); }
      return;
    }
    if (stage === 'wire' && wire && dragging) {
      dragging = false;
      if (!tap) { aim(e); const p = onPlane(0), h = p && nearHole(p, WIRE_ENDS, 7); if (h && h !== wireFrom) finishWire(); }
    }
  }
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up_); canvas.addEventListener('pointercancel', up_);

  /* ------------------------------------------------------------------ camera: fit everything that matters */
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 2000);
  const BASE = [[-41, 0, -27], [41, 0, -27], [-41, 0, 27], [41, 0, 27], [MAX_AT.x, 40, MAX_AT.z], [MAX_AT.x + 12, 26, MAX_AT.z], [TRAY.x - 8, TRAY.y + 12, TRAY.z + 6], [TRAY.x + 8, 0, TRAY.z + 6]];
  const look = new THREE.Vector3(-6, 4, 0), dir = new THREE.Vector3(), tmp = new THREE.Vector3();
  function resize() {
    const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H;
    const tall = camera.aspect < 0.9; standBattery(tall ? 'tall' : 'wide');
    const KEEP = [...BASE, ...LAYOUTS[layout].keep].map(p => new THREE.Vector3(...p));
    dir.set(0.0, tall ? 1.2 : 0.82, 1).normalize();                                     // from the front, looking down
    camera.fov = tall ? 34 : 28; camera.updateProjectionMatrix();
    const tv = Math.tan(camera.fov * Math.PI / 360) * 0.97, th = tv * camera.aspect;
    let lo = 40, hi = 3000;
    for (let i = 0; i < 32; i++) {
      const d = (lo + hi) / 2; camera.position.copy(look).addScaledVector(dir, d); camera.lookAt(look); camera.updateMatrixWorld();
      const fits = KEEP.every(p => { tmp.copy(p).applyMatrix4(camera.matrixWorldInverse); const z = -tmp.z; return z > 0 && Math.abs(tmp.x) / z <= th && Math.abs(tmp.y) / z <= tv; });
      if (fits) hi = d; else lo = d;
    }
    camera.position.copy(look).addScaledVector(dir, hi); camera.lookAt(look); camera.near = hi / 10; camera.far = hi * 4; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }

  /* ------------------------------------------------------------------ every frame */
  const proj = new THREE.Vector3(), head = new THREE.Vector3(), target = new THREE.Vector3();
  let clock = 0;
  function step(dt) {
    clock += dt;
    for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += dt; const k = Math.min(1, w.t / w.dur); w.fn(k); if (k >= 1) { tweens.splice(i, 1); w.done?.(); } }
    if (ledState === 'tray') { led.group.position.copy(trayPos); led.group.position.y += 1.6 * Math.sin(clock * 2.4); led.group.rotation.z = 0.06 * Math.sin(clock * 1.7); }
    else led.group.rotation.z *= 0.8;
    if (ledState === 'drag') led.group.position.lerp(drag, 1 - Math.exp(-22 * dt));
    for (const m of markers) {
      m.on += (m.want - m.on) * (1 - Math.exp(-8 * dt));
      const p = (clock * 0.9 + m.phase) % 1;
      m.g.visible = m.on > 0.01; m.ring.material.opacity = m.on * (0.65 + 0.35 * Math.sin(clock * 5));
      m.glow.material.opacity = m.on * 0.3 * (1 - p); m.glow.scale.setScalar(0.4 + 0.9 * p);
    }
    ghost.group.visible = stage === 'led'; ghostMats.forEach(mt => { mt.opacity = 0.12 + 0.12 * (0.5 + 0.5 * Math.sin(clock * 4)); });

    // the circuit
    snap = circuit.step(dt);
    const L = snap.elements.led, b = L && !L.damaged ? L.brightness ?? 0 : 0;
    glow += (b - glow) * (1 - Math.exp(-(b > glow ? 6 : 14) * dt));
    led.setState({ brightness: glow, damaged: !!L?.damaged }); led.update(dt);
    if (snap.events.some(ev => ev.id === 'led' && ev.kind === 'pop') && !popped) { popped = true; flowOn = false; me.mood('surprised'); onEvent('pop'); }
    if (!litSaid && b > 0.3 && !skipped) { litSaid = true; flowOn = true; onEvent('lit'); }

    // the dots
    const amps = L && !L.damaged ? L.current : 0;
    flow += ((flowOn && amps > 0.002 ? 1 : 0) - flow) * (1 - Math.exp(-4 * dt));
    beads.visible = flow > 0.02; beads.material.opacity = flow;
    if (beads.visible) {
      flowU = (flowU + dt * 0.055 * clamp(amps / 0.015, 0.3, 3)) % 1;
      for (let i = 0; i < BEADS; i++) {
        path.getPointAt((flowU + i / BEADS) % 1, at); bead.position.copy(at); bead.scale.setScalar(0.85 + 0.25 * Math.sin(clock * 6 + i)); bead.updateMatrix(); beads.setMatrixAt(i, bead.matrix);
      }
      beads.instanceMatrix.needsUpdate = true;
    }

    // Max watches what matters
    if (ledState === 'drag' || ledState === 'tray' || ledState === 'fly') target.copy(led.group.position);
    else if (stage === 'wire') target.copy(wire ? pointerEnd : hole(WIRE_ENDS[0]));
    else target.copy(home.pos).setY(home.pos.y + 25);
    me.root.updateMatrixWorld(true); head.set(0, 2.1, 0).applyMatrix4(me.root.matrixWorld);
    proj.copy(target).project(camera); const hp = head.clone().project(camera);
    me.look(clamp((proj.x - hp.x) * 2.2, -1, 1), clamp((hp.y - proj.y) * 2.2, -1, 1));
    me.face(clamp(Math.atan2(target.x - MAX_AT.x, target.z - MAX_AT.z) * 0.45, -0.75, 0.75));
    me.update(dt, camera);
    scene.updateMatrixWorld(true);
  }

  let last = 0, running = false, raf = 0, seen = true;
  const frame = now => { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame); };
  const gate = () => { const go = seen && !document.hidden; if (go === running) return; running = go; cancelAnimationFrame(raf); if (go) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => { resize(); renderer.render(scene, camera); });
  const io = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; gate(); });
  resize(); step(0); renderer.render(scene, camera);
  renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate); gate();

  const api = {
    get stage() { return stage; },
    get ready() { return renderer.ready; },
    get reading() { const L = snap?.elements.led; return { ma: L ? L.current * 1000 : 0, lit: glow > 0.3, popped }; },
    /** does the current step for the learner */
    auto() {
      if (stage === 'led' && ledState === 'tray') placeLed();
      else if (stage === 'wire') { if (!wire) startWire(WIRE_ENDS[0]); pointerEnd.copy(hole(WIRE_ENDS[0])).setY(10); finishWire(); }
    },
    /** take the resistor out and put a plain wire in its place */
    skip() {
      if (stage !== 'done' || skipped) return;
      skipped = true; flowOn = false; const r = parts.r.group, from = rHome.clone();
      tween(0.55, k => { r.position.copy(from).add(new THREE.Vector3(30 * smooth(k), 34 * Math.sin(Math.PI * k * 0.8) + 10 * k, 18 * k)); r.rotation.z = k * 2.2; }, () => { r.visible = false; });
      const y = buildJumper('yellow', hole('10c'), hole('14c')); board.group.add(y.group); shade(y.group); parts.skip = y; y.group.position.y = 40;
      tween(0.4, () => {}, () => tween(0.3, k => { y.group.position.y = 40 * (1 - k * k); }, () => { y.group.position.y = 0; rewire(circuit.getState()); }));
    },
    /** a new LED, the resistor back, the yellow wire gone */
    fix() {
      if (!skipped) return;
      skipped = false; popped = false; litSaid = false; glow = 0;
      const y = parts.skip, r = parts.r.group;
      tween(0.3, k => { y.group.position.y = 40 * k * k; }, () => { y.dispose(); parts.skip = null; });
      const old = led; tween(0.3, k => { old.group.position.y = home.pos.y + 50 * k * k; }, () => old.dispose());
      led = newLed(); const lp = led.group.position.clone(); led.group.position.y += 60;
      r.visible = true; r.rotation.copy(rTurn); const rTo = rHome.clone();
      r.position.copy(rTo); r.position.y += 60;
      tween(0.35, () => {}, () => {
        tween(0.35, k => { led.group.position.y = lp.y + 60 * (1 - k * k); r.position.y = rTo.y + 60 * (1 - k * k); }, () => {
          led.group.position.copy(lp); r.position.copy(rTo);
          rewire({ ...circuit.getState(), damaged: {}, heat: {} }); flowOn = true; litSaid = true; me.hop(0.4, 'happy'); onEvent('fixed');
        });
      });
    },
    flow(on) { flowOn = on; },
    mood: id => me.mood(id), say: ms => me.say(ms), hop: (h, m) => me.hop(h, m), jump: m => me.jump(m),
    destroy() {
      seen = false; gate(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate);
      canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up_); canvas.removeEventListener('pointercancel', up_);
      Object.values(parts).forEach(p => p?.dispose()); led.dispose(); ghost.dispose(); wire?.dispose(); board.dispose();
      ghostMats.forEach(m => m.dispose()); markers.forEach(m => { m.ring.material.dispose(); m.glow.material.dispose(); });
      ringGeo.dispose(); dotGeo.dispose(); beads.geometry.dispose(); beads.material.dispose();
      scene.traverse(o => { if (!o.isMesh || o.geometry?.userData?.shared) return; }); renderer.dispose();
      mascot.object.traverse(o => { o.geometry?.dispose(); for (const m of [o.material].flat()) m?.dispose?.(); });
    },
  };
  return api;
}
