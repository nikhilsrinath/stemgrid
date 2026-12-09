"""The launch film's sound effects, made from shaped noise and pitch sweeps, timed to what happens on screen.
   python3 launch/sfx.py   (from packages/mascot)  ->  launch/assets/sfx.wav  (48 kHz stereo, 30 s)
Seeded, so it comes out the same every run. Every effect has its cause in source/launch.js; the times below are the
film's own (T1 4.4 ... T6 26.0). Each sound starts its first strong transient a frame after its picture."""
import math, random, struct, wave, os

SR, DUR = 48000, 30.0
N = int(SR * DUR)
L = [0.0] * N
R = [0.0] * N
rnd = random.Random(20261210)
FRAME = 1 / 30


def put(buf, t, gain=1.0, pan=0.0):
    """Mix a mono buffer in at time t (s), panned -1 (left) .. 1 (right)."""
    i0 = int(t * SR)
    gl, gr = gain * math.cos((pan + 1) * math.pi / 4), gain * math.sin((pan + 1) * math.pi / 4)
    for j, v in enumerate(buf):
        i = i0 + j
        if 0 <= i < N:
            L[i] += v * gl
            R[i] += v * gr


def put_moving(buf, t, gain, pan0, pan1):
    i0, n = int(t * SR), len(buf)
    for j, v in enumerate(buf):
        i = i0 + j
        if 0 <= i < N:
            p = pan0 + (pan1 - pan0) * j / n
            L[i] += v * gain * math.cos((p + 1) * math.pi / 4)
            R[i] += v * gain * math.sin((p + 1) * math.pi / 4)


def noise(n):
    return [rnd.uniform(-1, 1) for _ in range(n)]


def svf(x, fc, q=0.7, mode='bp'):
    """State-variable filter; fc is a number or a function of the sample index."""
    lo = bp = 0.0
    out = []
    damp = 1 / q
    for i, v in enumerate(x):
        f = fc(i) if callable(fc) else fc
        g = 2 * math.sin(math.pi * min(f, SR / 6) / SR)
        hp = v - lo - damp * bp
        bp += g * hp
        lo += g * bp
        out.append(bp if mode == 'bp' else lo if mode == 'lp' else hp)
    return out


def norm(x, peak=1.0):
    m = max(1e-9, max(abs(v) for v in x))
    return [v * peak / m for v in x]


# ---------- the sounds ----------

def whoosh(dur=1.0, lo=250, hi=3200, peak_at=0.55):
    """Air rushing past: band-passed noise whose centre sweeps up and back, swelling to peak_at of its length."""
    n = int(dur * SR)
    def fc(i):
        k = i / n
        a = k / peak_at if k < peak_at else 1 - (k - peak_at) / (1 - peak_at)
        return lo + (hi - lo) * max(0, a) ** 1.6
    x = svf(noise(n), fc, q=1.1)
    env = [((i / n) / peak_at) ** 2.2 if i / n < peak_at else (1 - (i / n - peak_at) / (1 - peak_at)) ** 1.8 for i in range(n)]
    return norm([a * b for a, b in zip(x, env)])


def pop(f=520, dur=0.11, bright=1.0):
    """A bubble pop: a quick downward pitch flick with a tiny click on top."""
    n = int(dur * SR)
    out, ph = [], 0.0
    for i in range(n):
        t = i / SR
        fr = f * (1 + 1.6 * math.exp(-t * 90))
        ph += 2 * math.pi * fr / SR
        out.append(math.sin(ph) * math.exp(-t * 38))
    click = svf(noise(int(0.006 * SR)), 4500, q=0.8, mode='hp')
    for i, v in enumerate(click):
        out[i] += v * 0.35 * bright * (1 - i / len(click))
    return norm(out)


def thud(f=95, dur=0.35, body=1.0):
    """A soft landing: a low knock with a breath of dust."""
    n = int(dur * SR)
    out, ph = [], 0.0
    for i in range(n):
        t = i / SR
        fr = f * (1 + 0.8 * math.exp(-t * 40))
        ph += 2 * math.pi * fr / SR
        out.append(math.sin(ph) * math.exp(-t * 14) + 0.45 * body * math.sin(ph * 2.3) * math.exp(-t * 30))
    dust = svf(noise(n), 900, q=0.6, mode='lp')
    for i in range(n):
        out[i] += dust[i] * 0.5 * math.exp(-i / SR * 22)
    return norm(out)


