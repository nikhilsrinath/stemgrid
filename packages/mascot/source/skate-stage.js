// Max rides a board of fire to the next universe: /learn's "Next universe" (and the arrows to the universes either
// side). One canvas over the whole window, about 7.5 s. Story time τ runs at normal speed except in the trick's bullet
// time. The whole world around him is the universe's colour: its sky (day or night, a shader dome), the fire, the
// speed streaks and the clouds, and it all changes to the next universe's colour as he bursts through the portal.
//   summon (0 to 1.1 s):     the page gives way to the finished universe's sky, its planet still where the page drew it,
//                            now in 3D. A burning skateboard falls out of the sky like a meteor and slams down beside
//                            Max (he gasps, then puts his shades on); it skids under him as he hops on.
//   ignite (1.1 to 1.62):    the camera swings down to a low hero angle; the board bursts into flames under him and he
//                            crouches, charging up, the camera shaking.
//   ride   (1.62 to 4.3):    he ollies off the planet with a kickflip and the camera snaps in behind him. He carves
//                            through the sky on a trail of fire; the camera swings round in front of him (shades,
//                            grin), then waits beyond a ring-portal in the next universe's colour: he bursts through it
//                            in a barrel roll, the sky, the fire and everything else turn the new universe's colour in
//                            a wave from the portal, and over his shoulder the new planet fills the window.
//   grind  (4.3 to 4.95):    he grinds the front of its ring, sparks and fire spraying, filmed side-on.
//   trick  (4.95 to 5.62):   he kicks off: bullet time while the camera orbits him through a 360 with a double
//                            kickflip under him, and he winks at us at the top; time snaps back as he dives.
//   slam   (5.62 to 6.05):   he slams down on top of the planet: shockwaves, a burst of fire, the rings flare, the
//                            camera shakes, he celebrates, and the window floods with the planet's light.
//   reveal (6.05 to 6.6):    `turn`: the page underneath is the new universe now. The light fades away to show it.
//   const s = skate(canvas, { onEvent });
//   s.play(where, { from: { color, color2, dark, day }, to: { color, color2, dark, day }, planet }, { swap, turn, done });
//     where: () => DOMRect of the page Max's spot; planet: () => DOMRect of the page's planet (optional)
//     swap: hide the page's Max now; turn: the window is all light, switch the page to the new universe;
//     done: the show is over (the canvas is clear again)
//   s.skip(); s.destroy();
// onEvent(name) is for sounds: whoosh, slam, hop, land, ignite, ollie, launch, portal, grind, jump, slow, flash.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { figure } from './buddy.js';
import { THEMES } from './themes.js';
import { sharedRenderer } from './shared.js';
import { frameGuide } from './guide-stage.js';
import { clouds } from './sky-day.js';
import { paintPlanet, glowMap } from './warp-stage.js';
import { flameGeometry, burn } from './streak-stage.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const VIEW = 10;                 // world units from the top of the window to the bottom, on the plane z = 0
const MID = 1.15;                // Max's middle, in his own units above his feet
const DECK = 0.27;               // the board's top above the ground (its wheels touch the ground)
const UP = V(0, 1, 0), Z = V(0, 0, 1);
// story time (s)
const DROP = 0.16, SLAM_IN = 0.56, SKID = 0.66, HOP = 0.78, ON = 1.08, IGNITE = 1.14, LAUNCH = 1.62;
const GRIND = 4.55, TRICK = 5.2, SLOW = [5.28, 5.65], SLAM = 5.87, TURN = 6.3, END = 6.85;
const PN = V(0, 0, -170), PR = 7;        // the new planet: where, how big
const RING = PR * 1.58;                  // the ring he grinds (the second of the four)
const GATE = V(0, 3, -100), GR = 6.5;     // the portal between the universes
const plastic = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.4, specularIntensity: 0.5, toneMapped: false, ...o });

/* ---------------------------------------------------------------- the sky: a dome around the camera, in the
   universe's colours (deep space with nebulae by night, a tinted blue sky with a sun and haze by day). The new
   universe's sky washes over the old one in a wave out from `uDir` (the way he goes through the portal). */
