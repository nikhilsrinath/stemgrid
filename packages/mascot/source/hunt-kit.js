// Shared by the Product Hunt images (hunt.js, hunt2.js): canvas helpers and the 3D phone that shows a real app screenshot.
//   renderPhone({ shot, px, rot: [x, y, z], font })  ->  a trimmed transparent canvas of the phone, about px tall
//   shot: a 1170 × 2391 screenshot (390 × 797 at 3×, from a phone-emulated browser); the status bar is drawn above it
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { TAU } from './art.js';

/* ------------------------------------------------------------------ helpers */
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export function trim(src) {                                         // crop a transparent canvas to what's drawn on it
  const c = src.getContext ? src : (() => { const k = canvas(src.width, src.height); k.getContext('2d').drawImage(src, 0, 0); return k; })();
  const d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data;
  let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const out = canvas(x1 - x0 + 1, y1 - y0 + 1); out.getContext('2d').drawImage(c, -x0, -y0); return out;
}
export const glCopy = gl => { const c = canvas(gl.domElement.width, gl.domElement.height); c.getContext('2d').drawImage(gl.domElement, 0, 0); return c; };
// rounded-rect with smooth (squircle-ish) corners via arcs, for crisp geometry
function rounded(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; }

/* ------------------------------------------------------------------ the phone's screen: status bar + the real app */
export function screenTexture(shot, BODY) {
  const SW = 1170, SH = 2532, top = 141, c = canvas(SW, SH), x = c.getContext('2d');
  // the app bar's own colour behind the status bar
  let bar = '#eaf4fc';
  if (shot) { const k = canvas(1, 1).getContext('2d', { willReadFrequently: true }); k.drawImage(shot, 600, 4, 1, 1, 0, 0, 1, 1); const [r, g, b] = k.getImageData(0, 0, 1, 1).data; bar = `rgb(${r},${g},${b})`; }
  x.fillStyle = bar; x.fillRect(0, 0, SW, SH);
  if (shot) x.drawImage(shot, 0, top, SW, SW * shot.height / shot.width);
  // status bar: time on the left, signal / wifi / battery on the right, the island in the middle
  x.fillStyle = '#0b1220'; x.font = `700 51px ${BODY}`; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText('9:41', 200, 74);
  const bx = 1012, by = 74;
  for (let i = 0; i < 4; i++) { x.beginPath(); x.roundRect(bx - 150 + i * 18, by + 15 - (12 + i * 7), 12, 12 + i * 7, 3); x.fill(); }
  x.save(); x.translate(bx - 50, by + 16); x.lineCap = 'round';
  for (let i = 0; i < 3; i++) { x.lineWidth = 9; x.beginPath(); x.arc(0, 0, 12 + i * 13, -Math.PI * 0.76, -Math.PI * 0.24); x.stroke(); }
  x.beginPath(); x.arc(0, -1, 5, 0, TAU); x.fill(); x.restore();
  x.lineWidth = 4; x.globalAlpha = 0.45; x.beginPath(); x.roundRect(bx, by - 18, 76, 36, 11); x.stroke(); x.globalAlpha = 1;
  x.beginPath(); x.roundRect(bx + 6, by - 12, 58, 24, 6); x.fill();
  x.globalAlpha = 0.45; x.beginPath(); x.roundRect(bx + 80, by - 6, 6, 12, 3); x.fill(); x.globalAlpha = 1;
  x.fillStyle = '#000'; x.beginPath(); x.roundRect(SW / 2 - 189, 33, 378, 111, 56); x.fill();
  x.fillStyle = '#0f1626'; x.beginPath(); x.arc(SW / 2 + 120, 88, 19, 0, TAU); x.fill();
  // home indicator
  x.fillStyle = 'rgba(10,15,30,0.9)'; x.beginPath(); x.roundRect(SW / 2 - 201, SH - 39, 402, 15, 8); x.fill();
  // round the corners (the display's own curve)
  const m = canvas(SW, SH), mx = m.getContext('2d'); mx.beginPath(); mx.roundRect(0, 0, SW, SH, 150); mx.fill();
  mx.globalCompositeOperation = 'source-in'; mx.drawImage(c, 0, 0);
  const t = new THREE.CanvasTexture(m); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}

