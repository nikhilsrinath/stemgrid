// From parts placed on the breadboard to the solver's elements.
import { holeGrid, holeNet, isHole, type Hole } from './board.ts';
import { CATALOG, type PartId } from './catalog.ts';
import type { ElementSpec, Net } from './types.ts';

export interface Placement {
  id: string;
  part: PartId;
  value?: unknown;
  /** Which hole each leg is in. A leg that is missing or null is not plugged in. */
  holes: Record<string, Hole | null>;
  state?: { closed?: boolean };
}

/** A resistor's leads bend to reach between 3 and 8 pitches apart. */
export const RESISTOR_REACH = { min: 3, max: 8 } as const;

/** Why a part can't sit in these holes, or null if it can. Legs with a fixed spacing (the catalog's grid)
 *  must match it turned by a quarter, half or three quarters; a part can't be mirrored. Loose legs are fine. */
export function placementProblem(p: Placement): string | null {
  const meta = CATALOG[p.part];
  for (const leg of meta.legs) {
    const h = p.holes[leg.id];
    if (h != null && !isHole(h)) return `placement "${p.id}": leg "${leg.id}" is in "${h}", which is not a breadboard hole`;
  }
  const placed = meta.legs.filter(l => p.holes[l.id] != null);
  if (p.part === 'resistor' && placed.length === 2) {
    const [a, b] = placed.map(l => holeGrid(p.holes[l.id]!));
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d < RESISTOR_REACH.min - 1e-9 || d > RESISTOR_REACH.max + 1e-9)
      return `placement "${p.id}": a resistor reaches ${RESISTOR_REACH.min} to ${RESISTOR_REACH.max} holes, not ${d.toFixed(1)}`;
  }
  const fixed = placed.filter(l => l.grid);
  if (fixed.length < 2) return null;
  const turns: ((x: number, y: number) => [number, number])[] = [(x, y) => [x, y], (x, y) => [-y, x], (x, y) => [-x, -y], (x, y) => [y, -x]];
  const base = fixed[0], at = holeGrid(p.holes[base.id]!);
  let worst: { leg: string; err: number } | null = null;
  for (const turn of turns) {
    let bad: { leg: string; err: number } | null = null;
    for (const l of fixed.slice(1)) {
      const [dx, dy] = turn(l.grid![0] - base.grid![0], l.grid![1] - base.grid![1]);
      const g = holeGrid(p.holes[l.id]!), err = Math.hypot(g.x - (at.x + dx), g.y - (at.y + dy));
      if (err > 1e-6 && (!bad || err > bad.err)) bad = { leg: l.id, err };
    }
    if (!bad) return null;
    if (!worst || bad.err < worst.err) worst = bad;
  }
  return `placement "${p.id}": its "${worst!.leg}" leg can't reach "${p.holes[worst!.leg]}" from "${p.holes[base.id]}"`;
}

/** The solver's elements for these placements. Throws if a part can't sit where it's placed (see placementProblem). */
export function toElements(placements: Placement[]): ElementSpec[] {
  const out: ElementSpec[] = [];
  for (const p of placements) {
    const problem = placementProblem(p);
    if (problem) throw new Error(problem);
    const meta = CATALOG[p.part];
    const nets: Record<string, Net> = {};
    for (const leg of meta.legs) {
      const h = p.holes[leg.id];
      if (h == null) { nets[leg.id] = `${p.id}:${leg.id}:loose`; continue; }
      nets[leg.id] = holeNet(h);
    }
    out.push(...(meta.electrical as (id: string, v: unknown, n: Record<string, Net>, s?: { closed?: boolean }) => ElementSpec[])(
      p.id, p.value ?? meta.defaultValue, nets, p.state));
  }
  return out;
}
