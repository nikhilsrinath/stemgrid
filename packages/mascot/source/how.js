// The landing's "How it works" pictures (apps/stemgrid/public/landing/how-*.webp), one per step, 3:2:
//   how.html?scene=watch   Watch: Max points at a giant see-through LED, its insides (chip, anvil, post, legs) on show
//   how.html?scene=try     Try:   your hand drags the battery into the empty holder of a circuit on the peg board
//   how.html?scene=build   Build: the finished project, a lighthouse built on the board, lit and beaming, Max cheering
// Built by build-logo.mjs into how.html; render all three with apps/stemgrid/scripts/how-art.mjs.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { studio, sparkle, TAU } from './art.js';
import { createParts } from './parts.js';
import { canvas } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2400), H = n('h', 1600), u = W / 1200, S = v => v * u;
const SCENE = q.get('scene') ?? 'watch';
const INK = '#24150C', BODY = '"Plus Jakarta Sans", system-ui, sans-serif';
await document.fonts.load(`800 40px ${BODY}`);

const { gl, scene, camera, mascot } = studio(W, H, SCENE === 'build' ? 'celebrating' : 'present');
camera.aspect = W / H; camera.updateProjectionMatrix();
const FLOOR = -1.15;
const key = scene.children.find(o => o.isDirectionalLight && o.castShadow);
Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); key.shadow.camera.updateProjectionMatrix();

/* ------------------------------------------------------------------ materials and helpers */
const plastic = (color, o) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, clearcoat: 0.3, clearcoatRoughness: 0.3, ...o });
const METAL = new THREE.MeshStandardMaterial({ color: '#c3c9d3', roughness: 0.22, metalness: 0.8 });
const mesh = (parent, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), seg);
const tube = (parent, pts, r, mat, curve) => mesh(parent, new THREE.TubeGeometry(curve ?? new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 120, r, 14), mat);
// a path of straight runs with rounded corners (for wires lying on the board)
function wirePath(pts, r = 0.18) {
  const P = pts.map(p => new THREE.Vector3(...p)), path = new THREE.CurvePath();
  let at = P[0];
  for (let i = 1; i < P.length; i++) {
    const b = P[i];
    if (i === P.length - 1) { path.add(new THREE.LineCurve3(at, b)); break; }
    const c = P[i + 1], inA = b.clone().sub(at).normalize(), outB = c.clone().sub(b).normalize();
    const k = Math.min(r, b.distanceTo(at) / 2, c.distanceTo(b) / 2);
    const p1 = b.clone().addScaledVector(inA, -k), p2 = b.clone().addScaledVector(outB, k);
    path.add(new THREE.LineCurve3(at, p1)); path.add(new THREE.QuadraticBezierCurve3(p1, b, p2)); at = p2;
  }
  return path;
}
const shadowFloor = (o = 0.16, y = FLOOR) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: o })); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); return m; };
const toPx = v => { const p = v.clone().project(camera); return { x: (p.x + 1) / 2 * W, y: (1 - p.y) / 2 * H }; };
const world = (o, x = 0, y = 0, z = 0) => o.localToWorld(new THREE.Vector3(x, y, z));
const settle = (secs = 1.2) => { for (let i = 0; i < Math.round(secs * 60); i++) mascot.update(1 / 60, camera); mascot.object.updateMatrixWorld(true); };
const look = (pos, at, fov) => { camera.fov = fov; camera.position.set(...pos); camera.lookAt(new THREE.Vector3(...at)); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); };

/* The peg board the lessons and the kit build on: a white plate with rows of holes. */
function board(w, d, y) {
  const g = new THREE.Group(); g.position.y = y; scene.add(g);
  const top = plastic('#fbf6ef', { roughness: 0.5, clearcoat: 0.1 });
  mesh(g, new RoundedBoxGeometry(w, 0.16, d, 6, 0.07), top, 0, -0.08, 0);
  const hole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.075, 0.075, 0.012, 24), new THREE.MeshStandardMaterial({ color: '#e7d9c8', roughness: 0.9 }), 999);
  let i = 0; const m = new THREE.Matrix4();
  for (let x = -w / 2 + 0.3; x <= w / 2 - 0.29; x += 0.36) for (let z = -d / 2 + 0.3; z <= d / 2 - 0.29; z += 0.36) { m.setPosition(x, 0.002, z); hole.setMatrixAt(i++, m); }
  hole.count = i; hole.receiveShadow = true; g.add(hole);
  return g;
}

