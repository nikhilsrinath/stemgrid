/* What the simulator engine's serialize() returns (see engine.js, SAVE + LOAD). */
export type BuildData = {
  v?: number;
  [key: string]: unknown;
};
