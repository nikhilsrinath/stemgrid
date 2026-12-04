// What the gallery can show. Each exhibit builds its own objects and controls, and cleans up after itself.
import * as THREE from 'three';
import { buildBreadboard, buildJumper, placeOnBoard } from '@stemgrid/parts';
import { JUMPER_COLORS, type Hole } from '@stemgrid/circuit';

export type Control =
  | { kind: 'select'; id: string; label: string; options: { value: string; label: string }[]; value: string }
  | { kind: 'range'; id: string; label: string; min: number; max: number; step: number; value: number }
  | { kind: 'toggle'; id: string; label: string; value: boolean }
  | { kind: 'hold'; id: string; label: string };

export interface Exhibit {
  object: THREE.Object3D;
  /** About how big it is (mm), to frame the camera. */
  size: number;
  controls: Control[];
  onControl?(id: string, value: string | number | boolean): void;
  update?(dt: number): void;
  /** Lines of live readouts (for circuits). */
  readout?(): string[];
  dispose(): void;
}

export interface ExhibitDef { id: string; title: string; group: 'Parts' | 'Circuits'; create(): Exhibit }

const breadboard: ExhibitDef = {
  id: 'breadboard', title: 'Breadboard + jumper wires', group: 'Parts',
  create() {
    const board = buildBreadboard();
    const pairs: [Hole, Hole][] = [['T+3', '6a'], ['9c', '16c'], ['T-12', '20a'], ['3h', 'B+4'], ['24j', 'B-22'], ['12g', '18i'], ['27c', '27h']];
    const wires = pairs.map(([a, b], i) => {
      const w = buildJumper(JUMPER_COLORS[i % JUMPER_COLORS.length], board.holePosition(a), board.holePosition(b));
      board.group.add(w.group);
      return w;
    });
    let colour = 0;
    return {
      object: board.group, size: 90,
      controls: [{ kind: 'select', id: 'colour', label: 'Middle wire colour', value: JUMPER_COLORS[1], options: JUMPER_COLORS.map(c => ({ value: c, label: c })) }],
      onControl: (id, value) => {
        if (id !== 'colour') return;
        const old = wires[1]; old.dispose();
        colour = JUMPER_COLORS.indexOf(value as (typeof JUMPER_COLORS)[number]);
        wires[1] = buildJumper(JUMPER_COLORS[colour], board.holePosition('9c'), board.holePosition('16c'));
        board.group.add(wires[1].group);
      },
      dispose: () => { wires.forEach(w => w.dispose()); board.dispose(); },
    };
  },
};

export const EXHIBITS: ExhibitDef[] = [breadboard];
export { placeOnBoard };
