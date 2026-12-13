// Max in one emotion, full body, on a transparent square: stills for emails and other flat pictures.
//   emote.html?e=sleepy&t=1.2&size=720   e: an id from emotions.js; t: seconds into its loop (picks the moment)
// The picture is also written into #png as a png data URL, so a headless Chrome --dump-dom can save it
// (see make-emotes.mjs).
import * as THREE from 'three';
import { studio, silhouette } from './art.js';

const q = new URLSearchParams(location.search);
const S = +(q.get('size') ?? 720), E = q.get('e') ?? 'happy', T = +(q.get('t') ?? 1.2), FILL = +(q.get('fill') ?? 0.86);
const { gl, scene, camera, mascot } = studio(S, S, E);
for (let i = 0; i < Math.round(T * 60); i++) mascot.update(1 / 60, camera);
mascot.object.updateMatrixWorld(true);

// frame everything he holds and shows (props, effects) by its projected silhouette
const pts = silhouette(mascot.object);
const box = new THREE.Box3().setFromPoints(pts), look = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
let dist = Math.max(size.x, size.y) / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / FILL;
const tilt = 0.08;
for (let k = 0; k < 6; k++) {
  camera.position.set(look.x, look.y + dist * tilt, look.z + dist); camera.lookAt(look); camera.updateMatrixWorld(true);
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const p of pts) { const n = p.clone().project(camera); x0 = Math.min(x0, n.x); x1 = Math.max(x1, n.x); y0 = Math.min(y0, n.y); y1 = Math.max(y1, n.y); }
  const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * dist;
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
  look.addScaledVector(right, (x0 + x1) / 2 * half).addScaledVector(up, (y0 + y1) / 2 * half);
  dist *= Math.max(x1 - x0, y1 - y0) / 2 / FILL;
}
camera.position.set(look.x, look.y + dist * tilt, look.z + dist); camera.lookAt(look);
mascot.update(1 / 60, camera);
gl.render(scene, camera);
document.body.appendChild(gl.domElement);
const pre = document.createElement('pre'); pre.id = 'png'; pre.textContent = gl.domElement.toDataURL('image/png'); document.body.appendChild(pre);
document.title = 'ready';
