// Pieces shared by the still pictures of Max (logo.js, the app icon; cover.js, the social banners):
// a lit 3D studio that renders him on a transparent canvas, and the 2D trimmings drawn round him.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createMascot } from './mascot.js';
import { THEMES } from './themes.js';

export const TAU = Math.PI * 2;

/* Max in the orange theme, lit like the icon, on a w × h transparent WebGL canvas. */
export function studio(w, h, emotion) {
  const T = THEMES.orange;
  const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  gl.setPixelRatio(1); gl.setSize(w, h, false); gl.toneMapping = THREE.NeutralToneMapping;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; gl.setClearColor(0, 0);
  const pmrem = new THREE.PMREMGenerator(gl), room = new RoomEnvironment();

  const scene = new THREE.Scene();
  scene.environment = pmrem.fromScene(room, 0.04).texture; scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffffff', 2.2), rim = new THREE.DirectionalLight(T.rim, 1.6), rim2 = new THREE.DirectionalLight('#ffe6b0', 1.0);
  key.position.set(-1.8, 4.6, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 4; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 14 });
  rim.position.set(3.5, 2.5, -4); rim2.position.set(-3.5, 1, -3);
  scene.add(new THREE.HemisphereLight('#ffffff', T.bounce, 0.85), key, rim, rim2);

  const mascot = createMascot(); mascot.theme('orange', true); mascot.set(emotion, true);
  mascot.object.position.y = -1.15; scene.add(mascot.object);
  const camera = new THREE.PerspectiveCamera(22, w / h, 0.1, 60);
  return { gl, scene, camera, mascot };
}

/* World positions of every vertex of root's visible meshes (every other one: plenty for a silhouette). */
export function silhouette(root) {
  const pts = [];
  root.updateMatrixWorld(true);
  root.traverseVisible(o => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    const p = o.geometry.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i += 2) pts.push(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).clone());
  });
  return pts;
}

/* A lightning bolt: yellow, a thick dark-orange outline, a highlight down one side, a glow. */
export function bolt(ctx, x, y, h, rot) {
  const P = [[0.12, -0.5], [-0.2, 0.06], [0.02, 0.06], [-0.12, 0.5], [0.24, -0.1], [0.02, -0.1], [0.16, -0.5]];
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(h, h);
  const path = () => { ctx.beginPath(); P.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.closePath(); };
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(255,245,170,0.95)'; ctx.shadowBlur = h * 0.5;
  path(); ctx.fillStyle = '#ffe34d'; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 0.06; ctx.strokeStyle = '#b8400a'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0.1, -0.44); ctx.lineTo(-0.11, 0.01); ctx.lineWidth = 0.045; ctx.strokeStyle = 'rgba(255,255,240,0.95)'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}

/* A four-pointed twinkle. */
export function sparkle(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#fffbe6'; ctx.shadowColor = 'rgba(255,240,180,0.9)'; ctx.shadowBlur = r;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU - Math.PI / 2, d = i % 2 ? r * 0.28 : r; ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d); }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

/* Draws src at (x, y) with a thick white outline (its alpha spread in a ring of copies) and a soft shadow behind. */
export function sticker(ctx, src, line, shade, x = 0, y = 0) {
  const sil = document.createElement('canvas'); sil.width = src.width; sil.height = src.height;
  const s = sil.getContext('2d');
  for (let i = 0; i < 48; i++) { const a = i / 48 * TAU; s.drawImage(src, Math.cos(a) * line, Math.sin(a) * line); }
  for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; s.drawImage(src, Math.cos(a) * line * 0.5, Math.sin(a) * line * 0.5); }
  s.globalCompositeOperation = 'source-in'; s.fillStyle = '#ffffff'; s.fillRect(0, 0, sil.width, sil.height);

  ctx.save(); ctx.shadowColor = 'rgba(110,25,0,0.45)'; ctx.shadowBlur = shade; ctx.shadowOffsetY = shade * 0.4;
  ctx.drawImage(sil, x, y); ctx.restore();
  ctx.drawImage(sil, x, y);
  ctx.drawImage(src, x, y);
}
