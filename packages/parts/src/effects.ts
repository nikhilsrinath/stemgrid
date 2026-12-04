// A small puff of smoke when a part pops or burns: soft sprites that rise, spread and fade.
import * as THREE from 'three';
import { canvasTexture, markShared } from './materials.ts';

let puffTexture: THREE.Texture | null = null;
const texture = () => puffTexture ??= markShared(canvasTexture(64, 64, ctx => {
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(120,118,115,0.85)'); g.addColorStop(0.5, 'rgba(140,138,134,0.35)'); g.addColorStop(1, 'rgba(150,148,144,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
}));

const LIFE = 1.8;

export function smokePuff(parent: THREE.Object3D, at: THREE.Vector3, size = 1): { update(dt: number): boolean; dispose(): void } {
  const group = new THREE.Group(); group.position.copy(at); parent.add(group);
  const puffs = Array.from({ length: 14 }, (_, i) => {
    const m = new THREE.SpriteMaterial({ map: texture(), transparent: true, depthWrite: false, opacity: 0 });
    const s = new THREE.Sprite(m); group.add(s);
    return { s, m, delay: i * 0.05, v: new THREE.Vector3((Math.random() - 0.5) * 3, 6 + Math.random() * 5, (Math.random() - 0.5) * 3).multiplyScalar(size), spin: Math.random() };
  });
  let t = 0;
  return {
    update(dt) {
      t += dt;
      for (const p of puffs) {
        const age = t - p.delay;
        if (age < 0) continue;
        const k = age / LIFE;
        p.s.position.copy(p.v).multiplyScalar(age * (1 - 0.35 * k));
        p.s.scale.setScalar(size * (1.5 + 7 * k));
        p.m.opacity = Math.max(0, (k < 0.12 ? k / 0.12 : 1 - (k - 0.12) / 0.88)) * 0.8;
        p.m.rotation = p.spin + age * 0.6;
      }
      return t < LIFE + 0.7;
    },
    dispose() { puffs.forEach(p => p.m.dispose()); group.removeFromParent(); },
  };
}

/** Runs the puffs a part has started; call from the part's update. */
export class Puffs {
  private list: { update(dt: number): boolean; dispose(): void }[] = [];
  add(p: { update(dt: number): boolean; dispose(): void }) { this.list.push(p); }
  update(dt: number) { this.list = this.list.filter(p => { const alive = p.update(dt); if (!alive) p.dispose(); return alive; }); }
  dispose() { this.list.forEach(p => p.dispose()); this.list = []; }
}
