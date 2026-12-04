// The circuit solver: modified nodal analysis (MNA). Each solve builds G·x = rhs from every element's
// contribution ("stamp") and solves it. x holds every net's voltage (the reference net is 0 V) followed by
// the current through each ideal battery.
import { solveLinear } from './linalg.ts';
import { LED_MODEL, VT, junction, ledBrightness, limitJunction } from './led.ts';
import { applyDamage, type Heat } from './damage.ts';
import type { DamageEvent, ElementSpec, ElementState, Net, Snapshot } from './types.ts';

/** Everything a circuit remembers, so a rebuilt circuit (a part added, a value changed) carries on. */
export interface CircuitMemory {
  time: number;
  capVolts: Record<string, number>;
  damaged: Record<string, true>;
  heat: Record<string, number>;
}

/** Every net is tied to the reference by this tiny conductance, so floating parts solve to 0 V. */
export const GMIN = 1e-12;
const WIRE_OHMS = 1e-3;
const OPEN_OHMS = 1e12;
/** A battery delivering more than this is treated as a short circuit. */
export const SHORT_AMPS = 1;
const MAX_ITERATIONS = 100;
const VOLT_TOL = 1e-6;
/** Net for the point between an LED's junction and its series resistance. */
const inner = (id: string) => id + '#j';
/** step() never advances more than this at once (a background tab can hand us seconds) ... */
export const MAX_STEP = 0.25;
/** ... and splits it into sub-steps of at most this. */
export const SUB_STEP = 1e-3;
/** solve() treats each capacitor as holding its charge: a companion model with this tiny step. */
const HOLD_STEP = 1e-9;

interface System { G: Float64Array[]; rhs: Float64Array }

export class Circuit {
  private specs: ElementSpec[];
  private index = new Map<Net, number>();   // net → row; the reference net is not in the map
  private nets: Net[] = [];                 // every net, reference first
  private sources: string[] = [];           // ids of ideal batteries (internalOhms 0), each with a current unknown
  private _time = 0;
  private vj = new Map<string, number>();  // each LED's junction voltage from the last solve (warm start)
  private h = HOLD_STEP;                    // the time step capacitors are stamped with
  private capVolts: Record<string, number> = {};
  private damaged: Record<string, true> = {};
  private heat: Heat = {};

  constructor(elements: ElementSpec[], memory?: CircuitMemory) {
    this.specs = elements.map(e => ({ ...e }));
    if (memory) {
      this._time = memory.time;
      this.capVolts = { ...memory.capVolts };
      this.damaged = { ...memory.damaged };
      this.heat = { ...memory.heat };
    }
    const all: Net[] = [];
    const add = (n: Net) => { if (!all.includes(n)) all.push(n); };
    const firstBattery = this.specs.find(e => e.kind === 'battery');
    if (firstBattery && firstBattery.kind === 'battery') add(firstBattery.neg);
    for (const e of this.specs) for (const n of terminals(e)) add(n);
    for (const e of this.specs) if (e.kind === 'led') add(inner(e.id));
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

  /** What to keep when the circuit is rebuilt: pass it to the new Circuit's constructor. */
  getState(): CircuitMemory {
    return { time: this._time, capVolts: { ...this.capVolts }, damaged: { ...this.damaged }, heat: { ...this.heat } };
  }

  /** The circuit's state now, without advancing time (capacitors hold their charge). */
  solve(): Snapshot {
    this.h = HOLD_STEP;
    const { x, converged } = this.operatingPoint();
    return this.snapshot(x, converged, []);
  }

  /** Advances time by dt seconds (at most MAX_STEP, in sub-steps of at most SUB_STEP): capacitors charge,
   *  and parts that stay over their limits break. The snapshot lists every break during this call. */
  step(dt: number): Snapshot {
    const total = Math.min(Math.max(dt, 0), MAX_STEP);
    const n = Math.max(1, Math.ceil(total / SUB_STEP - 1e-9));
    const events: DamageEvent[] = [];
    let x: Float64Array = new Float64Array(0), converged = true;
    const flowing: Record<string, ElementState> = {};   // capacitor currents, which need the sub-step's h
    for (let k = 0; k < n; k++) {
      this.h = total / n || HOLD_STEP;
      const r = this.operatingPoint();
      x = r.x; converged &&= r.converged;
      const states = this.states(x);
      for (const e of this.specs) if (e.kind === 'capacitor') flowing[e.id] = states[e.id];
      for (const e of this.specs) if (e.kind === 'capacitor' && !this.damaged[e.id]) this.capVolts[e.id] = states[e.id].voltage;
      events.push(...applyDamage(this.specs, states, this.h, this.heat, this.damaged));
      this._time += total / n;
    }
    this.h = HOLD_STEP;
    const snap = this.snapshot(x, converged, events);
    for (const [id, st] of Object.entries(flowing)) if (!snap.elements[id].damaged) snap.elements[id] = { ...st, damaged: false };
    return snap;
  }

  /** Newton–Raphson over the LEDs (one pass when there are none). If it fails, gmin stepping: start with
   *  a large conductance from every net to the reference, which makes the system easy, and shrink it. */
  private operatingPoint(): { x: Float64Array; converged: boolean } {
    const saved = new Map(this.vj);
    const first = this.newton(0);
    if (first) return { x: first, converged: true };
    this.vj = new Map(saved);
    let x: Float64Array | null = null;
    for (let g = 1e-3; g >= 1e-11; g /= 10) { x = this.newton(g); if (!x) break; }
    if (x) { const last = this.newton(0); if (last) return { x: last, converged: true }; }
    this.vj = saved;
    return { x: new Float64Array(this.index.size + this.sources.length), converged: false };
  }

  private newton(extraG: number): Float64Array | null {
    const nodes = this.index.size, size = nodes + this.sources.length;
    if (!size) return new Float64Array(0);
    let prev: Float64Array | null = null;
    for (let it = 0; it < MAX_ITERATIONS; it++) {
      const sys: System = { G: Array.from({ length: size }, () => new Float64Array(size)), rhs: new Float64Array(size) };
      for (let i = 0; i < nodes; i++) sys.G[i][i] += GMIN + extraG;
      for (const e of this.specs) this.stamp(sys, e);
      const x = solveLinear(sys.G, sys.rhs);
      if (!x) return null;
      let limited = false;
      for (const e of this.specs) {
        if (e.kind !== 'led' || this.damaged[e.id]) continue;
        const m = LED_MODEL[e.color], nVt = m.n * VT, old = this.vj.get(e.id) ?? 0;
        const vNew = this.at(x, e.anode) - this.at(x, inner(e.id));
        const r = limitJunction(vNew, old, nVt, m.Is);
        if (r.limited || Math.abs(r.v - old) > VOLT_TOL) limited = true;
        this.vj.set(e.id, r.v);
      }
      let moved = prev === null;
      if (prev) for (let i = 0; i < size; i++) if (Math.abs(x[i] - prev[i]) > VOLT_TOL * (1 + Math.abs(x[i]))) { moved = true; break; }
      if (!limited && !moved) return x;
      if (!limited && !this.specs.some(e => e.kind === 'led')) return x;   // linear: one solve is exact
      prev = x;
    }
    return null;
  }

  private at(x: Float64Array, n: Net): number { const i = this.row(n); return i >= 0 ? x[i] : 0; }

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
    if (this.damaged[e.id]) {
      const [a, b] = terminals(e);
      this.conductance(sys, a, b, 1 / OPEN_OHMS);
      return;
    }
    switch (e.kind) {
      case 'capacitor': {                             // backward Euler: i = C/h·(v − v_prev)
        const g = e.farads / this.h;
        this.conductance(sys, e.pos, e.neg, g);
        this.current(sys, e.neg, e.pos, g * (this.capVolts[e.id] ?? 0));
        break;
      }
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
      case 'led': {
        const m = LED_MODEL[e.color], nVt = m.n * VT, j = inner(e.id), vd = this.vj.get(e.id) ?? 0;
        const { i, g } = junction(vd, m.Is, nVt);
        this.conductance(sys, e.anode, j, g);
        this.current(sys, e.anode, j, i - g * vd);
        this.conductance(sys, j, e.cathode, 1 / m.Rs);
        break;
      }
      default: break;
    }
  }

