import * as THREE from 'three';
import { THEMES } from './themes.js';

/* The sunburst behind the mascot: one full-screen quad. 10 pairs of rays (two wide, a dark sliver between). */
const raw = hex => new THREE.Color().setStyle(hex, THREE.LinearSRGBColorSpace);   // keep the hex values as they are
export function createBackdrop(still = false) {
  let theme = THEMES.blue, id = 'happy', to = theme.rays.happy;
  let turn = 1, t = 0, ray = raw(to[0]), glow = raw(to[1]), shade = theme.shade.map(raw);
  const u = { ray: { value: ray.clone() }, glow: { value: glow.clone() }, gap: { value: shade[0].clone() }, edge: { value: shade[1].clone() }, angle: { value: 0 }, pulse: { value: 1 }, centre: { value: new THREE.Vector2() }, size: { value: 1 } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: u, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }',
    fragmentShader: `
      uniform vec3 ray, glow, gap, edge; uniform float angle, pulse, size; uniform vec2 centre;
      float band(float a, float lo, float hi, float w) { return smoothstep(lo - w, lo + w, a) * (1.0 - smoothstep(hi - w, hi + w, a)); }
      void main() {
        vec2 p = gl_FragCoord.xy - centre; float r = length(p);
        float a = mod(degrees(atan(p.y, p.x)) + 360.0 + angle, 36.0);
        float w = min(3.0, 57.3 / max(r, 1.0) * 0.8);                      // about one pixel, so the edges stay smooth
        float lit = band(a, 9.0, 17.5, w) + band(a, 19.0, 27.0, w);
        vec3 c = mix(mix(ray, gap, 0.42), ray, lit);
        float d = r / size;
        c = mix(c, glow, pulse * 0.55 * exp(-d * d * 22.0));
        c = mix(c, edge, 0.6 * smoothstep(0.28, 0.9, d));
        c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  mesh.frustumCulled = false; mesh.renderOrder = -1000;
  const aim = () => { to = theme.rays[id]; ray = raw(to[0]); glow = raw(to[1]); shade = theme.shade.map(raw); };
  return {
    mesh,
    set(next) { id = next; aim(); },
    theme(name, instant) {
      theme = THEMES[name]; aim();
      if (instant) { u.ray.value.copy(ray); u.glow.value.copy(glow); u.gap.value.copy(shade[0]); u.edge.value.copy(shade[1]); }
    },
    place(x, y, size) { u.centre.value.set(x, y); u.size.value = size; },     // in drawing-buffer pixels
    update(dt) {
      dt = Math.min(Math.max(dt, 0), 0.05);
      const k = 1 - Math.exp(-5 * dt);
      u.ray.value.lerp(ray, k); u.glow.value.lerp(glow, k); u.gap.value.lerp(shade[0], k); u.edge.value.lerp(shade[1], k);
      if (still) return;
      t += dt; turn += (to[2] - turn) * (1 - Math.exp(-2.5 * dt));
      u.angle.value = (u.angle.value + turn * dt * 360 / 70) % 36;
      u.pulse.value = 0.85 + 0.15 * Math.sin(t * 1.3);
    },
  };
}
