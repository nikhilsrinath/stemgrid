// The daytime sky, for the shows of a day universe (Theme.day in the app's course.ts): the same white-blue sky the
// pages draw (deeper blue overhead, a warm sun in the universe's colour), and puffy clouds to fly past instead of stars.
//   daySky(a, [r, g, b]) -> the canvas's CSS background, `a` how far it has faded in (0 to 1)
//   clouds(n, at) -> { group, mat, puffs }: n cloud sprites; at(i) gives puff i its { pos, size } (and anything else
//                    the stage keeps on it); the stage moves them and sets mat.opacity
import * as THREE from 'three';

const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

export function daySky(a, [r, g, b]) {
  const al = x => (x * a).toFixed(3);
  // the sun: the universe's colour washed nearly white, so it glows warm without muddying the blue
  const w = (c, k) => Math.round(c + (255 - c) * k), [sr, sg, sb] = [w(r, 0.55), w(g, 0.55), w(b, 0.55)];
  return `radial-gradient(circle 24vmax at 84% 8%, rgba(255,252,236,${al(1)}) 0%, rgba(${sr},${sg},${sb},${al(0.75)}) 22%, rgba(${sr},${sg},${sb},${al(0.22)}) 48%, rgba(${sr},${sg},${sb},0) 70%), `
    + `linear-gradient(180deg, rgba(143,208,255,${al(1)}) 0%, rgba(191,230,255,${al(1)}) 34%, rgba(228,244,255,${al(1)}) 70%, rgba(246,251,255,${al(1)}) 100%)`;
}

/* one puffy cloud, drawn once: overlapping soft white balls with a faint blue-grey belly so it reads on a pale sky */
function cloudMap() {
  const W = 256, H = 160, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  const balls = [[70, 100, 46], [118, 78, 58], [170, 92, 48], [206, 108, 34], [40, 114, 30], [140, 112, 44]];
  for (const [bx, by, br] of balls) {
    const g = x.createRadialGradient(bx, by - br * 0.35, br * 0.1, bx, by, br);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.72, 'rgba(255,255,255,.96)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.beginPath(); x.arc(bx, by, br, 0, Math.PI * 2); x.fill();
  }
  // the shaded underside
  x.globalCompositeOperation = 'source-atop';
  const s = x.createLinearGradient(0, 70, 0, H);
  s.addColorStop(0, 'rgba(190,214,238,0)'); s.addColorStop(1, 'rgba(170,198,228,.55)');
  x.fillStyle = s; x.fillRect(0, 0, W, H);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function clouds(n, at) {
  const mat = new THREE.SpriteMaterial({ map: cloudMap(), transparent: true, depthWrite: false, toneMapped: false, opacity: 0, fog: false });
  const group = new THREE.Group();
  const puffs = Array.from({ length: n }, (_, i) => {
    const s = new THREE.Sprite(mat), p = { s, i, flip: rnd(i * 9.7) < 0.5, ...at(i) };
    s.position.copy(p.pos); s.scale.set(p.size * (p.flip ? -1 : 1), p.size * 0.62, 1); s.renderOrder = -2;
    group.add(s); return p;
  });
  return { group, mat, puffs };
}