  private snapshot(x: Float64Array, converged: boolean, events: DamageEvent[]): Snapshot {
    const voltages: Record<Net, number> = {};
    for (const n of this.nets) if (!n.includes('#')) voltages[n] = this.at(x, n);
    const elements = this.states(x);
    let shortCircuit = false;
    for (const e of this.specs) if (e.kind === 'battery' && elements[e.id].current > SHORT_AMPS) shortCircuit = true;
    return { time: this._time, voltages, elements, events, shortCircuit, converged };
  }

  /** Each element's current, voltage and power from a solution x. */
  private states(x: Float64Array): Record<string, ElementState> {
    const v = (n: Net) => this.at(x, n);
    const elements: Record<string, ElementState> = {};
    for (const e of this.specs) {
      let current = 0, voltage = 0;
      const broken = !!this.damaged[e.id];
      if (broken) {
        const [a, b] = terminals(e);
        voltage = v(a) - v(b); current = voltage / OPEN_OHMS;
      } else switch (e.kind) {
        case 'capacitor':
          voltage = v(e.pos) - v(e.neg);
          current = (e.farads / this.h) * (voltage - (this.capVolts[e.id] ?? 0));
          break;
        case 'resistor': voltage = v(e.a) - v(e.b); current = voltage / Math.max(e.ohms, WIRE_OHMS); break;
        case 'wire': voltage = v(e.a) - v(e.b); current = voltage / WIRE_OHMS; break;
        case 'switch': voltage = v(e.a) - v(e.b); current = voltage / (e.closed ? WIRE_OHMS : OPEN_OHMS); break;
        case 'battery':
          voltage = v(e.pos) - v(e.neg);
          // positive when the battery delivers power (current leaves its + terminal)
          current = e.internalOhms > 0 ? (e.volts - voltage) / e.internalOhms : -(x[this.index.size + this.sources.indexOf(e.id)] ?? 0);
          break;
        case 'led':
          voltage = v(e.anode) - v(e.cathode);
          current = (v(inner(e.id)) - v(e.cathode)) / LED_MODEL[e.color].Rs;
          break;
        default: break;
      }
      const state: ElementState = { current, voltage, power: Math.abs(current * voltage), damaged: broken };
      if (e.kind === 'switch') state.closed = e.closed;
      if (e.kind === 'led') state.brightness = broken ? 0 : ledBrightness(current);
      elements[e.id] = state;
    }
    return elements;
  }
}

function terminals(e: ElementSpec): Net[] {
  switch (e.kind) {
    case 'battery': case 'capacitor': return [e.pos, e.neg];
    case 'led': return [e.anode, e.cathode];
    default: return [e.a, e.b];
  }
}
