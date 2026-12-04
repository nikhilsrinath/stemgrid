// The common part of every PartObject: hover highlight, leg highlight, state bookkeeping and disposal.
import * as THREE from 'three';
import { DEFAULT_STATE, type PartObject, type VisualState } from './types.ts';
import { HIGHLIGHT, SHARED, disposeTree, metalTin } from './materials.ts';

/** Tinned legs lit up for snapping. */
export const legLit = new THREE.MeshStandardMaterial({ color: 0xd4d8dd, metalness: 0.6, roughness: 0.3, emissive: HIGHLIGHT, emissiveIntensity: 0.9, name: 'leg-lit' });

export interface ShellOptions {
  group: THREE.Group;
  legTips: Record<string, THREE.Vector3>;
  /** Each leg's mesh (or meshes), keyed by leg id, for the leg highlight. */
  legs: Record<string, THREE.Mesh[]>;
  /** The part's own body materials, tinted on hover. */
  body: THREE.MeshStandardMaterial[];
  onState?(next: VisualState, prev: VisualState, quiet: boolean): void;
  onUpdate?(dt: number): void;
  onDispose?(): void;
}

export function shell(o: ShellOptions): PartObject {
  let state: VisualState = { ...DEFAULT_STATE };
  const baseEmissive = o.body.map(m => m.emissive.clone());
  const legMaterial = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
  for (const meshes of Object.values(o.legs)) for (const m of meshes) legMaterial.set(m, m.material);
  return {
    group: o.group,
    legTips: o.legTips,
    setState(s, quiet = false) {
      const prev = state; state = { ...state, ...s };
      if (state.highlight !== prev.highlight) o.body.forEach((m, i) => {
        if (state.highlight) m.emissive.copy(HIGHLIGHT).multiplyScalar(0.16); else m.emissive.copy(baseEmissive[i]);
      });
      if (state.legHighlight !== prev.legHighlight) for (const [id, meshes] of Object.entries(o.legs))
        for (const m of meshes) m.material = id === state.legHighlight ? legLit : legMaterial.get(m) ?? metalTin;
      o.onState?.(state, prev, quiet);
    },
    update(dt) { o.onUpdate?.(dt); },
    dispose() {
      o.onDispose?.();
      for (const [m, mat] of legMaterial) m.material = mat;
      disposeTree(o.group, new Set([...SHARED, legLit]));
      o.group.removeFromParent();
    },
  };
}


/** A tube following straight runs and bends: points are corners, radius the bend radius. */
export function bentPath(points: THREE.Vector3[], bend: number): THREE.CurvePath<THREE.Vector3> {
  const path = new THREE.CurvePath<THREE.Vector3>();
  let from = points[0].clone();
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i], a = p.clone().sub(points[i - 1]).normalize(), b = points[i + 1].clone().sub(p).normalize();
    const inPt = p.clone().addScaledVector(a, -bend), outPt = p.clone().addScaledVector(b, bend);
    path.add(new THREE.LineCurve3(from, inPt));
    path.add(new THREE.QuadraticBezierCurve3(inPt, p.clone(), outPt));
    from = outPt;
  }
  path.add(new THREE.LineCurve3(from, points[points.length - 1].clone()));
  return path;
}
