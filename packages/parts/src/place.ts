// Puts a part on the breadboard so its leg tips sit in the given holes, pushed in to INSERT_DEPTH.
import * as THREE from 'three';
import type { Hole } from '@stemgrid/circuit';
import type { BoardObject, PartObject } from './types.ts';
import { INSERT_DEPTH } from './jumper.ts';

const heading = (v: THREE.Vector3) => Math.atan2(v.x, v.z);

/** How far (mm) a leg tip may miss its hole before placeOnBoard refuses. */
export const PLACE_TOLERANCE = 0.5;

/** Turns the part about the vertical and moves it so its first two placed legs land in their holes.
 *  Throws, leaving the part off the board, if any other leg can't reach its hole (build a resistor with
 *  the span its holes need). */
export function placeOnBoard(part: PartObject, board: BoardObject, holes: Record<string, Hole>): void {
  const legs = Object.keys(holes).filter(l => part.legTips[l]);
  if (!legs.length) throw new Error('placeOnBoard: none of these legs belong to the part');
  const target = (l: string) => board.holePosition(holes[l]).setY(-INSERT_DEPTH);
  const g = part.group;
  g.rotation.set(0, 0, 0);
  if (legs.length > 1) {
    const want = target(legs[1]).sub(target(legs[0])), have = part.legTips[legs[1]].clone().sub(part.legTips[legs[0]]);
    g.rotation.y = heading(want) - heading(have);
  }
  g.updateMatrix();
  const tip = part.legTips[legs[0]].clone().applyEuler(g.rotation);
  g.position.copy(target(legs[0]).sub(tip));
  g.updateMatrix();
  for (const l of legs) {
    const at = part.legTips[l].clone().applyMatrix4(g.matrix), want = target(l);
    const miss = Math.hypot(at.x - want.x, at.z - want.z);
    if (miss > PLACE_TOLERANCE) throw new Error(`placeOnBoard: leg "${l}" misses hole "${holes[l]}" by ${miss.toFixed(1)} mm`);
  }
  if (g.parent !== board.group) board.group.add(g);
}
