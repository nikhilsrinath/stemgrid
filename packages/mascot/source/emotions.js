/* The 15 emotions. Each has a face, the effects and props it shows, and pose(t): every loop is
   exactly LOOP seconds, so it repeats cleanly (and bakes to a looping clip in the .glb).

   A pose only lists what differs from rest():
     y x      whole-body position        rx ry rz  whole-body rotation      sq  squash (-) / stretch (+)
     t        torso rotation [x,y,z]     tp  torso offset [x,y,z]
     h        head rotation              hp  head offset
     lh rh    hand target [x,y,z] in space lhs / rhs: 't' torso, 'h' head (from its centre), 'r' ground
     le re    which way the elbow points
     lf rf    foot position, lfr rfr foot rotation, lk rk which way the knee points
     point    0..1, right index finger out
   "l" is at -x (the viewer's left). */
export const LOOP = 4;
const TAU = Math.PI * 2;

export const rest = () => ({
  y: 0, x: 0, rx: 0, ry: 0, rz: 0, sq: 0,
  t: [0, 0, 0], tp: [0, 0, 0], h: [0, 0, 0], hp: [0, 0, 0],
  lh: [-0.56, 0.06, 0.1], rh: [0.56, 0.06, 0.1], lhs: 't', rhs: 't',
  le: [-1, 0, -0.5], re: [1, 0, -0.5],
  lf: [-0.23, 0.12, 0.07], rf: [0.23, 0.12, 0.07], lfr: [0, -0.2, 0], rfr: [0, 0.2, 0],
  lk: [-0.2, 0.3, 1], rk: [0.2, 0.3, 1],
  point: 0,
});

const mk = fn => time => {
  const t = ((time % LOOP) + LOOP) % LOOP;
  const S = (n, ph = 0) => Math.sin(TAU * (n * t / LOOP + ph));       // n whole cycles per loop
  const hop = n => { const p = (n * t / LOOP) % 1; return 4 * p * (1 - p); };
  const ease = (a, b) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
  return Object.assign(rest(), fn({ t, S, hop, ease }));
};

