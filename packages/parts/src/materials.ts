// Materials shared by every part ("real but friendly": real finishes, a little softer and cleaner).
// Shared ones are never disposed by a part.
import * as THREE from 'three';

export const metalTin = new THREE.MeshStandardMaterial({ color: 0xd4d8dd, metalness: 1, roughness: 0.3, name: 'tin' });
export const metalSteel = new THREE.MeshStandardMaterial({ color: 0xb8bec6, metalness: 1, roughness: 0.38, name: 'steel' });
export const metalAluminium = new THREE.MeshStandardMaterial({ color: 0xdfe3e8, metalness: 1, roughness: 0.25, name: 'aluminium' });
export const plasticBoard = new THREE.MeshPhysicalMaterial({ color: 0xf3f1eb, roughness: 0.62, clearcoat: 0.08, name: 'board' });
export const plasticBlack = new THREE.MeshPhysicalMaterial({ color: 0x1c1c1f, roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.4, name: 'black' });
export const rubber = new THREE.MeshStandardMaterial({ color: 0x2b2b2e, roughness: 0.85, name: 'rubber' });

/** The highlight added to a part's materials on hover. */
export const HIGHLIGHT = new THREE.Color(0x2b8cff);

const insulations = new Map<string, THREE.MeshPhysicalMaterial>();
const WIRE_COLORS: Record<string, number> = {
  red: 0xe5322d, black: 0x232326, yellow: 0xf4c430, green: 0x22a05a, blue: 0x2a6fdb, orange: 0xf28a1e, white: 0xf2f2ef,
};
/** Soft PVC insulation in a wire colour (shared per colour). */
export function insulation(color: string): THREE.MeshPhysicalMaterial {
  let m = insulations.get(color);
  if (!m) {
    m = new THREE.MeshPhysicalMaterial({ color: WIRE_COLORS[color] ?? 0x888888, roughness: 0.45, clearcoat: 0.35, clearcoatRoughness: 0.35, name: `wire-${color}` });
    m.userData.shared = true;
    insulations.set(color, m);
  }
  return m;
}

/** A canvas for drawing a texture: returns the 2D context and a function making the texture. */
export function canvasTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void, srgb = true): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = width; c.height = height;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Disposes geometries, and materials and textures not in `keep`, under an object. */
/** Marks a module-cached material, texture or geometry so disposeTree never frees it. */
export function markShared<T extends { userData: Record<string, unknown> }>(x: T): T { x.userData.shared = true; return x; }

/** Frees what a part owns. Never frees what parts share: anything with userData.shared (module-cached
 *  materials, textures and geometries), the materials in keep, and the one geometry every Sprite uses. */
export function disposeTree(root: THREE.Object3D, keep: Set<THREE.Material> = SHARED) {
  const shared = (x: { userData?: Record<string, unknown> }) => Boolean(x.userData?.shared);
  root.traverse(o => {
    const m = o as THREE.Mesh;
    if (m.geometry && !(o instanceof THREE.Sprite) && !shared(m.geometry)) m.geometry.dispose();
    const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
    for (const mat of mats) {
      if (keep.has(mat) || shared(mat)) continue;
      for (const v of Object.values(mat)) if (v instanceof THREE.Texture && !shared(v)) v.dispose();
      mat.dispose();
    }
  });
}

export const SHARED = new Set<THREE.Material>([metalTin, metalSteel, metalAluminium, plasticBoard, plasticBlack, rubber]);
