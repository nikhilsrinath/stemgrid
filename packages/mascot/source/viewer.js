import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createMascot } from './mascot.js';
import { drawFace } from './face.js';
import { THEMES } from './themes.js';
import { createBackdrop } from './backdrop.js';

const $ = s => document.querySelector(s);
const stage = $('#stage'), canvas = $('#view');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.5;
const sky = new THREE.HemisphereLight('#ffffff', '#1d8fc4', 0.8); scene.add(sky);
const key = new THREE.DirectionalLight('#ffffff', 2.1); key.position.set(-1.4, 6.2, 3.2); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 7; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004;
Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 3.2, bottom: -1.5, near: 1, far: 14 }); scene.add(key);
const back = new THREE.DirectionalLight('#9feaff', 1.3); back.position.set(3, 3, -4); scene.add(back);

const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 48), new THREE.ShadowMaterial({ color: '#04040e', opacity: 0.28 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const bc = document.createElement('canvas'); bc.width = bc.height = 256;
{ const x = bc.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(4,4,14,.75)'); g.addColorStop(0.45, 'rgba(4,4,14,.34)'); g.addColorStop(1, 'rgba(4,4,14,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
const blob = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.8), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bc), transparent: true, depthWrite: false }));
blob.rotation.x = -Math.PI / 2; blob.position.y = 0.004; scene.add(blob);

const backdrop = createBackdrop(matchMedia('(prefers-reduced-motion: reduce)').matches); scene.add(backdrop.mesh);
const mascot = createMascot(); scene.add(mascot.object);

const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
const HOME = new THREE.Vector3(0.8, 1.9, 8.7), TARGET = new THREE.Vector3(0, 1.3, 0);
const controls = new OrbitControls(camera, canvas);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.07, enablePan: false, minPolarAngle: 0.5, maxPolarAngle: 1.62, autoRotateSpeed: 2.2 });
controls.target.copy(TARGET);
let zoom = 1;
function home() { camera.position.copy(HOME).sub(TARGET).multiplyScalar(zoom).add(TARGET); controls.target.copy(TARGET); controls.update(); }
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight, a = w / h;
  const z = Math.max(1, 0.86 / a);                               // narrow stage: step back so the arms still fit
  const W = innerWidth, H = innerHeight, pr = renderer.getPixelRatio();
  // the canvas fills the window; the mascot is centred in the stage (the part the panel doesn't cover)
  renderer.setSize(W, H, false); camera.aspect = a; camera.setViewOffset(w, h, 0, 0, W, H);
  backdrop.place(w / 2 * pr, (H - h * 0.5) * pr, Math.max(w, h) * pr);
  if (z !== zoom) { zoom = z; controls.minDistance = 3.8 * z; controls.maxDistance = 12 * z; home(); }
}
controls.minDistance = 3.8; controls.maxDistance = 12;
new ResizeObserver(resize).observe(stage); addEventListener('resize', resize); resize(); home();

/* ------------------------------------------------ emotion buttons */
const thumbs = [], list = $('#list'), title = $('#now');
const buttons = mascot.emotions.map((e, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'emo'; b.dataset.id = e.id;
  const c = document.createElement('canvas'); c.width = 144; c.height = 92; c.setAttribute('aria-hidden', 'true');
  const x = c.getContext('2d');
  thumbs.push(T => {
  x.setTransform(1, 0, 0, 1, 0, 0); drawFace(x, e.face, { t: 3.3, ink: T.ink, mouthInk: T.mouth, halo: T.halo });
  if (e.id === 'cool') { x.setTransform(144 / 24, 0, 0, 144 / 24, 0, 0); x.fillStyle = T.frame2; x.fillRect(3, 4, 18, 1); x.fillRect(4, 5, 7, 2); x.fillRect(13, 5, 7, 2); x.fillRect(5, 7, 5, 1); x.fillRect(14, 7, 5, 1); x.fillStyle = T.shine; for (const o of [5, 14]) { x.fillRect(o, 5, 1, 1); x.fillRect(o + 1, 6, 1, 1); x.fillRect(o + 3, 5, 1, 1); } }
  });
  const l = document.createElement('span'); l.textContent = e.name;
  b.append(c, l); b.onclick = () => { stopTour(); choose(e.id); }; list.append(b); return b;
});
function choose(id) {
  backdrop.set(id);
  mascot.set(id);
  for (const b of buttons) { const on = b.dataset.id === id; b.setAttribute('aria-pressed', on); if (on && b.offsetParent) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }
  title.textContent = mascot.emotions.find(e => e.id === id).name;
}
const step = d => { const ids = mascot.emotions.map(e => e.id); choose(ids[(ids.indexOf(mascot.emotion) + d + ids.length) % ids.length]); };
addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); stopTour(); step(1); }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); stopTour(); step(-1); }
});