/* ------------------------------------------------------------------ 2D */
const out = canvas(W, H), ctx = out.getContext('2d');
function sky(stops, glowAt, glowCol) {
  const g = ctx.createLinearGradient(0, 0, 0, H); stops.forEach(([t, c]) => g.addColorStop(t, c));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (glowAt) { const r = ctx.createRadialGradient(glowAt.x, glowAt.y, 0, glowAt.x, glowAt.y, S(520)); r.addColorStop(0, glowCol); r.addColorStop(1, glowCol.replace(/[\d.]+\)$/, '0)')); ctx.fillStyle = r; ctx.fillRect(0, 0, W, H); }
}
function halo(p, r, col, a = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a;
  const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g.addColorStop(0, col); g.addColorStop(0.35, col.replace(/[\d.]+\)$/, '0.35)')); g.addColorStop(1, col.replace(/[\d.]+\)$/, '0)'));
  ctx.fillStyle = g; ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2); ctx.restore();
}
/* a white tag with a short leader to a dot on the part */
function tag(text, at, dx, dy, col = INK) {
  const fs = S(26), padX = S(16), h = S(46);
  ctx.save(); ctx.font = `800 ${fs}px ${BODY}`; const w = ctx.measureText(text).width + padX * 2;
  const x = at.x + dx, y = at.y + dy, left = dx < 0;
  ctx.strokeStyle = 'rgba(36,21,12,0.55)'; ctx.lineWidth = S(2.5); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(at.x, at.y); ctx.lineTo(x + (left ? 0 : 0), y); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = S(3);
  ctx.beginPath(); ctx.arc(at.x, at.y, S(7), 0, TAU); ctx.fill(); ctx.stroke();
  const bx = left ? x - w : x, by = y - h / 2;
  ctx.shadowColor = 'rgba(60,30,10,0.22)'; ctx.shadowBlur = S(14); ctx.shadowOffsetY = S(4);
  ctx.beginPath(); ctx.roundRect(bx, by, w, h, h / 2); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.stroke();
  ctx.fillStyle = col; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(text, bx + w / 2, y + S(1));
  ctx.restore();
}
/* the lessons' tap-hint hand (play/hint.tsx), fingertip at p */
const HAND = new Path2D('M20 4c-3.3 0-6 2.7-6 6v26.5l-3.6-3.9a6 6 0 0 0-8.6 8.4l13.7 15.6C19.8 61.6 25.3 66 33 66h7c11 0 18-8.5 18-19V33.5c0-3.3-2.7-6-6-6-1.4 0-2.6.5-3.6 1.2A6 6 0 0 0 43 25c-1.6 0-3 .6-4.1 1.6A6 6 0 0 0 33 22.5c-1.1 0-2.1.3-3 .8V10c0-3.3-2.7-6-6-6z');
const KNUCKLES = new Path2D('M30 24v13M39 27v10M48.5 29v8');
function hand(p, size, rot = -0.25) {
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(rot); const k = size / 72; ctx.scale(k, k); ctx.translate(-20, -4);
  ctx.shadowColor = 'rgba(30,20,10,0.35)'; ctx.shadowBlur = 18 / k * u; ctx.shadowOffsetY = 6 / k * u;
  ctx.fillStyle = '#fff'; ctx.fill(HAND); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#1d2433'; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.stroke(HAND);
  ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.stroke(KNUCKLES);
  ctx.restore();
}

const draw3D = () => { gl.render(scene, camera); ctx.drawImage(gl.domElement, 0, 0, W, H); };

