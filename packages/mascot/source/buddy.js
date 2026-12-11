// The learner's character, standing in for Max in the game (the store's character select picks it:
// learner_progress.buddy): the guide on /learn and in lessons, and the big scenes (the ride into a lesson, the skate to
// the next universe, the send-off from a finished one, the rewards fly-in). A character from packages/characters is
// wrapped to look like createMascot() to actor.js and every stage: set(mood) shows its pose for that mood (Max's moods,
// surf and surfcool included), talk(on) moves its mouth, lookAt(x, y) turns its head.
//   const m = figure(character);   // the character, or Max for 'max', none or an unknown id
import * as THREE from 'three';
import { createNikolas } from '../../characters/source/nikolas.js';
import { createMascot } from './mascot.js';

const MAKERS = { nikolas: createNikolas };
const MAX_TALL = 2.45;                       // Max's height in the guide's units; a character is scaled to stand as tall

export function buddy(id) {
  const make = MAKERS[id]; if (!make) return null;
  const fig = make();
  const object = new THREE.Group(); object.name = 'buddy';
  const box = new THREE.Box3().setFromObject(fig.object);
  fig.object.scale.setScalar(MAX_TALL / Math.max(0.1, box.max.y - box.min.y));
  object.add(fig.object);
  const pickables = [];
  fig.object.traverse(o => { if (o.isMesh) pickables.push(o); });

  let emotion = 'happy';
  return {
    object, pickables, name: fig.name,
    get emotion() { return emotion; },
    set(id, instant = false) { emotion = id; fig.pose(fig.moods?.[id] ?? 'idle', instant); },
    talk: on => fig.talk?.(on),
    lookAt: (x, y) => fig.lookAt?.(x, y),
    poke: () => fig.poke?.(),
    update: dt => fig.update(dt),
    theme() {}, still() {}, twirl() {}, resetFace() {},
  };
}

/** The figure a scene shows: the learner's character, or Max. */
export const figure = character => (character && character !== 'max' && buddy(character)) || createMascot();