/* ------------------------------------------------ colour switch */
const colour = $('#colour'); let theme = 'blue';
function paintAll(name, instant) {
  theme = name; const T = THEMES[name], on = name === 'orange';
  mascot.theme(name, instant); backdrop.theme(name, instant); thumbs.forEach(f => f(T));
  sky.groundColor.set(T.bounce); back.color.set(T.rim);
  document.documentElement.dataset.theme = name; colour.setAttribute('aria-checked', on);
  try { localStorage.mascotColour = name; } catch {}
}
colour.onclick = () => { paintAll(theme === 'blue' ? 'orange' : 'blue'); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) mascot.twirl(); };

/* ------------------------------------------------ tools */
let tour = 0;
const tourBtn = $('#tour'), spinBtn = $('#spin');
function stopTour() { clearInterval(tour); tour = 0; tourBtn.setAttribute('aria-pressed', false); }
tourBtn.onclick = () => { if (tour) return stopTour(); tourBtn.setAttribute('aria-pressed', true); step(1); tour = setInterval(() => step(1), 3500); };
spinBtn.onclick = () => { controls.autoRotate = !controls.autoRotate; spinBtn.setAttribute('aria-pressed', controls.autoRotate); };
$('#reset').onclick = () => { controls.autoRotate = false; spinBtn.setAttribute('aria-pressed', false); home(); };
$('#glb').onclick = async e => {
  const b = e.currentTarget; b.disabled = true;
  try {
    const url = URL.createObjectURL(new Blob([await mascot.exportGLB()], { type: 'model/gltf-binary' }));
    Object.assign(document.createElement('a'), { href: url, download: `mascot-${theme}.glb` }).click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  } finally { b.disabled = false; }
};

/* ------------------------------------------------ play: look at the pointer, tap to poke, double tap to twirl */
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let down = null, lastTap = 0;
const hit = e => { const r = canvas.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(ptr, camera); return ray.intersectObjects(mascot.pickables, false).length > 0; };
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  const r = stage.getBoundingClientRect(), k = v => Math.max(-1, Math.min(1, v));
  const facing = Math.cos(controls.getAzimuthalAngle()) > 0.2;     // from behind it looks straight ahead
  mascot.lookAt(facing ? k(((e.clientX - r.left) / r.width - 0.5) * 2.2) : 0, facing ? k(((e.clientY - r.top) / r.height - 0.45) * 2.2) : 0);
  if (!e.buttons) canvas.style.cursor = e.target === canvas && hit(e) ? 'pointer' : '';
});
document.documentElement.addEventListener('pointerleave', () => mascot.lookAt(0, 0));
canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; $('#hint').classList.add('gone'); });
canvas.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6 || !hit(e)) return;
  if (e.timeStamp - lastTap < 320) mascot.twirl(); else mascot.poke();
  lastTap = e.timeStamp;
});

/* ------------------------------------------------ loop */
// draw everything once now, so no emotion stutters the first time it's chosen
{ const off = []; mascot.object.traverse(o => { if (!o.visible) { off.push(o); o.visible = true; } }); for (const n of ['orange', 'blue']) { mascot.theme(n, true); renderer.render(scene, camera); } renderer.render(scene, camera); off.forEach(o => { o.visible = false; }); }
let last = performance.now();
renderer.setAnimationLoop(now => {
  const dt = (now - last) / 1000; last = now;
  controls.update(); mascot.update(dt, camera);
  backdrop.update(dt);
  const rig = mascot.object.children[0], y = rig.position.y;
  blob.position.x = mascot.emotion === 'sleepy' ? 0 : rig.position.x;
  blob.scale.setScalar((mascot.emotion === 'sleepy' ? 1.25 : 1) * (1 - Math.min(0.4, y * 0.6))); blob.material.opacity = 1 - Math.min(0.6, y);
  renderer.render(scene, camera);
});
let saved; try { saved = localStorage.mascotColour; } catch {}
paintAll(saved === 'orange' ? 'orange' : 'blue', true);
choose('happy'); mascot.set('happy', true); mascot.still();
window.__m = { mascot, camera, controls, choose };