/* ================================================================== WATCH */
function watch() {
  shadowFloor(0.14);
  // Max on the left, pointing at the LED
  mascot.object.position.set(-1.55, FLOOR, 0); mascot.object.rotation.y = 0.42; mascot.object.scale.setScalar(0.92);
  settle(1.1);

  // a giant 5 mm LED, standing on its legs, its red dome see-through
  const led = new THREE.Group(), K = 2.05; led.scale.setScalar(K); led.position.set(1.25, FLOOR + 0.92 * K, 0); led.rotation.y = -0.28; scene.add(led);
  const prof = [[0.0001, -0.33], [0.4, -0.33], [0.42, -0.3], [0.42, -0.24], [0.4, -0.2], [0.33, -0.2], [0.33, 0.14], [0.315, 0.24], [0.27, 0.34], [0.2, 0.41], [0.1, 0.455], [0.0001, 0.465]];
  const glassBack = new THREE.MeshPhysicalMaterial({ color: '#ff6b78', transparent: true, opacity: 0.22, roughness: 0.1, side: THREE.BackSide, depthWrite: false });
  const glassFront = new THREE.MeshPhysicalMaterial({ color: '#ff4a5c', transparent: true, opacity: 0.3, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false, emissive: '#ff2036', emissiveIntensity: 0.08 });
  const dome = lathe(prof);
  const back = mesh(led, dome, glassBack); back.castShadow = false; back.renderOrder = 1;
  const front = mesh(led, dome, glassFront); front.castShadow = false; front.renderOrder = 3;
  // insides: the post (+, left, long leg) and the anvil (−, right, the big flag with the chip's cup)
  const lead = new THREE.MeshStandardMaterial({ color: '#d7dde6', roughness: 0.2, metalness: 0.85 });
  const post = mesh(led, new THREE.BoxGeometry(0.06, 0.44, 0.05), lead, -0.13, -0.11, 0);
  const anvil = new THREE.Shape([[0, -0.33], [0.05, -0.33], [0.05, -0.02], [0.16, 0.06], [0.16, 0.13], [-0.09, 0.13], [-0.09, 0.07], [0, 0.0]].map(p => new THREE.Vector2(...p)));
  const anv = mesh(led, new THREE.ExtrudeGeometry(anvil, { depth: 0.06, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }), lead, 0.06, 0, -0.03);
  post.renderOrder = anv.renderOrder = 2;
  const chip = mesh(led, new THREE.BoxGeometry(0.07, 0.035, 0.07), new THREE.MeshBasicMaterial({ color: '#ff1f3a', toneMapped: false }), 0.1, 0.152, 0);
  chip.renderOrder = 2;
  const bond = tube(led, [[0.1, 0.17, 0], [0.02, 0.26, 0], [-0.1, 0.2, 0], [-0.13, 0.115, 0]], 0.006, new THREE.MeshStandardMaterial({ color: '#f5c542', metalness: 0.7, roughness: 0.25 }));
  bond.renderOrder = 2;
  // legs: + long with a little kink, − short and straight, both standing on the floor
  const yF = (FLOOR - led.position.y) / K;
  tube(led, [[-0.13, -0.33, 0], [-0.13, -0.5, 0], [-0.19, -0.58, 0], [-0.19, -0.66, 0], [-0.19, yF, 0]], 0.022, METAL);
  tube(led, [[0.13, -0.33, 0], [0.13, -0.6, 0], [0.13, yF, 0]], 0.022, METAL);

  look([0, 0.75, 9.4], [0.05, 0.22, 0], 25);
  sky([[0, '#d9ecff'], [0.62, '#f3f8ff'], [1, '#fff3e3']], toPx(world(led, 0, 0.1, 0)), 'rgba(255,120,130,0.35)');
  draw3D();
  halo(toPx(world(chip)), S(150), 'rgba(255,70,90,0.9)', 0.9);
  halo(toPx(world(led, 0, 0.1, 0)), S(330), 'rgba(255,90,110,0.5)', 0.6);
  tag('chip', toPx(world(chip, 0, 0.02, 0.04)), S(120), S(-70));
  tag('anvil', toPx(world(led, 0.2, 0.02, 0.03)), S(140), S(40));
  tag('+ leg', toPx(world(led, -0.19, -0.75, 0)), S(-120), S(0), '#d0101b');
  sparkle(ctx, S(1095), S(150), S(16)); sparkle(ctx, S(140), S(170), S(12)); sparkle(ctx, S(1130), S(560), S(10));
}

