/* The onboarding's 3D: public/mascot/onboard.js, built from packages/mascot (pnpm --filter @stemgrid/mascot
   build:onboard). It carries its own three.js, so it is loaded at run time. Raise v after every rebuild. */
export const ONBOARD = '/mascot/onboard.js?v=31';

export type Mood =
  | 'happy' | 'excited' | 'laughing' | 'winking' | 'cool' | 'thinking' | 'curious' | 'surprised' | 'sad' | 'love'
  | 'celebrating' | 'charging' | 'wave' | 'leap' | 'present' | 'win';

type Actor = {
  mood(id: Mood): void;
  say(ms: number): void;
  hop(height?: number, mood?: Mood): void;
  jump(mood?: Mood): void;
};

export type Guide = Actor & {
  hush(): void;
  enter(mood?: Mood): void;
  look(x: number | null, y?: number): void;
  pause(on: boolean): void;
  readonly ready: boolean;
  destroy(): void;
};

/** The parts the learner places in the first build. */
export type BuildPart = 'battery' | 'wire' | 'led';
export type BenchEvent = 'grab' | 'near' | 'drop' | 'wrong' | 'placed' | 'ready' | 'switch' | 'lit';
export type Bench = {
  readonly stage: BuildPart | 'switch' | 'done';
  readonly ready: boolean;
  readonly reading: { ma: number; lit: boolean };
  auto(): void;
  /** lights up what's next and Max points at it */
  nudge(): void;
  flow(on: boolean): void;
  destroy(): void;
};

export type PartyEvent = 'whoosh' | 'pass' | 'spiral' | 'land' | 'ignite' | 'launch' | 'twinkle';
/** Max's big moments (the hello, the rewards), on a canvas over the whole window. where: the page Max's canvas, on screen. */
export type Party = {
  hello(where: () => DOMRect | null, cb: { land?: () => void; done?: () => void }): void;
  arrive(where: () => DOMRect | null, cb: { land?: () => void; done?: () => void }): void;
  leave(where: () => DOMRect | null, cb: { swap?: () => void; gone?: () => void }): void;
  skip(): void;
  cancel(kind?: 'arrive' | 'leave' | 'hello'): void;
  readonly busy: boolean;
  destroy(): void;
};

export type Pictures = Partial<Record<'battery' | 'led' | 'resistor' | 'wire' | 'button', string>>;

export type OnboardModule = {
  guide(canvas: HTMLCanvasElement, o?: { theme?: string; still?: boolean; onTap?: () => void }): Guide;
  bench(canvas: HTMLCanvasElement, o?: { theme?: string; still?: boolean; onEvent?: (e: BenchEvent, detail?: string) => void }): Bench;
  portraits(size?: number, only?: string[]): Pictures;
  party(canvas: HTMLCanvasElement, o?: { theme?: string; onEvent?: (e: PartyEvent) => void }): Party;
};

let loading: Promise<OnboardModule> | null = null;
/** Loads the bundle once; later calls share it. */
export const loadOnboard = () => (loading ??= import(/* webpackIgnore: true */ /* turbopackIgnore: true */ ONBOARD) as Promise<OnboardModule>);
