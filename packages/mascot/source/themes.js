// The mascot's colours. BACKDROPS: emotion -> [rays, glow, speed] (speed comes from the blue set).
import { BACKDROPS } from './emotions.js';

const orangeRays = {
  happy: ['#d96c00', '#ffd65c'], excited: ['#e0312b', '#ffb13d'], laughing: ['#c9940a', '#ffe98a'],
  winking: ['#c93a4a', '#ffb487'], cool: ['#70412a', '#ffb35c'], thinking: ['#8f3d4f', '#ffb48f'],
  curious: ['#b8641a', '#ffd48a'], surprised: ['#d1263b', '#ffc27a'], angry: ['#a80f12', '#ff6a3c'],
  sad: ['#75564a', '#dcae8c'], sleepy: ['#57264a', '#e08a6a'], love: ['#bf2350', '#ffa3a0'],
  celebrating: ['#c22a78', '#ffc46b'], working: ['#6b3a12', '#ffb03a'], charging: ['#55851f', '#e2ff8a'],
};
export const THEMES = {
  blue: {
    brand: '#00b6d6', skin: '#00b6d6', sheen: 1, coat: 0.22, film: true, sole: '#0a86b4', dark: '#141c2e', glow: '#0b3550', glowE: '#3fe3ff', shine: '#bff4ff', shineE: '#8fe9ff', frame: '#232c44', frame2: '#4a5878',
    screen: '#05222e', screenE: '#19b9e6', slate: '#5a6886', gold: '#ffab00', goldE: '#ff9500', hatA: '#1177c9', hatB: '#59c8ff',
    ink: '#8df5ff', mouth: '#8df5ff', halo: '#12d6ff', bounce: '#1d8fc4', rim: '#9feaff',
    shade: ['#04062e', '#040526'], rays: BACKDROPS,
  },
  orange: {
    brand: '#FF8303', skin: '#e87300', /* the lights brighten it up to brand */ sheen: 0.2, coat: 0.1, film: false, sole: '#a84a00', dark: '#26242a', glow: '#4a2006', glowE: '#ffa02e', shine: '#ffe9b0', shineE: '#ffc04d', frame: '#3a2f2a', frame2: '#6b5648',
    screen: '#2e1505', screenE: '#f08a19', slate: '#5c5a62', gold: '#ffb515', goldE: '#ff9500', hatA: '#e8391c', hatB: '#ff9a3c',
    ink: '#ffe68f', mouth: '#ffb84a', halo: '#ff9412', bounce: '#FF8303', rim: '#ffd9a0',
    shade: ['#380306', '#2a0206'], rays: Object.fromEntries(Object.entries(BACKDROPS).map(([id, b]) => [id, [...orangeRays[id], b[2]]])),
  },
};
