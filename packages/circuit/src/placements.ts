// From parts placed on the breadboard to the solver's elements.
import { holeNet, isHole, type Hole } from './board.ts';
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

export function toElements(placements: Placement[]): ElementSpec[] {
  const out: ElementSpec[] = [];
  for (const p of placements) {
    const meta = CATALOG[p.part];
    const nets: Record<string, Net> = {};
    for (const leg of meta.legs) {
      const h = p.holes[leg.id];
      if (h == null) { nets[leg.id] = `${p.id}:${leg.id}:loose`; continue; }
      if (!isHole(h)) throw new Error(`placement "${p.id}": leg "${leg.id}" is in "${h}", which is not a breadboard hole`);
      nets[leg.id] = holeNet(h);
    }
    out.push(...(meta.electrical as (id: string, v: unknown, n: Record<string, Net>, s?: { closed?: boolean }) => ElementSpec[])(
      p.id, p.value ?? meta.defaultValue, nets, p.state));
  }
  return out;
}