export const EMOTIONS = [
  { id: 'happy', name: 'Happy', face: { eyes: 'arc', mouth: 'open' }, fx: ['sparkL'],
    pose: mk(({ S }) => ({
      sq: 0.025 * S(4), h: [0.02 * S(4), 0, 0.09 * S(2)], t: [0, 0, 0.04 * S(2)], hp: [0, 0.015 * S(4, -0.1), 0],
      lh: [-0.58 - 0.04 * S(2), 0.09 + 0.05 * S(4), 0.1], rh: [0.58 - 0.04 * S(2), 0.09 + 0.05 * S(4), 0.1],
    })) },
  { id: 'excited', name: 'Excited', face: { eyes: 'chev', mouth: 'laugh' }, fx: ['sparkR', 'waves'],
    pose: mk(({ S, hop }) => {
      const j = hop(5), air = Math.min(1, j * 1.6);
      return {
        y: 0.5 * j, sq: 0.1 * j - 0.1 * Math.max(0, 1 - j * 4), rz: 0.06 * S(2.5 * 2 / 5 * 1),
        h: [-0.06, 0, -0.1 + 0.06 * S(5)], t: [-0.05, 0, 0.03 * S(5)],
        lh: [-0.76, 0.66 + 0.1 * S(10), 0.46], rh: [0.76, 0.66 + 0.1 * S(10, 0.5), 0.46], le: [-1, -1.2, 0], re: [1, -1.2, 0],
        lf: [-0.25, 0.12 - 0.05 * air, 0.1 + 0.16 * air], rf: [0.28, 0.12 + 0.05 * air, 0.05 - 0.1 * air],
        lfr: [-0.75 * air, -0.2, 0], rfr: [0.5 * air, 0.25, 0],
      };
    }) },
  { id: 'laughing', name: 'Laughing', face: { eyes: 'chev', mouth: 'laugh' }, fx: ['sparkL', 'sparkR'],
    pose: mk(({ S }) => ({
      tp: [0, -0.15 + 0.02 * S(12), -0.05], t: [-0.16 + 0.05 * S(12), 0, 0.05 * S(2)], rz: 0.05 * S(2), sq: 0.02 * S(12, 0.25),
      h: [-0.16 + 0.07 * S(12, 0.1), 0, 0.22 + 0.06 * S(2)], hp: [0, 0.02 * S(12), 0],
      lh: [-0.5, -0.02, 0.28], rh: [0.1, 0.22 + 0.03 * S(12), 0.5], re: [1, -0.2, 0.2],
      lf: [-0.3, 0.2, 0.52], rf: [0.32, 0.2 + 0.04 * Math.max(0, S(6)), 0.52], lfr: [-1.25, -0.25, 0], rfr: [-1.25, 0.25, 0],
    })) },
  { id: 'winking', name: 'Winking', face: { eyes: 'wink', mouth: 'smile' }, fx: ['sparkPoint'],
    pose: mk(({ S }) => ({
      sq: 0.015 * S(4), t: [0, 0.1, -0.04], h: [0.02, 0.08, -0.1 + 0.05 * S(2)],
      rh: [0.8, 0.42 + 0.03 * S(4), 0.45], re: [0.6, -1, 0], point: 1,
      lh: [-0.56, 0.08, 0.08],
    })) },
  { id: 'cool', name: 'Cool', face: { eyes: 'none', mouth: 'smile' }, props: ['glasses'], fx: ['star'],
    pose: mk(({ S }) => ({
      sq: 0.012 * S(2), t: [-0.06, 0, 0.02 * S(2)], h: [-0.04 + 0.05 * S(4), 0.1 * S(1), 0.06],
      lh: [0.2, 0.3, 0.46], rh: [-0.22, 0.36, 0.56], le: [-1, -1.1, 0.6], re: [1, -1.1, 0.7],
      lf: [-0.28, 0.12, 0.09], rf: [0.28, 0.12, 0.09 ], rfr: [-0.12 - 0.12 * S(4), 0.3, 0],
    })) },
  { id: 'thinking', name: 'Thinking', face: { eyes: 'round', mouth: 'hmm', look: [26, -34] }, fx: ['question'],
    pose: mk(({ S }) => ({
      sq: 0.012 * S(2), t: [0.03, 0, 0.03], h: [0, 0.1 + 0.06 * S(1), 0.16 + 0.04 * S(1, 0.2)],
      rh: [0.12 + 0.02 * S(4), -0.62, 0.6], rhs: 'h', re: [0.9, -0.9, 0.2],
      lh: [0.12, 0.22, 0.5], le: [-1, -0.4, 0.3],
      rfr: [-0.15 - 0.15 * S(4), 0.25, 0],
    })) },
  { id: 'curious', name: 'Curious', face: { eyes: 'round', mouth: 'o', look: [10, -8] }, fx: ['sparkR'],
    pose: mk(({ S }) => ({
      tp: [0, -0.04, -0.28], t: [0.62, 0, 0.03 * S(2)], h: [-0.02 + 0.03 * S(2), 0.14 * S(1), 0.17 * S(1, 0.12)], hp: [0, -0.02 + 0.015 * S(4), 0.02],
      lh: [-0.24, 0.15, 0.55], rh: [0.24, 0.15, 0.55], lhs: 'r', rhs: 'r', le: [-1, 0, 0], re: [1, 0, 0],
      lf: [-0.4, 0.12, -0.15], rf: [0.4, 0.12, -0.15], lfr: [0, -0.5, 0], rfr: [0, 0.5, 0],
    })) },
  { id: 'surprised', name: 'Surprised', face: { eyes: 'big', mouth: 'gasp' }, fx: ['exclaim'],
    pose: mk(({ S, hop }) => {
      const j = hop(2) ** 3;
      return {
        y: 0.1 * j, sq: 0.04 * j, t: [-0.08, 0, 0], h: [-0.05, 0, 0.02 * S(16)], hp: [0, 0.03, 0],
        lh: [-0.47, -0.52 + 0.01 * S(16), 0.72], rh: [0.47, -0.52 + 0.01 * S(16), 0.72], lhs: 'h', rhs: 'h', le: [-1, -0.7, 0.3], re: [1, -0.7, 0.3],
      };
    }) },
  { id: 'angry', name: 'Angry', face: { eyes: 'angry', mouth: 'frown' }, fx: ['cloud'],
    pose: mk(({ S }) => {
      const stomp = Math.max(0, S(4)) ** 2;
      return {
        sq: -0.02 + 0.01 * S(16), x: 0.008 * S(24), t: [0.1, 0, 0.02 * S(24)], h: [0.12, 0.02 * S(24), -0.05 * S(2)], hp: [0, -0.04, 0.02],
        lh: [-0.62, 0.0 + 0.04 * S(4), 0.16], rh: [0.62, 0.0 - 0.04 * S(4), 0.16], le: [-1, 0.5, -0.5], re: [1, 0.5, -0.5],
        lf: [-0.28, 0.12, 0.09], rf: [0.28, 0.12 + 0.16 * stomp, 0.1], rfr: [-0.3 * stomp, 0.2, 0],
      };
    }) },
  { id: 'sad', name: 'Sad', face: { eyes: 'closed', mouth: 'frown' }, fx: ['tear'],
    pose: mk(({ S }) => ({
      tp: [0, -0.16, -0.12], t: [0.16, 0, 0], sq: 0.012 * S(2), h: [0.2 + 0.03 * S(2), 0.04 * S(1), 0.02], hp: [0, -0.03, 0.02],
      lh: [-0.12, 0.36, 0.56], rh: [0.13, 0.33, 0.6], lhs: 'r', rhs: 'r', le: [-1, 0.2, 0.2], re: [1, 0.2, 0.2],
      lf: [-0.17, 0.12, 0.42], rf: [0.17, 0.12, 0.42], lfr: [0, -0.1, 0], rfr: [0, 0.1, 0], lk: [0, 1, 0.8], rk: [0, 1, 0.8],
    })) },
  { id: 'sleepy', name: 'Sleepy', face: { eyes: 'closed', mouth: 'sleep' }, fx: ['zzz'],
    pose: mk(({ S }) => ({
      x: -0.02, tp: [0.62, 0.07 + 0.012 * S(1), -0.1], t: [0.25, 0, 1.28], sq: 0.018 * S(1),
      h: [0.02, 0, 0.14 + 0.02 * S(1)], hp: [-0.46, -0.33 + 0.02 * S(1, -0.1), 0.15],
      lh: [-0.12, 0.14, 0.86], rh: [0.8, 0.3, 0.36], lhs: 'r', rhs: 'r', le: [1, 0.2, 0.6], re: [0, 0.6, 1],
      lf: [1.06, 0.16, 0.22], rf: [1.1, 0.16, -0.16], lfr: [0.5, 1.3, 0], rfr: [0.5, 1.5, 0], lk: [0, 0, 1], rk: [0, 1, 0],
    })) },
  { id: 'love', name: 'In Love', face: { eyes: 'heart', mouth: 'smile' }, fx: ['hearts'],
    pose: mk(({ S }) => ({
      sq: 0.02 * S(4), rz: 0.04 * S(2), t: [0, 0, 0.05 * S(2)], h: [0.03, 0.05 * S(1), 0.12 * S(2, 0.05)],
      lh: [-0.38, -0.56, 0.72], rh: [0.38, -0.56, 0.72], lhs: 'h', rhs: 'h', le: [-1, -0.8, 0.2], re: [1, -0.8, 0.2],
      rf: [0.22, 0.12 + 0.05 * Math.max(0, S(2)), 0.05],
    })) },
  { id: 'celebrating', name: 'Celebrating', face: { eyes: 'arc', mouth: 'open' }, props: ['hat'], fx: ['confetti'],
    pose: mk(({ S, hop }) => {
      const j = hop(4), side = S(2), l = Math.max(0, side), r = Math.max(0, -side);
      return {
        y: 0.26 * j, sq: 0.06 * j - 0.07 * Math.max(0, 1 - j * 4), rz: 0.1 * side, ry: 0.25 * S(1),
        t: [-0.03, 0, 0.06 * side], h: [-0.03, 0, -0.13 * side],
        lh: [-0.76, 0.56 + 0.16 * S(4), 0.44], rh: [0.76, 0.56 + 0.16 * S(4, 0.5), 0.44], le: [-1, -1.2, 0], re: [1, -1.2, 0],
        lf: [-0.25, 0.12 + 0.1 * l, 0.07 + 0.26 * l], rf: [0.25, 0.12 + 0.1 * r, 0.07 + 0.26 * r], lfr: [-0.8 * l, -0.2, 0], rfr: [-0.8 * r, 0.2, 0],
      };
    }) },
  { id: 'working', name: 'Coding', face: { eyes: 'focus', mouth: 'flat', look: [0, 26] }, props: ['laptop'], fx: [],
    pose: mk(({ S }) => ({
      ry: -0.5, tp: [0, -0.15, -0.16], t: [0.14, 0, 0], sq: 0.008 * S(2), h: [0.08 + 0.02 * S(8), 0.18 + 0.09 * S(1), 0.03 * S(2)],
      lh: [-0.22, 0.2 + 0.035 * S(16), 0.66], rh: [0.22, 0.2 + 0.035 * S(16, 0.5), 0.66], lhs: 'r', rhs: 'r', le: [-1, 0.2, 0], re: [1, 0.2, 0],
      lf: [-0.42, 0.14, 0.3], rf: [0.42, 0.14, 0.3], lfr: [-0.3, -0.6, 0], rfr: [-0.3, 0.6, 0],
    })) },
  { id: 'charging', name: 'Charging', face: { eyes: 'battery', mouth: 'none' }, props: ['cable'], fx: ['sparkR'],
    pose: mk(({ S }) => ({
      sq: 0.022 * S(2), h: [0.02 * S(2), 0.04 * S(1), 0.03 * S(2, 0.1)], hp: [0, 0.015 * S(2), 0],
      lh: [-0.56, 0.07 + 0.02 * S(2), 0.08], rh: [0.56, 0.07 + 0.02 * S(2), 0.08],
    })) },
];

