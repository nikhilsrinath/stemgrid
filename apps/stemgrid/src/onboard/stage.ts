/* The onboarding's 3D: public/mascot/onboard.js, built from packages/mascot (pnpm --filter @stemgrid/mascot
   build:onboard). It carries its own three.js, so it is loaded at run time. Raise v after every rebuild. */
export const ONBOARD = '/mascot/onboard.js?v=58';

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

export type WarpEvent = 'ignite' | 'launch' | 'whoosh' | 'pass' | 'twinkle';
/** Max flies into a universe when a lesson starts, on a canvas over the whole window (about 4 s).
    where: the page Max's spot, on screen. colours: the universe's planet; end: the colour the window ends on.
    swap: hide the page's Max now; done: the window is all `end`, open the lesson. */
export type Warp = {
  play(where: () => DOMRect | null | undefined, o: { color?: string; color2?: string; dark?: string; end?: string; day?: boolean }, cb: { swap?: () => void; done?: () => void }): void;
  skip(): void;
  readonly busy: boolean;
  destroy(): void;
};

export type DepartEvent = 'ring' | 'hop' | 'charge' | 'launch' | 'slow' | 'ignite' | 'whoosh' | 'wave' | 'warp' | 'flash';
/** Max leaves a finished universe (about 9 s), on a canvas over the whole window: the planet's rings light, he jumps
    off it in bullet time, blasts away on his rainbow, waves goodbye and warps towards the next universe (`next`, its
    colour). done: the window is all light. */
export type Depart = {
  play(o: { color?: string; color2?: string; dark?: string; next?: string; day?: boolean }, cb: { done?: () => void }): void;
  skip(): void;
  readonly busy: boolean;
  destroy(): void;
};

export type SkateEvent = 'whoosh' | 'slam' | 'hop' | 'land' | 'ignite' | 'ollie' | 'launch' | 'portal' | 'grind' | 'jump' | 'slow' | 'flash';
type SkateLook = { color?: string; color2?: string; dark?: string; day?: boolean };
/** Max rides a board of fire from a finished universe to the next one (about 7.5 s), on a canvas over the whole
    window: the board falls out of the sky in flames, he hops on and ollies off the planet, carves through the sky
    and bursts through a portal where the whole world turns the next universe's colour, grinds the new planet's ring
    and slams down on top after a bullet-time trick. where: the page Max's spot; planet: the page's planet, so the old one starts there.
    swap: hide the page's Max now; turn: the window is all light, switch the page to the new universe; done: over. */
export type Skate = {
  play(where: () => DOMRect | null | undefined, o: { from: SkateLook; to: SkateLook; planet?: () => DOMRect | null }, cb: { swap?: () => void; turn?: () => void; done?: () => void }): void;
  skip(): void;
  readonly busy: boolean;
  destroy(): void;
};

export type RideEvent = 'whoosh' | 'hop' | 'land' | 'launch' | 'twinkle';
/** Starting a lesson, slow and simple: Max's board glides in, he hops on, turns his back to us and rides into the
    universe through its own world (battery towers, wire arches, a field of LEDs, a striped canyon: `world`, the
    universe's part in lower case) and into its planet, the camera behind him (about 6 s), over the whole window. where: the page Max's spot; end: the
    colour the window ends on. swap: hide the page's Max now; done: the window is all `end`, open the lesson.
    clear: the lesson isn't opening after all, show the page again. */
export type Ride = {
  play(where: () => DOMRect | null | undefined, o: { color?: string; color2?: string; dark?: string; end?: string; day?: boolean; world?: string }, cb: { swap?: () => void; done?: () => void }): void;
  skip(): void;
  clear(): void;
  readonly busy: boolean;
  destroy(): void;
};

export type EnterEvent = 'whoosh' | 'hop' | 'land' | 'launch' | 'twinkle';
/** From the Universes map into a universe (about 2 s), on a transparent canvas over the whole window: the character's
    board glides in, it hops on and rides one arc to the tapped planet and dives into it. where: the page's spot;
    to: the tapped planet, asked every frame (the page moves it). swap: hide the page's figure now; enter: it is going
    into the planet (fill the window with its light); done: over. */
export type Enter = {
  play(where: () => DOMRect | null | undefined, to: () => DOMRect | null | undefined, o: { color?: string; color2?: string; dark?: string; day?: boolean }, cb: { swap?: () => void; enter?: () => void; done?: () => void }): void;
  skip(): void;
  readonly busy: boolean;
  destroy(): void;
};

export type Pictures = Partial<Record<'battery' | 'led' | 'resistor' | 'wire' | 'button', string>>;

export type OnboardModule = {
  guide(canvas: HTMLCanvasElement, o?: { theme?: string; still?: boolean; onTap?: () => void; character?: string }): Guide;
  bench(canvas: HTMLCanvasElement, o?: { theme?: string; still?: boolean; onEvent?: (e: BenchEvent, detail?: string) => void }): Bench;
  portraits(size?: number, only?: string[]): Pictures;
  party(canvas: HTMLCanvasElement, o?: { theme?: string; onEvent?: (e: PartyEvent) => void; character?: string }): Party;
  warp(canvas: HTMLCanvasElement, o?: { onEvent?: (e: WarpEvent) => void; character?: string }): Warp;
  depart(canvas: HTMLCanvasElement, o?: { onEvent?: (e: DepartEvent) => void; character?: string }): Depart;
  skate(canvas: HTMLCanvasElement, o?: { onEvent?: (e: SkateEvent) => void; character?: string }): Skate;
  ride(canvas: HTMLCanvasElement, o?: { onEvent?: (e: RideEvent) => void; character?: string }): Ride;
  enter(canvas: HTMLCanvasElement, o?: { onEvent?: (e: EnterEvent) => void; character?: string }): Enter;
};

let loading: Promise<OnboardModule> | null = null;
/** Loads the bundle once; later calls share it. */
export const loadOnboard = () => (loading ??= import(/* webpackIgnore: true */ /* turbopackIgnore: true */ ONBOARD) as Promise<OnboardModule>);