/* ================================================================== TRY */
function tryIt() {
  mascot.object.visible = false;
  shadowFloor(0.12, -0.55);
  const B = board(5.4, 3.1, -0.55);
  const yb = 0.03;                                 // just above the board's top
  // the battery holder: a dark open tray with springs, empty
  const tray = new THREE.Group(); tray.position.set(-1.25, 0, 0.15); B.add(tray);
  const dark = plastic('#2b2522', { roughness: 0.55 });
  mesh(tray, new RoundedBoxGeometry(1.42, 0.1, 0.62, 4, 0.03), dark, 0, 0.05, 0);
  for (const s of [-1, 1]) mesh(tray, new RoundedBoxGeometry(0.08, 0.3, 0.62, 3, 0.03), dark, s * 0.71, 0.15, 0);
  for (const s of [-1, 1]) mesh(tray, new RoundedBoxGeometry(1.42, 0.2, 0.06, 3, 0.02), dark, 0, 0.12, s * 0.29);
  const spring = new THREE.Group(); spring.position.set(-0.6, 0.26, 0); tray.add(spring);
  for (let i = 0; i < 4; i++) mesh(spring, new THREE.TorusGeometry(0.11, 0.012, 8, 28), METAL, 0.03 * i, 0, 0).rotation.y = Math.PI / 2;
  mesh(tray, new THREE.CylinderGeometry(0.09, 0.09, 0.02, 24), METAL, 0.66, 0.26, 0).rotation.z = Math.PI / 2;
  // + and − marks on the tray floor
  const mark = (t, x, c) => { const cv = canvas(128, 128), k = cv.getContext('2d'); k.fillStyle = c; k.font = '900 110px system-ui'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(t, 64, 70);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.2), new THREE.MeshBasicMaterial({ map: tx, transparent: true })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.105, 0); tray.add(m); };
  mark('−', -0.42, '#9aa3b0'); mark('+', 0.42, '#ff5a5a');

  // the wires: red from + round the back to the LED's long leg, black from its short leg round the front to −
  const red = plastic('#e5262f', { roughness: 0.35 }), black = plastic('#2a2626', { roughness: 0.35 });
  const LX = 1.55;
  tube(B, null, 0.045, red, wirePath([[-0.5, yb + 0.06, 0.15], [0.05, yb, 0.15], [0.05, yb, -0.85], [LX - 0.16, yb, -0.85], [LX - 0.16, yb, -0.05]], 0.3));
  tube(B, null, 0.045, black, wirePath([[-2.0, yb + 0.06, 0.15], [-2.3, yb, 0.15], [-2.3, yb, 1.0], [LX + 0.16, yb, 1.0], [LX + 0.16, yb, 0.05]], 0.3));
  // the LED, waiting, unlit
  const [L] = createParts('led'); L.g.position.set(LX, -0.55 + 0.64, -0.02); L.g.scale.setScalar(1.05); L.g.rotation.y = -0.2; scene.add(L.g);
  L.g.traverse(o => { if (o.isMesh) o.castShadow = true; }); L.tick(0.3, 0);
  // the battery, lifted out of its holder by your hand, on its way in
  const [Bt] = createParts('battery'); scene.add(Bt.g); Bt.tick(1.5, 0);
  Bt.g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  Bt.g.position.set(-1.05, 1.05, 0.35); Bt.g.rotation.set(0.1, 0.05, -Math.PI / 2 + 0.22);

  look([0.15, 4.4, 7.0], [0.05, 0.05, 0.15], 28.5);
  const slot = toPx(world(tray, 0, 0.1, 0));
  sky([[0, '#e3f7ec'], [0.7, '#f4fbf6'], [1, '#fff4e6']], slot, 'rgba(120,220,170,0.28)');
  draw3D();
  // the drop spot pulses, a dashed arc shows the way in, the hand holds the battery
  ctx.save(); ctx.strokeStyle = 'rgba(20,160,90,0.9)'; ctx.lineWidth = S(4); ctx.setLineDash([S(14), S(12)]); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(slot.x, slot.y + S(4), S(160), S(58), 0, 0, TAU); ctx.stroke();
  const bp = toPx(Bt.g.position.clone());
  ctx.strokeStyle = 'rgba(36,21,12,0.5)'; ctx.lineWidth = S(4);
  const a0 = { x: bp.x - S(60), y: bp.y + S(78) }, a1 = { x: slot.x - S(30), y: slot.y - S(44) }, c = { x: a0.x - S(40), y: a1.y - S(30) };
  ctx.beginPath(); ctx.moveTo(a0.x, a0.y); ctx.quadraticCurveTo(c.x, c.y, a1.x, a1.y); ctx.stroke();
  ctx.setLineDash([]); ctx.fillStyle = 'rgba(36,21,12,0.5)';
  const ang = Math.atan2(a1.y - c.y, a1.x - c.x); ctx.save(); ctx.translate(a1.x, a1.y); ctx.rotate(ang);
  ctx.beginPath(); ctx.moveTo(S(14), 0); ctx.lineTo(-S(10), -S(12)); ctx.lineTo(-S(10), S(12)); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();
  hand({ x: bp.x + S(70), y: bp.y - S(28) }, S(150), -0.3);
  // the LED waits: a little "?" over it
  const lp = toPx(world(L.g, 0, 0.7, 0));
  ctx.save(); ctx.font = `800 ${S(54)}px ${BODY}`; ctx.textAlign = 'center'; ctx.fillStyle = '#ff3346'; ctx.strokeStyle = '#fff'; ctx.lineWidth = S(10); ctx.lineJoin = 'round';
  ctx.strokeText('?', lp.x + S(64), lp.y - S(8)); ctx.fillText('?', lp.x + S(64), lp.y - S(8)); ctx.restore();
  sparkle(ctx, S(1110), S(130), S(14)); sparkle(ctx, S(90), S(120), S(11));
}

