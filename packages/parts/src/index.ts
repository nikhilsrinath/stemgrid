// @stemgrid/parts: real hobby-electronics parts in 3D, built in code, at real size (millimetres).
export type { BoardObject, PartObject, VisualState } from './types.ts';
export { DEFAULT_STATE } from './types.ts';
export { buildBreadboard, holeXZ, BOARD_SIZE } from './breadboard.ts';
export { buildJumper, wireCurve, INSERT_DEPTH } from './jumper.ts';
export { PLACE_TOLERANCE, placeOnBoard } from './place.ts';
export * as materials from './materials.ts';
export { buildLed, LED_LEGS } from './led.ts';
export { buildResistor, RESISTOR_DROP } from './resistor.ts';
export { buildCapacitor, CAP_SIZE, CAP_LEGS } from './capacitor.ts';
export { smokePuff } from './effects.ts';
export { buildButton, PRESS_TRAVEL, type ButtonCap } from './button.ts';
export { buildBattery9v, BATTERY_SIZE } from './battery.ts';
