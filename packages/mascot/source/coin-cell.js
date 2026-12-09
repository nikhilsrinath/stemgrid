// A 3 V coin cell (CR2032) in a little black holder, with a metal tab at each end, + at one and − at the other, so it
// reads like the battery in a drawing. It can light an LED with no resistor, as a real one does: its own internal
// resistance keeps the current down. Drawn bigger than life (the coin is 24 mm across), lying flat with its long side
// along z and + toward −z. The onboarding's first build stands it on its loop; its quiz card shows it too.
//   const c = buildCoinCell();  scene.add(c.group);  c.dispose();
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { materials as PM } from '@stemgrid/parts';

/** What the circuit solver needs: a fresh CR2032 under an LED's load. Through a red LED that's about 22 mA. */
export const COIN_CELL = { volts: 3, internalOhms: 50 };

const HOLDER = { w: 28, h: 4.4, d: 36 }, R = 12, THICK = 3.2;

// the coin's top: brushed silver, with + by the + end and the cell's name
function topTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  const grad = g.createRadialGradient(200, 190, 20, 256, 256, 256);
  grad.addColorStop(0, '#f4f6f9'); grad.addColorStop(0.7, '#cfd4db'); grad.addColorStop(1, '#a9b0ba');
  g.fillStyle = grad; g.beginPath(); g.arc(256, 256, 256, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(80, 88, 100, .35)'; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 226, 0, Math.PI * 2); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#e3262d'; g.font = '800 150px Poppins, Arial, sans-serif'; g.fillText('+', 256, 112);
  g.fillStyle = '#4b5361'; g.font = '800 150px Poppins, Arial, sans-serif'; g.fillText('3V', 256, 290);
  g.fillStyle = '#6b7380'; g.font = '700 56px Poppins, Arial, sans-serif'; g.fillText('CR2032', 256, 400);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function buildCoinCell() {
  const own = []; const keep = x => { own.push(x); return x; };
  const group = new THREE.Group(); group.name = 'coin-cell';
  const holder = new THREE.Mesh(keep(new RoundedBoxGeometry(HOLDER.w, HOLDER.h, HOLDER.d, 4, 2)), PM.plasticBlack);
  holder.position.y = HOLDER.h / 2; group.add(holder);
  const coin = new THREE.Mesh(keep(new THREE.CylinderGeometry(R, R, THICK, 64, 1, true)), PM.metalSteel);
  coin.position.y = HOLDER.h + THICK / 2; group.add(coin);
  const face = new THREE.Mesh(keep(new THREE.CircleGeometry(R, 64)), keep(new THREE.MeshPhysicalMaterial({ map: keep(topTexture()), metalness: 0.6, roughness: 0.32, clearcoat: 0.3 })));
  face.rotation.x = -Math.PI / 2; face.position.y = HOLDER.h + THICK + 0.01; group.add(face);
  // the tabs reach out to where the circuit's lines end (25 mm from the middle)
  const tabGeo = keep(new THREE.BoxGeometry(6, 0.8, 10));
  for (const s of [-1, 1]) { const tab = new THREE.Mesh(tabGeo, PM.metalTin); tab.position.set(0, 0.5, s * 21); group.add(tab); }
  group.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return { group, dispose() { own.forEach(x => x.dispose()); group.removeFromParent(); } };
}
