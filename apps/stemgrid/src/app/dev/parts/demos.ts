// Live circuits: parts placed on the breadboard hole by hole, run by the real solver every frame.
import * as THREE from 'three';
import {
  buildBattery9v, buildBreadboard, buildButton, buildCapacitor, buildJumper, buildLed, buildResistor, placeOnBoard,
  type PartObject,
} from '@stemgrid/parts';
import {
  Circuit, E12_VALUES, holeGrid, toElements,
  type CapacitorValue, type CircuitMemory, type Hole, type JumperColor, type LedColor, type Placement,
} from '@stemgrid/circuit';
import type { Control, Exhibit, ExhibitDef } from './exhibits';

export interface Demo { id: string; title: string; placements: Placement[] }

export const DEMOS: Demo[] = [
  {
    id: 'first-build', title: 'First build: battery, resistor, LED',
    placements: [
      { id: 'bat', part: 'battery9v', holes: { pos: 'T+1', neg: 'T-1' } },
      { id: 'w1', part: 'jumper', value: 'red', holes: { a: 'T+3', b: '10a' } },
      { id: 'r', part: 'resistor', value: 470, holes: { a: '10c', b: '14c' } },
      { id: 'led', part: 'led', value: 'red', holes: { anode: '14e', cathode: '15e' } },
      { id: 'w2', part: 'jumper', value: 'black', holes: { a: '15a', b: 'T-5' } },
    ],
  },
  {
    id: 'button-led', title: 'Button lights an LED',
    placements: [
      { id: 'bat', part: 'battery9v', holes: { pos: 'T+1', neg: 'B-1' } },
      { id: 'w1', part: 'jumper', value: 'red', holes: { a: 'T+3', b: '8a' } },
      { id: 'btn', part: 'button', holes: { 1: '8e', 2: '8f', 3: '10e', 4: '10f' } },
      { id: 'r', part: 'resistor', value: 470, holes: { a: '10h', b: '14h' } },
      { id: 'led', part: 'led', value: 'green', holes: { anode: '14g', cathode: '15g' } },
      { id: 'w2', part: 'jumper', value: 'black', holes: { a: '15j', b: 'B-6' } },
    ],
  },
  {
    id: 'rc', title: 'Capacitor fades an LED out',
    placements: [
      { id: 'bat', part: 'battery9v', holes: { pos: 'T+1', neg: 'B-1' } },
      { id: 'w1', part: 'jumper', value: 'red', holes: { a: 'T+3', b: '5a' } },
      { id: 'btn', part: 'button', holes: { 1: '5e', 2: '5f', 3: '7e', 4: '7f' } },
      { id: 'r', part: 'resistor', value: 330, holes: { a: '7h', b: '11h' } },
      { id: 'cap', part: 'capacitor', value: 1000, holes: { pos: '11i', neg: '12i' } },
      { id: 'w2', part: 'jumper', value: 'black', holes: { a: '12j', b: 'B-8' } },
      { id: 'r2', part: 'resistor', value: 470, holes: { a: '11g', b: '16g' } },
      { id: 'led', part: 'led', value: 'yellow', holes: { anode: '16i', cathode: '17i' } },
      { id: 'w3', part: 'jumper', value: 'black', holes: { a: '17j', b: 'B-12' } },
    ],
  },
];

const ohms = (v: number) => v >= 1e6 ? `${v / 1e6} MΩ` : v >= 1000 ? `${v / 1000} kΩ` : `${v} Ω`;
const span = (a: Hole, b: Hole) => Math.round(Math.hypot(holeGrid(a).x - holeGrid(b).x, holeGrid(a).y - holeGrid(b).y));

