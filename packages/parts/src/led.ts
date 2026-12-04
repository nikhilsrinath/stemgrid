// A 5 mm LED: a tinted epoxy dome with a rim whose flat marks the cathode, the lead frame visible inside
// (the bigger anvil is the cathode, the thin post the anode, with the tiny chip on the anvil), and a longer
// anode leg. Lit, the dome glows with a soft halo; popped, it goes dark with a crack and a puff of smoke.
import * as THREE from 'three';
import type { LedColor } from '@stemgrid/circuit';
import type { PartObject } from './types.ts';
import { canvasTexture, markShared, metalSteel, metalTin } from './materials.ts';
import { shell } from './shell.ts';
import { Puffs, smokePuff } from './effects.ts';

const TINT: Record<LedColor, number> = { red: 0xc8101c, yellow: 0xf0ae00, green: 0x0ea548, blue: 0x1b48d8, white: 0xeef2fa };
const GLOW: Record<LedColor, number> = { red: 0xff3b2e, yellow: 0xffd23a, green: 0x45ff7a, blue: 0x4f86ff, white: 0xffffff };
/** Leg lengths below the rim (mm): the anode is the long one. */
export const LED_LEGS = { anode: 28, cathode: 26 };
const PITCH = 2.54;
const RIM = { r: 2.9, h: 1.0, flat: 2.45 };
const BODY = { r: 2.5, h: 5.3 };                 // straight part above the rim, then the dome

const legGeo = (len: number) => { const g = new THREE.BoxGeometry(0.5, len, 0.5); g.translate(0, -len / 2, 0); return g; };

function rimGeometry(): THREE.ExtrudeGeometry {
  // a circle with a chord cut off at +x (the cathode side)
  const shape = new THREE.Shape(), a = Math.acos(RIM.flat / RIM.r);
  shape.absarc(0, 0, RIM.r, a, Math.PI * 2 - a, false);
  shape.lineTo(RIM.flat, RIM.r * Math.sin(a));
  const g = new THREE.ExtrudeGeometry(shape, { depth: RIM.h, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 3, curveSegments: 48 });
  g.rotateX(-Math.PI / 2); g.translate(0, 0.12, 0);
  return g;
}

function domeGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0.001, RIM.h), new THREE.Vector2(BODY.r, RIM.h)];
  pts.push(new THREE.Vector2(BODY.r, RIM.h + BODY.h));
  for (let i = 1; i <= 16; i++) { const t = (i / 16) * Math.PI / 2; pts.push(new THREE.Vector2(BODY.r * Math.cos(t) + 0.001, RIM.h + BODY.h + BODY.r * Math.sin(t))); }
  return new THREE.LatheGeometry(pts, 48);
}

let haloTex: THREE.Texture | null = null;
const halo = () => haloTex ??= markShared(canvasTexture(128, 128, ctx => {
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.25, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
}));

