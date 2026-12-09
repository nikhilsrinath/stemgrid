// Still pictures of the real parts (from @stemgrid/parts) for the onboarding's quiz cards: rendered once in the
// browser with the shared renderer, on a transparent background, lit like Max.
//   const pics = portraits(320);  // { battery, led, resistor, wire, button }: data URLs
import * as THREE from 'three';
import { buildButton, buildJumper, buildLed, buildResistor } from '@stemgrid/parts';
import { buildCoinCell } from './coin-cell.js';
import { snapshot } from './shared.js';

const SHOTS = {
  battery: { make: () => buildCoinCell(), yaw: 0.45, pitch: 0.62, zoom: 1.05 },   // the onboarding's battery: the coin cell its build uses
  led: { make: () => buildLed('red'), yaw: 0.6, pitch: 0.22, zoom: 1.08 },
  resistor: { make: () => buildResistor(470, 4), yaw: 0.35, pitch: 0.5, zoom: 0.96 },
  wire: { make: () => buildJumper('yellow', new THREE.Vector3(-13, 0, 0), new THREE.Vector3(13, 0, 0)), yaw: 0.3, pitch: 0.38, zoom: 1.0 },
  button: { make: () => buildButton('black'), yaw: 0.5, pitch: 0.55, zoom: 1.05 },
};

export function portraits(size = 320, only = Object.keys(SHOTS)) {
  const out = {};
  for (const name of only) {
    const shot = SHOTS[name]; if (!shot) continue;
    const part = shot.make(), scene = new THREE.Scene();
    scene.environmentIntensity = 0.95;
    const key = new THREE.DirectionalLight('#ffffff', 1.3); key.position.set(-1, 2.2, 1.6);
    const fill = new THREE.HemisphereLight('#ffffff', '#ffe2c4', 0.5);
    scene.add(part.group, key, fill);
    part.group.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(part.group), sphere = box.getBoundingSphere(new THREE.Sphere());
    const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 5000);
    const d = sphere.radius / Math.sin(12 * Math.PI / 180) / shot.zoom;
    camera.position.set(Math.sin(shot.yaw) * Math.cos(shot.pitch), Math.sin(shot.pitch), Math.cos(shot.yaw) * Math.cos(shot.pitch)).multiplyScalar(d).add(sphere.center);
    camera.lookAt(sphere.center); camera.near = d / 20; camera.far = d * 4; camera.updateProjectionMatrix();
    out[name] = snapshot(scene, camera, size, size);
    part.dispose();
  }
  return out;
}