function demoExhibit(demo: Demo): ExhibitDef {
  return {
    id: demo.id, title: demo.title, group: 'Circuits',
    create(): Exhibit {
      const root = new THREE.Group();
      const board = buildBreadboard(); board.group.position.x = 16; root.add(board.group);
      let placements = demo.placements.map(p => ({ ...p, holes: { ...p.holes } }));
      const original = demo.placements.find(p => p.id === 'r');
      let parts = new Map<string, PartObject>();
      let circuit = new Circuit(toElements(placements));
      let pressed = false, skip = false, ohmsValue = (original?.value as number) ?? 470;
      let last: ReturnType<Circuit['solve']> | null = null;

      const build = () => {
        parts.forEach(p => p.dispose()); parts = new Map();
        root.updateMatrixWorld(true);
        for (const p of placements) {
          let part: PartObject;
          const holes = p.holes as Record<string, Hole>;
          if (p.part === 'jumper') {
            part = buildJumper(p.value as JumperColor, board.holePosition(holes.a), board.holePosition(holes.b));
            board.group.add(part.group);
          } else if (p.part === 'battery9v') {
            const bat = buildBattery9v();
            bat.group.position.set(-62, -8.5, -6); bat.group.rotation.y = 0.25; board.group.add(bat.group);
            board.group.updateMatrixWorld(true);
            const local = (h: Hole) => bat.group.worldToLocal(board.group.localToWorld(board.holePosition(h)));
            bat.setLeadEnds(local(holes.pos), local(holes.neg));
            part = bat;
          } else {
            part = p.part === 'resistor' ? buildResistor(p.value as number, span(holes.a, holes.b))
              : p.part === 'led' ? buildLed(p.value as LedColor)
              : p.part === 'capacitor' ? buildCapacitor(p.value as CapacitorValue)
              : buildButton('black');
            placeOnBoard(part, board, holes);
          }
          const e = last?.elements[p.id];
          if (e) part.setState({ brightness: e.brightness ?? 0, damaged: e.damaged }, true);
          parts.set(p.id, part);
        }
      };
      const rewire = (keep: CircuitMemory | undefined) => { circuit = new Circuit(toElements(placements), keep); last = circuit.solve(); build(); };
      build();

      const controls: Control[] = [];
      if (original) {
        controls.push({ kind: 'select', id: 'ohms', label: 'Resistor', value: String(ohmsValue), options: E12_VALUES.filter(v => v >= 47 && v <= 10_000).map(v => ({ value: String(v), label: ohms(v) })) });
        controls.push({ kind: 'toggle', id: 'skip', label: 'Skip the resistor (a wire instead)', value: false });
      }
      if (placements.some(p => p.part === 'button')) controls.push({ kind: 'hold', id: 'press', label: 'Hold to press the button' });
      controls.push({ kind: 'action', id: 'replace', label: 'Replace damaged parts' });

      const placeResistor = () => {
        if (!original) return;
        // the skip wire gets its own id, so a burnt resistor's damage doesn't carry over to it
        placements = placements.filter(p => p.id !== 'r' && p.id !== 'r-skip');
        placements.push(skip
          ? { id: 'r-skip', part: 'jumper', value: 'yellow', holes: { ...original.holes } }
          : { ...original, value: ohmsValue, holes: { ...original.holes } });
      };

      last = circuit.solve();
      return {
        object: root, size: 120, controls,
        onControl(id, v) {
          if (id === 'press') {
            pressed = Boolean(v);
            for (const p of placements) if (p.part === 'button') p.state = { closed: pressed };
            circuit.set('btn', { closed: pressed });
            parts.get('btn')?.setState({ pressed });
            return;
          }
          if (id === 'ohms') { ohmsValue = Number(v); placeResistor(); rewire(circuit.getState()); }
          if (id === 'skip') { skip = Boolean(v); placeResistor(); rewire(circuit.getState()); }
          if (id === 'replace') { rewire({ ...circuit.getState(), damaged: {}, heat: {} }); }
          parts.get('btn')?.setState({ pressed });
        },
        update(dt) {
          const now = last = circuit.step(dt);
          for (const [id, part] of parts) {
            const e = now.elements[id];
            if (!e) continue;
            part.setState({ brightness: e.brightness ?? 0, damaged: e.damaged });
            part.update(dt);
          }
        },
        readout() {
          if (!last) return [];
          const led = last.elements.led, bat = last.elements.bat, cap = last.elements.cap;
          const lines = [
            `LED      ${led ? (led.current * 1000).toFixed(1).padStart(6) + ' mA' : '-'}${led?.damaged ? '  (popped)' : ''}`,
            `battery  ${bat ? (bat.current * 1000).toFixed(1).padStart(6) + ' mA' : '-'}`,
          ];
          if (cap) lines.push(`capacitor ${cap.voltage.toFixed(2).padStart(5)} V`);
          const burnt = Object.entries(last.elements).filter(([, e]) => e.damaged).map(([k]) => k);
          if (burnt.length) lines.push(`broken: ${burnt.join(', ')}`);
          if (last.shortCircuit) lines.push('!Short circuit: the battery is shorted');
          return lines;
        },
        dispose() { parts.forEach(p => p.dispose()); board.dispose(); },
      };
    },
  };
}

export const DEMO_EXHIBITS: ExhibitDef[] = DEMOS.map(demoExhibit);
