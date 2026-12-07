// The onboarding's first build: a simple circuit drawn flat on a white board (one loop of lines, like a diagram in a
// book), with real 3D parts. Three dashed spots on the loop wait for the battery, the resistor and the LED, which sit
// in a tray below. The learner drags each part onto its spot (a wrong spot bounces it back, and Max says which part
// goes there); then flips the knife switch, the gap in the loop closes, current runs round the lines and the LED
// lights. The real solver (@stemgrid/circuit) runs every frame, so the light, the current and the pop are real.
// The switch keeps working afterwards. skip() swaps the resistor for a plain wire (the LED pops, because it really
// would) and fix() puts things right. Max isn't in this scene: the page's own Max (Max.tsx) stands beside it, facing
// the learner, and reacts to these events (seen from above, a Max on the board would show only the top of his head).
// Everything is in millimetres; the board's top is y = 0. Transparent canvas, made for a white page.
//   const b = bench(canvas, { theme, still, onEvent });  b.auto();  b.skip();  b.fix();  b.destroy();
//   onEvent(name, detail): 'grab' (part) | 'near' (part) | 'drop' (part: let go away from any spot)
//     | 'wrong' (the slot's part: dropped on another part's spot) | 'placed' (part) | 'ready' (every part is in)
//     | 'switch' ('on' | 'off') | 'lit' | 'pop' | 'fixed'
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildJumper, buildLed, buildResistor, materials as PM } from '@stemgrid/parts';
import { Circuit } from '@stemgrid/circuit';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k);
const easeOut = k => 1 - (1 - k) ** 3, easeIn = k => k * k * k;

/* ------------------------------------------------------------------ the drawing (x right, z down the screen) */
const LOOP = { x: 62, z: 32 };                       // the loop's corners
const LINE = 3.4;                                    // how wide the drawn lines are
const RS = 2.6, LS = 2.6;                            // the resistor and LED are drawn bigger than life
// each part's spot on the loop: where it sits, and the two ends of its gap in the line
const SLOTS = {
  battery: { at: V(-LOOP.x, 0, 0), gap: [V(-LOOP.x, 0, -25), V(-LOOP.x, 0, 25)], box: [24, 62] },
  resistor: { at: V(0, 0, -LOOP.z), gap: [V(-17, 0, -LOOP.z), V(17, 0, -LOOP.z)], box: [46, 18] },
  led: { at: V(LOOP.x, 0, 0), gap: [V(LOOP.x, 0, -3.3), V(LOOP.x, 0, 3.3)], box: [22, 28] },
};
const SWITCH = { at: V(0, 0, LOOP.z), half: 11 };
// the parts tray: beside the loop on wide screens, below it on tall ones. panel: [x, z, width, depth]
const TRAYS = {
  wide: { battery: V(136, 0, -26), resistor: V(136, 0, 2), led: V(136, 0, 28), panel: [104, -48, 64, 96] },
  tall: { battery: V(-46, 0, 64), resistor: V(4, 0, 64), led: V(48, 0, 64), panel: [-80, 48, 160, 32] },
};
// what the camera keeps in the picture: the loop with its labels
const DRAWING = { x0: -LOOP.x - 46, x1: LOOP.x + 34, z0: -LOOP.z - 22, z1: LOOP.z + 34 };
const PARTS = ['battery', 'resistor', 'led'];
// the drawn lines between the gaps, in the order the current goes round
const LINES = [
  [V(-LOOP.x, 0, -25), V(-LOOP.x, 0, -LOOP.z), V(-17, 0, -LOOP.z)],
  [V(17, 0, -LOOP.z), V(LOOP.x, 0, -LOOP.z), V(LOOP.x, 0, -3.3)],
  [V(LOOP.x, 0, 3.3), V(LOOP.x, 0, LOOP.z), V(SWITCH.half, 0, LOOP.z)],
  [V(-SWITCH.half, 0, LOOP.z), V(-LOOP.x, 0, LOOP.z), V(-LOOP.x, 0, 25)],
];

