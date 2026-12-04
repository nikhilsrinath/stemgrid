// When parts break. Every rule follows the physics: too much current or power for long enough, or a
// polarised capacitor reversed or over its voltage. Broken parts stay broken (they become open circuits).
import type { DamageEvent, ElementSpec, ElementState } from './types.ts';

/** An LED pops when its current stays above this (A) ... */
export const LED_POP_AMPS = 0.05;
/** ... for this long (s). Shorter spikes are survived. */
export const LED_POP_HOLD = 0.1;
/** A resistor's rating when none is given (W). */
export const RESISTOR_RATING = 0.25;
/** A resistor burns after this long above its rating (s). It cools at the same rate below it. */
export const RESISTOR_BURN_TIME = 0.5;
/** A polarised capacitor pops when reversed beyond this (V). */
export const CAP_REVERSE_VOLTS = 1;

/** What the rules remember between steps: time spent over the limit, per element id. */
export type Heat = Record<string, number>;

/** Applies one time step of h seconds. Returns the new damage, and updates heat and damaged. */
export function applyDamage(
  specs: ElementSpec[], states: Record<string, ElementState>, h: number,
  heat: Heat, damaged: Record<string, true>,
): DamageEvent[] {
  const events: DamageEvent[] = [];
  for (const e of specs) {
    if (damaged[e.id]) continue;
    const s = states[e.id];
    if (!s) continue;
    if (e.kind === 'led') {
      heat[e.id] = s.current > LED_POP_AMPS ? (heat[e.id] ?? 0) + h : 0;
      if (heat[e.id] >= LED_POP_HOLD - 1e-9) { damaged[e.id] = true; events.push({ id: e.id, kind: 'pop' }); }
    } else if (e.kind === 'resistor') {
      const over = s.power > (e.ratingW ?? RESISTOR_RATING);
      heat[e.id] = Math.max(0, (heat[e.id] ?? 0) + (over ? h : -h));
      if (heat[e.id] >= RESISTOR_BURN_TIME - 1e-9) { damaged[e.id] = true; events.push({ id: e.id, kind: 'burn' }); }
    } else if (e.kind === 'capacitor' && e.polarized) {
      if (s.voltage < -CAP_REVERSE_VOLTS || s.voltage > e.ratedVolts) { damaged[e.id] = true; events.push({ id: e.id, kind: 'pop' }); }
    }
  }
  return events;
}
