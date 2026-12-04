// The face is drawn on a canvas that the mascot's screen shows. The emotion buttons use the same code.
export const FACE_W = 1024, FACE_H = 650;


export function drawFace(ctx, face, o = {}) {
  const { t = 0, eye = 1, mouth = 1, gx = 0, gy = 0, bg = '#04070c', glow = true, ink = '#8df5ff', mouthInk = ink, halo = '#12d6ff' } = o;
  ctx.save();
  ctx.setTransform(ctx.canvas.width / FACE_W, 0, 0, ctx.canvas.height / FACE_H, 0, 0);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, FACE_W, FACE_H);
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.fillStyle = ctx.strokeStyle = ink;
  if (glow) { ctx.shadowColor = halo; ctx.shadowBlur = 34 * ctx.canvas.width / FACE_W; }

  if (face.eyes === 'battery') {
    battery(ctx, t, eye);
  } else if (face.eyes !== 'none') {
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(512 + side * 200 + gx, 268 + gy);
      ctx.scale(1.18, 1.18 * Math.max(0.04, eye));
      drawEye(ctx, face.eyes, side, t);
      ctx.restore();
    }
  }
  ctx.save();
  ctx.translate(512 + gx * 0.7, 452 + gy * 0.6);
  ctx.scale(1.3 * (0.6 + 0.4 * mouth), 1.3 * Math.max(0.04, mouth));
  ctx.fillStyle = ctx.strokeStyle = mouthInk;
  drawMouth(ctx, face.mouth, t);
  ctx.restore();
  ctx.restore();
}

function poly(ctx, pts) { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
function ellipse(ctx, x, y, rx, ry) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); }

function drawEye(ctx, type, side, t) {
  ctx.lineWidth = 30;
  if (type === 'wink') type = side < 0 ? 'round' : 'chev';
  switch (type) {
    case 'round': ellipse(ctx, 0, 0, 82, 92); shine(ctx, 0.9); break;
    case 'big': ellipse(ctx, 0, 0, 92, 98); shine(ctx, 1); break;
    case 'arc': ctx.beginPath(); ctx.arc(0, 34, 72, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); break;
    case 'closed': ctx.beginPath(); ctx.arc(0, -28, 70, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke(); break;
    case 'chev': poly(ctx, [[-52 * -side, -48], [48 * -side, 0], [-52 * -side, 48]].map(([x, y]) => [x * 1, y])); break;
    case 'angry': case 'focus': {
      const a = type === 'angry';
      ctx.scale(side, 1);                     // x < 0 is now the inner side
      ctx.beginPath();                        // an eye with a slanted lid
      ctx.moveTo(-92, a ? 8 : 6); ctx.lineTo(94, a ? -78 : -42);
      ctx.bezierCurveTo(108, a ? 30 : 34, 60, a ? 84 : 58, 0, a ? 80 : 54);
      ctx.bezierCurveTo(-50, a ? 78 : 52, -84, 50, -92, a ? 8 : 6);
      ctx.fill();
      break;
    }
    case 'heart': {
      const s = 1.05 + 0.1 * Math.sin(t * Math.PI * 3);
      ctx.scale(s, s);
      ctx.fillStyle = '#ff5a5f'; ctx.shadowColor = '#ff3040';
      ctx.beginPath(); ctx.moveTo(0, 88);
      ctx.bezierCurveTo(-150, -10, -92, -128, 0, -48);
      ctx.bezierCurveTo(92, -128, 150, -10, 0, 88); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,.35)'; ellipse(ctx, -46, -40, 20, 14);
      break;
    }
  }
}
function shine(ctx, s) {
  ctx.save(); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,.75)';
  ellipse(ctx, 26 * s, -38 * s, 20 * s, 24 * s); ctx.restore();
}

function drawMouth(ctx, type, t) {
  ctx.lineWidth = 20;
  switch (type) {
    case 'open': case 'laugh': {
      const k = type === 'laugh' ? 1.15 + 0.22 * Math.sin(t * Math.PI * 8) : 1;
      ctx.beginPath(); ctx.moveTo(-62, -32); ctx.quadraticCurveTo(0, -22, 62, -32);
      ctx.bezierCurveTo(66, 24 * k, 36, 60 * k, 0, 60 * k);
      ctx.bezierCurveTo(-36, 60 * k, -66, 24 * k, -62, -32); ctx.fill();
      break;
    }
    case 'smile': ctx.beginPath(); ctx.arc(0, -42, 56, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); break;
    case 'frown': ctx.beginPath(); ctx.arc(0, 46, 54, Math.PI * 1.17, Math.PI * 1.83); ctx.stroke(); break;
    case 'o': ellipse(ctx, 0, 0, 24, 30); break;
    case 'gasp': ellipse(ctx, 0, 6, 38, 50 + 4 * Math.sin(t * Math.PI * 3)); break;
    case 'flat': poly(ctx, [[-36, 0], [36, 0]]); break;
    case 'hmm': ctx.beginPath(); ctx.moveTo(-48, 20); ctx.bezierCurveTo(-20, -26, 24, -14, 50, 4); ctx.stroke(); break;
    case 'sleep': ellipse(ctx, 0, 0, 24 + 5 * Math.sin(t * Math.PI / 2), 12 + 8 * (1 + Math.sin(t * Math.PI / 2))); break;
  }
}

function battery(ctx, t, k) {
  ctx.save(); ctx.translate(512, 315); ctx.scale(1, Math.max(0.04, k));
  const w = 470, h = 230;
  ctx.lineWidth = 18; ctx.strokeStyle = '#eafcff';
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 46); ctx.stroke();
  ctx.fillStyle = '#eafcff'; ctx.beginPath(); ctx.roundRect(w / 2 + 16, -44, 28, 88, 14); ctx.fill();
  const level = Math.floor((t % 4) / 0.8);                // 0..4 bars, then round again
  ctx.shadowColor = '#4dff3a';
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = i < level ? 1 : i === level ? 0.35 + 0.35 * Math.sin(t * 8) : 0.13;
    ctx.fillStyle = '#6bea3b';
    ctx.beginPath(); ctx.roundRect(-w / 2 + 26 + i * 106, -h / 2 + 26, 98, h - 52, 18); ctx.fill();
  }
  ctx.globalAlpha = 1; ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,60,0,.6)';
  ctx.beginPath();
  [[16, -84], [-50, 14], [-6, 14], [-18, 84], [52, -20], [6, -20]].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
