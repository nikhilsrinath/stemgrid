import type * as THREE from 'three';
import type { Hole } from '@stemgrid/circuit';

/** What the solver says about a part, as the 3D part shows it. */
export interface VisualState {
  /** LED glow, 0..1. */
  brightness: number;
  /** Popped or burnt: permanent until the part is replaced. */
  damaged: boolean;
  /** The push button is held down. */
  pressed: boolean;
  /** A soft highlight (hover). */
  highlight: boolean;
  /** One leg lit up, for snapping into a hole. */
  legHighlight: string | null;
}

/** A built part at real size, in millimetres. */
export interface PartObject {
  group: THREE.Group;
  /** Each leg's tip, in the group's own space, keyed by the catalog's leg ids. */
  legTips: Record<string, THREE.Vector3>;
  /** quiet: show the state without its effects (no smoke), for a part rebuilt already broken. */
  setState(s: Partial<VisualState>, quiet?: boolean): void;
  /** Runs effects (smoke, glow flicker). Call every frame with seconds since the last. */
  update(dt: number): void;
  /** Frees what this part alone owns. Shared materials stay. */
  dispose(): void;
}

export interface BoardObject {
  group: THREE.Group;
  /** A hole's centre on the board's top surface (y = 0), in the board group's space. */
  holePosition(h: Hole): THREE.Vector3;
  dispose(): void;
}

export const DEFAULT_STATE: VisualState = { brightness: 0, damaged: false, pressed: false, highlight: false, legHighlight: null };
