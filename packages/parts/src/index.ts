// @stemgrid/parts: real hobby-electronics parts in 3D, built in code, at real size (millimetres).
export type { BoardObject, PartObject, VisualState } from './types.ts';
export { DEFAULT_STATE } from './types.ts';
export { buildBreadboard, holeXZ, BOARD_SIZE } from './breadboard.ts';
export { buildJumper, wireCurve, INSERT_DEPTH } from './jumper.ts';
export { placeOnBoard } from './place.ts';
export * as materials from './materials.ts';