export function buildLed(color: LedColor): PartObject {
  const group = new THREE.Group(); group.name = `led-${color}`;
  const tint = new THREE.Color(TINT[color]);
  const epoxy = new THREE.MeshPhysicalMaterial({
    color: tint, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, transparent: true, opacity: color === 'white' ? 0.6 : 0.9,
    emissive: new THREE.Color(GLOW[color]), emissiveIntensity: 0, depthWrite: false, name: 'epoxy',
  });
  const rim = new THREE.Mesh(rimGeometry(), epoxy); rim.renderOrder = 2; group.add(rim);
  const dome = new THREE.Mesh(domeGeometry(), epoxy); dome.renderOrder = 2; group.add(dome);

  // the lead frame inside: anvil (cathode, +x) with the chip, post (anode, −x), and the bond wire
  const frame = new THREE.Group(); group.add(frame);
  const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.4, 0.45), metalSteel); anvil.position.set(PITCH / 2 - 0.35, RIM.h + 2.0, 0); frame.add(anvil);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.5, 0.6, 20, 1, true), metalSteel); cup.position.set(PITCH / 2 - 0.55, RIM.h + 4.45, 0); frame.add(cup);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4.2, 0.45), metalSteel); post.position.set(-PITCH / 2 + 0.3, RIM.h + 1.9, 0); frame.add(post);
  const chip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.32), new THREE.MeshStandardMaterial({ color: 0x2a2a2a, emissive: new THREE.Color(GLOW[color]), emissiveIntensity: 0 }));
  chip.position.set(PITCH / 2 - 0.55, RIM.h + 4.55, 0); frame.add(chip);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(PITCH / 2 - 0.55, RIM.h + 4.6, 0), new THREE.Vector3(0, RIM.h + 5.6, 0), new THREE.Vector3(-PITCH / 2 + 0.3, RIM.h + 4.0, 0)), 16, 0.03, 4), metalTin);
  frame.add(wire);

  // legs: anode at −x (long), cathode at +x under the flat
  const anode = new THREE.Mesh(legGeo(LED_LEGS.anode), metalTin); anode.position.x = -PITCH / 2; group.add(anode);
  const cathode = new THREE.Mesh(legGeo(LED_LEGS.cathode), metalTin); cathode.position.x = PITCH / 2; group.add(cathode);
  const legTips = { anode: new THREE.Vector3(-PITCH / 2, -LED_LEGS.anode, 0), cathode: new THREE.Vector3(PITCH / 2, -LED_LEGS.cathode, 0) };

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: GLOW[color], transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  glow.position.y = RIM.h + BODY.h + 0.6; group.add(glow);

  // the crack and scorch shown once it has popped
  const crack = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    [0.4, 9.0, 0.6], [1.2, 8.1, 1.7], [1.9, 7.0, 1.4], [2.3, 5.6, 1.0], [2.5, 4.6, 0.3]].map(p => new THREE.Vector3(p[0], p[1], p[2]))), 24, 0.11, 5),
    new THREE.MeshStandardMaterial({ color: 0x1a120c, roughness: 0.9 }));
  crack.visible = false; group.add(crack);
  const scorch = new THREE.Mesh(new THREE.SphereGeometry(BODY.r + 0.03, 32, 10, 0, Math.PI * 2, 0, Math.PI * 0.42),
    new THREE.MeshStandardMaterial({ color: 0x140c08, roughness: 0.95, transparent: true, opacity: 0.85 }));
  scorch.position.y = RIM.h + BODY.h; scorch.visible = false; group.add(scorch);

  const puffs = new Puffs();
  let flicker = 0, level = 0;
  const part = shell({
    group, legTips, legs: { anode: [anode], cathode: [cathode] }, body: [],
    onState(s, prev, quiet) {
      level = s.damaged ? 0 : s.brightness;
      epoxy.color.copy(tint).multiplyScalar(s.damaged ? 0.2 : 1);
      epoxy.roughness = s.damaged ? 0.6 : 0.12;
      crack.visible = s.damaged; scorch.visible = s.damaged;
      if (s.damaged && !prev.damaged && !quiet) puffs.add(smokePuff(group, new THREE.Vector3(0, RIM.h + BODY.h + 2, 0), 1));
      epoxy.emissive.set(s.highlight && !level ? 0x2b8cff : GLOW[color]);
      if (s.highlight && !level) epoxy.emissiveIntensity = 0.15;
    },
    onUpdate(dt) {
      flicker += dt;
      const k = level * (1 + 0.015 * Math.sin(flicker * 47));
      if (k > 0 || epoxy.emissiveIntensity > 0) {
        epoxy.emissiveIntensity = k > 0 ? 0.15 + k * 0.95 : epoxy.emissive.getHex() === 0x2b8cff ? 0.15 : 0;
        epoxy.opacity = k > 0 ? 0.9 + 0.08 * k : color === 'white' ? 0.6 : 0.9;
        (chip.material as THREE.MeshStandardMaterial).emissiveIntensity = k * 6;
      }
      (glow.material as THREE.SpriteMaterial).opacity = Math.min(0.85, k * 0.95);
      glow.scale.setScalar(8 + 22 * k);
      puffs.update(dt);
    },
    onDispose() { puffs.dispose(); (glow.material as THREE.Material).dispose(); },
  });
  return part;
}
