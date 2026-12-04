// Max as an actor, for scenes that move him around themselves (the onboarding's guide and bench).
// It adds what the emotions don't: hops with real gravity, a squash and stretch on take-off and landing, talking
// for a while, a drop-in entrance, and eyes that follow the pointer.
//   const a = actor(mascot);  scene.add(a.root);  a.hop(0.5);  a.say(1800);  a.update(dt, camera);
import * as THREE from 'three';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const G = 34;                                           // gravity, in Max's units (he is about 2.4 tall)

export function actor(mascot) {
  const root = new THREE.Group(), lift = new THREE.Group(), squash = new THREE.Group(), turn = new THREE.Group();
  root.add(lift); lift.add(squash); squash.add(turn);
  mascot.object.position.y = -1.15; turn.position.y = 1.15; turn.add(mascot.object);   // turns about his middle, squashes from his feet

  let y = 0, vy = 0, sq = 0, sqV = 0, talk = 0, flip = 0, flipDir = 1, queued = null, landMood = null, airborne = false;
  let gaze = null, follow = { x: 0, y: 0 }, yaw = 0, yawTo = 0;
  const onLand = [];

  function launch(h) { vy = Math.sqrt(2 * G * Math.max(0.05, h)); airborne = true; sqV += 7; }
  const api = {
    root, mascot,
    get airborne() { return airborne; },
    /** a hop of about h units (0.3 small, 1 big); mood: what he shows when he lands */
    hop(h = 0.45, mood) {
      if (airborne) { queued = [h, mood]; return; }
      sqV -= 5; landMood = mood ?? null; setTimeout(() => launch(h), 70);              // a little crouch first
    },
    /** a big jump with a full turn in the air */
    jump(mood = 'celebrating') { if (airborne) return; mascot.set('leap'); sqV -= 6; landMood = mood; flip = 1e-4; flipDir = Math.random() < 0.5 ? -1 : 1; setTimeout(() => launch(1.25), 90); },
    /** drop in from above */
    enter(mood = 'wave', from = 6) { y = from; vy = 0; airborne = true; landMood = mood; mascot.set('leap', true); },
    say(ms) { talk = Math.max(talk, ms / 1000); },
    hush() { talk = 0; },
    mood(id) { if (airborne) landMood = id; else mascot.set(id); },
    face(rad) { yawTo = rad; },                         // turn to face a way (0 = the viewer)
    look(x, y) { gaze = x == null ? null : { x, y }; },  // -1..1, or null to follow the pointer again
    pointer(x, y) { follow.x = x; follow.y = y; },
    poke() { mascot.poke(); sqV += 4; },
    onLand(f) { onLand.push(f); },
    update(dt, camera) {
      if (airborne) {
        vy -= G * dt; y += vy * dt;
        if (flip) flip = Math.min(1, flip + dt / 0.62);
        if (y <= 0 && vy < 0) {
          y = 0; airborne = false; sqV -= Math.min(16, 4 + Math.abs(vy) * 0.75); vy = 0; flip = 0;
          if (landMood) { mascot.set(landMood); landMood = null; }
          mascot.poke(); onLand.forEach(f => f());
          if (queued) { const [h, m] = queued; queued = null; api.hop(h, m); }
        }
      }
      sqV += -sq * 260 * dt; sqV *= Math.exp(-11 * dt); sq = clamp(sq + sqV * dt, -0.3, 0.3);
      const stretch = airborne ? clamp(vy / 40, -0.08, 0.12) : 0, s = sq + stretch;
      lift.position.y = y; squash.scale.set(1 - s * 0.5, 1 + s, 1 - s * 0.5);
      const k = flip ? flip * flip * (3 - 2 * flip) : 0;
      yaw += (yawTo - yaw) * (1 - Math.exp(-6 * dt));
      turn.rotation.set(0, yaw + flipDir * k * Math.PI * 2, 0);
      talk = Math.max(0, talk - dt); mascot.talk(talk > 0);
      const g = gaze ?? follow; mascot.lookAt(g.x, g.y);
      mascot.update(dt, camera);
    },
  };
  return api;
}
