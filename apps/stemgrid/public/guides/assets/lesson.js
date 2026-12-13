/* StemGrid blog lesson: "What is a resistor?"
   Every activity on the page, in plain JavaScript (no build step). The physics is real: a red LED drops about 2 V
   (blue about 3 V), the resistor takes the rest of the push, and the current is I = (V − V_LED) ÷ R, the same
   everywhere in the loop. Over 25 mA an LED won't last; over 50 mA it burns out at once.
   Sections: helpers · sound · XP and stops · coach Max · drawing kit · circuits · activities · tap hints · start. */
(function () {
  'use strict';

  /* ================================================================ helpers */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const NS = 'http://www.w3.org/2000/svg';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const trim = x => String(parseFloat(x.toFixed(2)));
  const fmtR = R => R == null ? 'none' : R >= 1e6 ? trim(R / 1e6) + ' MΩ' : R >= 1000 ? trim(R / 1000) + ' kΩ' : trim(R) + ' Ω';
  const fmtI = i => !isFinite(i) ? 'way too much' : i * 1000 < 1 ? (i * 1000).toFixed(2) + ' mA' : (i * 1000).toFixed(1) + ' mA';
  /** Current through a loop of a battery, an LED and a resistor. No resistor: nothing holds it back. */
  function current(V, vf, R) { if (V <= vf) return 0; if (R == null) return Infinity; return (V - vf) / R; }

  /* ================================================================ sound (Web Audio, no files) */
  let ac = null, muted = false;
  function actx() {
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(f, t, d, o) {
    o = o || {}; const a = actx(); if (!a || muted) return;
    const s = a.currentTime + t, osc = a.createOscillator(), g = a.createGain();
    osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(f, s); if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, s + d);
    g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(o.vol || 0.2, s + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, s + d);
    osc.connect(g).connect(a.destination); osc.start(s); osc.stop(s + d + 0.05);
  }
  function noise(t, d, vol, freq) {
    const a = actx(); if (!a || muted) return;
    const n = Math.floor(a.sampleRate * d), b = a.createBuffer(1, n, a.sampleRate), ch = b.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    src.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
    src.connect(f).connect(g).connect(a.destination); src.start(a.currentTime + t);
  }
  const sfx = {
    tap: () => tone(900, 0, 0.07, { vol: 0.22, to: 520 }),
    pick: () => { tone(560, 0, 0.09, { vol: 0.25, to: 1120 }); tone(1680, 0.035, 0.06, { type: 'triangle', vol: 0.08 }); },
    turn: () => { noise(0, 0.04, 0.4, 2200); tone(700, 0, 0.05, { type: 'triangle', vol: 0.18, to: 900 }); },
    snap: () => { noise(0, 0.05, 0.4, 2600); tone(320, 0, 0.08, { type: 'triangle', vol: 0.2, to: 180 }); },
    right: () => { tone(1047, 0, 0.16, { vol: 0.28 }); tone(1568, 0.1, 0.32, { vol: 0.26 }); },
    wrong: () => { tone(330, 0, 0.16, { type: 'triangle', vol: 0.28, to: 260 }); tone(247, 0.14, 0.26, { type: 'triangle', vol: 0.28, to: 185 }); },
    pop: () => { noise(0, 0.35, 0.7, 700); tone(160, 0, 0.3, { type: 'sawtooth', vol: 0.12, to: 60 }); },
    hum: () => { tone(110, 0, 0.7, { vol: 0.12, attack: 0.2 }); tone(660, 0.05, 0.4, { vol: 0.12, to: 990 }); },
    zap: () => tone(260, 0.02, 0.22, { type: 'sawtooth', vol: 0.05, to: 1200 }),
    whoosh: () => noise(0, 0.28, 0.18, 900),
    coin: () => { tone(988, 0, 0.08, { vol: 0.2 }); tone(1480, 0.06, 0.2, { vol: 0.2 }); },
    tick: () => tone(2200, 0, 0.02, { type: 'square', vol: 0.03 }),
    fanfare: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.28 + (i === 3 ? 0.3 : 0), { type: 'triangle', vol: 0.22 })),
  };

  /* ================================================================ XP and the five stops */
  const MAX_XP = 45;                // story 10 + lab 20 + rings 15
  let xp = 0, shown = 0, counting = 0;
  const got = {};
  function countUp() {
    cancelAnimationFrame(counting);
    const from = shown, to = xp, t0 = performance.now(), d = RM ? 1 : 700;
    const step = now => {
      const k = clamp((now - t0) / d, 0, 1); shown = Math.round(from + (to - from) * k);
      $('#xpn').textContent = shown; if (k < 1) counting = requestAnimationFrame(step);
    };
    counting = requestAnimationFrame(step);
    const pill = $('#xp'); pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
    const sx = $('#sideXp'); if (sx) { sx.textContent = xp + ' / ' + MAX_XP; $('#sideBar').style.width = Math.min(100, xp / MAX_XP * 100) + '%'; }
  }
  /** Pays an activity's XP once. With `upTo`, a better score later pays the difference. */
  function award(id, n, upTo) {
    const before = got[id] || 0;
    if (before && !upTo) return 0;
    if (n <= before) return 0;
    got[id] = n; xp += n - before; countUp(); sfx.coin();
    const r = document.querySelector('[data-reward="' + id + '"]');
    if (r) { r.textContent = '✓ +' + n + ' XP'; r.classList.add('got'); }
    return n - before;
  }
  const done = new Set();
  let onStop = () => {};
  function stopDone(id) {
    done.add(id); onStop(id);
    const a = document.querySelector('.stops a[data-stop="' + id + '"]');
    if (a) { a.classList.add('done'); a.textContent = '✓'; }
    const g = document.querySelector('.toc .grp[data-stop="' + id + '"]');
    if (g) { g.classList.add('done'); g.firstChild.textContent = '✓'; }
  }
  function flash(lab) { lab.classList.remove('flash'); void lab.offsetWidth; lab.classList.add('flash'); }

  /* ================================================================ coach Max */
  const coach = {
    g: null, timer: 0,
    say(html, mood, how) {
      clearTimeout(this.timer);
      if ($('#coach').closest('#appcard')) {
        // docked in the app card: Max's line takes the card's own line for a moment, so nothing covers the page
        const p = $('#cardSay');
        const put = (h, max) => { p.classList.add('swap'); setTimeout(() => { p.innerHTML = h; p.classList.toggle('max', max); p.classList.remove('swap'); }, 200); };
        put(html, true);
        this.timer = setTimeout(() => put('Scan to play this lesson with Max.', false), 4600);
      } else {
        const b = $('#coachSay'); b.innerHTML = html; b.classList.add('on');
        this.timer = setTimeout(() => b.classList.remove('on'), innerWidth <= 760 ? 3000 : 4600);
      }
      const g = this.g; if (!g) return;
      const words = html.replace(/<[^>]+>/g, '').length;
      g.say(Math.min(2800, 600 + words * 32));
      if (how === 'jump') g.jump(mood || 'celebrating');
      else if (how === 'hop') g.hop(0.5, mood || 'happy');
      else if (mood) g.mood(mood);
    },
  };

  /* ================================================================ confetti */
  function confetti() {
    if (RM) return;
    const c = $('#confetti'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight;
    const cols = ['#FF8303', '#FFE14D', '#E4121B', '#22C36B', '#A77BF3', '#3F8CFF'];
    const bits = Array.from({ length: 140 }, () => ({
      x: W / 2 + (Math.random() - 0.5) * 120, y: H * 0.42, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 15 - 5,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4, w: 6 + Math.random() * 6, h: 4 + Math.random() * 4, c: cols[Math.floor(Math.random() * cols.length)],
    }));
    const t0 = performance.now();
    (function frame(now) {
      x.clearRect(0, 0, W, H);
      bits.forEach(b => { b.vy += 0.45; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += b.vr; x.save(); x.translate(b.x, b.y); x.rotate(b.r); x.fillStyle = b.c; x.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); x.restore(); });
      if (now - t0 < 2600) requestAnimationFrame(frame); else x.clearRect(0, 0, W, H);
    })(t0);
  }

  /* ================================================================ drawing kit */
  const LED_COL = { red: ['#FF3D4F', '#FFB3BA', '#7A1020'], blue: ['#3F8CFF', '#B9D5FF', '#123A80'] };
  const BAND = { black: '#1B1B1B', brown: '#7A3E12', red: '#D7261E', orange: '#F28A1A', yellow: '#F5D10F', green: '#2E9E4A', blue: '#2F6FDB', violet: '#8A4FD6', grey: '#8B8F96', white: '#F3F3F3', gold: 'url(#gGold)', silver: 'url(#gSilver)' };
  const DIG = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'];
  const MULT = { black: 1, brown: 10, red: 100, orange: 1e3, yellow: 1e4, green: 1e5, blue: 1e6, violet: 1e7, gold: 0.1, silver: 0.01 };
  const TOL = { gold: '±5%', silver: '±10%', brown: '±1%' };
  const MLABEL = { black: '×1', brown: '×10', red: '×100', orange: '×1k', yellow: '×10k', green: '×100k', blue: '×1M', violet: '×10M', gold: '÷10' };
  const commas = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  /** The four colour bands of a value: two digits, then how many zeros. */
  function bandsFor(R) {
    let s = R, m = 0;
    while (s >= 100) { s /= 10; m++; }
    s = Math.round(s);
    if (s < 10) { s *= 10; m--; }
    return [DIG[Math.floor(s / 10)], DIG[s % 10], m >= 0 ? DIG[m] : 'gold', 'gold'];
  }
  function sharedDefs() {
    const d = $('#sharedDefs');
    const lin = (id, stops, x2, y2) => {
      const g = el('linearGradient', { id, x1: 0, y1: 0, x2: x2 || 0, y2: y2 == null ? 1 : y2 }, d);
      stops.forEach(([o, c, a]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a == null ? 1 : a }, g));
    };
    lin('gBody', [[0, '#F8E6C6'], [0.45, '#EBCB9A'], [1, '#C79E68']]);
    lin('gLead', [[0, '#EEF1F4'], [0.5, '#AEB7C0'], [1, '#7D8790']]);
    lin('gGold', [[0, '#F5D77A'], [0.5, '#C99A2E'], [1, '#F0CF6A']], 1, 1);
    lin('gSilver', [[0, '#F2F4F6'], [0.5, '#9EA6AE'], [1, '#E0E4E8']], 1, 1);
    lin('gBat', [[0, '#3B3560'], [0.5, '#26213F'], [1, '#17132B']]);
    lin('gNine', [[0, '#FF9B2F'], [1, '#E46A00']]);
    Object.keys(LED_COL).forEach(k => {
      const [c, light, dark] = LED_COL[k];
      lin('dome-' + k, [[0, light, 0.95], [0.55, c, 0.75], [1, dark, 0.9]], 1, 0);
      const r = el('radialGradient', { id: 'glow-' + k }, d);
      el('stop', { offset: 0, 'stop-color': light, 'stop-opacity': 0.95 }, r);
      el('stop', { offset: 0.35, 'stop-color': c, 'stop-opacity': 0.55 }, r);
      el('stop', { offset: 1, 'stop-color': c, 'stop-opacity': 0 }, r);
    });
  }

  /** A 5 mm LED standing on a wire at (x, y): long leg (+) on the left, where the current comes in. */
  function drawLed(parent, x, y, colour) {
    const g = el('g', { transform: 'translate(' + x + ' ' + y + ')' }, parent);
    const glow = el('circle', { cx: 0, cy: -31, r: 56, fill: 'url(#glow-' + colour + ')', opacity: 0 }, g);
    el('path', { d: 'M-6 0V-20M6 0V-20', stroke: '#C9D1DA', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g);
    const dome = 'M-12 -19V-41A12 12 0 0 1 12 -41V-19Z';
    el('path', { d: dome, fill: 'url(#dome-' + colour + ')', stroke: LED_COL[colour][2], 'stroke-width': 0.8 }, g);
    el('path', { d: 'M-6.5 -20V-29H-3.5V-20Z', fill: '#5C5C66', opacity: 0.6 }, g);           // the post
    el('path', { d: 'M1.5 -20V-31H7.5L6 -27V-20Z', fill: '#5C5C66', opacity: 0.6 }, g);       // the anvil (−)
    const lit = el('path', { d: dome, fill: LED_COL[colour][1], opacity: 0 }, g);
    const core = el('circle', { cx: 0, cy: -31, r: 6, fill: '#fff', opacity: 0 }, g);
    el('rect', { x: -14, y: -21, width: 28, height: 4.5, rx: 1.5, fill: LED_COL[colour][2] }, g);
    el('path', { d: 'M-7 -23V-39A7 7 0 0 1 -3 -45', stroke: '#fff', 'stroke-width': 2.4, 'stroke-linecap': 'round', fill: 'none', opacity: 0.5 }, g);
    const dead = el('g', { opacity: 0 }, g);
    el('path', { d: dome, fill: '#2A1E22', opacity: 0.9 }, dead);
    el('path', { d: 'M-3 -51l3 7-4 5 4 6-2 6', stroke: '#0B0709', 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' }, dead);
    el('path', { d: 'M5 -46l-3 4 3 3', stroke: '#0B0709', 'stroke-width': 1.3, fill: 'none' }, dead);
    const smoke = el('g', { class: 'smoke', transform: 'translate(0 -52)' }, dead);
    for (let i = 0; i < 3; i++) el('circle', { r: 6 }, smoke);
    let popped = false;
    return {
      g,
      set(b, surge) {
        if (popped) return;
        const k = Math.min(1, b);
        glow.setAttribute('opacity', surge ? 1 : (k * 0.95).toFixed(3));
        glow.setAttribute('r', surge ? 80 : 56);
        glow.classList.toggle('flare', !!surge && !RM);
        lit.setAttribute('opacity', (surge ? 0.95 : k * 0.85).toFixed(3));
        core.setAttribute('opacity', surge ? 1 : Math.max(0, (b - 0.55) * 1.6).toFixed(3));
      },
      pop() {
        popped = true; glow.setAttribute('opacity', 0); glow.classList.remove('flare'); lit.setAttribute('opacity', 0); core.setAttribute('opacity', 0);
        dead.setAttribute('opacity', 1);
        const burst = el('circle', { cx: 0, cy: -31, r: 24, class: 'burst', stroke: LED_COL[colour][1] }, g);
        setTimeout(() => burst.remove(), 800);
      },
      fresh() { popped = false; dead.setAttribute('opacity', 0); },
      get popped() { return popped; },
    };
  }

  /** A battery lying on the bottom wire, + end on the left. */
  function drawBattery(parent, x, y, label, nine) {
    const g = el('g', { transform: 'translate(' + x + ' ' + y + ')' }, parent);
    el('rect', { x: -42, y: -8, width: 7, height: 16, rx: 2, fill: '#C9D1DA' }, g);
    el('rect', { x: -36, y: -16, width: 72, height: 32, rx: 7, fill: 'url(#gBat)', stroke: '#0D0B18', 'stroke-width': 1.5 }, g);
    if (nine) el('rect', { x: -36, y: -16, width: 22, height: 32, rx: 7, fill: 'url(#gNine)' }, g);
    el('rect', { x: -32, y: -13, width: 64, height: 5, rx: 2.5, fill: '#fff', opacity: 0.12 }, g);
    el('text', { x: nine ? 10 : 0, y: 6, 'text-anchor': 'middle', fill: '#fff', 'font-size': 15, class: 'svgtxt' }, g).textContent = label;
    el('text', { x: -50, y: -14, 'text-anchor': 'middle', fill: '#D7261E', 'font-size': 16, class: 'svgtxt' }, g).textContent = '+';
    el('text', { x: 48, y: -14, 'text-anchor': 'middle', fill: '#2F6FDB', 'font-size': 16, class: 'svgtxt' }, g).textContent = '−';
    return g;
  }

  /** A resistor centred at (x, y), turned by `rot` degrees, drawn with the colour bands of R (or the given bands). */
  function drawRes(parent, R, x, y, rot, scale, bands, noLeads) {
    const g = el('g', { transform: 'translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + (scale || 1) + ')' }, parent);
    const heat = el('g', { class: 'heat', opacity: 0 }, g);
    [-12, 0, 12].forEach(dx => el('path', { d: 'M' + dx + ' -16q-4 -5 0 -10t0 -10', transform: '' }, heat));
    if (!noLeads) el('path', { d: 'M-40 0H-24M24 0H40', stroke: '#BAC2CB', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    const body = 'M-27 -7Q-27 -11 -22 -11H-16Q-13 -11 -11 -9H11Q13 -11 16 -11H22Q27 -11 27 -7V7Q27 11 22 11H16Q13 11 11 9H-11Q-13 11 -16 11H-22Q-27 11 -27 7Z';
    el('path', { d: body, fill: 'url(#gBody)', stroke: '#8A6236', 'stroke-width': 1.1 }, g);
    const bg = el('g', {}, g);
    const tint = el('path', { d: body, fill: '#FF5A1F', opacity: 0 }, g);
    el('rect', { x: -24, y: -8.5, width: 48, height: 4, rx: 2, fill: '#fff', opacity: 0.35 }, g);
    function paint(bs) {
      bg.innerHTML = '';
      const xs = [-19, -11, -3, 13];
      bs.forEach((c, i) => el('rect', { x: xs[i], y: i === 0 || i === 3 ? -10.5 : -9, width: 4.6, height: i === 0 || i === 3 ? 21 : 18, fill: BAND[c] }, bg));
    }
    paint(bands || bandsFor(R));
    return {
      g, paint,
      heat(h) { heat.setAttribute('opacity', h > 0.08 ? Math.min(1, h).toFixed(2) : 0); tint.setAttribute('opacity', (Math.max(0, h - 0.4) * 0.35).toFixed(3)); },
    };
  }

  /* ================================================================ flowing charges */
  const flows = new Set(), seen = new WeakMap();
  const io = new IntersectionObserver(es => es.forEach(e => seen.set(e.target, e.isIntersecting)), { rootMargin: '80px' });
  let last = performance.now();
  (function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    flows.forEach(f => { if (seen.get(f.svg) !== false) f.tick(dt); });
    requestAnimationFrame(loop);
  })(last);
  /** Charges round a path: `speed` in px/s, positive is the path's direction (conventional current, out of +). */
  function Flow(svgEl, parent, d, n) {
    const p = el('path', { d, fill: 'none', stroke: 'none' }, parent);
    const L = p.getTotalLength(), S = 480, pts = [];
    for (let i = 0; i < S; i++) { const q = p.getPointAtLength(i / S * L); pts.push([q.x, q.y]); }
    const g = el('g', { class: 'still' }, parent);
    const dots = Array.from({ length: n }, () => el('circle', { r: 3.3, class: 'dot' }, g));
    const f = {
      svg: svgEl, speed: 0, off: 0,
      tick(dt) { if (!this.speed) return; this.off = (this.off + this.speed * dt) % L; if (this.off < 0) this.off += L; place(); },
      set(speed) { this.speed = RM ? Math.sign(speed) * Math.min(Math.abs(speed), 20) : speed; g.classList.toggle('still', !speed); },
      remove() { flows.delete(f); g.remove(); p.remove(); },
    };
    function place() { dots.forEach((c, i) => { const k = Math.floor((((i / n) * L + f.off) % L) / L * S) % S; c.setAttribute('cx', pts[k][0].toFixed(1)); c.setAttribute('cy', pts[k][1].toFixed(1)); }); }
    place(); flows.add(f); (svgEl._flows = svgEl._flows || []).push(f);
    if (!seen.has(svgEl)) { seen.set(svgEl, true); io.observe(svgEl); }
    return f;
  }
  function clearFlows(svgEl) { (svgEl._flows || []).forEach(f => f.remove()); svgEl._flows = []; }
  /** Charge speed for a current: 15 mA is a calm 46 px/s; a trickle barely moves. */
  const speedOf = i => i <= 0 ? 0 : !isFinite(i) || i > 0.05 ? 330 : clamp(i / 0.015, 0.05, 3.5) * 46;
  const brightOf = i => i <= 0 ? 0 : !isFinite(i) ? 1.3 : clamp(Math.sqrt(i / 0.02), 0.05, 1.25);

  /* ================================================================ the circuit: battery, LED, resistor, meter */
  const loopD = (x1, y1, x2, y2, sx) =>
    'M' + sx + ' ' + y2 + 'H' + (x1 + 18) + 'A18 18 0 0 1 ' + x1 + ' ' + (y2 - 18) + 'V' + (y1 + 18) + 'A18 18 0 0 1 ' + (x1 + 18) + ' ' + y1 +
    'H' + (x2 - 18) + 'A18 18 0 0 1 ' + x2 + ' ' + (y1 + 18) + 'V' + (y2 - 18) + 'A18 18 0 0 1 ' + (x2 - 18) + ' ' + y2 + 'Z';
  const LOOP = loopD(60, 62, 300, 204, 150);

  /** A whole loop in a 360 × 250 picture. o: V, vf, colour, R (ohms, null = none, 'slot' = empty spot), side ('right' =
      after the LED, 'left' = before), meter, on, allowPop (else a surge just flares), label, nine, onPop, onChange. */
  function makeCircuit(svgEl, o) {
    const st = Object.assign({ V: 9, vf: 2, colour: 'red', R: 470, side: 'right', meter: true, on: true, allowPop: true, dots: 22 }, o);
    clearFlows(svgEl); svgEl.innerHTML = '';
    const root = el('g', {}, svgEl);
    el('path', { d: LOOP, class: 'wire' }, root); el('path', { d: LOOP, class: 'wire-in' }, root);
    const flow = Flow(svgEl, root, LOOP, st.dots);
    const led = drawLed(root, 180, 62, st.colour);
    drawBattery(root, 180, 204, st.label || st.V + ' V', st.nine != null ? st.nine : st.V === 9);
    const resLayer = el('g', {}, root);
    let res = null, slot = null;
    function placeRes() {
      resLayer.innerHTML = ''; res = null; slot = null;
      const x = st.side === 'left' ? 60 : 300;
      if (st.R === 'slot') {
        slot = el('g', { transform: 'translate(' + x + ' 133)' }, resLayer);
        el('rect', { x: -16, y: -30, width: 32, height: 60, rx: 12, fill: '#fff', stroke: '#A77BF3', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, slot);
        el('text', { x: 0, y: 7, 'text-anchor': 'middle', fill: '#A77BF3', 'font-size': 20, class: 'svgtxt' }, slot).textContent = '?';
      } else if (st.R != null) {
        res = drawRes(resLayer, st.R, x, 133, 90);
        res.g.classList.add('appear');
      }
    }
    placeRes();
    // the flow meter inside the loop
    let meter = null;
    if (st.meter) {
      meter = el('g', { transform: 'translate(108 92)' }, root);
      el('rect', { width: 144, height: 64, rx: 12, fill: '#fff', stroke: '#EBD9C3', 'stroke-width': 1.5 }, meter);
      el('text', { x: 12, y: 20, fill: '#6E5F55', 'font-size': 10, 'letter-spacing': 1.5, class: 'svgtxt' }, meter).textContent = 'FLOW';
      meter.word = el('text', { x: 132, y: 20, 'text-anchor': 'end', fill: '#16934F', 'font-size': 11, class: 'svgtxt' }, meter);
      meter.segs = Array.from({ length: 10 }, (_, i) => el('rect', { x: 12 + i * 12.2, y: 30, width: 9.5, height: 22, rx: 2.5, fill: '#F1E6D8' }, meter));
    }
    // the told scene's extras: the split push bar and the view inside the resistor
    const extras = el('g', {}, root);
    let popped = false, surgeT = 0;
    const api = {
      flow, led,
      get I() { return I(); },
      get popped() { return popped; },
      set(p) { const moved = 'R' in p || 'side' in p; Object.assign(st, p); if (moved) placeRes(); render(); },
      fresh() { popped = false; led.fresh(); render(); },
      popNow() { if (!popped) doPop(); },
      split(on) { showSplit(on); },
      inside(on) { showInside(on); },
    };
    function I() { if (!st.on || popped || st.R === 'slot') return 0; return current(st.V, st.vf, st.R); }
    function doPop() { clearTimeout(surgeT); surgeT = 0; popped = true; led.pop(); sfx.pop(); render(); if (st.onPop) st.onPop(); }
    function render() {
      const i = I(), blow = i > 0.05;
      if (blow && st.allowPop) { if (!surgeT) surgeT = setTimeout(doPop, RM ? 60 : 650); }
      else if (surgeT) { clearTimeout(surgeT); surgeT = 0; }
      led.set(brightOf(i), blow);
      flow.set(speedOf(i));
      if (res) res.heat(isFinite(i) && st.R ? (i * i * st.R) / 0.25 : 0);
      if (meter) {
        const n = !isFinite(i) ? 10 : i <= 0 ? 0 : clamp(Math.round(i * 1000 / 5), 1, 10);
        meter.segs.forEach((s, k) => s.setAttribute('fill', k >= n ? '#F1E6D8' : k < 5 ? '#22C36B' : k < 7 ? '#F5B700' : '#E4121B'));
        const w = popped ? ['burnt out', '#D7261E'] : i <= 0 ? ['none', '#6E5F55'] : i < 0.001 ? ['a trickle', '#6E5F55'] : i <= 0.025 ? ['safe', '#16934F'] : i <= 0.05 ? ['a lot', '#B37A00'] : ['too much!', '#D7261E'];
        meter.word.textContent = w[0]; meter.word.setAttribute('fill', w[1]);
      }
      if (st.onChange) st.onChange(i, popped);
    }
    function showSplit(on) {
      extras.innerHTML = ''; if (meter) meter.setAttribute('opacity', on ? 0 : 1); if (!on) return;
      const g = el('g', { transform: 'translate(96 90)', class: 'appear' }, extras);
      el('rect', { width: 168, height: 72, rx: 12, fill: '#fff', stroke: '#EBD9C3', 'stroke-width': 1.5 }, g);
      el('text', { x: 12, y: 19, fill: '#6E5F55', 'font-size': 10, 'letter-spacing': 1.5, class: 'svgtxt' }, g).textContent = 'THE 9 V PUSH';
      const w = 144;
      el('rect', { x: 12, y: 28, width: w * 7 / 9 - 2, height: 16, rx: 4, fill: '#FFB020' }, g);
      el('rect', { x: 12 + w * 7 / 9, y: 28, width: w * 2 / 9, height: 16, rx: 4, fill: '#FF3D4F' }, g);
      el('text', { x: 12, y: 62, fill: '#B36A00', 'font-size': 11.5, class: 'svgtxt' }, g).textContent = '7 V resistor';
      el('text', { x: 156, y: 62, 'text-anchor': 'end', fill: '#D7261E', 'font-size': 11.5, class: 'svgtxt' }, g).textContent = '2 V LED';
    }
    function showInside(on) {
      extras.innerHTML = ''; if (meter) meter.setAttribute('opacity', on ? 0 : 1); if (!on) return;
      const g = el('g', { transform: 'translate(180 132)', class: 'appear' }, extras);
      el('path', { d: 'M120 0H150', stroke: '#A77BF3', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, g);
      el('rect', { x: -112, y: -52, width: 224, height: 104, rx: 16, fill: '#fff', stroke: '#A77BF3', 'stroke-width': 1.5 }, g);
      el('path', { d: 'M-104 0H-84M84 0H104', stroke: '#BAC2CB', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
      el('rect', { x: -86, y: -24, width: 172, height: 48, rx: 20, fill: '#E9D3B0', stroke: '#8A6236', 'stroke-width': 1.5 }, g);
      el('rect', { x: -78, y: -14, width: 156, height: 28, rx: 6, fill: '#F4EEE4' }, g);            // the ceramic core
      const film = el('g', {}, g);                                                             // the carbon film, cut in a spiral
      for (let k = -76; k < 76; k += 13) el('path', { d: 'M' + k + ' -14L' + (k + 8) + ' 14', stroke: '#2B2522', 'stroke-width': 7 }, film);
      const crawl = el('g', {}, g);
      for (let k = 0; k < 7; k++) {
        const c = el('g', { class: 'crawl', style: 'animation-delay:' + (-k * 0.48) + 's' }, crawl);
        el('circle', { cx: 0, cy: (k % 3 - 1) * 6, r: 3.4, fill: '#FFD84A', stroke: '#B5651D', 'stroke-width': 1, class: 'jostle', style: 'animation-delay:' + (k * 0.07) + 's' }, c);
      }
      const heat = el('g', { class: 'heat', opacity: 1, transform: 'translate(0 -26)' }, g);
      [-30, 0, 30].forEach(dx => el('path', { d: 'M' + dx + ' 0q-4 -5 0 -10t0 -10' }, heat));
      el('text', { x: 0, y: 44, 'text-anchor': 'middle', fill: '#6E5F55', 'font-size': 11, class: 'svgtxt' }, g).textContent = 'carbon film: charges squeeze through';
    }
    render();
    return api;
  }

  /* ================================================================ 1. the told scene: why an LED needs a resistor */
  function initStory() {
    const lines = [
      'Here’s a red LED on a 9 V battery, with <b>no resistor</b>. Watch the flow meter…',
      '<b>POP!</b> Nothing held the current back. That LED is burnt out for good.',
      'A new LED, and this time a <b>resistor</b> in the loop. The flow slows to a safe trickle, and it glows!',
      'The 9 V push gets shared: the resistor takes <b>7 V</b>, so the LED gets just the <b>2 V</b> it needs.',
      'Inside is a thin <b>carbon film</b>. Charges have to squeeze through, which holds them back and makes a little heat.',
    ];
    const svgEl = $('#storySvg'), say = $('#storySay'), next = $('#storyNext'), dots = $('#storyBeats');
    lines.forEach(() => dots.appendChild(document.createElement('i')));
    let beat = -1, c = null, typing = 0, started = false, finished = false;
    function type(html) {
      clearInterval(typing);
      next.disabled = true;
      const plain = html.replace(/<[^>]+>/g, '');
      if (RM) { say.innerHTML = html; next.disabled = false; return; }
      let n = 0; say.textContent = '';
      typing = setInterval(() => {
        n += 2; say.textContent = plain.slice(0, n);
        if (n >= plain.length) { clearInterval(typing); say.innerHTML = html; setTimeout(() => { next.disabled = false; }, 350); }
      }, 22);
    }
    function go(b) {
      beat = b;
      $$('i', dots).forEach((d, k) => { d.className = k === b ? 'on' : k < b ? 'past' : ''; });
      type(lines[b]);
      if (b === 0) { c = makeCircuit(svgEl, { R: null, allowPop: false }); sfx.zap(); }
      if (b === 1) { c.popNow(); }
      if (b === 2) { c = makeCircuit(svgEl, { R: 470 }); sfx.hum(); }
      if (b === 3) { c.split(true); sfx.whoosh(); }
      if (b === 4) { c.split(false); c.inside(true); sfx.whoosh(); }
      next.textContent = b === lines.length - 1 ? 'Done ✓' : 'Next';
    }
    next.addEventListener('click', () => {
      sfx.tap();
      if (finished) { finished = false; go(0); return; }
      if (beat < lines.length - 1) { go(beat + 1); return; }
      finished = true; next.textContent = 'Watch again';
      if (award('story', 10)) {
        flash($('#story')); stopDone('meet');
        coach.say('+10 XP! Now you know why every LED needs a resistor.', 'happy', 'hop');
      }
    });
    // start when it comes into view, so the first line is read, not missed
    const start = new IntersectionObserver(es => { if (es[0].isIntersecting && !started) { started = true; go(0); start.disconnect(); } }, { threshold: 0.45 });
    start.observe(svgEl);
    c = makeCircuit(svgEl, { R: null, on: false });
    say.innerHTML = lines[0];
  }

  /* ================================================================ 2. the holder-back lab */
  function initLab() {
    const VALUES = [null, 47, 100, 220, 470, 1000, 2200, 4700, 10000, 100000];
    const FIND = [['pop', 'Pop!'], ['ok', 'Bright & safe'], ['dim', 'Dim'], ['trickle', 'Barely glowing']];
    const NOTES = {
      pop: ['POP! Far too much current: that LED is burnt out for good.', 'bad'],
      hot: ['Very bright, but over 25 mA. It wouldn’t last long. Add more ohms!', 'bad'],
      ok: ['Bright and safe: between 10 and 25 mA. Just right!', 'ok'],
      dim: ['Safe, but dimmer. More ohms, less flow.', ''],
      trickle: ['Only a trickle gets through. You can barely see it glow.', ''],
      dead: ['Burnt out for good. Swap in a new LED, and give it more ohms first.', 'bad'],
    };
    const dial = $('#labDial'), chipsEl = $('#labChips'), note = $('#labNote'), fresh = $('#labNew');
    const found = [];
    FIND.forEach(() => { const s = document.createElement('span'); s.textContent = '?'; chipsEl.appendChild(s); });
    let lastKind = '', touched = false;
    const c = makeCircuit($('#labSvg'), {
      R: VALUES[+dial.value],
      onPop() { record('pop'); fresh.hidden = false; fresh.setAttribute('data-hint', ''); dial.removeAttribute('data-hint'); coach.say('Whoa! Too much current. That LED’s toast!', 'surprised', 'hop'); },
      onChange(i, popped) { show(i, popped); },
    });
    function kindOf(i, popped) { if (popped) return 'dead'; if (i > 0.05) return 'pop'; if (i > 0.025) return 'hot'; if (i >= 0.01) return 'ok'; if (i >= 0.001) return 'dim'; return 'trickle'; }
    function show(i, popped) {
      const R = VALUES[+dial.value];
      $('#labR').textContent = R == null ? 'none' : fmtR(R);
      $('#labI').textContent = popped ? '0 mA' : fmtI(i);
      $('#labMath').innerHTML = popped ? 'A burnt LED lets nothing through.' : R == null ? 'No resistor: nothing holds the flow back!' : 'I = 7 V ÷ ' + fmtR(R) + ' = <b>' + fmtI(i) + '</b>';
      const k = kindOf(i, popped);
      if (k === lastKind) return; lastKind = k;
      const n = NOTES[k]; note.textContent = n[0]; note.className = 'note ' + n[1];
      if (touched && k !== 'pop' && k !== 'hot' && k !== 'dead') record(k);
    }
    function record(k) {
      if (found.includes(k)) return;
      found.push(k);
      const s = chipsEl.children[found.length - 1];
      s.textContent = '✓ ' + FIND.find(f => f[0] === k)[1]; s.className = k === 'pop' ? 'bad' : 'got';
      if (k !== 'pop') sfx.right();
      if (found.length === FIND.length && award('lab', 20)) {
        flash($('#lab')); stopDone('play'); confetti(); sfx.fanfare();
        coach.say('All four! More ohms, less flow. You’ve got it.', 'celebrating', 'jump');
      }
    }
    dial.addEventListener('input', () => { touched = true; sfx.tick(); c.set({ R: VALUES[+dial.value] }); });
    fresh.addEventListener('click', () => { sfx.snap(); fresh.hidden = true; fresh.removeAttribute('data-hint'); dial.setAttribute('data-hint', ''); lastKind = ''; c.fresh(); });
  }

  /* ================================================================ 3. the colour decoder */
  function initDecoder() {
    const svgEl = $('#decSvg'), pal = $('#decPal');
    const bands = ['brown', 'black', 'red', 'gold'];
    let sel = 2;
    el('path', { d: 'M10 60H70M290 60H350', stroke: '#BAC2CB', 'stroke-width': 7, 'stroke-linecap': 'round' }, svgEl);
    const res = drawRes(svgEl, 1000, 180, 60, 0, 4.4, bands, true);
    const xs = [-19, -11, -3, 13];
    const hits = xs.map((x, i) => {
      const h = el('g', { class: 'band-hit', tabindex: 0, role: 'button', 'aria-label': 'Band ' + (i + 1) }, svgEl);
      el('rect', { x: 180 + x * 4.4 - 6, y: 6, width: 4.6 * 4.4 + 12, height: 108, rx: 8, fill: 'transparent' }, h);
      el('rect', { x: 180 + x * 4.4 - 4, y: 10, width: 4.6 * 4.4 + 8, height: 100, rx: 7, class: 'band-sel' }, h);
      const pick = () => { sel = i; sfx.tap(); draw(); h.removeAttribute('data-hint'); };
      h.addEventListener('click', pick); h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      return h;
    });
    hits[0].setAttribute('data-hint', '');
    const GOALS = [220, 4700, 10000];
    let goal = 0;
    const goalsEl = $('#decGoals');
    GOALS.forEach(v => { const sp = document.createElement('span'); sp.textContent = fmtR(v); goalsEl.appendChild(sp); });
    function goals(R) {
      const sp = goalsEl.children;
      if (goal < GOALS.length && Math.abs(R - GOALS[goal]) < 1e-6) {
        sp[goal].classList.add('got'); sp[goal].textContent = '✓ ' + fmtR(GOALS[goal]); goal++; sfx.right(); flash($('#decoder'));
        if (goal === GOALS.length) {
          if (award('rings', 15)) { stopDone('rings'); confetti(); sfx.fanfare(); coach.say('Three for three! You can read resistors now.', 'celebrating', 'jump'); }
        } else coach.say('Yes! Now make ' + fmtR(GOALS[goal]) + '.', 'happy', 'hop');
      }
      Array.from(sp).forEach((x, k) => x.classList.toggle('now', k === goal));
    }
    function choices() { return sel === 3 ? ['gold', 'silver', 'brown'] : sel === 2 ? DIG.slice(0, 8).concat(['gold']) : DIG; }
    function draw() {
      res.paint(bands);
      hits.forEach((h, i) => h.classList.toggle('on', i === sel));
      pal.innerHTML = '';
      choices().forEach(c => {
        const b = document.createElement('button'); b.type = 'button';
        b.style.background = c === 'gold' ? 'linear-gradient(135deg,#F5D77A,#C99A2E)' : c === 'silver' ? 'linear-gradient(135deg,#F2F4F6,#9EA6AE)' : BAND[c];
        b.textContent = sel < 2 ? DIG.indexOf(c) : sel === 2 ? MLABEL[c] : TOL[c];
        if (sel === 2) b.style.fontSize = '11px';
        if (sel === 3) b.style.fontSize = '12px';
        b.setAttribute('aria-label', c); b.className = bands[sel] === c ? 'on' : '';
        if (sel === 0 && c === 'black') b.disabled = true;           // a first band is never black
        b.onclick = () => { bands[sel] = c; sfx.pick(); if (sel < 3) sel++; draw(); };
        pal.appendChild(b);
      });
      const d1 = DIG.indexOf(bands[0]), d2 = DIG.indexOf(bands[1]), m = MULT[bands[2]];
      const R = (d1 * 10 + d2) * m;
      goals(R);
      $('#decVal').textContent = fmtR(R) + ' ' + TOL[bands[3]];
      $('#decWhy').innerHTML = '<b>' + bands[0] + '</b> ' + d1 + ' · <b>' + bands[1] + '</b> ' + d2 + ' · <b>' + bands[2] + '</b> ' + MLABEL[bands[2]] +
        ' → ' + (d1 * 10 + d2) + (bands[2] === 'gold' ? ' ÷ 10' : ' × ' + commas(MULT[bands[2]])) + ' = ' + commas(trim(R)) + ' Ω';
    }
    draw();
  }

  /* ================================================================ the finish: lesson 1 done, lesson 2 waiting */
  function initFinish() {
    const msg = $('#finishMsg');
    onStop = () => {
      $$('#finishTicks div').forEach(d => {
        const ok = done.has(d.dataset.for);
        d.classList.toggle('got', ok);
        if (ok) d.querySelector('b').textContent = '✓';
      });
      const left = 3 - ['meet', 'play', 'rings'].filter(k => done.has(k)).length;
      msg.textContent = left ? left + ' to go to light the first ring.' : '';
      if (!left) {
        $('#finishLeft').hidden = true; $('#win').hidden = false; $('#winXp').textContent = xp;
        setTimeout(() => coach.say('Lesson complete! Lesson 2 is unlocked.', 'celebrating', 'jump'), 2600);
      }
    };
  }

  /* ================================================================ the page: progress, stops, first visits */
  function initPage() {
    const prog = $('#prog');
    const onScroll = () => { const h = document.documentElement; prog.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%'; };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    // the top bar slips away while you read down and comes back as soon as you scroll up
    const bar = $('.topbar');
    let lastY = scrollY, ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = scrollY, d = y - lastY;
        if (Math.abs(d) < 6) return;                       // ignore tiny jitters
        const away = d > 0 && y > 120 && !bar.contains(document.activeElement);
        bar.classList.toggle('away', away); document.body.classList.toggle('bar-away', away);
        lastY = y;
      });
    }, { passive: true });
    const hello = {
      meet: ['Press <b>Next</b> and watch closely!', 'curious'],
      play: ['Slide the dial. Can you make it pop?', 'excited'],
      rings: ['Tap a band and give it a new colour.', 'happy'],
      finish: ['One ring lit. Four more in Resistor Rock!', 'excited'],
    };
    const greeted = {};
    const secs = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.dataset.stop;
      $$('.stops a').forEach(a => a.classList.toggle('here', a.dataset.stop === id));
      if (!greeted[id]) { greeted[id] = true; setTimeout(() => coach.say(hello[id][0], hello[id][1]), 500); }
    }), { rootMargin: '-40% 0px -55% 0px' });
    $$('section.stop').forEach(s => secs.observe(s));
    // the coach comes in once the hero has gone; with the side nav showing he lives in the app card under it
    const coachEl = $('#coach'), home = coachEl.parentNode, homeNext = coachEl.nextSibling;
    new IntersectionObserver(es => coachEl.classList.toggle('on', !es[0].isIntersecting), { threshold: 0.15 }).observe($('#hero'));
    const wide = matchMedia('(min-width:1220px)');
    const dock = () => {
      if (wide.matches) { if (coachEl.parentNode !== $('#popSlot')) $('#popSlot').appendChild(coachEl); }
      else if (coachEl.parentNode !== home) home.insertBefore(coachEl, homeNext);
    };
    dock(); wide.addEventListener('change', dock);
    // the side nav follows the reader
    const toc = $$('.toc a');
    const marks = toc.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const tocIo = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const on = toc.find(a => a.getAttribute('href') === '#' + e.target.id);
      toc.forEach(a => a.classList.toggle('on', a === on));
      if (on) { const box = $('#toc'), r = on.offsetTop - box.clientHeight / 2; box.scrollTo({ top: r, behavior: 'smooth' }); }
    }), { rootMargin: '-25% 0px -65% 0px' });
    marks.forEach(m => tocIo.observe(m));
    // sound toggle
    $('#mute').addEventListener('click', () => {
      muted = !muted; $('#mute').setAttribute('aria-pressed', String(!muted));
      $('#muteWave').toggleAttribute('hidden', muted); $('#muteX').toggleAttribute('hidden', !muted);
      if (!muted) sfx.tap();
    });
  }

  /* ================================================================ tap hints: the hand on the next thing to try */
  function initHints() {
    const hand = $('#hand');
    let idle = performance.now();
    const poke = () => { idle = performance.now(); hand.classList.remove('on'); };
    ['pointerdown', 'keydown', 'input', 'wheel', 'touchstart'].forEach(e => addEventListener(e, poke, { passive: true }));
    setInterval(() => {
      if (performance.now() - idle < 2600) { hand.classList.remove('on'); return; }
      const mid = innerHeight / 2;
      let best = null, bestD = 1e9;
      $$('.lab').forEach(lab => {
        const r = lab.getBoundingClientRect();
        if (r.bottom < 80 || r.top > innerHeight - 80) return;
        const d = Math.abs((r.top + r.bottom) / 2 - mid); if (d < bestD) { bestD = d; best = lab; }
      });
      const t = best && $$('[data-hint]', best).find(x => !x.disabled && x.getClientRects().length && !x.closest('[hidden]'));
      if (!t) { hand.classList.remove('on'); return; }
      const r = t.getBoundingClientRect();
      if (r.top < 70 || r.bottom > innerHeight - 20) { hand.classList.remove('on'); return; }
      let x = r.left + r.width / 2;
      if (t.type === 'range') x = r.left + (t.value - t.min) / (t.max - t.min) * r.width;
      hand.style.transform = 'translate(' + (x + scrollX) + 'px,' + (r.top + r.height / 2 + scrollY) + 'px)';
      hand.classList.add('on');
    }, 400);
  }

  /* ================================================================ Max, in 3D */
  function webgl() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
  function flat(host, canvas) {
    canvas.remove();
    const f = document.createElement('div'); f.className = 'fallback';
    f.innerHTML = '<svg viewBox="0 0 64 56" aria-hidden="true"><use href="#maxHead"/></svg>';
    host.appendChild(f);
  }
  function startMax() {
    const M = window.StemGridMax, heroBubble = $('#heroSay');
    const lines = ['Hi, I’m Max! Let’s stop an LED going <b>POP</b>.', 'Hey, that tickles!', 'Scroll down: the lab is waiting!', 'Ohm my! You found me again.'];
    let li = 0;
    const tapped = () => { sfx.pick(); li = (li + 1) % lines.length; heroBubble.innerHTML = lines[li]; };
    setTimeout(() => heroBubble.classList.add('on'), RM ? 0 : 1300);
    if (!M || !M.guide || !webgl()) { flat($('#heroStage'), $('#heroMax')); flat($('#coach'), $('#coachMax')); $('#heroStage').addEventListener('click', tapped); return; }
    try {
      const hero = M.guide($('#heroMax'), { theme: 'orange', still: RM, onTap: tapped });
      hero.enter('wave');
      setTimeout(() => hero.say(1800), RM ? 0 : 1300);
      coach.g = M.guide($('#coachMax'), { theme: 'orange', still: RM, onTap: () => { sfx.pick(); coach.say(['Need a hint? Look for the hand.', 'You’re doing great!', 'Psst: lesson 2 has three LEDs at once.'][Math.floor(Math.random() * 3)], 'winking'); } });
    } catch (e) {
      flat($('#heroStage'), $('#heroMax')); flat($('#coach'), $('#coachMax'));
    }
  }

  /* ================================================================ start */
  sharedDefs();
  initPage();
  initStory();
  initLab();
  initDecoder();
  initFinish();
  initHints();
  window.Lesson = { startMax };
})();
