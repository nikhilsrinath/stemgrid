/* The character viewer: a soft studio, the character on a display stand, drag to turn him, pose buttons, and two
   exports: a transparent PNG (for the marketplace card) and a .glb (to use the model anywhere). */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { createNikolas } from './nikolas.js';
import { createFreeze } from './freeze.js';
import { createHeart } from './heart.js';

/* global CHARACTER */
const MAKERS = { nikolas: createNikolas, freeze: createFreeze, heart: createHeart };
const id = typeof CHARACTER === 'string' ? CHARACTER : 'nikolas';
const $ = s => document.querySelector(s);
const canvas = $('#view');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;

scene.add(new THREE.HemisphereLight('#ffffff', '#c9c3cf', 0.9));
const key = new THREE.DirectionalLight('#fff6ee', 2.3); key.position.set(-2.2, 5.5, 4.2); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.normalBias = 0.02; key.shadow.bias = -0.0003;
Object.assign(key.shadow.camera, { left: -2.2, right: 2.2, top: 3.6, bottom: -0.6, near: 1, far: 14 }); scene.add(key);
const fill = new THREE.DirectionalLight('#dfe8ff', 0.7); fill.position.set(3.5, 2.5, 3); scene.add(fill);
const rim = new THREE.DirectionalLight('#ffffff', 1.6); rim.position.set(1.5, 4, -4.5); scene.add(rim);

/* the display stand */
const stand = new THREE.Group(); scene.add(stand);
const standMat = new THREE.MeshPhysicalMaterial({ color: '#f4f3f6', roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 });
const top = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.0, 0.16, 96), standMat); top.position.y = -0.08; top.receiveShadow = true; stand.add(top);
const band = new THREE.Mesh(new THREE.CylinderGeometry(1.005, 1.005, 0.05, 96, 1, true), new THREE.MeshPhysicalMaterial({ color: '#e3121b', roughness: 0.3, clearcoat: 0.8 }));
band.position.y = -0.1; stand.add(band);
const floor = new THREE.Mesh(new THREE.CircleGeometry(8, 64), new THREE.ShadowMaterial({ color: '#2a2030', opacity: 0.16 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -0.16; floor.receiveShadow = true; scene.add(floor);

const character = MAKERS[id]();
scene.add(character.object);
character.object.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
document.title = `${character.name} · StemGrid characters`;
$('#name').textContent = character.name; $('#tag').textContent = character.tagline;

/* camera */
const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
const TARGET = new THREE.Vector3(0, 1.45, 0), HOME = new THREE.Vector3(0, 1.95, 9.2);
const controls = new OrbitControls(camera, canvas);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.07, enablePan: false, minDistance: 3.2, maxDistance: 14, minPolarAngle: 0.35, maxPolarAngle: 1.68, autoRotateSpeed: 1.6 });
camera.position.copy(HOME); controls.target.copy(TARGET); controls.update();
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = w / h < 0.75 ? 34 : 26; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

/* pose buttons */
const poses = $('#poses');
const poseButtons = character.poses.map(p => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = p.name; b.dataset.id = p.id;
  b.onclick = () => setPose(p.id); poses.append(b); return b;
});
function setPose(pid) { character.pose(pid); for (const b of poseButtons) b.setAttribute('aria-pressed', b.dataset.id === pid); }
setPose('idle');

/* turn */
const turn = $('#turn');
turn.onclick = () => { controls.autoRotate = !controls.autoRotate; turn.setAttribute('aria-pressed', controls.autoRotate); };
controls.autoRotate = !reduced; turn.setAttribute('aria-pressed', controls.autoRotate);
controls.addEventListener('start', () => { $('#hint').classList.add('gone'); });

/* save a transparent square picture (the marketplace card art) */
$('#png').onclick = () => {
  const S = 1024, cam = new THREE.PerspectiveCamera(24, 1, 0.1, 60);
  cam.position.set(1.6, 2.1, 8.6); cam.lookAt(0, 1.5, 0);
  const keep = [renderer.getPixelRatio(), stand.visible, floor.visible];
  stand.visible = false; floor.visible = false;
  renderer.setPixelRatio(1); renderer.setSize(S, S, false);
  renderer.render(scene, cam);
  canvas.toBlob(b => {
    download(b, `${id}.png`);
    renderer.setPixelRatio(keep[0]); stand.visible = keep[1]; floor.visible = keep[2]; resize();
  }, 'image/png');
};

/* download the 3D model */
$('#glb').onclick = async () => {
  const btn = $('#glb'); btn.disabled = true;
  try {
    download(new Blob([await exportGLB()], { type: 'model/gltf-binary' }), `${id}.glb`);
  } finally { btn.disabled = false; }
};
async function exportGLB() {
  const was = character.current; character.rest();
  try { return await new GLTFExporter().parseAsync(character.object, { binary: true, onlyVisible: true }); }
  finally { character.pose(was); }
}
function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* keyboard: number keys pick a pose, space toggles turning */
addEventListener('keydown', e => {
  const n = Number(e.key); if (n >= 1 && n <= character.poses.length) setPose(character.poses[n - 1].id);
  if (e.key === ' ' && e.target === document.body) { e.preventDefault(); turn.click(); }
});

const clock = new THREE.Clock(), size = new THREE.Vector2();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.05);
  character.update(reduced ? 0 : dt, renderer.getDrawingBufferSize(size));
  controls.update();
  renderer.render(scene, camera);
});
window.__character = { character, camera, controls, renderer, scene, exportGLB };
