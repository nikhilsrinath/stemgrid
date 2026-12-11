/* The 3D models the showroom can show, by the id an item gives as `model` in catalog.ts. Each loads only when it is
   first shown. A model comes from packages/characters: createX() -> { object, update(dt, size), pose(id), poses }.
   `poses` are the ones the store offers as buttons (ids from the character's own list). `art` and `hero` are the poses
   the item's two pictures were rendered in, so the live figure takes over from a picture without a jump. */

import type { Object3D, Vector2 } from 'three';

export type Figure = {
  object: Object3D;
  update(dt: number, size: Vector2): void;
  pose(id: string): void;
};

export type Model = { load: () => Promise<() => Figure>; poses: { id: string; name: string }[]; art: string; hero: string };

export const MODELS: Record<string, Model> = {
  nikolas: {
    load: () => import('@stemgrid/characters/nikolas').then(m => m.createNikolas as () => Figure),
    poses: [{ id: 'wave', name: 'Wave' }, { id: 'cheer', name: 'Cheer' }, { id: 'clear', name: 'Goggles up' }, { id: 'idle', name: 'Cool' }],
    art: 'wave', hero: 'cheer',
  },
  heart: {
    load: () => import('@stemgrid/characters/heart').then(m => m.createHeart as () => Figure),
    poses: [{ id: 'idle', name: 'Float' }, { id: 'beat', name: 'Beat' }],
    art: 'idle', hero: 'idle',
  },
  freeze: {
    load: () => import('@stemgrid/characters/freeze').then(m => m.createFreeze as () => Figure),
    poses: [{ id: 'idle', name: 'Chill' }, { id: 'glow', name: 'Glow' }],
    art: 'idle', hero: 'idle',
  },
};

/** Max has no model here: he is the app's own Max (the onboard bundle, MaxProvider). His poses are his moods. */
export const MAX_POSES: { id: 'wave' | 'cool' | 'celebrating' | 'laughing'; name: string }[] = [
  { id: 'wave', name: 'Wave' }, { id: 'cool', name: 'Cool' }, { id: 'celebrating', name: 'Cheer' }, { id: 'laughing', name: 'Laugh' },
];