const NOISE = `
float hsh(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1, 0, 0)), f.x), mix(hsh(i + vec3(0, 1, 0)), hsh(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0, 0, 1)), hsh(i + vec3(1, 0, 1)), f.x), mix(hsh(i + vec3(0, 1, 1)), hsh(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n3(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }`;
export function skyDome() {
  const u = {
    uA: { value: 0 }, uMix: { value: 0 }, uT: { value: 0 }, uDir: { value: V(0, 0, -1) },
    aC: { value: new THREE.Color() }, aC2: { value: new THREE.Color() }, aDk: { value: new THREE.Color() }, aDay: { value: 0 },
    bC: { value: new THREE.Color() }, bC2: { value: new THREE.Color() }, bDk: { value: new THREE.Color() }, bDay: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: u, side: THREE.BackSide, depthWrite: false, depthTest: false,   // opaque, drawn first: everything else lands on it
    vertexShader: 'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
uniform float uA, uMix, uT, aDay, bDay; uniform vec3 uDir, aC, aC2, aDk, bC, bC2, bDk; varying vec3 vD;
${NOISE}
vec3 night(vec3 d, vec3 c, vec3 c2, vec3 dk, float seed) {
  vec3 base = vec3(0.006, 0.005, 0.02) + dk * 0.045;
  float band = exp(-pow((d.y + 0.22 * sin(d.x * 2.4 + d.z * 1.3 + seed)) * 2.8, 2.0));
  float n = fbm(d * 2.1 + vec3(seed, uT * 0.04, 0.0)), n2 = fbm(d * 4.6 + 7.3 + seed);
  float neb = smoothstep(0.44, 0.82, n), wisp = smoothstep(0.52, 0.86, n2);
  return base + c * neb * (0.07 + 0.3 * band) + c2 * wisp * neb * 0.28 + c * band * 0.06 + c2 * pow(band, 6.0) * 0.05;
}
vec3 day(vec3 d, vec3 c, vec3 c2, float seed) {
  float up = d.y;
  vec3 top = mix(vec3(0.16, 0.45, 0.95), c, 0.18), hor = mix(vec3(0.95, 0.97, 1.0), c, 0.42);
  vec3 col = mix(hor, top, smoothstep(-0.15, 0.75, up));
  col = mix(col, mix(c, c2, 0.35), 0.3 * exp(-abs(up + 0.05) * 6.0));                   // the horizon glows its colour
  col = mix(col, vec3(1.0), 0.12 * exp(-abs(up + 0.6) * 3.0));
  vec3 sd = normalize(vec3(0.55, 0.42, -0.72)); float s = max(dot(d, sd), 0.0);         // a sun in its colour
  col += mix(c, vec3(1.0), 0.55) * (pow(s, 10.0) * 0.45 + pow(s, 260.0) * 2.5);
  float cl = smoothstep(0.56, 0.8, fbm(d * vec3(3.0, 7.0, 3.0) + seed)) * smoothstep(-0.35, 0.25, up);
  col = mix(col, mix(vec3(1.0), c, 0.12), cl * 0.65);                                    // high, thin clouds
  float haze = smoothstep(0.55, 0.85, fbm(d * 2.4 + 3.1 + seed)) * smoothstep(-0.2, 0.5, up);
  return mix(col, mix(col, c2, 0.5), haze * 0.25);                                       // drifting veils of its colour
}
void main() {
  vec3 d = normalize(vD);
  vec3 A = mix(night(d, aC, aC2, aDk, 0.0), day(d, aC, aC2, 0.0), aDay);
  vec3 B = mix(night(d, bC, bC2, bDk, 4.0), day(d, bC, bC2, 4.0), bDay);
  float ang = 1.0 - dot(d, uDir), front = uMix * 2.7 - 0.35;
  float k = 1.0 - smoothstep(front - 0.22, front + 0.04, ang);
  vec3 col = mix(A, B, k);
  float edge = exp(-pow((ang - front) * 7.0, 2.0)) * step(0.001, uMix) * step(uMix, 0.999);
  col += mix(bC, vec3(1.0, 0.95, 0.8), 0.35) * edge * 1.6;                                // the wave's burning front
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * uA, uA);                                        // faded in over the page
}`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1000, 48, 32), mat); mesh.renderOrder = -10; mesh.frustumCulled = false;
  return { mesh, u };
}

/* ---------------------------------------------------------------- fire, sparks and embers: camera-facing soft
   blobs whose colour runs hot white > the universe's colour > its second colour as they age. Added light by night;
   by day, painted over the bright sky (added light would vanish into it). */
export function embers(N) {
  const quad = new THREE.PlaneGeometry(1, 1), geo = new THREE.InstancedBufferGeometry();
  geo.index = quad.index; geo.setAttribute('position', quad.attributes.position); geo.setAttribute('uv', quad.attributes.uv);
  const P = new Float32Array(N * 3), C = new Float32Array(N * 3), A = new Float32Array(N), S = new Float32Array(N), R = new Float32Array(N);
  const attr = (a, n) => new THREE.InstancedBufferAttribute(a, n).setUsage(THREE.DynamicDrawUsage);
  const aP = attr(P, 3), aC = attr(C, 3), aA = attr(A, 1), aS = attr(S, 1), aR = attr(R, 1);
  geo.setAttribute('iPos', aP); geo.setAttribute('iCol', aC); geo.setAttribute('iA', aA); geo.setAttribute('iSize', aS); geo.setAttribute('iRot', aR);
  geo.instanceCount = N;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 iPos, iCol; attribute float iA, iSize, iRot; varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vUv = uv; vCol = iCol; vA = iA; vec4 mv = modelViewMatrix * vec4(iPos, 1.0); float c = cos(iRot), s = sin(iRot);
        mv.xy += mat2(c, s, -s, c) * position.xy * iSize; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vec2 p = vUv - 0.5; p.y *= 0.8; float m = smoothstep(0.5, 0.0, length(p)); m *= m;
        gl_FragColor = vec4(vCol, vA * m); if (gl_FragColor.a < 0.004) discard;
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.renderOrder = 6;
  const L = Array.from({ length: N }, () => ({ on: false, p: V(), v: V(), age: 0, life: 1, s0: 1, s1: 1, kind: 0, rot: 0, w: 0, g: 0, drag: 0 }));
  let next = 0;
  const hot = new THREE.Color('#fff6d8'), c = new THREE.Color(), white = new THREE.Color('#ffffff');
  return {
    mesh, mat,
    fireA: new THREE.Color(), fireB: new THREE.Color(),
    /** kind 0: fire (rises, grows); 1: spark (falls, shrinks, white to gold to the colour) */
    emit(p, v, { life = 0.5, s0 = 0.3, s1 = 1, kind = 0, g = 0, drag = 1.5 } = {}) {
      const e = L[next]; next = (next + 1) % N;
      e.on = true; e.p.copy(p); e.v.copy(v); e.age = 0; e.life = life; e.s0 = s0; e.s1 = s1; e.kind = kind; e.g = g; e.drag = drag;
      e.rot = rnd(next * 1.7) * 6.3; e.w = (rnd(next * 3.1) - 0.5) * 6;
    },
    update(dt) {
      for (let i = 0; i < N; i++) {
        const e = L[i];
        if (!e.on) { if (A[i]) { A[i] = 0; S[i] = 0; } continue; }
        e.age += dt; if (e.age >= e.life) { e.on = false; A[i] = 0; S[i] = 0; continue; }
        e.v.y += e.g * dt; e.v.multiplyScalar(Math.exp(-e.drag * dt)); e.p.addScaledVector(e.v, dt); e.rot += e.w * dt;
        const k = e.age / e.life;
        if (e.kind === 0) {
          if (k < 0.18) c.lerpColors(hot, this.fireA, k / 0.18); else if (k < 0.55) c.lerpColors(this.fireA, this.fireB, (k - 0.18) / 0.37); else c.copy(this.fireB);
          A[i] = (1 - k) ** 1.4 * Math.min(1, e.age * 25);
        } else {
          if (k < 0.3) c.lerpColors(white, hot, k / 0.3); else c.lerpColors(hot, this.fireA, (k - 0.3) / 0.7);
          A[i] = 1 - k * k;
        }
        P[i * 3] = e.p.x; P[i * 3 + 1] = e.p.y; P[i * 3 + 2] = e.p.z; C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b;
        S[i] = lerp(e.s0, e.s1, k); R[i] = e.rot;
      }
      aP.needsUpdate = aC.needsUpdate = aA.needsUpdate = aS.needsUpdate = aR.needsUpdate = true;
    },
    clear() { L.forEach(e => { e.on = false; }); A.fill(0); S.fill(0); aA.needsUpdate = aS.needsUpdate = true; },
  };
}

/* shockwaves: flat rings that rush outwards and fade */
export function waves(n) {
  const geo = new THREE.RingGeometry(0.82, 1, 96), group = new THREE.Group();
  const W = Array.from({ length: n }, () => {
    const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, blending: THREE.AdditiveBlending });
    const m = new THREE.Mesh(geo, mat); m.visible = false; m.renderOrder = 7; group.add(m);
    return { m, mat, age: 0, life: 1, size: 1, on: false };
  });
  let next = 0;
  return {
    group, list: W,
    fire(at, normal, size, color, life = 0.7) {
      const w = W[next]; next = (next + 1) % n;
      w.on = true; w.age = 0; w.life = life; w.size = size; w.m.visible = true; w.m.position.copy(at);
      w.m.quaternion.setFromUnitVectors(Z, normal); w.mat.color.copy(color);
    },
    update(dt) {
      for (const w of W) {
        if (!w.on) continue;
        w.age += dt; const k = w.age / w.life;
        if (k >= 1) { w.on = false; w.m.visible = false; continue; }
        w.m.scale.setScalar(w.size * (0.08 + 0.92 * (1 - (1 - k) ** 3))); w.mat.opacity = (1 - k) ** 1.5;
      }
    },
    clear() { W.forEach(w => { w.on = false; w.m.visible = false; }); },
    blend(b) { W.forEach(w => { w.mat.blending = b; }); },
  };
}

/* a planet: banded ball, glow and four rings in a tilted group */
export function makePlanet(r) {
  const skin = document.createElement('canvas'); skin.width = 512; skin.height = 256;
  const tex = new THREE.CanvasTexture(skin); tex.colorSpace = THREE.SRGBColorSpace;
  const group = new THREE.Group();
  const ballMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, emissiveIntensity: 0.16, transparent: true });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 64, 40), ballMat); ball.rotation.z = 0.32; group.add(ball);
  const glowMat = new THREE.SpriteMaterial({ map: glowMap(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false });
  const glow = new THREE.Sprite(glowMat); glow.scale.setScalar(r * 4.4); glow.renderOrder = -1; group.add(glow);
  const rings = new THREE.Group(); rings.rotation.set(1.22, 0, -0.3); group.add(rings);
  const ringMeshes = [], ringMats = [0, 1, 2, 3].map(i => {
    const m = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.8, toneMapped: false, depthWrite: false });
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(r * (1.42 + i * 0.16), r * (i === 1 ? 0.02 : 0.012), 8, 200), m);
    rings.add(mesh); ringMeshes.push(mesh); return m;
  });
  const base = new THREE.Color(), white = new THREE.Color('#ffffff');
  return {
    group, ball, ballMat, glowMat, rings, ringMats, ringMeshes,
    paint({ color, color2, dark }) {
      paintPlanet(skin, color, color2, dark); tex.needsUpdate = true; base.set(color);
      ballMat.emissive.set(color); glowMat.color.set(color); ringMats.forEach(m => m.color.set(color));
    },
    fade(a, day) { ballMat.opacity = a; glowMat.opacity = a * (day ? 0.3 : 0.75); ringMats.forEach(m => { m.opacity = a * 0.9; }); },
    /** the rings flash white and swell (0 to 1) */
    flare(k) { ringMats.forEach(m => m.color.copy(base).lerp(white, k * 0.8)); ringMeshes.forEach((m, i) => m.scale.setScalar(1 + k * (0.06 + i * 0.03))); },
  };
}

/* the skateboard, in Max's units, its top at y = 0 and its length along x: a dark deck with kicked-up tails, a
   glowing rim in the fire's colour, two trucks and four wheels that burn */
export function makeBoard() {
  const g = new THREE.Group();
  const deckMat = plastic('#2b2733'), gripMat = plastic('#17151c', { roughness: 0.9, clearcoat: 0 }), metal = plastic('#c9ced8', { metalness: 0.7, roughness: 0.3 });
  const wheelMat = plastic('#ffe9a8', { emissive: '#ffd23a', emissiveIntensity: 0 });
  const rimMat = new THREE.MeshBasicMaterial({ color: '#ff9a2a', toneMapped: false });
  const deck = new THREE.Mesh(new RoundedBoxGeometry(1.1, 0.07, 0.46, 3, 0.03), deckMat); deck.position.y = -0.035; g.add(deck);
  const grip = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.012, 0.42, 2, 0.005), gripMat); grip.position.y = 0.002; g.add(grip);
  const rim = new THREE.Mesh(new RoundedBoxGeometry(1.12, 0.03, 0.48, 2, 0.012), rimMat); rim.position.y = -0.05; g.add(rim);
  for (const sx of [-1, 1]) {
    const tail = new THREE.Group(); tail.position.set(sx * 0.55, -0.035, 0); tail.rotation.z = sx * 0.36; g.add(tail);
    const t = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.07, 0.46, 3, 0.03), deckMat); t.position.x = sx * 0.15; tail.add(t);
    const tg = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.012, 0.42, 2, 0.005), gripMat); tg.position.set(sx * 0.15, 0.037, 0); tail.add(tg);
    const tr = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.03, 0.48, 2, 0.012), rimMat); tr.position.set(sx * 0.15, -0.015, 0); tail.add(tr);
    const truck = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.09, 0.42, 2, 0.02), metal); truck.position.set(sx * 0.4, -0.12, 0); g.add(truck);
    for (const sz of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 20), wheelMat);
      w.rotation.x = Math.PI / 2; w.position.set(sx * 0.4, -0.17, sz * 0.2); g.add(w);
    }
  }
  return { group: g, deckMat, wheelMat, rimMat };
}

/* the portal: two burning rings and a swirling skin of the next universe's colour */
function makeGate() {
  const group = new THREE.Group();
  const ringMat = new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true });
  const ring2Mat = new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(GR, 0.28, 16, 160), ringMat), ring2 = new THREE.Mesh(new THREE.TorusGeometry(GR * 1.08, 0.09, 8, 160), ring2Mat);
  const u = { uT: { value: 0 }, uA: { value: 0 }, uC: { value: new THREE.Color() }, uC2: { value: new THREE.Color() } };
  const skinMat = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uT, uA; uniform vec3 uC, uC2; varying vec2 vUv;
      void main() { vec2 p = vUv - 0.5; float r = length(p) * 2.0, a = atan(p.y, p.x);
        float s = 0.5 + 0.5 * sin(a * 5.0 + r * 16.0 - uT * 9.0), s2 = 0.5 + 0.5 * sin(-a * 3.0 + r * 9.0 - uT * 5.0);
        vec3 col = mix(uC2, uC, s) + vec3(1.0, 0.95, 0.85) * exp(-r * 5.0) * 0.8 + uC * s2 * 0.3;
        gl_FragColor = vec4(col, uA * smoothstep(1.0, 0.82, r) * (0.18 + 0.32 * s + 0.4 * exp(-r * 3.0)));
        #include <colorspace_fragment>
      }`,
  });
  const skin = new THREE.Mesh(new THREE.CircleGeometry(GR, 96), skinMat);
  group.add(ring, ring2, skin);
  return { group, ring, ring2, ringMat, ring2Mat, skinMat, u };
}

