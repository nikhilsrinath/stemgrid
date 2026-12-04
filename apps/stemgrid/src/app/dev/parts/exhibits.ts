// What the gallery can show. Each exhibit builds its own objects and controls, and cleans up after itself.
import * as THREE from 'three';
import { buildBattery9v, buildButton, buildBreadboard, buildCapacitor, buildJumper, buildLed, buildResistor, placeOnBoard, type PartObject } from '@stemgrid/parts';
import { CAPACITOR_VALUES, CATALOG, E12_VALUES, JUMPER_COLORS, LED_COLORS, type CapacitorValue, type Hole, type LedColor, type PartId } from '@stemgrid/circuit';

export type Control =
  | { kind: 'select'; id: string; label: string; options: { value: string; label: string }[]; value: string }
  | { kind: 'range'; id: string; label: string; min: number; max: number; step: number; value: number }
  | { kind: 'toggle'; id: string; label: string; value: boolean }
  | { kind: 'hold'; id: string; label: string }
  | { kind: 'action'; id: string; label: string };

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

/** A text label floating next to a point, always facing the camera. */
function label(text: string): THREE.Sprite {
  const c = document.createElement('canvas'), ctx = c.getContext('2d')!, font = '600 44px Poppins, Arial, sans-serif';
  ctx.font = font; const w = Math.ceil(ctx.measureText(text).width) + 40;
  c.width = w; c.height = 72;
  ctx.font = font; ctx.fillStyle = 'rgba(31,31,35,0.88)';
  ctx.beginPath(); ctx.roundRect(0, 0, w, 72, 36); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText(text, 20, 38);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true, sizeAttenuation: false }));
  sp.scale.set(w / 72 * 0.045, 0.045, 1); sp.renderOrder = 10; sp.center.set(-0.08, 0.5);
  return sp;
}

/** One part on the turntable, rebuilt when its value changes, with its states and leg labels. */
function partExhibit<V extends string | number>(o: {
  id: string; title: string; part: PartId; size: number;
  values: readonly V[]; initial: V; valueLabel: string; show?: (v: V) => string;
  build(v: V, extra: Record<string, number>): PartObject;
  extra?: Extract<Control, { kind: 'range' }>[];
  lit?: boolean; pressable?: boolean;
}): ExhibitDef {
  return {
    id: o.id, title: o.title, group: 'Parts',
    create() {
      const root = new THREE.Group();
      let value = o.initial, part: PartObject | null = null, labels: THREE.Sprite[] = [];
      const extra: Record<string, number> = Object.fromEntries((o.extra ?? []).map(c => [c.id, c.value]));
      const state = { brightness: 0, damaged: false, pressed: false, legs: false };
      const showLabels = () => {
        labels.forEach(l => { l.material.map?.dispose(); l.material.dispose(); l.removeFromParent(); }); labels = [];
        if (!state.legs || !part) return;
        CATALOG[o.part].legs.forEach((leg, i) => {
          const tip = part!.legTips[leg.id]; if (!tip) return;
          // alternate sides so neighbouring legs' labels don't overlap
          const l = label(leg.label); l.center.set(i % 2 ? -0.06 : 1.06, 0.5);
          l.position.copy(tip).add(new THREE.Vector3(i % 2 ? 0.8 : -0.8, 1.5 + i * 2.5, 0)); part!.group.add(l); labels.push(l);
        });
      };
      const rebuild = () => {
        labels.forEach(l => { l.material.map?.dispose(); l.material.dispose(); }); labels = [];
        part?.dispose();
        part = o.build(value, extra);
        part.group.position.set(0, 0, 0); part.group.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(part.group), c = box.getCenter(new THREE.Vector3());
        part.group.position.sub(c);
        root.add(part.group);
        part.setState({ brightness: state.brightness, damaged: state.damaged, pressed: state.pressed });
        showLabels();
      };
      rebuild();
      const fit = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
      const size = Math.max(fit.x, fit.y, fit.z) * 1.15;
      const controls: Control[] = [];
      if (o.values.length > 1) controls.push({ kind: 'select', id: 'value', label: o.valueLabel, value: String(o.initial), options: o.values.map(v => ({ value: String(v), label: o.show ? o.show(v) : String(v) })) });
      controls.push(...(o.extra ?? []));
      if (o.lit) controls.push({ kind: 'range', id: 'brightness', label: 'Glow', min: 0, max: 1, step: 0.01, value: 0 });
      if (o.pressable) controls.push({ kind: 'hold', id: 'pressed', label: 'Hold to press' });
      if (['led', 'resistor', 'capacitor'].includes(o.part)) controls.push({ kind: 'toggle', id: 'damaged', label: o.part === 'resistor' ? 'Burnt' : 'Popped', value: false });
      controls.push({ kind: 'toggle', id: 'legs', label: 'Show legs', value: false });
      return {
        object: root, size, controls,
        onControl(id, v) {
          if (id === 'value') { value = (typeof o.initial === 'number' ? Number(v) : v) as V; rebuild(); }
          else if (id in extra) { extra[id] = Number(v); rebuild(); }
          else if (id === 'legs') { state.legs = Boolean(v); showLabels(); }
          else if (id === 'brightness') { state.brightness = Number(v); part?.setState({ brightness: state.brightness }); }
          else if (id === 'damaged') { state.damaged = Boolean(v); part?.setState({ damaged: state.damaged }); }
          else if (id === 'pressed') { state.pressed = Boolean(v); part?.setState({ pressed: state.pressed }); }
        },
        update: dt => part?.update(dt),
        dispose() { labels.forEach(l => { l.material.map?.dispose(); l.material.dispose(); }); part?.dispose(); },
      };
    },
  };
}

const ohms = (v: number) => v >= 1e6 ? `${v / 1e6} MΩ` : v >= 1000 ? `${v / 1000} kΩ` : `${v} Ω`;

const led = partExhibit<LedColor>({ id: 'led', title: 'LED (5 mm)', part: 'led', size: 34, values: LED_COLORS, initial: 'red', valueLabel: 'Colour', build: v => buildLed(v), lit: true });
const resistor = partExhibit<number>({
  id: 'resistor', title: 'Resistor', part: 'resistor', size: 22, values: E12_VALUES, initial: 470, valueLabel: 'Value', show: ohms,
  extra: [{ kind: 'range', id: 'span', label: 'Leg span (holes)', min: 3, max: 8, step: 1, value: 4 }],
  build: (v, x) => buildResistor(v, x.span),
});
const capacitor = partExhibit<CapacitorValue>({
  id: 'capacitor', title: 'Electrolytic capacitor', part: 'capacitor', size: 30, values: CAPACITOR_VALUES, initial: 100, valueLabel: 'Value',
  show: v => `${v} µF`, build: v => buildCapacitor(v),
});

const button = partExhibit<'black' | 'red' | 'blue' | 'yellow'>({
  id: 'button', title: 'Push button', part: 'button', size: 14, values: ['black', 'red', 'blue', 'yellow'], initial: 'black', valueLabel: 'Cap colour',
  build: v => buildButton(v), pressable: true,
});
const battery = partExhibit<'9V'>({ id: 'battery', title: '9 V battery + snap clip', part: 'battery9v', size: 70, values: ['9V'], initial: '9V', valueLabel: '', build: () => buildBattery9v() });

import { DEMO_EXHIBITS } from './demos';

export const EXHIBITS: ExhibitDef[] = [led, resistor, capacitor, button, battery, breadboard, ...DEMO_EXHIBITS];
export { partExhibit };
export { placeOnBoard };