/* ------------------------------------------------------------------ textures */
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// the drawing's print, on a clear background: a dashed outline and a name at every spot, and the + and − marks
const PRINT = { x0: -120, x1: 120, z0: -60, z1: 56 };
function printTex() {
  const PX = 8, W = (PRINT.x1 - PRINT.x0) * PX, H = (PRINT.z1 - PRINT.z0) * PX;
  const X = x => (x - PRINT.x0) * PX, Z = z => (z - PRINT.z0) * PX;
  return canvasTex(W, H, (g) => {
    const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
    g.setLineDash([3 * PX, 2.2 * PX]); g.lineWidth = 1.1 * PX; g.strokeStyle = '#94a0b4';
    for (const s of Object.values(SLOTS)) { const [w, d] = s.box; rr(X(s.at.x - w / 2), Z(s.at.z - d / 2), w * PX, d * PX, 4 * PX); g.stroke(); }
    g.setLineDash([]);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#5f6878'; g.font = `800 ${6 * PX}px Poppins, Arial, sans-serif`;
    g.fillText('BATTERY', X(-LOOP.x - 32), Z(0)); g.fillText('RESISTOR', X(0), Z(-LOOP.z - 15)); g.fillText('LED', X(LOOP.x + 22), Z(0));
    g.fillText('SWITCH', X(0), Z(LOOP.z + 13));
    g.font = `800 ${8 * PX}px Poppins, Arial, sans-serif`;
    g.fillStyle = '#e3262d'; g.fillText('+', X(-LOOP.x - 9), Z(-24)); g.fillText('+', X(LOOP.x + 9), Z(-6));
    g.fillStyle = '#4b5361'; g.fillText('−', X(-LOOP.x - 9), Z(24)); g.fillText('−', X(LOOP.x + 9), Z(6));
  });
}
// the table: a faint dot grid that runs off every edge, so there's no board edge to waste space on
const dotTex = () => { const t = canvasTex(64, 64, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#dde2ea'; g.beginPath(); g.arc(32, 32, 4.5, 0, Math.PI * 2); g.fill(); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(250, 250); return t; };
const trayTex = (w, d) => canvasTex(w * 8, d * 8, g => {
  g.fillStyle = '#eef1f6'; g.beginPath(); g.roundRect(0, 0, w * 8, d * 8, 72); g.fill();
  g.fillStyle = '#9ca5b4'; g.font = '800 40px Poppins, Arial, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText('PARTS', 40, 30);
});

/** A closed polyline you can walk along by distance (the current's loop). */
class Path {
  constructor(pts) { this.pts = pts; this.cum = [0]; for (let i = 1; i < pts.length; i++) this.cum.push(this.cum[i - 1] + pts[i].distanceTo(pts[i - 1])); }
  get length() { return this.cum[this.cum.length - 1] || 0; }
  at(d, out) {
    const c = this.cum, n = c.length, L = c[n - 1]; d = ((d % L) + L) % L; let lo = 0, hi = n - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (c[m] <= d) lo = m; else hi = m; }
    return out.lerpVectors(this.pts[lo], this.pts[hi], (d - c[lo]) / (c[hi] - c[lo] || 1));
  }
}

/* ------------------------------------------------------------------ a battery that reads like the drawing: + at one end, − at the other */
function buildCell(keep) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const R = 8.2, L = 46;
  // the label wraps round the can: a yellow band at the + end, and "9V" four times so it shows from any side
  const label = keep(canvasTex(1024, 256, (x, w, h) => {
    x.fillStyle = '#1d1e23'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffc21a'; x.fillRect(0, 0, w, h * 0.3);
    x.fillStyle = '#ff8303'; x.fillRect(0, h * 0.3, w, h * 0.025);
    x.fillStyle = '#ffffff'; x.font = '800 96px Poppins, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i < 4; i++) { x.save(); x.translate(w * (i + 0.5) / 4, h * 0.66); x.rotate(Math.PI / 2); x.fillText('9V', 0, 0); x.restore(); }
  }));
  label.wrapS = THREE.RepeatWrapping;
  const mat = keep(new THREE.MeshPhysicalMaterial({ map: label, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.3 }));
  const can = new THREE.Mesh(keep(new THREE.CylinderGeometry(R, R, L, 48, 1, true)), mat); body.add(can);
  const capT = new THREE.Mesh(keep(new THREE.CylinderGeometry(R, R, 0.8, 48)), PM.metalSteel); capT.position.y = L / 2 + 0.4; body.add(capT);
  const nub = new THREE.Mesh(keep(new THREE.CylinderGeometry(3.4, 3.6, 3.2, 32)), PM.metalSteel); nub.position.y = L / 2 + 2.4; body.add(nub);
  const capB = new THREE.Mesh(keep(new THREE.CylinderGeometry(R - 0.4, R - 0.4, 0.8, 48)), PM.metalSteel); capB.position.y = -L / 2 - 0.4; body.add(capB);
  body.rotation.x = -Math.PI / 2;                    // lying down, + toward −z
  return { group: g, radius: R };
}