/* ================================================================== BUILD */
function build() {
  shadowFloor(0.18, -0.55);
  const B = board(5.6, 3.0, -0.55);
  // the lighthouse: orange and cream rings, a dark gallery, a glass lamp room with a lit LED, a red cap
  const LH = new THREE.Group(); LH.position.set(-0.55, 0, -0.35); B.add(LH);
  const orange = plastic('#ff8303'), cream = plastic('#fff3e2'), darkM = plastic('#3a2a22');
  const HT = 2.1, R0 = 0.5, R1 = 0.33, bands = 5;
  for (let i = 0; i < bands; i++) {
    const a = i / bands, b = (i + 1) / bands, ra = R0 + (R1 - R0) * a, rb = R0 + (R1 - R0) * b;
    mesh(LH, new THREE.CylinderGeometry(rb, ra, HT / bands, 48), i % 2 ? cream : orange, 0, HT * (a + b) / 2, 0);
  }
  mesh(LH, new THREE.CylinderGeometry(R0 + 0.06, R0 + 0.1, 0.12, 48), darkM, 0, 0.06, 0);
  const door = mesh(LH, new RoundedBoxGeometry(0.2, 0.34, 0.06, 3, 0.05), darkM, 0, 0.29, R0 - 0.02);
  door.rotation.x = -0.08;
  mesh(LH, new THREE.CylinderGeometry(R1 + 0.13, R1 + 0.1, 0.07, 48), darkM, 0, HT + 0.035, 0);
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; mesh(LH, new THREE.CylinderGeometry(0.012, 0.012, 0.16, 8), darkM, Math.cos(a) * (R1 + 0.11), HT + 0.15, Math.sin(a) * (R1 + 0.11)); }
  mesh(LH, new THREE.TorusGeometry(R1 + 0.11, 0.014, 8, 48), darkM, 0, HT + 0.23, 0).rotation.x = Math.PI / 2;
  const glass = mesh(LH, new THREE.CylinderGeometry(R1 - 0.06, R1 - 0.06, 0.42, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: '#fff7c2', transparent: true, opacity: 0.35, roughness: 0.05, depthWrite: false, side: THREE.DoubleSide }), 0, HT + 0.28, 0);
  glass.castShadow = false;
  const lamp = mesh(LH, new THREE.SphereGeometry(0.15, 32, 20), new THREE.MeshBasicMaterial({ color: '#fff3a8', toneMapped: false }), 0, HT + 0.28, 0);
  lamp.castShadow = false;
  mesh(LH, new THREE.ConeGeometry(R1 + 0.02, 0.36, 48), plastic('#e3121b'), 0, HT + 0.67, 0);
  mesh(LH, new THREE.SphereGeometry(0.06, 20, 14), plastic('#e3121b'), 0, HT + 0.88, 0);

  // its circuit: the battery and the resistor, wired to the tower, both delighted
  const yb = 0.03, red = plastic('#e5262f', { roughness: 0.35 }), black = plastic('#2a2626', { roughness: 0.35 });
  const [Bt] = createParts('battery'), [Rs] = createParts('resistor');
  for (const p of [Bt, Rs]) { scene.add(p.g); p.g.traverse(o => { if (o.isMesh) o.castShadow = true; }); }
  Bt.g.position.set(-2.05, -0.55 + 0.6, 0.45); Bt.g.rotation.set(0, 0.25, 0.08); Bt.tick(2.15, 1);
  Rs.g.position.set(-1.25, -0.55 + 0.32, 0.95); Rs.g.scale.setScalar(0.85); Rs.g.rotation.set(0, 0.15, 0); Rs.tick(1.1, 1);
  tube(B, null, 0.04, red, wirePath([[-2.05, yb, 0.45], [-2.05, yb, 0.95], [-1.55, yb, 0.95]], 0.2));
  tube(B, null, 0.04, red, wirePath([[-0.95, yb, 0.95], [-0.55, yb, 0.95], [-0.55, yb, 0.1]], 0.2));
  tube(B, null, 0.04, black, wirePath([[-2.05, yb, 0.45], [-2.05, yb, -0.35], [-1.0, yb, -0.35]], 0.2));

  // Max, cheering on the board's right
  mascot.object.position.set(1.65, -0.55, 0.1); mascot.object.rotation.y = -0.35; mascot.object.scale.setScalar(0.9);
  settle(1.35);

  look([0.15, 2.6, 9.6], [0, 0.6, 0], 28);
  const lp = toPx(world(lamp));
  sky([[0, '#4b3a8f'], [0.45, '#b4589a'], [0.8, '#ffa36b'], [1, '#ffd9a8']], null);
  // the beam, sweeping out to the left, under the 3D so the tower stays in front
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const beam = (dir, len, spread, a) => {
    const g = ctx.createLinearGradient(lp.x, lp.y, lp.x + Math.cos(dir) * len, lp.y + Math.sin(dir) * len);
    g.addColorStop(0, `rgba(255,240,170,${a})`); g.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(lp.x, lp.y);
    ctx.lineTo(lp.x + Math.cos(dir - spread) * len, lp.y + Math.sin(dir - spread) * len);
    ctx.lineTo(lp.x + Math.cos(dir + spread) * len, lp.y + Math.sin(dir + spread) * len); ctx.closePath(); ctx.fill();
  };
  beam(Math.PI + 0.22, S(900), 0.13, 0.75); beam(-0.15, S(700), 0.08, 0.35);
  ctx.restore();
  // stars over the dusk
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.save(); for (let i = 0; i < 40; i++) { ctx.globalAlpha = 0.3 + rnd() * 0.6; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H * 0.42, S(1 + rnd() * 2), 0, TAU); ctx.fill(); } ctx.restore();
  draw3D();
  halo(lp, S(230), 'rgba(255,236,150,0.95)', 1);
  halo(toPx(world(Bt.g)), S(120), 'rgba(255,200,60,0.6)', 0.5);
  sparkle(ctx, S(150), S(140), S(16)); sparkle(ctx, S(1080), S(110), S(14)); sparkle(ctx, S(1000), S(300), S(10));
}

({ watch, try: tryIt, build })[SCENE]();
document.body.appendChild(out);
document.title = 'ready';
