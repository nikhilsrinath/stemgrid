export { Circuit, GMIN, SHORT_AMPS, MAX_STEP, SUB_STEP, type CircuitMemory } from './solver.ts';
export { LED_POP_AMPS, LED_POP_HOLD, RESISTOR_RATING, RESISTOR_BURN_TIME, CAP_REVERSE_VOLTS } from './damage.ts';
export { LED_MODEL, LED_FULL_AMPS, ledBrightness } from './led.ts';
export type { ElementSpec, ElementState, DamageEvent, LedColor, Net, Snapshot } from './types.ts';
export { BOARD, allHoles, holeGrid, holeNet, isHole, type Hole } from './board.ts';
export {
  CATALOG, E12_VALUES, LED_COLORS, JUMPER_COLORS, CAPACITOR_VALUES, CAPACITOR_RATING, resistorBands,
  type PartId, type PartMeta, type LegDef, type JumperColor, type CapacitorValue,
} from './catalog.ts';
export { RESISTOR_REACH, placementProblem, toElements, type Placement } from './placements.ts';