def tick(f=2600, dur=0.03):
    x = svf(noise(int(dur * SR)), f, q=3)
    return norm([v * math.exp(-i / SR * 160) for i, v in enumerate(x)])


def riser(dur=1.5):
    """Building up into a hit: noise rising in pitch and loudness, with a gathering flutter."""
    n = int(dur * SR)
    x = svf(noise(n), lambda i: 300 + 5200 * (i / n) ** 2.2, q=2.2)
    return norm([v * (i / n) ** 2.4 * (1 + 0.25 * math.sin(2 * math.pi * (6 + 20 * i / n) * i / SR)) for i, v in enumerate(x)])


def impact(dur=1.1):
    """The burst: a deep knock, a crack of noise that falls away, and a ring of air."""
    n = int(dur * SR)
    out = [0.0] * n
    k = thud(70, dur, body=1.3)
    crack = svf(noise(n), lambda i: 6000 * math.exp(-i / SR * 6) + 300, q=0.7, mode='lp')
    for i in range(n):
        t = i / SR
        out[i] = k[i] * 1.0 + crack[i] * 0.9 * math.exp(-t * 7)
    return norm(out)


def shimmer(dur=0.9, n_grains=26, lo=2400, hi=6200, seed=1):
    """Sparkles: a scatter of tiny bright glints fading out."""
    r = random.Random(seed)
    n = int(dur * SR)
    out = [0.0] * n
    for g in range(n_grains):
        t0 = (g / n_grains) ** 1.4 * dur * 0.8
        f = r.uniform(lo, hi)
        a = (1 - t0 / dur) * r.uniform(0.4, 1)
        i0 = int(t0 * SR)
        for j in range(int(0.09 * SR)):
            if i0 + j < n:
                out[i0 + j] += a * math.sin(2 * math.pi * f * j / SR) * math.exp(-j / SR * 45) * min(1, j / 40)
    return norm(out)


def coin(f=1850, dur=0.32):
    """A coin: metal partials that don't line up, ringing briefly."""
    n = int(dur * SR)
    parts = [(1, 1, 18), (2.76, 0.55, 26), (5.4, 0.3, 40), (8.9, 0.15, 60)]
    out = []
    for i in range(n):
        t = i / SR
        out.append(sum(a * math.sin(2 * math.pi * f * m * t) * math.exp(-t * d) for m, a, d in parts) * min(1, i / 30))
    return norm(out)


def rumble(dur, f=140):
    """The hover-board's jets: a low, fluttering roar."""
    n = int(dur * SR)
    x = svf(noise(n), lambda i: f + 90 * math.sin(i / SR * 9), q=0.9)
    hiss = svf(noise(n), 2200, q=0.7)
    fade = int(0.35 * SR)
    return norm([(v + 0.18 * h) * min(1, i / fade, (n - i) / fade) * (1 + 0.2 * math.sin(i / SR * 23)) for i, (v, h) in enumerate(zip(x, hiss))])


def rattle(dur=0.34, rate=24):
    """The box shaking with Max inside: quick wooden knocks."""
    n = int(dur * SR)
    out = [0.0] * n
    k = 0
    while k / rate < dur:
        tk = svf(noise(int(0.025 * SR)), 700 + 300 * (k % 3), q=4)
        i0 = int(k / rate * SR)
        a = math.sin(math.pi * k / (rate * dur))
        for j, v in enumerate(tk):
            if i0 + j < n:
                out[i0 + j] += v * a * math.exp(-j / SR * 120)
        k += 1
    return norm(out)


# ---------- the cue sheet (times from source/launch.js) ----------
F = FRAME
T1, T2, T3, T4, T5, T6 = 4.4, 8.8, 13.0, 17.4, 21.8, 26.0

# 0.1  the round logo pops in
put(pop(330, 0.16), 0.16 + F, 0.75)
# 0.55..1.04  "StemGrid" drops in letter by letter: a little knock as each lands, rising in pitch
for i in range(8):
    put(pop(560 + i * 55, 0.07, 0.6), 0.55 + i * 0.07 + 0.2 + F, 0.32, -0.5 + i / 7)