export function skate(canvas, { onEvent, character } = {}) {
  const T = THEMES.orange, renderer = sharedRenderer(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  // the same light as the guide's scene, so the two Maxes look the same at the hand-over; plus the fire's own light
  scene.environment = renderer.env; scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffffff', 2.1), rim = new THREE.DirectionalLight(T.rim, 1.1), hemi = new THREE.HemisphereLight('#ffffff', '#ffd2a8', 0.85);
  key.position.set(-1.6, 7, 4.4); rim.position.set(3, 4, -4); scene.add(hemi, key, rim);
  const fireLight = new THREE.PointLight('#ff8a2a', 0, 0, 1.3); scene.add(fireLight);

  /* Max on his board: craft (at his feet) > squash (from his feet) > Max, and craft > lift > flip > the board */
  const mascot = figure(character); mascot.theme('orange', true);
  const craft = new THREE.Group(), squash = new THREE.Group(), lift = new THREE.Group(), flip = new THREE.Group();
  craft.add(squash); squash.add(mascot.object); craft.add(lift); lift.add(flip); scene.add(craft);
  const board = makeBoard(); flip.add(board.group);

  /* the board's flames: three nested tongues at each end, each end's turned to stream away behind it */
  const fgeo = flameGeometry(40, 6);
  const fireMats = [0, 1, 2].map(() => plastic('#000000', { emissiveIntensity: 0.75, clearcoat: 0, roughness: 0.6 }));
  const rigs = [1, 0.62].map(size => {
    const g = new THREE.Group(); g.userData.size = size;
    [1, 0.68, 0.4].forEach((k, i) => { const m = new THREE.Mesh(fgeo, fireMats[i]); m.scale.setScalar(k); m.position.set(0, 0.95 * k, 0.18 * i); g.add(m); });
    scene.add(g); return g;
  });

  const fx = embers(1800); scene.add(fx.mesh);
  const booms = waves(8); scene.add(booms.group);
  const sky = skyDome(); scene.add(sky.mesh);
  const old = makePlanet(1), next = makePlanet(PR);
  next.group.position.copy(PN); scene.add(old.group, next.group);
  const gate = makeGate(); scene.add(gate.group);

  /* stars by night (tinted with the universe's colour), clouds by day, and speed streaks along the way */
  const NST = 1400, starPos = new Float32Array(NST * 3), starCol = new Float32Array(NST * 3);
  for (let i = 0; i < NST; i++) {
    const u = rnd(i * 1.1) * 2 - 1, a = rnd(i * 2.2) * Math.PI * 2, q = Math.sqrt(1 - u * u);
    starPos.set([Math.cos(a) * q * 800, u * 800, Math.sin(a) * q * 800], i * 3);
  }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3)); starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starMat = new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const stars = new THREE.Points(starGeo, starMat); stars.frustumCulled = false; stars.renderOrder = -9; scene.add(stars);
  const cloudsA = clouds(26, () => ({ pos: V(), size: 10 })), cloudsB = clouds(30, () => ({ pos: V(), size: 10 }));
  scene.add(cloudsA.group, cloudsB.group);
  const NS = 320;
  const streakMat = new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, opacity: 0, depthWrite: false });
  const streaks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.07, 1), streakMat, NS); streaks.frustumCulled = false; scene.add(streaks);
  const rods = Array.from({ length: NS }, () => ({ p: V(), q: new THREE.Quaternion(), u: 0 }));

  /* the flash: a sheet in front of the camera that fills the window */
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 2600), D = VIEW / 2 / Math.tan(15 * Math.PI / 180);
  const flashMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false });
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), flashMat); flash.position.z = -0.3; flash.renderOrder = 999; camera.add(flash); scene.add(camera);
  const CAM0 = V(0, 0, D);

  let W = 1, H = 1, k = 0.01;
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; k = VIEW / H;
    if (!run) { camera.position.copy(CAM0); camera.fov = 30; camera.lookAt(0, 0, 0); }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }
  const world = (px, py) => V((px - W / 2) * k, (H / 2 - py) * k, 0);

  /* where the page's Max stands (the same sums as the warp): his feet, his size and the turn that makes this camera
     see him as the guide's camera does */
  const gcam = new THREE.PerspectiveCamera(22, 1, 0.1, 60); frameGuide(gcam);
  function spotOf(rect) {
    const at = (y) => { const v = V(0, y, 0).project(gcam); return [rect.left + (v.x + 1) / 2 * rect.width, rect.top + (1 - v.y) / 2 * rect.height]; };
    const [fx0, fy] = at(0), [, hy] = at(MID * 2);
    const s = (fy - hy) / (MID * 2) * k, feet = world(fx0, fy);
    const seen = V(0, MID, 0).sub(gcam.position).normalize(), now = feet.clone().addScaledVector(UP, MID * s).sub(CAM0).normalize();
    return { feet, s, align: new THREE.Quaternion().setFromUnitVectors(seen, now) };
  }

  /* a point on the ring he grinds, in the world */
  const ringAt = (th, out = V()) => out.set(Math.cos(th) * RING, Math.sin(th) * RING, 0).applyMatrix4(next.rings.matrixWorld);

  /* facing helpers. orient: the board's length along fwd, its top towards up (Max stands sideways on it, his front
     along fwd × up). face: his up along `up`, his front towards `toward`. */
  const bx = V(), by = V(), bz = V(), basis = new THREE.Matrix4();
  function orient(fwd, up, out) {
    bx.copy(fwd).normalize(); bz.crossVectors(bx, up); if (bz.lengthSq() < 1e-8) bz.set(0, 0, 1); bz.normalize(); by.crossVectors(bz, bx);
    return out.setFromRotationMatrix(basis.makeBasis(bx, by, bz));
  }
  function face(up, toward, out) {
    by.copy(up).normalize(); bz.copy(toward).addScaledVector(by, -toward.dot(by)); if (bz.lengthSq() < 1e-6) bz.set(0, 0, 1);
    bz.normalize(); bx.crossVectors(by, bz).normalize(); bz.crossVectors(bx, by);
    return out.setFromRotationMatrix(basis.makeBasis(bx, by, bz));
  }

  /* ---- the shots: each gives the camera's place, what it looks at, its field and roll; a new shot blends in from the
     last along an arc, so the camera never passes through Max ---- */
  const M = V(), Ts = V(0, 0, -1), Fs = V(1, 0, 0), camPos = V(), camLook = V(), s2 = V(), s3 = V();
  const SHOTS = [
    { at: 0, blend: 0, f: (τ, o, r) => {          // the page's framing, pushing gently in on Max as the board falls
      const p = smooth(span(τ, 0.25, HOP)) * 0.3;
      o.pos.copy(CAM0).lerp(M, p * 0.45); o.look.set(0, 0, 0).lerp(M, p * 2); o.fov = 30; o.roll = 0;
    } },
    { at: HOP - 0.06, blend: 0.5, f: (τ, o, r) => {  // low hero angle as he hops on and the board ignites
      const s = r.spot.s, p = smooth(span(τ, HOP, LAUNCH));
      o.pos.copy(r.spot.feet).add(s2.set(lerp(2.6, 1.9, p), lerp(1.3, 0.9, p), lerp(7.2, 5.6, p)).multiplyScalar(s));
      o.look.copy(r.spot.feet).addScaledVector(UP, 1.1 * s); o.fov = 44; o.roll = -0.05 * p;
    } },
    { at: LAUNCH - 0.03, blend: 0.14, f: (τ, o, r) => {   // snapped in behind him as he launches
      const c = r.scl;
      o.pos.copy(M).addScaledVector(Ts, -5 * c).addScaledVector(UP, 1.3 * c).addScaledVector(Fs, -0.7 * c);
      o.look.copy(M).addScaledVector(Ts, 5 * c); o.fov = 60; o.roll = 0.06 * Math.sin(τ * 3);
    } },
    { at: LAUNCH + 0.5, blend: 0.45, f: (τ, o, r) => {    // round in front of him: shades, grin, fire behind
      const c = r.scl;
      o.pos.copy(M).addScaledVector(Fs, 4.2 * c).addScaledVector(Ts, 3.2 * c).addScaledVector(UP, 0.6 * c);
      o.look.copy(M).addScaledVector(UP, 0.15 * c).addScaledVector(Ts, -0.5 * c); o.fov = 40; o.roll = -0.12;
    } },
    { at: 0, gate: -0.42, blend: 0.32, f: (τ, o, r) => {   // past the portal, looking back: he bursts through it at us
      o.pos.copy(GATE).addScaledVector(r.gateN, 10).addScaledVector(r.gateSide, 8.5).addScaledVector(UP, 2.2);
      o.look.copy(M).lerp(GATE, 0.15); o.fov = 48; o.roll = 0.08;
    } },
    { at: 0, gate: 0.3, blend: 0.5, f: (τ, o, r) => {      // over his shoulder: the new planet fills the window
      const c = r.scl;
      o.pos.copy(M).addScaledVector(Ts, -6 * c).addScaledVector(UP, 2.3 * c).addScaledVector(Fs, -1.6 * c);
      o.look.copy(M).lerp(PN, 0.42); o.fov = 50; o.roll = 0;
    } },
    { at: GRIND - 0.08, blend: 0.32, f: (τ, o, r) => {    // side-on as he grinds the ring
      o.pos.copy(M).addScaledVector(Fs, 5.6).addScaledVector(UP, 1.6).addScaledVector(Ts, -2.2);
      o.look.copy(M).addScaledVector(Ts, 0.8); o.fov = 40; o.roll = 0.07;
    } },
    { at: TRICK - 0.02, blend: 0.2, f: (τ, o, r) => {     // bullet time: round him in mid-air
      const p = smooth(span(τ, TRICK, SLAM - 0.04)), a = r.a0 - 1.25 + p * 2.4, R = 6.8;
      o.pos.set(M.x + Math.sin(a) * R, M.y + 0.4 + Math.sin(p * Math.PI) * 1.3, M.z + Math.cos(a) * R); o.look.copy(M); o.fov = 42; o.roll = 0;
    } },
    { at: SLAM - 0.1, blend: 0.22, f: (τ, o, r) => {      // low and wide on the planet as he slams down
      o.pos.copy(r.top).add(r.landCam); o.look.copy(r.top).addScaledVector(UP, 1.1); o.fov = 46; o.roll = 0;
    } },
  ];
  const sa = { pos: V(), look: V(), fov: 30, roll: 0 }, sb = { pos: V(), look: V(), fov: 30, roll: 0 }, arc = V();
  let roll = 0;
  function shoot(τ, r) {
    const at = s => s.gate !== undefined ? r.τGate + s.gate : s.at;
    let i = 0; while (i + 1 < SHOTS.length && τ >= at(SHOTS[i + 1])) i++;
    const cur = SHOTS[i]; cur.f(τ, sb, r);
    const b = i ? smooth(span(τ, at(cur), at(cur) + cur.blend)) : 1;
    if (b < 1) {
      SHOTS[i - 1].f(τ, sa, r); camPos.lerpVectors(sa.pos, sb.pos, b); camLook.lerpVectors(sa.look, sb.look, b);
      camera.fov = lerp(sa.fov, sb.fov, b); roll = lerp(sa.roll, sb.roll, b);
      arc.subVectors(sb.pos, sa.pos); const far = arc.length();
      if (far > 1e-3) { arc.cross(UP); if (arc.lengthSq() < 1e-6) arc.set(1, 0, 0); camPos.addScaledVector(arc.normalize(), Math.sin(Math.PI * b) * Math.min(far, 12) * 0.35); }
    } else { camPos.copy(sb.pos); camLook.copy(sb.look); camera.fov = sb.fov; roll = sb.roll; }
  }

  /* ---- the run ---- */
  let run = null, clock = 0, sq = 0, sqV = 0, shake = 0, kick = 0, heat = 0, glowOn = 0;
  const ev = name => onEvent?.(name);
  const once = (name, f) => { if (!run.fired.has(name)) { run.fired.add(name); f?.(); } };
  const pos = V(), prev = V(), tan = V(), upv = V(), tmp = V(), tmp2 = V(), rear = V(), front = V(), prevRear = V(), bvel = V();
  const qRide = new THREE.Quaternion(), qFace = new THREE.Quaternion(), qSpin = new THREE.Quaternion(), o = new THREE.Object3D();
  const flashC = new THREE.Color(), fireA = new THREE.Color(), fireB = new THREE.Color(), cTmp = new THREE.Color(), white = new THREE.Color('#ffffff');

  const burst = (at, n, speed, { s = 1, kind = 0, up = 0.6, life = 0.6, g } = {}) => {
    for (let i = 0; i < n; i++) {
      const q = rnd(clock * 13 + i * 7.7), a = q * Math.PI * 2, e = (rnd(q * 9 + i) - 0.3) * 1.4, sp = speed * (0.4 + rnd(q * 5 + i) * 0.8);
      tmp2.set(Math.cos(a) * Math.cos(e), Math.abs(Math.sin(e)) * up + 0.1, Math.sin(a) * Math.cos(e)).multiplyScalar(sp);
      fx.emit(at, tmp2, kind ? { life: life * (0.6 + q * 0.6), s0: 0.12 * s, s1: 0.04 * s, kind: 1, g: g ?? -9 * s, drag: 1.2 }
        : { life: life * (0.6 + q * 0.7), s0: 0.35 * s, s1: 1.4 * s, g: g ?? 2 * s, drag: 2.4 });
    }
  };
  const look = u => ({ c: new THREE.Color(u.color), c2: new THREE.Color(u.color2), dk: new THREE.Color(u.dark), day: u.day });

  function step(dt) {
    const r = run; r.t += dt;
    const slow = smooth(span(r.τ, SLOW[0] - 0.05, SLOW[0] + 0.02)) * (1 - smooth(span(r.τ, SLOW[1] - 0.03, SLOW[1] + 0.05)));
    const sdt = dt * (1 - 0.74 * slow); r.τ += sdt; r.sdt = sdt;
    const τ = r.τ, s = r.spot.s;
    if (r.t > 0.04) once('swap', () => r.cb.swap?.());
    const a = smooth(span(r.t, 0, 0.3));                              // the page gives way to the 3D world
    const cross = smooth(span(τ, r.τGate - 0.04, r.τGate + 0.5));    // the new universe washes over the old
    const hue = smooth(span(τ, r.τGate - 0.05, r.τGate + 0.2));      // the fire changes colour as he goes through
    const dayNow = lerp(r.A.day ? 1 : 0, r.B.day ? 1 : 0, cross);
    sky.u.uA.value = a; sky.u.uMix.value = cross; sky.u.uT.value = clock;
    fireA.copy(r.A.c).lerp(r.B.c, hue); fireB.copy(r.A.c2).lerp(r.B.c2, hue);
    fx.fireA.copy(fireA); fx.fireB.copy(fireB);
    fx.mat.blending = dayNow > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending;
    booms.blend(dayNow > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending);

    /* the planets: the old one where the page drew it, all four rings lit; the new one waits beyond the portal */
    old.group.position.copy(r.oldAt).addScaledVector(UP, -r.sink * smooth(span(τ, 0.15, 0.55)));
    old.fade(a * (1 - smooth(span(τ, r.τGate, r.τGate + 0.3))), r.A.day); old.ball.rotation.y += sdt * 0.25;
    next.fade(smooth(span(τ, LAUNCH + 0.4, r.τGate)), r.B.day); next.ball.rotation.y += sdt * 0.12;
    old.flare(Math.max(0, 1 - Math.abs(τ - LAUNCH - 0.08) / 0.35));
    next.flare(Math.max(Math.max(0, 1 - Math.abs(τ - SLAM - 0.08) / 0.45), 0.35 * smooth(span(τ, SLAM, TURN))));
    next.group.updateMatrixWorld(true);

    /* the portal */
    const passed = span(τ, r.τGate, r.τGate + 0.4);
    gate.u.uT.value = clock; gate.u.uA.value = smooth(span(τ, LAUNCH + 0.2, LAUNCH + 0.9)) * (1 - smooth(span(τ, r.τGate - 0.03, r.τGate + 0.08)));
    gate.group.scale.setScalar(1 + 1.8 * smooth(passed));
    gate.ringMat.opacity = gate.ring2Mat.opacity = smooth(span(τ, LAUNCH + 0.2, LAUNCH + 0.9)) * (1 - passed);
    gate.ring.rotation.z += sdt * 1.5; gate.ring2.rotation.z -= sdt * 2.4;
    gate.group.visible = τ > LAUNCH && passed < 1;

    /* Max and the board */
    prev.copy(pos);
    let speedK = 0;
    if (τ < LAUNCH) {
      pos.copy(r.spot.feet); craft.quaternion.copy(r.spot.align); r.scl = s;
      // the board falls out of the sky, burning and tumbling, and slams down beside him
      const fall = span(τ, DROP, SLAM_IN), skid = smooth(span(τ, SKID, ON - 0.04));
      board.group.visible = τ > DROP;
      if (τ < SLAM_IN) { const f = fall * fall; lift.position.set(lerp(-6, -2.3, f), lerp(12, DECK, f), lerp(-3, 0, f)); flip.rotation.set(0, 0, (1 - f) * 8); }
      else { lift.position.set(lerp(-2.3, 0, skid), DECK, 0); flip.rotation.set(0, 0, 0); }
      if (τ > DROP) once('whoosh', () => { ev('whoosh'); mascot.set('surprised'); mascot.lookAt(-0.8, 0.9); });
      if (τ > SLAM_IN) once('slam', () => {
        ev('slam'); shake = 0.55; sqV = -4;
        craft.updateMatrixWorld(true); board.group.getWorldPosition(tmp);
        booms.fire(tmp.clone().addScaledVector(UP, -0.1 * s), UP, 3.2 * s, cTmp.copy(fireA).lerp(white, 0.3), 0.6);
        burst(tmp, 40, 6 * s, { s }); burst(tmp, 30, 9 * s, { s, kind: 1 });
      });
      if (τ > SLAM_IN + 0.14) once('shades', () => { mascot.set('cool'); mascot.lookAt(0, 0); });
      // he hops on as it skids under him
      const hop = span(τ, HOP, ON);
      if (τ > HOP) once('hop', () => { ev('hop'); mascot.set('excited'); sqV = 5; });
      squash.position.y = lerp(0, DECK, smooth(hop)) + Math.sin(Math.PI * hop) * 0.75;
      if (τ > ON) once('on', () => { ev('land'); sqV = -6; });
      // the board ignites under him; he crouches, charging up
      if (τ > IGNITE) once('ignite', () => {
        ev('ignite'); mascot.set('charging'); shake = 0.35; heat = 1.8;
        craft.updateMatrixWorld(true); board.group.getWorldPosition(tmp);
        burst(tmp, 70, 4 * s, { s: s * 1.2, up: 1.4, life: 0.7 });
        booms.fire(tmp.clone().addScaledVector(UP, -0.12 * s), UP, 2.4 * s, fireA, 0.5);
      });
      if (τ > IGNITE && τ < LAUNCH - 0.04) { sq += (-0.24 - sq) * (1 - Math.exp(-14 * dt)); shake = Math.max(shake, 0.12 * span(τ, IGNITE, LAUNCH)); }
    } else if (τ < GRIND) {
      // the ride: a big carving line through the sky, through the portal, to the front of the new planet's ring
      once('ollie', () => {
        ev('ollie'); mascot.set('leap'); sqV = 9; shake = 0.6; kick = 16;
        booms.fire(r.spot.feet.clone(), UP, 3.6 * s, cTmp.copy(fireA).lerp(white, 0.4), 0.7);
        booms.fire(r.spot.feet.clone(), UP, 6 * s, fireB, 1.0);
        burst(r.spot.feet, 60, 7 * s, { s: s * 1.2 });
      });
      if (τ > LAUNCH + 0.18) once('launch', () => { ev('launch'); mascot.set('surfcool'); });
      const u = span(τ, LAUNCH, GRIND);
      r.curve.getPointAt(u, pos); r.curve.getTangentAt(u, tan);
      r.scl = lerp(s, 1, smooth(span(τ, LAUNCH, LAUNCH + 0.5)));
      const pop = span(τ, LAUNCH, LAUNCH + 0.42); pos.addScaledVector(UP, Math.sin(Math.PI * pop) * 1.1 * r.scl);
      flip.rotation.set(smooth(span(τ, LAUNCH + 0.02, LAUNCH + 0.36)) * Math.PI * 2, 0, 0);
      lift.position.set(0, DECK, 0); squash.position.y = DECK;
      // a barrel roll through the portal, and leaning into the carves
      const barrel = smooth(span(τ, r.τGate - 0.2, r.τGate + 0.24)) * Math.PI * 2;
      const lean = -tan.x * 0.9 * (1 - smooth(span(u, 0.85, 1)));
      upv.copy(UP).applyAxisAngle(tan, barrel + lean);
      orient(tan, upv, qRide);
      craft.quaternion.copy(r.spot.align).slerp(qRide, smooth(span(τ, LAUNCH, LAUNCH + 0.3)));
      speedK = Math.sin(Math.PI * clamp(u * 1.15, 0, 1)) * 0.6 + 0.4;
      if (τ > r.τGate - 0.2) once('portal', () => { ev('portal'); mascot.set('excited'); });
      if (τ > r.τGate) once('through', () => {
        kick = 20; shake = 0.4;
        booms.fire(GATE, r.gateN, GR * 1.4, cTmp.copy(r.B.c).lerp(white, 0.3), 0.9);
        booms.fire(GATE, r.gateN, GR * 2.4, r.B.c2, 1.3);
        burst(pos, 80, 12, { s: 1.4, life: 0.8 }); burst(pos, 60, 16, { kind: 1, g: -3 });
      });
      if (τ > r.τGate + 0.32) once('awe', () => mascot.set('surf'));
    } else if (τ < TRICK) {
      // grinding along the ring, sparks and fire flying off the trucks
      once('grind', () => { ev('grind'); mascot.set('excited'); sqV = -4; shake = 0.25; });
      const g = span(τ, GRIND, TRICK), th = lerp(r.th0, r.th1, g);
      ringAt(th, pos).addScaledVector(r.nrm, 0.05);
      tmp.copy(ringAt(th + r.dir * 0.05, V())).sub(ringAt(th, tmp2)).normalize();
      orient(tmp, r.nrm, qRide); craft.quaternion.slerp(qRide, 1 - Math.exp(-16 * dt));
      r.scl = 1; lift.position.set(0, DECK, 0); squash.position.y = DECK; flip.rotation.set(0, 0, 0);
      shake = Math.max(shake, 0.08);
      for (let i = 0; i < 6; i++) {
        const q = rnd(clock * 71 + i * 17);
        fx.emit(tmp2.copy(pos).addScaledVector(r.nrm, -0.15), V((rnd(q * 3) - 0.5) * 7, rnd(q * 5) * 6, (rnd(q * 7) - 0.5) * 7),
          { life: 0.35 + q * 0.35, s0: 0.14, s1: 0.04, kind: 1, g: -12, drag: 0.8 });
      }
      speedK = 0.7;
    } else if (τ < SLAM) {
      // kick off the ring: bullet time, a 360 with a double kickflip, a wink at the top, then a dive onto the planet
      once('jump', () => { ev('jump'); sqV = 9; mascot.set('leap'); burst(pos, 40, 6, { kind: 1 }); });
      if (τ > SLOW[0]) once('slow', () => ev('slow'));
      if (τ > SLOW[0] + 0.09) once('wink', () => mascot.set('winking'));
      if (τ > SLOW[1] - 0.04) once('dive', () => { mascot.set('excited'); kick = 10; });
      const j = span(τ, TRICK, SLAM), e = smooth(j);
      pos.lerpVectors(r.g1, r.top, e).addScaledVector(UP, 4 * j * (1 - j) * 5.5);
      face(UP, r.landCam, qFace);
      qSpin.setFromAxisAngle(UP, (1 - smooth(span(τ, TRICK + 0.02, SLOW[1]))) * Math.PI * 2);
      qRide.copy(qFace).premultiply(qSpin);
      craft.quaternion.slerp(qRide, 1 - Math.exp(-18 * sdt));
      flip.rotation.set(smooth(span(τ, TRICK + 0.03, SLAM - 0.06)) * Math.PI * 4, 0, 0);
      r.scl = 1; lift.position.set(0, DECK, 0); squash.position.y = DECK;
    } else {
      // slammed down on top of the planet
      once('touch', () => {
        ev('land'); sqV = -9; shake = 1.1; kick = -6; heat = 1.2; mascot.set('celebrating');
        booms.fire(r.top.clone().addScaledVector(UP, 0.05), UP, 6, cTmp.copy(r.B.c).lerp(white, 0.4), 0.7);
        booms.fire(r.top.clone().addScaledVector(UP, 0.05), UP, 10, r.B.c2, 1.0);
        burst(r.top, 60, 8, { s: 0.9, up: 1.2, life: 0.55 }); burst(r.top, 110, 15, { kind: 1, s: 1.4 });
      });
      pos.copy(r.top); face(UP, r.landCam, qFace); craft.quaternion.copy(qFace); flip.rotation.set(0, 0, 0);
    }
    craft.position.copy(pos); craft.scale.setScalar(r.scl);
    craft.updateMatrixWorld(true);

    /* where his middle is, which way he's going and facing (smoothed, for the camera) */
    M.set(0, MID, 0).applyQuaternion(craft.quaternion).multiplyScalar(r.scl).add(pos);
    tmp.subVectors(pos, prev);
    if (τ >= LAUNCH && tmp.lengthSq() > 1e-6) Ts.lerp(tmp.normalize(), 1 - Math.exp(-10 * dt)).normalize();
    tmp.copy(Z).applyQuaternion(craft.quaternion);
    if (τ >= LAUNCH && τ < r.τGate - 0.22 || τ > r.τGate + 0.3) Fs.lerp(tmp, 1 - Math.exp(-6 * dt)).normalize();

    /* the fire: flames streaming off both ends of the board, embers pouring off behind it, its light on Max */
    const flameOn = τ < DROP ? 0 : τ < SLAM_IN ? 0.8 : τ < IGNITE ? 0.3 : τ < SLAM ? 1 : 0.25;
    heat = Math.max(flameOn, heat - dt * 1.5);
    glowOn = lerp(glowOn, τ > IGNITE ? 1 : τ > DROP ? 0.4 : 0, 1 - Math.exp(-8 * dt));
    board.wheelMat.emissive.copy(fireA); board.wheelMat.emissiveIntensity = glowOn * 1.6; board.rimMat.color.copy(fireA).lerp(white, 0.2 * glowOn);
    fireMats[0].emissive.copy(fireB); fireMats[1].emissive.copy(fireA); fireMats[2].emissive.copy(fireA).lerp(white, 0.75);
    fireMats.forEach(m => m.color.copy(m.emissive).multiplyScalar(0.4));
    burn(fgeo, clock * 2.2, 1);
    prevRear.copy(rear);
    board.group.localToWorld(rear.set(-0.62, 0.02, 0)); board.group.localToWorld(front.set(0.62, 0.02, 0));
    bvel.subVectors(rear, prevRear).divideScalar(Math.max(sdt, 1e-4)); if (r.t < 0.05) bvel.set(0, 0, 0);
    const sp = bvel.length(), along = clamp(sp / (8 * r.scl), 0, 1);
    rigs.forEach((g, i) => {
      g.visible = heat > 0.01;
      g.position.copy(i ? front : rear);
      // stream away behind (or straight up when still), and turned so the hotter tongues sit in front of the cooler
      tmp.copy(bvel).normalize().multiplyScalar(-along).addScaledVector(UP, 0.5 + (1 - along)); if (tmp.lengthSq() < 1e-6) tmp.copy(UP); tmp.normalize();
      by.copy(tmp); bz.subVectors(camera.position, g.position); bz.addScaledVector(by, -bz.dot(by)); if (bz.lengthSq() < 1e-6) bz.set(0, 0, 1); bz.normalize(); bx.crossVectors(by, bz);
      g.quaternion.setFromRotationMatrix(basis.makeBasis(bx, by, bz));
      const z = g.userData.size * r.scl * 0.42 * heat * (τ < LAUNCH ? 1 : 1.2);
      g.scale.set(z, z * (1 + along * 1.6 + speedK * 0.6), z);
    });
    if (heat > 0.05) {
      const n = Math.round(heat * (2 + along * 9));
      for (let i = 0; i < n; i++) {
        const q = rnd(clock * 37 + i * 3.3), w = (i + q) / n;
        tmp.lerpVectors(prevRear.lengthSq() ? prevRear : rear, rear, w).addScaledVector(V(rnd(q * 3) - 0.5, rnd(q * 5) - 0.5, rnd(q * 7) - 0.5), 0.35 * r.scl);
        tmp2.copy(bvel).multiplyScalar(0.12).add(V((rnd(q * 11) - 0.5) * 1.6, 1 + rnd(q * 13) * 1.5, (rnd(q * 17) - 0.5) * 1.6).multiplyScalar(r.scl));
        fx.emit(tmp, tmp2, { life: 0.35 + q * 0.35 + along * 0.25, s0: 0.45 * r.scl * heat, s1: (1.1 + along) * r.scl, g: 2 * r.scl, drag: 2.2 });
      }
      if (τ > IGNITE) fx.emit(front, V((rnd(clock) - 0.5), 1.4, 0).multiplyScalar(r.scl), { life: 0.4, s0: 0.3 * r.scl, s1: 0.8 * r.scl, g: 2 * r.scl });
    }
    fireLight.position.copy(rear).addScaledVector(UP, 0.5 * r.scl); fireLight.color.copy(fireA);
    fireLight.intensity = heat * (dayNow > 0.5 ? 3 : 7) * r.scl * r.scl;

    /* the camera */
    shoot(τ, r);
    shake *= Math.exp(-5 * dt); kick *= Math.exp(-4 * dt);
    if (shake > 0.002) {
      const q = clock * 61, amp = shake * 0.18 * Math.max(r.scl, 0.6);
      camPos.add(tmp.set(Math.sin(q * 1.3), Math.sin(q * 1.7 + 1), Math.sin(q * 1.1 + 2)).multiplyScalar(amp));
      camLook.add(tmp.set(Math.sin(q * 1.9 + 3), Math.sin(q * 1.5 + 4), 0).multiplyScalar(amp * 0.6));
    }
    camera.position.copy(camPos); camera.up.copy(UP); camera.lookAt(camLook); camera.rotateZ(roll);
    camera.fov = Math.min(95, camera.fov + kick); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    sky.mesh.position.copy(camera.position); stars.position.copy(camera.position);

    /* the flash: the new planet's light fills the window, the page turns behind it, and the light fades away */
    const f = smooth(span(τ, SLAM + 0.16, TURN));
    flashMat.opacity = f; flashMat.color.copy(flashC);
    if (τ >= TURN) once('turn', () => { ev('flash'); r.cb.turn?.(); });
    canvas.style.opacity = String(1 - smooth(span(τ, TURN + 0.08, END)));
    if (τ >= END) once('done', () => {
      // leave the canvas empty: the frame drawn after this one shows nothing (no flash, no sky), or it would sit over the page
      r.over = true; flashMat.opacity = 0; sky.u.uA.value = 0; cast.forEach(x => { x.visible = false; }); fx.clear(); booms.clear();
      canvas.style.opacity = ''; r.cb.done?.();
    });

    /* stars by night, clouds by day; streaks rushing past while he rides */
    starMat.opacity = a * (1 - dayNow) * 0.9 * (1 - f);
    cloudsA.mat.opacity = a * (r.A.day ? 1 : 0) * (1 - cross) * (1 - f) * 0.95;
    cloudsB.mat.opacity = (r.B.day ? 1 : 0) * cross * (1 - f) * 0.95;
    const ride = τ > LAUNCH && τ < TRICK ? Math.sin(Math.PI * span(τ, LAUNCH, TRICK)) : 0;
    streakMat.opacity = a * Math.min(1, ride * 1.6) * (1 - f) * (dayNow > 0.5 ? 0.85 : 0.95);
    const len = 0.5 + ride * 7;
    for (let i = 0; i < NS; i++) {
      const rd = rods[i]; o.position.copy(rd.p); o.quaternion.copy(rd.q); o.scale.set(1, 1, len); o.updateMatrix(); streaks.setMatrixAt(i, o.matrix);
    }
    streaks.instanceMatrix.needsUpdate = true;
  }

  function stepFx(dt, sdt) {
    sqV += -sq * 230 * dt; sqV *= Math.exp(-10 * dt); sq = clamp(sq + sqV * dt, -0.32, 0.32);
    squash.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5);
    mascot.update(sdt, camera);
    fx.update(sdt); booms.update(sdt);
    scene.updateMatrixWorld(true);
  }

  let last = 0, raf = 0, active = false;
  const frame = now => {
    const dt = clamp((now - last) / 1000, 0, 0.05); last = now;
    if (renderer.ready && run && !run.over) { clock += dt; step(dt); stepFx(dt, run.sdt); }
    renderer.render(scene, camera);
    if (run && !run.over) raf = requestAnimationFrame(frame); else active = false;
  };
  const ro = new ResizeObserver(() => { resize(); if (!active) renderer.render(scene, camera); });
  resize(); mascot.set('happy', true); mascot.still();
  // build every program now, long before the show; until it starts the canvas draws nothing (it lies over the page)
  const cast = [craft, old.group, next.group, streaks, stars, cloudsA.group, cloudsB.group, sky.mesh, fx.mesh, booms.group, gate.group, ...rigs];
  cast.forEach(x => { x.visible = false; });
  renderer.softStart(scene, camera);
  ro.observe(canvas);

  const theme = u => ({ color: u?.color ?? '#f7c948', color2: u?.color2 ?? '#ff9f1c', dark: u?.dark ?? '#c9921a', day: !!u?.day });

  const api = {
    play(where, { from, to, planet } = {}, cb = {}) {
      const rect = where?.();
      if (!rect) { cb.swap?.(); cb.turn?.(); cb.done?.(); return; }
      cancelAnimationFrame(raf);
      const A = theme(from), B = theme(to);
      run = { t: 0, τ: 0, sdt: 0, cb, fired: new Set(), over: false, A: look(A), B: look(B), spot: null, scl: 1 };
      resize(); camera.position.copy(CAM0); camera.fov = 30; camera.lookAt(0, 0, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      const spot = run.spot = spotOf(rect);
      run.scl = spot.s;

      /* the old planet where the page drew it (its ball is 34 of the picture's 180 wide), else beside Max */
      const pr = planet?.();
      if (pr && pr.width > 0) { old.group.scale.setScalar(pr.width * (34 / 180) * k); old.group.position.copy(world(pr.left + pr.width / 2, pr.top + pr.height / 2)); }
      else { old.group.scale.setScalar(2.2); old.group.position.copy(spot.feet).add(V(3.2, 0.6, 0)); }
      // the page draws him in front of the planet; in 3D the board needs its top under his feet, so it settles down a bit
      run.oldAt = old.group.position.clone();
      run.sink = Math.max(0, run.oldAt.y + old.group.scale.x * 1.0 - spot.feet.y + 0.04 * spot.s);
      old.paint(A); next.paint(B);

      /* the sky in both universes' colours */
      const U = sky.u;
      U.aC.value.copy(run.A.c); U.aC2.value.copy(run.A.c2); U.aDk.value.copy(run.A.dk); U.aDay.value = A.day ? 1 : 0;
      U.bC.value.copy(run.B.c); U.bC2.value.copy(run.B.c2); U.bDk.value.copy(run.B.dk); U.bDay.value = B.day ? 1 : 0;
      for (let i = 0; i < NST; i++) { cTmp.copy(white).lerp(i % 2 ? run.B.c : run.A.c, rnd(i * 4.4) * 0.6); starCol.set([cTmp.r, cTmp.g, cTmp.b], i * 3); }
      starGeo.attributes.color.needsUpdate = true;

      /* the ring he grinds: across its front, the way that keeps his front (and his face) outwards, towards us */
      next.group.updateMatrixWorld(true);
      let best = 0, bz0 = -Infinity;
      for (let i = 0; i < 96; i++) { const th = (i / 96) * Math.PI * 2, z = ringAt(th, V()).z; if (z > bz0) { bz0 = z; best = th; } }
      const nrm = run.nrm = V(0, 0, 1).transformDirection(next.rings.matrixWorld); if (nrm.y < 0) nrm.negate();
      const mid = ringAt(best, V()), out = mid.clone().sub(PN).normalize();
      let dir = 1;
      { const ahead = ringAt(best + 0.05, V()).sub(mid).normalize(), F = V().crossVectors(ahead, nrm); if (F.dot(out) < 0) dir = -1; }
      run.dir = dir; run.th0 = best - dir * 1.1; run.th1 = best + dir * 1.0;
      const g0 = ringAt(run.th0, V()).addScaledVector(nrm, 0.05), t0 = ringAt(run.th0 + dir * 0.05, V()).sub(ringAt(run.th0, V())).normalize();
      run.g1 = ringAt(run.th1, V()).addScaledVector(nrm, 0.05);
      run.top = PN.clone().addScaledVector(UP, PR * 0.99);
      run.landCam = V(4.2, 2.0, 9.5);
      run.a0 = Math.atan2(out.x, out.z);

      /* the ride: up off the planet, a big S through the sky, through the portal, round onto the ring */
      const f0 = spot.feet;
      run.curve = new THREE.CatmullRomCurve3([
        f0.clone(), f0.clone().add(V(1.2, 1.6, -2.5)), f0.clone().add(V(5, 3, -14)), V(10, 4.5, -38), V(-7, 1.5, -66),
        GATE.clone(), V(8, 6, -126), g0.clone().addScaledVector(t0, -16).addScaledVector(UP, 2.5), g0.clone().addScaledVector(t0, -5), g0,
      ], false, 'centripetal');
      const NSAMP = 400; let bu = 0, bd = Infinity;
      for (let i = 0; i <= NSAMP; i++) { const d = run.curve.getPointAt(i / NSAMP, tmp).distanceToSquared(GATE); if (d < bd) { bd = d; bu = i / NSAMP; } }
      run.uGate = bu; run.τGate = LAUNCH + bu * (GRIND - LAUNCH);
      run.gateN = run.curve.getTangentAt(bu, V()).normalize(); run.gateSide = V().crossVectors(run.gateN, UP).normalize();
      gate.group.position.copy(GATE); gate.group.quaternion.setFromUnitVectors(Z, run.gateN); gate.group.scale.setScalar(1);
      gate.ringMat.color.copy(run.B.c).lerp(white, 0.15); gate.ring2Mat.color.copy(run.B.c2); gate.u.uC.value.copy(run.B.c); gate.u.uC2.value.copy(run.B.c2);

      /* streaks and clouds placed along the way: the old universe's before the portal, the new one's after */
      rods.forEach((rd, i) => {
        rd.u = 0.04 + rnd(i * 4.1) * 0.96;
        run.curve.getPointAt(rd.u, rd.p); const tg = run.curve.getTangentAt(rd.u, V());
        const side = V().crossVectors(tg, UP).normalize(), up2 = V().crossVectors(side, tg).normalize(), a = rnd(i * 2.9) * Math.PI * 2, rr = 3 + rnd(i * 6.1) ** 0.7 * 18;
        rd.p.addScaledVector(side, Math.cos(a) * rr).addScaledVector(up2, Math.sin(a) * rr);
        rd.q.setFromUnitVectors(Z, tg);
        // each in its own universe's colours, with white wind (and sky blue by day)
        const mine = rd.u > run.uGate ? run.B : run.A;
        streaks.setColorAt(i, i % 3 ? cTmp.set(mine.day && i % 2 ? '#4aa3e3' : '#ffffff') : mine.c);
      });
      streaks.instanceColor.needsUpdate = true;
      const place = (set, u0, u1) => set.puffs.forEach((c, i) => {
        const u = lerp(u0, u1, rnd(i * 5.3 + u0 * 9));
        run.curve.getPointAt(u, c.s.position);
        const a = rnd(i * 7.7 + u0) * Math.PI * 2, rr = 24 + rnd(i * 6.1) * 34;
        c.s.position.add(V(Math.cos(a) * rr * 1.3, Math.sin(a) * rr * 0.5 - 4, (rnd(i * 2.3) - 0.5) * 10));
        const z = 12 + rnd(i * 8.9) * 22; c.s.scale.set(z * (c.flip ? -1 : 1), z * 0.62, 1);
      });
      place(cloudsA, 0.2, run.uGate); place(cloudsB, run.uGate, 1.0);
      cloudsA.mat.color.copy(white).lerp(run.A.c, 0.12); cloudsB.mat.color.copy(white).lerp(run.B.c, 0.12);

      flashC.copy(run.B.c).lerp(white, 0.5);
      fx.clear(); booms.clear(); sq = 0; sqV = 0; shake = 0; kick = 0; heat = 0; glowOn = 0;
      flip.rotation.set(0, 0, 0); lift.position.set(-6, 12, 0); squash.position.set(0, 0, 0);
      pos.copy(spot.feet); prev.copy(pos); rear.set(0, 0, 0); Ts.set(0, 0, -1); Fs.set(1, 0, 0);
      craft.position.copy(spot.feet); craft.quaternion.copy(spot.align); craft.scale.setScalar(spot.s);
      canvas.style.opacity = '1'; canvas.style.background = '';
      cast.forEach(x => { x.visible = true; }); board.group.visible = false;
      mascot.set('happy', true); mascot.lookAt(0, 0);
      active = true; last = performance.now(); raf = requestAnimationFrame(frame);
    },
    /** hurry: straight to the slam */
    skip() {
      const r = run; if (!r || r.over || r.τ >= SLAM - 0.02) return;
      once('swap', () => r.cb.swap?.());
      ['whoosh', 'slam', 'shades', 'hop', 'on', 'ignite', 'ollie', 'launch', 'portal', 'through', 'awe', 'grind', 'jump', 'slow', 'wink', 'dive'].forEach(n => r.fired.add(n));
      fx.clear(); booms.clear(); r.t = Math.max(r.t, 0.3);
      r.τ = SLAM - 0.02; r.scl = 1; heat = 1; glowOn = 1;
      face(UP, r.landCam, qFace); craft.quaternion.copy(qFace); pos.copy(r.top); prev.copy(pos);
    },
    get busy() { return !!run && !run.over; },
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect(); run = null;
      scene.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); renderer.dispose();
    },
  };
  return api;
}
