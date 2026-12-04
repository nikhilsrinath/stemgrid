// The circuit solver: modified nodal analysis (MNA). Each solve builds G·x = rhs from every element's
// contribution ("stamp") and solves it. x holds every net's voltage (the reference net is 0 V) followed by
// the current through each ideal battery.
import { solveLinear } from './linalg.ts';
import type { ElementSpec, ElementState, Net, Snapshot } from './types.ts';

/** Every net is tied to the reference by this tiny conductance, so floating parts solve to 0 V. */
export const GMIN = 1e-12;
const WIRE_OHMS = 1e-3;
const OPEN_OHMS = 1e12;
/** A battery delivering more than this is treated as a short circuit. */
export const SHORT_AMPS = 1;

interface System { G: Float64Array[]; rhs: Float64Array }

export class Circuit {
  private specs: ElementSpec[];
  private index = new Map<Net, number>();   // net → row; the reference net is not in the map
  private nets: Net[] = [];                 // every net, reference first
  private sources: string[] = [];           // ids of ideal batteries (internalOhms 0), each with a current unknown
  private _time = 0;

  constructor(elements: ElementSpec[]) {
    this.specs = elements.map(e => ({ ...e }));
    const all: Net[] = [];
    const add = (n: Net) => { if (!all.includes(n)) all.push(n); };
    const firstBattery = this.specs.find(e => e.kind === 'battery');
    if (firstBattery && firstBattery.kind === 'battery') add(firstBattery.neg);
    for (const e of this.specs) for (const n of terminals(e)) add(n);
    this.nets = all;
    all.slice(1).forEach((n, i) => this.index.set(n, i));
    for (const e of this.specs) if (e.kind === 'battery' && e.internalOhms <= 0) this.sources.push(e.id);
  }

  get time(): number { return this._time; }

  /** Changes a switch or a resistance while the circuit runs. */
  set(id: string, patch: { closed?: boolean; ohms?: number }): void {
    const e = this.specs.find(s => s.id === id);
    if (!e) throw new Error(`circuit: no element "${id}"`);
    if (patch.closed !== undefined && e.kind === 'switch') e.closed = patch.closed;
    if (patch.ohms !== undefined && e.kind === 'resistor') e.ohms = patch.ohms;
  }

  /** The circuit's state now, without advancing time. */
  solve(): Snapshot {
    const nodes = this.index.size, size = nodes + this.sources.length;
    const sys: System = { G: Array.from({ length: size }, () => new Float64Array(size)), rhs: new Float64Array(size) };
    for (let i = 0; i < nodes; i++) sys.G[i][i] += GMIN;
    for (const e of this.specs) this.stamp(sys, e);
    const x = size ? solveLinear(sys.G, sys.rhs) : new Float64Array(0);
    return this.snapshot(x ?? new Float64Array(size), x !== null);
  }

  private row(n: Net): number { return this.index.get(n) ?? -1; }

  private conductance(sys: System, a: Net, b: Net, g: number) {
    const i = this.row(a), j = this.row(b);
    if (i >= 0) sys.G[i][i] += g;
    if (j >= 0) sys.G[j][j] += g;
    if (i >= 0 && j >= 0) { sys.G[i][j] -= g; sys.G[j][i] -= g; }
  }

  /** A current source pushing `amps` out of net `from`, through itself, into net `to`. */
  private current(sys: System, from: Net, to: Net, amps: number) {
    const i = this.row(from), j = this.row(to);
    if (i >= 0) sys.rhs[i] -= amps;
    if (j >= 0) sys.rhs[j] += amps;
  }

  private stamp(sys: System, e: ElementSpec) {
    switch (e.kind) {
      case 'resistor': this.conductance(sys, e.a, e.b, 1 / Math.max(e.ohms, WIRE_OHMS)); break;
      case 'wire': this.conductance(sys, e.a, e.b, 1 / WIRE_OHMS); break;
      case 'switch': this.conductance(sys, e.a, e.b, 1 / (e.closed ? WIRE_OHMS : OPEN_OHMS)); break;
      case 'battery': {
        if (e.internalOhms > 0) {                       // Norton form: V/R pushed from neg to pos, R across
          this.conductance(sys, e.pos, e.neg, 1 / e.internalOhms);
          this.current(sys, e.neg, e.pos, e.volts / e.internalOhms);
        } else {                                        // ideal source: one more unknown, its current
          const k = this.index.size + this.sources.indexOf(e.id), p = this.row(e.pos), n = this.row(e.neg);
          if (p >= 0) { sys.G[p][k] += 1; sys.G[k][p] += 1; }
          if (n >= 0) { sys.G[n][k] -= 1; sys.G[k][n] -= 1; }
          sys.rhs[k] += e.volts;
        }
        break;
      }
      default: break;
    }
  }

  private snapshot(x: Float64Array, converged: boolean): Snapshot {
    const v = (n: Net) => { const i = this.row(n); return i >= 0 ? x[i] : 0; };
    const voltages: Record<Net, number> = {};
    for (const n of this.nets) voltages[n] = v(n);
    const elements: Record<string, ElementState> = {};
    let shortCircuit = false;
    for (const e of this.specs) {
      let current = 0, voltage = 0;
      switch (e.kind) {
        case 'resistor': voltage = v(e.a) - v(e.b); current = voltage / Math.max(e.ohms, WIRE_OHMS); break;
        case 'wire': voltage = v(e.a) - v(e.b); current = voltage / WIRE_OHMS; break;
        case 'switch': voltage = v(e.a) - v(e.b); current = voltage / (e.closed ? WIRE_OHMS : OPEN_OHMS); break;
        case 'battery':
          voltage = v(e.pos) - v(e.neg);
          // positive when the battery delivers power (current leaves its + terminal)
          current = e.internalOhms > 0 ? (e.volts - voltage) / e.internalOhms : -x[this.index.size + this.sources.indexOf(e.id)];
          if (current > SHORT_AMPS) shortCircuit = true;
          break;
        default: break;
      }
      const state: ElementState = { current, voltage, power: Math.abs(current * voltage), damaged: false };
      if (e.kind === 'switch') state.closed = e.closed;
      elements[e.id] = state;
    }
    return { time: this._time, voltages, elements, events: [], shortCircuit, converged };
  }
}

function terminals(e: ElementSpec): Net[] {
  switch (e.kind) {
    case 'battery': case 'capacitor': return [e.pos, e.neg];
    case 'led': return [e.anode, e.cathode];
    default: return [e.a, e.b];
  }
}