# the logo swells and shakes; it bursts at 2.22, and Max flies out
put(riser(1.45), 2.22 - 1.45, 0.5)
put(impact(1.1), 2.22 + F, 0.95)
put(shimmer(1.0, 30, seed=2), 2.25, 0.32, 0.2)
put(whoosh(0.7, 400, 2600, 0.4), 2.3, 0.4, 0.3)
# he lands; "Hi, I'm Max!"
put(thud(100, 0.35), 3.1 + F, 0.7)
# every world opens with a rush of air (three takes, rotated), panned with the move
takes = [whoosh(1.5, 220, 2800, 0.5), whoosh(1.4, 300, 3600, 0.45), whoosh(1.6, 180, 2400, 0.55)]
for j, (t0, p0, p1) in enumerate([(T1, -0.6, 0.6), (T2, 0.6, -0.5), (T3, -0.5, 0.7), (T4, 0.7, -0.4), (T5, -0.4, 0.5), (T6, 0.5, -0.3)]):
    put_moving(takes[j % 3], t0 - 0.25, 0.55, p0, p1)
# the phone swooping up at 4.55, and spinning at each world change
put_moving(whoosh(0.8, 500, 4200, 0.6), 4.6, 0.3, 0.6, 0.3)
# the hops: each landing
for t0, p in [(5.25, 0.5), (9.75, -0.6), (18.2, 0.5), (26.8, 0.0)]:
    put(thud(110, 0.32), t0 + F, 0.6, p)
# the speech bubbles popping up
for j, (t0, p) in enumerate([(3.35, 0.4), (5.6, 0.6), (10.0, -0.5), (13.9, 0.6), (18.5, 0.6)]):
    put(pop(700 + 90 * (j % 3), 0.1), t0 + 0.06 + F, 0.42, p)
# +1 XP lands
put(pop(880, 0.12), 10.05 + 0.12 + F, 0.5, 0.2)
put(shimmer(0.6, 14, 3000, 6800, seed=5), 10.2, 0.22, 0.2)
# the hover-board's jets while he flies
put(rumble(T4 + 0.6 - 13.1), 13.1, 0.24, 0.4)
# the phone dives into the laptop; its screen lights up
put_moving(whoosh(0.7, 600, 3800, 0.7), 17.45, 0.35, 0.4, 0.0)
put(shimmer(0.7, 18, 2600, 5600, seed=7), 18.05, 0.26, 0.2)
# the reward panels rise in, one, two, three
for i in range(3):
    put(thud(150 + 25 * i, 0.22, 0.6), T5 + 0.75 + i * 0.12 + F, 0.32, -0.7 + 0.7 * i)
# Max dives into the box; the lid slams; the box rattles; it blows open: coins and a party hat
put(thud(85, 0.4, 1.4), 22.72 + F, 0.7)
put(rattle(0.33), 22.72, 0.4)
put(riser(0.55), 23.05 - 0.55, 0.3)
put(impact(0.9), 23.05 + F, 0.75)
put(pop(420, 0.14), 23.08, 0.4)
for i in range(11):
    put(coin(1700 + rnd.uniform(-250, 450)), 23.1 + i * 0.07 + rnd.uniform(0, 0.03), 0.16, rnd.uniform(-0.7, 0.7))
put(shimmer(0.9, 24, seed=9), 23.15, 0.25)
# the finale: he lands in the middle; the tagline arrives; a last sparkle as it settles
put(shimmer(1.2, 30, seed=11), 26.85, 0.3)
put(shimmer(1.4, 22, 2200, 5200, seed=13), 28.4, 0.2)

# ---------- master: a gentle limiter, a fade at the very end, peaks under -1 dBFS ----------
peak = max(max(abs(v) for v in L), max(abs(v) for v in R))
g = 10 ** (-2.6 / 20) / peak
fade0 = int(29.4 * SR)
out = bytearray()
for i in range(N):
    f = 1.0 if i < fade0 else max(0.0, 1 - (i - fade0) / (N - fade0))
    for v in (L[i], R[i]):
        s = math.tanh(v * g * 1.15) / math.tanh(1.15) * f
        out += struct.pack('<h', int(max(-1, min(1, s)) * 32767))
path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets', 'sfx.wav')
with wave.open(path, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(bytes(out))
print(path)
