// Shared types for the circuit solver. Units are SI: volts, amps, ohms, farads, seconds.

/** A net: a set of points joined together (a breadboard strip, a wire's ends). Any string. */
export type Net = string;

export type LedColor = 'red' | 'yellow' | 'green' | 'blue' | 'white';

export type ElementSpec =
  | { kind: 'resistor'; id: string; a: Net; b: Net; ohms: number; ratingW?: number }
  | { kind: 'battery'; id: string; pos: Net; neg: Net; volts: number; internalOhms: number }
  | { kind: 'led'; id: string; anode: Net; cathode: Net; color: LedColor }
  | { kind: 'switch'; id: string; a: Net; b: Net; closed: boolean }
  | { kind: 'capacitor'; id: string; pos: Net; neg: Net; farads: number; ratedVolts: number; polarized: boolean }
  | { kind: 'wire'; id: string; a: Net; b: Net };

/** One element's result. Current flows a→b, pos→neg (inside a battery: neg→pos, so a battery
 *  delivering power has positive current) or anode→cathode. Voltage is across the same pair. */
export interface ElementState {
  current: number;
  voltage: number;
  power: number;
  damaged: boolean;
  brightness?: number;
  closed?: boolean;
}

export interface DamageEvent { id: string; kind: 'pop' | 'burn' }

export interface Snapshot {
  time: number;
  voltages: Record<Net, number>;
  elements: Record<string, ElementState>;
  /** Damage that happened during this call only. */
  events: DamageEvent[];
  /** A battery is delivering more than 1 A. */
  shortCircuit: boolean;
  converged: boolean;
}