/* Moves for the landing page only: not in the playground's list, and not exported. */
export const MOVES = [
  { id: 'wave', face: { eyes: 'round', mouth: 'smile' }, fx: ['sparkL'],
    pose: mk(({ S, hop }) => ({
      y: 0.05 * hop(4), sq: 0.03 * S(4), rz: 0.04, t: [0, 0, 0.1 + 0.03 * S(2)], h: [0, -0.04, 0.1 + 0.04 * S(2)],
      rh: [0.84 + 0.2 * S(6), 0.8 - 0.1 * S(6), 0.42], re: [1, -1.2, 0], lh: [-0.6, 0.1 + 0.03 * S(4), 0.12],
    })) },
  { id: 'juggle', face: { eyes: 'none', mouth: 'smile' }, props: ['glasses'], fx: [],
    pose: mk(({ S }) => ({
      sq: 0.025 * S(8), t: [-0.03, 0, 0.04 * S(4)], h: [-0.05 + 0.03 * S(8), 0.07 * S(2), 0.08 * S(4)],
      lh: [-0.66, 0.2 + 0.1 * S(8), 0.44], rh: [0.66, 0.2 + 0.1 * S(8, 0.5), 0.44], le: [-1, -0.6, -0.3], re: [1, -0.6, -0.3],
      lf: [-0.28, 0.12, 0.09], rf: [0.28, 0.12, 0.09], rfr: [-0.12 - 0.12 * S(8), 0.3, 0],
    })) },
  { id: 'leap', face: { eyes: 'arc', mouth: 'laugh' }, fx: [],
    pose: mk(({ S }) => ({
      sq: 0.05, h: [-0.06, 0, 0.04 * S(4)], lh: [-0.8, 0.62, 0.4], rh: [0.8, 0.62, 0.4], le: [-1, -1.2, 0], re: [1, -1.2, 0],
      lf: [-0.28, 0.2, 0.28], rf: [0.28, 0.14, -0.12], lfr: [-0.6, -0.2, 0], rfr: [0.6, 0.2, 0],
    })) },
  { id: 'toss', face: { eyes: 'round', mouth: 'open' }, fx: [],
    pose: t => {                                       // wind up, then throw (not a loop)
      const k = Math.min(1, t / 0.22), f = Math.min(1, Math.max(0, (t - 0.2) / 0.22)), e = f * f * (3 - 2 * f);
      return Object.assign(rest(), {
        y: 0.1 * Math.sin(Math.PI * f), sq: -0.06 * k * (1 - f) + 0.05 * f, ry: 0.2, t: [-0.08 * k + 0.2 * e, 0.25 * e - 0.1 * k, 0.04], h: [0.02, 0.1, 0.04],
        rh: [0.7 - 0.05 * k + 0.15 * e, 0.75 * k - 0.3 * e, 0.3 + 0.35 * e], re: [1, -1, 0], lh: [-0.62, 0.1 + 0.2 * e, 0.1],
      });
    } },
  { id: 'present', face: { eyes: 'round', mouth: 'smile' }, fx: ['sparkR'],
    pose: mk(({ S }) => ({
      ry: 0.28, sq: 0.02 * S(4), t: [0, 0.15, -0.06], h: [-0.04, 0.12, -0.05 + 0.04 * S(2)],
      rh: [0.84 + 0.04 * S(4), 0.46 + 0.1 * S(4), 0.4], re: [0.8, -1, 0], point: 1, lh: [-0.6, 0.14 + 0.04 * S(4), 0.14],
    })) },
];