/* ------------------------------------------------------------------ the 3D phone */
/* The phone itself (a group, about 1.6 tall, its screen facing +z) and its screen mesh, to swap the picture. */
export function phoneModel(shot, font = 'system-ui, sans-serif') {
  const SWd = 0.7, SHd = SWd * 2532 / 1170, BZ = 0.026, FW = SWd + BZ * 2, FH = SHd + BZ * 2, R = SWd * 150 / 1170 + BZ, D = 0.07;
  const phone = new THREE.Group();
  const metal = new THREE.MeshPhysicalMaterial({ color: '#4b505c', metalness: 1, roughness: 0.26, clearcoat: 0.6, clearcoatRoughness: 0.2 });
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(rounded(FW, FH, R), { depth: D, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 8, curveSegments: 48 }), metal);
  body.position.z = -D; phone.add(body);
  const glass = new THREE.Mesh(new THREE.ShapeGeometry(rounded(FW, FH, R), 48), new THREE.MeshPhysicalMaterial({ color: '#030405', roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02 }));
  glass.position.z = 0.0145; phone.add(glass);
  const sg = new THREE.PlaneGeometry(SWd, SHd);
  const screen = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: screenTexture(shot, font), transparent: true, toneMapped: false }));
  screen.position.z = 0.0152; phone.add(screen);
  // a soft diagonal sheen on the glass
  const sc = canvas(512, 1024), sx = sc.getContext('2d'), sgr = sx.createLinearGradient(0, 0, 512, 1024);
  sgr.addColorStop(0, 'rgba(255,255,255,0.0)'); sgr.addColorStop(0.18, 'rgba(255,255,255,0.22)'); sgr.addColorStop(0.32, 'rgba(255,255,255,0.0)');
  sgr.addColorStop(0.62, 'rgba(255,255,255,0.0)'); sgr.addColorStop(0.7, 'rgba(255,255,255,0.08)'); sgr.addColorStop(0.78, 'rgba(255,255,255,0.0)');
  sx.fillStyle = sgr; sx.fillRect(0, 0, 512, 1024);
  const sheen = new THREE.Mesh(new THREE.ShapeGeometry(rounded(FW, FH, R), 48), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  sheen.geometry.computeBoundingBox(); const bb = sheen.geometry.boundingBox, uv = sheen.geometry.attributes.uv, pos = sheen.geometry.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) - bb.min.x) / (bb.max.x - bb.min.x), (pos.getY(i) - bb.min.y) / (bb.max.y - bb.min.y));
  sheen.position.z = 0.016; phone.add(sheen);
  // side buttons
  const btn = (x, y, h) => { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, h, 6, 12), metal); b.position.set(x, y, -D / 2 + 0.004); phone.add(b); };
  btn(-FW / 2 - 0.014, 0.52, 0.07); btn(-FW / 2 - 0.014, 0.36, 0.13); btn(-FW / 2 - 0.014, 0.19, 0.13); btn(FW / 2 + 0.014, 0.33, 0.2);

  return { phone, screen };
}

export function renderPhone({ shot, px, rot = [0.04, 0.36, -0.045], font = 'system-ui, sans-serif' }) {
  const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  gl.setPixelRatio(1); gl.setSize(px, px, false); gl.toneMapping = THREE.NeutralToneMapping; gl.setClearColor(0, 0);
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(gl);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 1.0;
  const key = new THREE.DirectionalLight('#ffffff', 2.4); key.position.set(-3, 4, 5);
  const warm = new THREE.DirectionalLight('#ffd27a', 1.6); warm.position.set(4, 1, 2);
  scene.add(new THREE.HemisphereLight('#eaf6ff', '#f2d9a0', 0.7), key, warm);
  const { phone } = phoneModel(shot, font); scene.add(phone);
  phone.rotation.set(...rot);
  const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 50);
  camera.position.set(0, 0, 5.6); camera.lookAt(0, 0, 0);
  gl.render(scene, camera);
  return trim(glCopy(gl));
}
