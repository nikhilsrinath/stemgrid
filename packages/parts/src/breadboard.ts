// The half-size breadboard: an off-white body with its top drawn from the shared grid (holes, centre
// channel, rail lines, +/− marks, numbers and letters) on one textured plane, with a bump map for depth.
// Cheap to draw: two meshes, not one per hole.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BOARD, allHoles, holeGrid, type Hole } from '@stemgrid/circuit';
import type { BoardObject } from './types.ts';
import { canvasTexture, plasticBoard } from './materials.ts';

const P = BOARD.pitch;
export const BOARD_SIZE = { width: 82.5, depth: 54.5, height: 8.5 } as const;
const EDGE = 1.2;                                           // corner radius of the body
const TOP = { width: BOARD_SIZE.width - 2 * EDGE, depth: BOARD_SIZE.depth - 2 * EDGE };
const PX = 24;                                              // texture pixels per mm
const GRID_CENTRE = { x: 14.5, y: 5.5 };                    // the middle of the grid, in pitches

/** A hole's position on the board's top, in mm, board centred on the origin. */
export function holeXZ(h: Hole): { x: number; z: number } {
  const g = holeGrid(h);
  return { x: (g.x - GRID_CENTRE.x) * P, z: (g.y - GRID_CENTRE.y) * P };
}

const RED = '#d83a34', BLUE = '#2f66c9', INK = '#6f695f';

function drawTop(ctx: CanvasRenderingContext2D, bump: boolean) {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const px = (x: number) => (x + TOP.width / 2) * (W / TOP.width);
  const pz = (z: number) => (z + TOP.depth / 2) * (H / TOP.depth);
  const mm = W / TOP.width;
  ctx.fillStyle = bump ? '#fff' : '#f4f2ec'; ctx.fillRect(0, 0, W, H);
  if (!bump) {                                              // a faint moulded grain
    const img = ctx.getImageData(0, 0, W, H), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 5; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    ctx.putImageData(img, 0, 0);
  }
  // the centre channel
  const ch = 2.2 * mm;
  if (bump) { ctx.fillStyle = '#000'; ctx.fillRect(0, pz(0) - ch / 2, W, ch); }
  else {
    const g = ctx.createLinearGradient(0, pz(0) - ch / 2, 0, pz(0) + ch / 2);
    g.addColorStop(0, '#c9c5bb'); g.addColorStop(0.5, '#dcd8cf'); g.addColorStop(1, '#ebe8e1');
    ctx.fillStyle = g; ctx.fillRect(0, pz(0) - ch / 2, W, ch);
  }
  // rail lines and marks
  if (!bump) {
    const line = (z: number, colour: string) => { ctx.fillStyle = colour; ctx.fillRect(px(-37.5), pz(z) - 0.22 * mm, px(37.5) - px(-37.5), 0.44 * mm); };
    const zT = holeXZ('T+1').z, zt = holeXZ('T-1').z, zb = holeXZ('B-1').z, zB = holeXZ('B+1').z;
    line(zT - 1.9, RED); line(zt + 1.9, BLUE); line(zb - 1.9, BLUE); line(zB + 1.9, RED);
    ctx.font = `600 ${2.4 * mm}px Poppins, Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const x of [-38.6, 38.6]) {
      ctx.fillStyle = RED; ctx.fillText('+', px(x), pz(zT)); ctx.fillText('+', px(x), pz(zB));
      ctx.fillStyle = BLUE; ctx.fillText('−', px(x), pz(zt)); ctx.fillText('−', px(x), pz(zb));
    }
    ctx.fillStyle = INK; ctx.font = `500 ${1.7 * mm}px Poppins, Arial, sans-serif`;
    for (const c of [1, 5, 10, 15, 20, 25, 30]) {
      ctx.fillText(String(c), px(holeXZ(`${c}a`).x), pz(holeXZ(`${c}a`).z - 2.0));
      ctx.fillText(String(c), px(holeXZ(`${c}j`).x), pz(holeXZ(`${c}j`).z + 2.0));
    }
    for (const r of BOARD.rows) for (const x of [-38.6, 38.6]) ctx.fillText(r, px(x), pz(holeXZ(`1${r}`).z));
  }
  // the holes: a square opening with a dark inside and a soft lip
  const s = 1.15 * mm;
  for (const h of allHoles()) {
    const { x, z } = holeXZ(h), cx = px(x), cz = pz(z);
    if (bump) {
      ctx.fillStyle = '#777'; ctx.fillRect(cx - s / 2 - 0.25 * mm, cz - s / 2 - 0.25 * mm, s + 0.5 * mm, s + 0.5 * mm);
      ctx.fillStyle = '#000'; ctx.fillRect(cx - s / 2, cz - s / 2, s, s);
    } else {
      ctx.fillStyle = 'rgba(120,112,100,0.35)'; ctx.fillRect(cx - s / 2 - 0.22 * mm, cz - s / 2 - 0.22 * mm, s + 0.44 * mm, s + 0.44 * mm);
      const g = ctx.createLinearGradient(cx, cz - s / 2, cx, cz + s / 2);
      g.addColorStop(0, '#16161a'); g.addColorStop(0.7, '#2a2a30'); g.addColorStop(1, '#4a4a52');
      ctx.fillStyle = g; ctx.fillRect(cx - s / 2, cz - s / 2, s, s);
    }
  }
}

function contactShadow(width: number, depth: number): THREE.Mesh {
  const tex = canvasTexture(256, 256, ctx => {
    const g = ctx.createRadialGradient(128, 128, 20, 128, 128, 128);
    g.addColorStop(0, 'rgba(40,32,24,0.38)'); g.addColorStop(0.55, 'rgba(40,32,24,0.14)'); g.addColorStop(1, 'rgba(40,32,24,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(width, depth),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = -1;
  return m;
}

export function buildBreadboard(): BoardObject {
  const group = new THREE.Group(); group.name = 'breadboard';
  const body = new THREE.Mesh(new RoundedBoxGeometry(BOARD_SIZE.width, BOARD_SIZE.height, BOARD_SIZE.depth, 4, EDGE), plasticBoard);
  body.position.y = -BOARD_SIZE.height / 2 - 0.002;
  group.add(body);
  const W = 2048, H = Math.round(W * TOP.depth / TOP.width);
  const map = canvasTexture(W, H, ctx => drawTop(ctx, false));
  const bumpMap = canvasTexture(W, H, ctx => drawTop(ctx, true), false);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(TOP.width, TOP.depth),
    new THREE.MeshPhysicalMaterial({ map, bumpMap, bumpScale: 3, roughness: 0.62, clearcoat: 0.08 }));
  top.rotation.x = -Math.PI / 2;
  group.add(top);
  const shadow = contactShadow(BOARD_SIZE.width * 1.5, BOARD_SIZE.depth * 1.6);
  shadow.position.y = -BOARD_SIZE.height - 0.05;
  group.add(shadow);
  return {
    group,
    holePosition: h => { const { x, z } = holeXZ(h); return new THREE.Vector3(x, 0, z); },
    dispose: () => {
      body.geometry.dispose();
      top.geometry.dispose(); map.dispose(); bumpMap.dispose(); (top.material as THREE.Material).dispose();
      shadow.geometry.dispose(); const sm = shadow.material as THREE.MeshBasicMaterial; sm.map?.dispose(); sm.dispose();
      group.removeFromParent();
    },
  };
}