const surf = mk(({ S }) => ({
  tp: [0, -0.12 + 0.02 * S(4), 0], ry: 0.3, t: [0.04, 0.1, -0.08 + 0.05 * S(2)], sq: 0.015 * S(4), h: [0, 0.1, 0.06 - 0.05 * S(2)],
  lh: [-0.84, 0.36 + 0.14 * S(2), 0.12], rh: [0.84, 0.36 - 0.14 * S(2), 0.3], le: [-1, -0.6, 0], re: [1, -0.6, 0],
  lf: [-0.42, 0.12, 0], rf: [0.42, 0.12, 0.06], lfr: [0, -0.5, 0], rfr: [0, 0.5, 0], lk: [-0.7, 0.3, 0.8], rk: [0.7, 0.3, 0.8],
}));
MOVES.push({ id: 'surf', face: { eyes: 'round', mouth: 'open' }, fx: [], pose: surf }, { id: 'surfcool', face: { eyes: 'none', mouth: 'smile' }, props: ['glasses'], fx: [], pose: surf });
MOVES.push({ ...EMOTIONS.find(e => e.id === 'celebrating'), id: 'win', props: [], fx: ['sparkL', 'sparkR'] });   // there's a crown instead of the hat

/* The page behind each emotion: ray colour, glow colour, how fast the rays turn (1 = once in 70 s).
   Keep them away from cyan (the mascot) and yellow (the sparks), and dark enough for white text. */
export const BACKDROPS = {
  happy: ['#1e7ccb', '#5ae1ff', 1],
  excited: ['#7b3fe4', '#d9a6ff', 5],
  laughing: ['#0d8a7b', '#8dffd8', 3],
  winking: ['#9a3bb5', '#ffb0f2', 1.5],
  cool: ['#34507a', '#7fd4ff', 0.7],
  thinking: ['#6a43b5', '#b9a5ff', 0.6],
  curious: ['#4c5fd6', '#a9c4ff', 1.2],
  surprised: ['#c4412f', '#ffc2a0', 6],
  angry: ['#b3161f', '#ff7a5c', 4],
  sad: ['#3f6180', '#9cc3dd', 0.25],
  sleepy: ['#2a3590', '#8c93ff', 0.2],
  love: ['#b0305f', '#ffa6cd', 1.2],
  celebrating: ['#ad2fb3', '#ffc4f4', 5],
  working: ['#14634f', '#5dffc0', 0.8],
  charging: ['#2a8a35', '#b6ff8a', 2],
};