export function bench(canvas, { theme = 'orange', still = false, onEvent = () => {} } = {}) {
  const T = THEMES[theme] ?? THEMES.orange, renderer = sharedRenderer(canvas);
  const calm = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const own = []; const keep = x => { own.push(x); return x; };
  const scene = new THREE.Scene();
  scene.environment = renderer.env; scene.environmentIntensity = 0.85;
  const key = new THREE.DirectionalLight('#ffffff', 1.6), rim = new THREE.DirectionalLight(T.rim, 0.5);
  key.position.set(-60, 220, 90); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.normalBias = 0.5; key.shadow.bias = -0.0005;
  Object.assign(key.shadow.camera, { left: -140, right: 140, top: 130, bottom: -130, near: 20, far: 500 });
  rim.position.set(90, 120, -140); scene.add(new THREE.HemisphereLight('#ffffff', '#ffe8d2', 0.6), key, rim);
  const shade = g => g.traverse(o => { if (o.isMesh) o.castShadow = true; });

  /* ------------------------------------------------------------------ the board and its drawing */
  const table = new THREE.Mesh(keep(new THREE.PlaneGeometry(2000, 2000)), keep(new THREE.MeshStandardMaterial({ map: keep(dotTex()), roughness: 0.9 })));
  table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);
  const print = new THREE.Mesh(keep(new THREE.PlaneGeometry(PRINT.x1 - PRINT.x0, PRINT.z1 - PRINT.z0)), keep(new THREE.MeshStandardMaterial({ map: keep(printTex()), transparent: true, roughness: 0.8, depthWrite: false })));
  print.rotation.x = -Math.PI / 2; print.position.set((PRINT.x0 + PRINT.x1) / 2, 0.03, (PRINT.z0 + PRINT.z1) / 2); print.receiveShadow = true; scene.add(print);
  // the tray's panel, for each layout; it fades away once it's empty
  const trayPanels = {};
  for (const [name, t] of Object.entries(TRAYS)) {
    const [x, z, w, d] = t.panel, m = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, d)), keep(new THREE.MeshStandardMaterial({ map: keep(trayTex(w, d)), transparent: true, roughness: 0.8, depthWrite: false })));
    m.rotation.x = -Math.PI / 2; m.position.set(x + w / 2, 0.05, z + d / 2); m.receiveShadow = true; m.visible = false; scene.add(m); trayPanels[name] = m;
  }
  let layout = 'wide', tray = TRAYS.wide, trayShown = 1;

  // the lines: flat strips with round corners, dark until current runs through them
  const lineMat = keep(new THREE.MeshStandardMaterial({ color: '#2f3542', roughness: 0.5, emissive: '#ffb000', emissiveIntensity: 0 }));
  const jointGeo = keep(new THREE.CylinderGeometry(LINE / 2, LINE / 2, 0.6, 24));
  for (const pts of LINES) {
    for (let k = 0; k < pts.length; k++) {
      const j = new THREE.Mesh(jointGeo, lineMat); j.position.copy(pts[k]).setY(0.3); j.receiveShadow = true; scene.add(j);
      if (k === pts.length - 1) break;
      const a = pts[k], b = pts[k + 1], len = a.distanceTo(b);
      const m = new THREE.Mesh(keep(new THREE.BoxGeometry(len, 0.6, LINE)), lineMat);
      m.position.copy(a).lerp(b, 0.5).setY(0.3); m.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); m.receiveShadow = true; scene.add(m);
    }
  }
  // shiny pads at every gap, where a part touches the line; they flash green when it goes in
  const padGeo = keep(new THREE.CylinderGeometry(3.1, 3.1, 0.9, 28));
  const pads = [];
  for (const [id, s] of Object.entries(SLOTS)) for (const p of s.gap) {
    const m = new THREE.Mesh(padGeo, keep(new THREE.MeshStandardMaterial({ color: '#d4d8dd', metalness: 1, roughness: 0.3, emissive: '#22c55e', emissiveIntensity: 0 })));
    m.position.copy(p).setY(0.45); scene.add(m); pads.push({ m, id, flash: 0 });
  }
  // a soft glow over a spot while its part is on its way
  for (const s of Object.values(SLOTS)) {
    const [w, d] = s.box;
    s.glow = keep(new THREE.MeshBasicMaterial({ color: '#1c9bf0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
    const m = new THREE.Mesh(keep(new THREE.PlaneGeometry(w + 4, d + 4)), s.glow); m.rotation.x = -Math.PI / 2; m.position.copy(s.at).setY(0.08); scene.add(m);
    s.on = 0; s.want = 0; s.near = 0;
  }

  /* ------------------------------------------------------------------ the knife switch */
  const sw = { closed: false, angle: 0.95, glow: 0, busy: false };
  const swGroup = new THREE.Group(); swGroup.position.copy(SWITCH.at); scene.add(swGroup);
  const swBase = new THREE.Mesh(keep(new RoundedBoxGeometry(30, 2.4, 9, 3, 1)), keep(new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.45, clearcoat: 0.4 })));
  swBase.position.y = 1.2; swGroup.add(swBase);
  const postGeo = keep(new RoundedBoxGeometry(3.2, 7, 4.2, 2, 0.6));
  const hinge = new THREE.Mesh(postGeo, PM.metalSteel); hinge.position.set(-SWITCH.half, 5.5, 0); swGroup.add(hinge);
  const clip = new THREE.Mesh(postGeo, PM.metalSteel); clip.position.set(SWITCH.half, 5.5, 0); swGroup.add(clip);
  const blade = new THREE.Group(); blade.position.set(-SWITCH.half, 7.6, 0); swGroup.add(blade);
  const bladeBar = new THREE.Mesh(keep(new RoundedBoxGeometry(SWITCH.half * 2 + 2, 1.1, 2.6, 2, 0.4)), PM.metalAluminium); bladeBar.position.x = SWITCH.half; blade.add(bladeBar);
  const handleMat = keep(new THREE.MeshPhysicalMaterial({ color: '#e3262d', roughness: 0.35, clearcoat: 0.6, emissive: '#ff6a4a', emissiveIntensity: 0 }));
  const handle = new THREE.Mesh(keep(new THREE.CapsuleGeometry(2.2, 5, 8, 20)), handleMat); handle.rotation.z = Math.PI / 2; handle.position.set(SWITCH.half * 2 + 4.5, 0, 0); blade.add(handle);
  const swHit = new THREE.Mesh(keep(new THREE.BoxGeometry(46, 30, 22)), keep(new THREE.MeshBasicMaterial({ visible: false }))); swHit.position.set(3, 10, 0); swGroup.add(swHit);
  shade(swGroup);

  /* ------------------------------------------------------------------ the parts, waiting in the tray */
  const parts = {};
  const grabGeo = keep(new THREE.SphereGeometry(1, 12, 10)), grabMat = keep(new THREE.MeshBasicMaterial({ visible: false }));
  function holder(id, obj, size, placedTurn, trayTurn) {
    const g = new THREE.Group(); g.add(obj); scene.add(g);
    const grab = new THREE.Mesh(grabGeo, grabMat); grab.scale.setScalar(size); grab.position.y = 4; g.add(grab);
    const p = { id, g, obj, grab, placedTurn, trayTurn, state: 'tray', pos: tray[id].clone(), turn: trayTurn, hover: 0, pop: 0, bob: Math.random() * 6 };
    parts[id] = p; return p;
  }
  const cell = buildCell(keep); cell.group.position.y = cell.radius; shade(cell.group);
  holder('battery', cell.group, 26, 0, Math.PI / 2);
  const newResistor = () => {
    const r = buildResistor(470, 34 / (2.54 * RS)); r.group.scale.setScalar(RS); r.group.position.y = 1.25 * RS; shade(r.group); return r;
  };
  let resistor = newResistor();
  holder('resistor', resistor.group, 22, 0, 0);
  const newLed = () => {
    const l = buildLed('red'); l.group.scale.setScalar(LS); l.group.position.y = 1.2; shade(l.group);
    l.group.traverse(o => { if (o.isMesh && o.geometry?.parameters?.height >= 20) o.scale.y = 0.06; });   // legs: just a stub onto the pads
    return l;
  };
  let led = newLed();
  holder('led', led.group, 20, -Math.PI / 2, -Math.PI / 2);
  const ledLight = new THREE.PointLight('#ff3b2e', 0, 110, 1.6); ledLight.position.set(LOOP.x, 26, 0); scene.add(ledLight);
  // a pulsing ring under the part to pick up next
  const cue = new THREE.Mesh(keep(new THREE.RingGeometry(14, 16.5, 48)), keep(new THREE.MeshBasicMaterial({ color: '#1c9bf0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })));
  cue.rotation.x = -Math.PI / 2; cue.position.y = 0.12; scene.add(cue);
  const applyPart = p => { p.g.position.copy(p.pos); p.g.rotation.y = p.turn; p.g.scale.setScalar(1 + 0.07 * p.hover + 0.1 * p.pop); };
  Object.values(parts).forEach(applyPart);

  /* ------------------------------------------------------------------ the current, as dots round the loop */
  const loop = new Path([V(-LOOP.x, 0, -25), V(-LOOP.x, 0, -LOOP.z), V(LOOP.x, 0, -LOOP.z), V(LOOP.x, 0, LOOP.z), V(-LOOP.x, 0, LOOP.z), V(-LOOP.x, 0, 25), V(-LOOP.x, 0, -25)].map(p => p.setY(1.6)));
  const BEADS = 54, beadMat = keep(new THREE.MeshBasicMaterial({ color: '#ffc21a', toneMapped: false, transparent: true }));
  const beads = new THREE.InstancedMesh(keep(new THREE.SphereGeometry(1.25, 12, 10)), beadMat, BEADS);
  beads.frustumCulled = false; beads.visible = false; scene.add(beads);
  const bead = new THREE.Object3D(), at = V();

  /* ------------------------------------------------------------------ the circuit */
  let skipped = false, circuit = null, snap = null, glow = 0, litSaid = false, popped = false, readySaid = false;
  const placed = id => parts[id].state === 'in';
  const allIn = () => PARTS.every(placed);
  function specs() {
    const s = [{ kind: 'switch', id: 'sw', a: 'S1', b: 'S2', closed: sw.closed },
      { kind: 'wire', id: 'l1', a: 'P', b: 'RA' }, { kind: 'wire', id: 'l2', a: 'RB', b: 'LA' }, { kind: 'wire', id: 'l3', a: 'LK', b: 'S1' }, { kind: 'wire', id: 'l4', a: 'S2', b: 'N' }];
    if (placed('battery')) s.push({ kind: 'battery', id: 'bat', pos: 'P', neg: 'N', volts: 9, internalOhms: 1.8 });
    if (skipped) s.push({ kind: 'wire', id: 'skip', a: 'RA', b: 'RB' });
    else if (placed('resistor')) s.push({ kind: 'resistor', id: 'r', a: 'RA', b: 'RB', ohms: 470, ratingW: 0.25 });
    if (placed('led')) s.push({ kind: 'led', id: 'led', anode: 'LA', cathode: 'LK', color: 'red' });
    return s;
  }
  const rewire = mem => { circuit = new Circuit(specs(), mem); snap = circuit.solve(); };

  /* ------------------------------------------------------------------ tweens */
  const tweens = [];
  const tween = (dur, fn, done) => { tweens.push({ t: 0, dur, fn, done }); };
  const wait = (dur, done) => tween(dur, () => {}, done);

  /* ------------------------------------------------------------------ placing parts, flipping the switch */
  function slotDrop(p) {                                // the part lands on its spot and clicks in
    const s = SLOTS[p.id], from = p.pos.clone(), over = s.at.clone().setY(10), turn0 = p.turn;
    p.state = 'fly';
    tween(0.16, k => { const e = easeOut(k); p.pos.lerpVectors(from, over, e); p.turn = turn0 + (p.placedTurn - turn0) * e; },
      () => tween(0.12, k => { p.pos.lerpVectors(over, s.at, easeIn(k)); }, () => {
        p.pos.copy(s.at); p.turn = p.placedTurn; p.state = 'in'; p.pop = 1; s.want = 0;
        pads.filter(q => q.id === p.id).forEach(q => { q.flash = 1; });
        kick(0.7);
        rewire(circuit.getState()); onEvent('placed', p.id);
        if (allIn() && !readySaid) { readySaid = true; wait(0.4, () => onEvent('ready')); }
      }));
  }
  function flyTo(p) {                                    // Show me, or a tap: the part flies from the tray to its spot
    const s = SLOTS[p.id], from = p.pos.clone(), over = s.at.clone().setY(10), turn0 = p.turn;
    p.state = 'fly'; s.want = 1;
    tween(0.6, k => { const e = smooth(k); p.pos.lerpVectors(from, over, e); p.pos.y += 22 * Math.sin(Math.PI * k); p.turn = turn0 + (p.placedTurn - turn0) * e; }, () => slotDrop(p));
  }
  function backToTray(p) {
    const from = p.pos.clone(), to = tray[p.id].clone(), turn0 = p.turn;
    p.state = 'fly';
    tween(0.45, k => { const e = easeOut(k); p.pos.lerpVectors(from, to, e); p.pos.y += 12 * Math.sin(Math.PI * k); p.turn = turn0 + (p.trayTurn - turn0) * e; }, () => { p.state = 'tray'; });
  }
  function flip(to = !sw.closed) {
    if (!allIn() || sw.busy || popped) return;
    sw.busy = true; const a0 = sw.angle, a1 = to ? 0 : 0.95;
    tween(0.24, k => { sw.angle = a0 + (a1 - a0) * (to ? easeIn(k) : easeOut(k)); }, () => {
      sw.angle = a1; sw.closed = to; sw.busy = false; kick(to ? 0.9 : 0.4);
      rewire(circuit.getState()); onEvent('switch', to ? 'on' : 'off');
    });
  }

  /* ------------------------------------------------------------------ pointer */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(V(0, 1, 0), 0), hit = V();
  const aim = e => { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(ndc, camera); };
  const onBoard = (y = 0) => { plane.constant = -y; return ray.ray.intersectPlane(plane, hit) ? hit : null; };
  const pointer = { x: 0, y: 0 };
  let hover = null, drag = null, downAt = null, downOn = null;
  function pick() {
    for (const p of Object.values(parts)) if (p.state === 'tray' && ray.intersectObject(p.grab).length) return { kind: 'part', p };
    if (allIn() && !popped && ray.intersectObject(swHit).length) return { kind: 'switch' };
    return null;
  }
  const nearest = (x, z) => {                          // the empty spot nearest the pointer, if it's close
    let best = null, bd = 1e9;
    for (const [id, s] of Object.entries(SLOTS)) { if (placed(id)) continue; const d = Math.hypot((x - s.at.x) / (s.box[0] / 2 + 10), (z - s.at.z) / (s.box[1] / 2 + 10)); if (d < bd) { bd = d; best = id; } }
    return best && bd < 1 ? best : null;
  };
  function down(e) {
    if (still) return;
    aim(e); downAt = { x: e.clientX, y: e.clientY, moved: 0 }; downOn = pick();
    if (downOn?.kind === 'part') {
      const p = downOn.p; p.state = 'drag'; drag = { p, to: p.pos.clone().setY(14), over: null };
      SLOTS[p.id].want = 1; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing';
      onEvent('grab', p.id);
    }
  }
  function move(e) {
    const r = canvas.getBoundingClientRect();
    pointer.x = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); pointer.y = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
    if (downAt) downAt.moved = Math.max(downAt.moved, Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y));
    aim(e);
    if (drag) {
      const q = onBoard(8); if (!q) return;                                 // where the pointer is at about the parts' height
      const x = clamp(q.x, -160, 160), z = clamp(q.z, -90, 100);
      const over = nearest(x, z), mine = over === drag.p.id;
      drag.to.set(mine ? SLOTS[over].at.x : x, mine ? 7 : 14, mine ? SLOTS[over].at.z : z);
      if (mine && drag.over !== over) onEvent('near', drag.p.id);
      drag.over = over; SLOTS[drag.p.id].near = mine ? 1 : 0;
      return;
    }
    if (e.pointerType !== 'touch') { hover = still ? null : pick(); canvas.style.cursor = hover ? (hover.kind === 'part' ? 'grab' : 'pointer') : ''; }
  }
  function up_(e) {
    const tap = !downAt || downAt.moved < 6; downAt = null;
    if (drag) {
      const { p, over } = drag; drag = null; canvas.style.cursor = ''; SLOTS[p.id].near = 0;
      if (over === p.id) slotDrop(p);
      else if (tap) flyTo(p);
      else {
        SLOTS[p.id].want = 0; backToTray(p);
        if (over) onEvent('wrong', over); else onEvent('drop', p.id);
      }
      return;
    }
    if (!tap || !downOn) return;
    aim(e); const now = pick(); if (now?.kind !== downOn.kind) return;
    if (now.kind === 'switch') flip();
    downOn = null;
  }
  function leave() { if (!drag) { hover = null; canvas.style.cursor = ''; } }
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up_); canvas.addEventListener('pointercancel', up_); canvas.addEventListener('pointerleave', leave);

  /* ------------------------------------------------------------------ the camera: from above, on springs */
  const camera = new THREE.PerspectiveCamera(24, 1, 1, 4000);
  const tmp = V(), dirV = V(), up = V(0, 1, 0), offV = V(), look = V(), leanTo = V();
  let home = null, tall = false;
  const trayBusy = () => Object.values(parts).some(p => p.state !== 'in');
  function fit() {
    const pts = [[DRAWING.x0, DRAWING.z0], [DRAWING.x1, DRAWING.z0], [DRAWING.x0, DRAWING.z1], [DRAWING.x1, DRAWING.z1]];
    if (trayBusy()) { const [x, z, w, d] = tray.panel; pts.push([x, z], [x + w, z], [x, z + d], [x + w, z + d]); }
    const keepPts = pts.map(([x, z]) => V(x, 0, z));
    const box = new THREE.Box3(); keepPts.forEach(p => box.expandByPoint(p));
    const c = box.getCenter(V()).setY(0), e = (tall ? 62 : 55) * Math.PI / 180;
    dirV.set(0, Math.sin(e), Math.cos(e));
    const tv = Math.tan(camera.fov * Math.PI / 360) * 0.95, th = tv * camera.aspect * 0.97;
    let lo = 40, hi = 5000;
    for (let i = 0; i < 30; i++) {
      const d = (lo + hi) / 2; camera.position.copy(c).addScaledVector(dirV, d); camera.lookAt(c); camera.updateMatrixWorld();
      const fits = keepPts.every(p => { tmp.copy(p).applyMatrix4(camera.matrixWorldInverse); const z = -tmp.z; return z > 0 && Math.abs(tmp.x) / z <= th && Math.abs(tmp.y) / z <= tv; });
      if (fits) hi = d; else lo = d;
    }
    return { look: c, pos: c.clone().addScaledVector(dirV, hi) };
  }
  const cam = { pos: V(), look: V(), vp: V(), vl: V(), lean: V(), vlean: V(), dolly: 0, shake: 0, set: false, focus: null, focusUntil: 0 };
  const springTo = (x, v, to, w, dt) => {
    for (let i = 0, n = Math.ceil(dt / 0.008); i < n; i++) { const h = dt / n; v.addScaledVector(tmp.copy(to).sub(x).multiplyScalar(w * w).addScaledVector(v, -2 * w), h); x.addScaledVector(v, h); }
  };
  const kick = (k = 1) => { if (!calm) cam.shake = Math.max(cam.shake, k); };
  const focusOn = (p, s) => { cam.focus = p.clone(); cam.focusUntil = clock + s; };
  function resize() {
    const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; tall = camera.aspect < 1.25;
    const name = tall ? 'tall' : 'wide';
    if (name !== layout || !trayPanels[name].visible) {                  // the tray moves with the layout
      layout = name; tray = TRAYS[name]; trayPanels.wide.visible = name === 'wide'; trayPanels.tall.visible = name === 'tall';
      for (const p of Object.values(parts)) if (p.state === 'tray') p.pos.copy(tray[p.id]);
    }
    camera.fov = tall ? 28 : 22; camera.updateProjectionMatrix(); home = fit();
    if (!cam.set) {                                   // the opening: a little higher, further and turned, settling in
      cam.set = true; cam.look.copy(home.look); cam.pos.copy(home.pos);
      if (!calm) cam.pos.sub(home.look).multiplyScalar(1.3).applyAxisAngle(up, 0.3).add(home.look);
    }
    place(0);
  }
  function place(dt) {
    leanTo.set(0, 0, 0); let dollyTo = 0;
    if (drag) { leanTo.copy(drag.p.pos).sub(home.look).multiplyScalar(0.12); dollyTo = 0.06; }
    else if (cam.focus && clock < cam.focusUntil) { leanTo.copy(cam.focus).sub(home.look).multiplyScalar(0.3); dollyTo = 0.16; }
    else if (hover?.kind === 'part') { leanTo.copy(hover.p.pos).sub(home.look).multiplyScalar(0.04); dollyTo = 0.02; }
    leanTo.y = 0; if (calm) { leanTo.multiplyScalar(0.3); dollyTo *= 0.3; }
    if (dt > 0) {
      springTo(cam.lean, cam.vlean, leanTo, 3, dt); cam.dolly += (dollyTo - cam.dolly) * (1 - Math.exp(-3.5 * dt));
      springTo(cam.look, cam.vl, home.look, calm ? 6 : 2.4, dt); springTo(cam.pos, cam.vp, home.pos, calm ? 6 : 2.4, dt);
    }
    look.copy(cam.look).add(cam.lean);
    offV.copy(cam.pos).sub(cam.look).multiplyScalar(1 - cam.dolly);
    if (!calm) offV.applyAxisAngle(up, 0.018 * Math.sin(clock * 0.3) + pointer.x * 0.03);
    camera.position.copy(look).add(offV);
    if (cam.shake > 0.001) { const s = cam.shake * 0.8; camera.position.x += s * Math.sin(clock * 47); camera.position.z += s * Math.sin(clock * 39 + 1); cam.shake *= Math.exp(-9 * dt); }
    camera.lookAt(look); const d = offV.length(); camera.near = d / 10; camera.far = d * 4; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }

  /* ------------------------------------------------------------------ every frame */
  let clock = 0, flow = 0, flowU = 0;
  function step(dt) {
    clock += dt;
    for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += dt; const k = Math.min(1, w.t / w.dur); w.fn(k); if (k >= 1) { tweens.splice(i, 1); w.done?.(); } }

    for (const p of Object.values(parts)) {
      if (p.state === 'drag') {
        p.pos.lerp(drag.to, 1 - Math.exp(-18 * dt));
        p.turn += ((drag.over === p.id ? p.placedTurn : p.trayTurn) - p.turn) * (1 - Math.exp(-10 * dt));     // turns to fit its spot as it gets there
      }
      if (p.state === 'tray' && !calm) p.pos.y = 1.2 * Math.max(0, Math.sin(clock * 2.6 + p.bob)) ** 2;       // a little bob: "pick me up"
      const hv = (hover?.kind === 'part' && hover.p === p) || p.state === 'drag' ? 1 : 0;
      p.hover += (hv - p.hover) * (1 - Math.exp(-12 * dt)); p.pop = Math.max(0, p.pop - dt * 4);
      applyPart(p);
    }
    // the tray fades once it's empty, and the camera moves in on the loop
    const busy = trayBusy();
    if ((busy ? 1 : 0) !== Math.round(trayShown) && (trayShown === 0 || trayShown === 1)) { home = fit(); }
    trayShown += ((busy ? 1 : 0) - trayShown) * (1 - Math.exp(-4 * dt)); if (Math.abs(trayShown - (busy ? 1 : 0)) < 0.01) trayShown = busy ? 1 : 0;
    trayPanels[layout].material.opacity = trayShown;
    // the next part to place: a ring under it, and its spot glows softly
    const next = !drag ? PARTS.find(id => parts[id].state === 'tray') : null;
    cue.material.opacity = next ? 0.55 + 0.35 * Math.sin(clock * 4) : Math.max(0, cue.material.opacity - dt * 3);
    if (next) { cue.position.x = parts[next].pos.x; cue.position.z = parts[next].pos.z; cue.scale.setScalar(1 + 0.08 * Math.sin(clock * 4)); }
    for (const id of PARTS) if (!drag && SLOTS[id].want < 1) SLOTS[id].want = id === next ? 0.6 : 0;
    for (const s of Object.values(SLOTS)) { s.on += (s.want - s.on) * (1 - Math.exp(-8 * dt)); s.glow.opacity = s.on * (0.1 + 0.07 * Math.sin(clock * 5) + 0.2 * s.near); }
    for (const q of pads) { q.flash = Math.max(0, q.flash - dt * 2.2); q.m.material.emissiveIntensity = q.flash * 1.4; }

    // the switch: its blade, and a pulse on the handle while it waits to be flipped
    blade.rotation.z = sw.angle;
    const waiting = readySaid && !sw.closed && !popped;
    sw.glow += ((waiting ? 1 : 0) - sw.glow) * (1 - Math.exp(-6 * dt));
    handleMat.emissiveIntensity = sw.glow * (0.3 + 0.35 * Math.sin(clock * 6));
    swGroup.scale.setScalar(1 + 0.05 * (hover?.kind === 'switch' ? 1 : 0) + 0.03 * sw.glow * Math.max(0, Math.sin(clock * 6)));

    // the circuit
    snap = circuit.step(dt);
    const L = snap.elements.led, b = L && !L.damaged ? L.brightness ?? 0 : 0;
    glow += (b - glow) * (1 - Math.exp(-(b > glow ? 7 : 12) * dt));
    led.setState({ brightness: glow, damaged: !!L?.damaged }); led.update(dt);
    ledLight.intensity = glow * 3200;
    if (snap.events.some(ev => ev.id === 'led' && ev.kind === 'pop') && !popped) { popped = true; kick(1.4); focusOn(SLOTS.led.at, 2); onEvent('pop'); }
    if (!litSaid && b > 0.3 && !skipped) { litSaid = true; kick(0.5); focusOn(SLOTS.led.at, 1.6); onEvent('lit'); }

    // current: the lines glow and dots run round while it flows
    const amps = L && !L.damaged ? L.current : 0;
    flow += ((amps > 0.002 ? 1 : 0) - flow) * (1 - Math.exp(-5 * dt));
    lineMat.emissiveIntensity = flow * 0.6;
    beads.visible = flow > 0.02; beadMat.opacity = flow;
    if (beads.visible) {
      flowU = (flowU + dt * 0.06 * clamp(amps / 0.015, 0.3, 3)) % 1;
      for (let i = 0; i < BEADS; i++) { loop.at((flowU + i / BEADS) * loop.length, at); bead.position.copy(at); bead.scale.setScalar(0.85 + 0.2 * Math.sin(clock * 6 + i)); bead.updateMatrix(); beads.setMatrixAt(i, bead.matrix); }
      beads.instanceMatrix.needsUpdate = true;
    }

    place(dt);
    scene.updateMatrixWorld(true);
  }

  let last = 0, running = false, raf = 0, seen = true;
  const tick = now => { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (renderer.ready) step(dt); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(tick); };
  const gate = () => { const go = seen && !document.hidden; if (go === running) return; running = go; cancelAnimationFrame(raf); if (go) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const ro = new ResizeObserver(() => { resize(); renderer.render(scene, camera); });
  const io = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; gate(); });
  rewire(); resize(); step(0); renderer.render(scene, camera);
  renderer.softStart(scene, camera); ro.observe(canvas); io.observe(canvas); document.addEventListener('visibilitychange', gate); gate();

  let skipJumper = null;
  return {
    get stage() { return PARTS.find(id => !placed(id)) ?? (sw.closed ? 'done' : 'switch'); },
    get ready() { return renderer.ready; },
    get reading() { const L = snap?.elements.led; return { ma: L ? L.current * 1000 : 0, lit: glow > 0.3, popped }; },
    /** does the next step for the learner */
    auto() {
      const next = PARTS.find(id => parts[id].state === 'tray');
      if (next) flyTo(parts[next]); else if (allIn() && !sw.closed) flip(true);
    },
    /** lights up what's next and Max points at it (when the learner seems stuck) */
    nudge() {
      const next = PARTS.find(id => parts[id].state === 'tray');
      if (next) { SLOTS[next].want = 1; parts[next].pop = 1; }
    },
    /** take the resistor out and put a plain wire in its place */
    skip() {
      if (!litSaid || skipped || popped || !sw.closed) return;
      skipped = true; const r = parts.resistor, from = r.pos.clone();
      r.state = 'fly';
      tween(0.6, k => { r.pos.copy(from).add(V(-26 * smooth(k), 46 * Math.sin(Math.PI * k * 0.8) + 10 * k, -18 * k)); r.turn = k * 2.4; }, () => { r.g.visible = false; });
      const y = buildJumper('yellow', SLOTS.resistor.gap[0].clone(), SLOTS.resistor.gap[1].clone());
      shade(y.group); scene.add(y.group); y.group.position.y = 40; skipJumper = y;
      wait(0.45, () => tween(0.28, k => { y.group.position.y = 40 * (1 - k * k); }, () => { y.group.position.y = 0; kick(0.5); rewire(circuit.getState()); }));
    },
    /** a new LED, the resistor back, the yellow wire gone */
    fix() {
      if (!skipped) return;
      skipped = false; popped = false; litSaid = false; glow = 0;
      const y = skipJumper; skipJumper = null;
      tween(0.3, k => { y.group.position.y = 40 * k * k; }, () => y.dispose());
      const lp = parts.led, oldLed = led;
      led = newLed(); lp.g.remove(oldLed.group); oldLed.dispose(); lp.g.add(led.group); lp.obj = led.group;
      lp.pos.y = 60; tween(0.4, k => { lp.pos.y = 60 * (1 - k * k); }, () => { lp.pos.y = 0; lp.pop = 1; });
      const r = parts.resistor; r.g.visible = true; r.turn = r.placedTurn; r.pos.copy(SLOTS.resistor.at).setY(60);
      focusOn(SLOTS.resistor.at.clone().lerp(SLOTS.led.at, 0.5), 1.6);
      wait(0.3, () => tween(0.35, k => { r.pos.y = 60 * (1 - k * k); }, () => {
        r.pos.y = 0; r.state = 'in'; r.pop = 1; kick(0.6);
        rewire({ ...circuit.getState(), damaged: {}, heat: {} }); litSaid = true; onEvent('fixed');
      }));
    },
    flow() {},
    destroy() {
      seen = false; gate(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', gate);
      canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up_); canvas.removeEventListener('pointercancel', up_); canvas.removeEventListener('pointerleave', leave);
      resistor.dispose(); led.dispose(); skipJumper?.dispose();
      own.forEach(x => x.dispose?.()); renderer.dispose();
    },
  };
}
