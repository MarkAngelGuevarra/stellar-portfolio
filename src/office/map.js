import { T, rack, desk, chair, bench, booth, core, plant, sofa, counter, arcade, mat, table, lamp, cooler, printer, cabinet, board, sheet } from './art.js';

export const W = 46, H = 28;
export const HUB = [368, 204];

// Floor cables, from each place to the core switch.
export const cables = {
  projects: [[112, 88], [112, 206], [350, 206]],
  certificates: [[366, 50], [366, 186]],
  labs: [[616, 122], [616, 194], [386, 194]],
  experience: [[206, 258], [236, 258], [236, 222], [350, 222]],
  contact: [[474, 384], [432, 384], [432, 212], [386, 212]],
};
export const places = [
  { id: 'experience', name: 'Experience', at: [184, 297], look: 'up', mark: [184, 230], pair: 'blue' },
  { id: 'projects', name: 'Projects', at: [112, 100], look: 'up', mark: [112, 28], pair: 'green' },
  { id: 'certificates', name: 'Certificates', at: [366, 66], look: 'up', mark: [366, 12], pair: 'orange' },
  { id: 'labs', name: 'Labs', at: [616, 134], look: 'up', mark: [616, 68], pair: 'blue' },
  { id: 'contact', name: 'Contact', at: [488, 404], look: 'up', mark: [488, 324], pair: 'brown' },
];

const glassH = sheet(214, 26, (r) => {
  r(0, 0, 214, 3, '#dfe8ee'); r(0, 3, 214, 19, 'rgba(170,215,235,.26)'); r(0, 21, 214, 5, '#8ea0ae');
  for (let i = 0; i <= 5; i++) r(i * 42, 0, 3, 26, '#c4d0d8');
  for (let i = 0; i < 5; i++) { r(i * 42 + 12, 5, 2, 14, 'rgba(255,255,255,.4)'); r(i * 42 + 16, 5, 1, 14, 'rgba(255,255,255,.4)'); }
});
const glassV = (h) => sheet(6, h, (r) => { r(0, 0, 6, h, '#c4d0d8'); r(1, 2, 3, h - 7, '#e9f1f5'); r(0, h - 5, 6, 5, '#8ea0ae'); });

// s = sprite, x/y = top left, solid = floor area you cannot walk through
export const things = [];
const add = (s, x, y, solid, extra = {}) => things.push({ s, x, y, base: y + s.height, solid: solid && [x + solid[0], y + solid[1], solid[2], solid[3]], ...extra });

for (let i = 0; i < 5; i++) add(rack(11 + i * 7), 22 + i * 38, 34, [0, 14, 32, 38], { rack: i });
add(glassH, 8, 152, [0, 18, 214, 8]);
add(glassV(50), 220, 48, [0, 0, 6, 50]);
add(glassV(40), 220, 138, [0, 0, 6, 40]);

const tones = [['#2f5f9e', '#9fd0ff'], ['#7a3f8c', '#f0c5ff'], ['#e8f0f8', '#5d86c4'], ['#22604a', '#9ff0c4'], ['#38507e', '#c7dcff'], ['#8a5a2a', '#ffe0a8']];
[[32, 236], [96, 236], [160, 236], [32, 326], [96, 326], [160, 326]].forEach(([x, y], i) => {
  const mine = i === 2;
  add(desk({ screen: tones[i][0], text: tones[i][1], seed: 5 + i, mug: i % 2 ? '#d8542f' : mine ? '#e8701a' : '', papers: i % 3 === 1, phone: i % 3 !== 1 }), x, y, [0, 14, 48, 18], { screen: tones[i][0] });
  add(mine ? chair('#e8701a', '#a84c0c') : chair(), x + 16, y + 32, [2, 8, 12, 11], { seat: i });
});
add(bench(), 552, 78, [0, 22, 128, 20]);
add(core(), 348, 176, [0, 26, 40, 20], { core: true });
add(booth(), 470, 330, [0, 40, 36, 22], { booth: true });
add(counter(), 628, 206, [0, 16, 96, 24]);
add(arcade(), 698, 290, [0, 26, 26, 20], { arcade: true });
add(sofa(), 560, 300, [0, 10, 64, 18]);
add(plant(), 236, 36, [3, 18, 12, 10]);
add(plant(), 468, 40, [3, 18, 12, 10]);
add(plant(), 712, 398, [3, 18, 12, 10]);
add(plant(), 14, 400, [3, 18, 12, 10]);
add(plant(), 506, 196, [3, 18, 12, 10]);

add(chair('#5b7fc0', '#36527f'), 306, 286, [2, 8, 12, 11]);
add(chair('#5b7fc0', '#36527f'), 346, 286, [2, 8, 12, 11]);
add(table(), 286, 304, [0, 6, 104, 40]);
add(board(), 262, 96, [6, 36, 50, 12]);
add(lamp(), 396, 292, [4, 38, 12, 8], { lamp: true });
add(lamp(), 536, 286, [4, 38, 12, 8], { lamp: true });
add(lamp(), 246, 338, [4, 38, 12, 8], { lamp: true });
add(cooler(), 452, 178, [0, 24, 16, 14]);
add(printer(), 250, 176, [0, 18, 34, 18]);
add(cabinet(), 490, 32, [0, 18, 30, 24]);
add(cabinet(), 522, 32, [0, 18, 30, 24]);

export const doormat = [mat(), 344, 416];
export const windows = [16.2 * T, 27.3 * T];
export const walls = [[0, 0, W * T, 54], [0, 0, 10, H * T], [W * T - 10, 0, 10, H * T], [0, H * T - 10, W * T, 10]];

export const extras = [
  { id: 'coffee', at: [646, 254], who: 'Coffee machine', mark: [646, 200] },
  { id: 'arcade', at: [711, 344], who: 'Arcade', mark: [711, 284] },
  { id: 'cat', at: [660, 372], who: 'Cat', mark: [660, 346] },
  { id: 'guard', at: [414, 408], who: 'Guard', mark: [430, 376] },
  { id: 'agent', at: [120, 392], who: 'Agent on a call', mark: [120, 330] },
  { id: 'core', at: [368, 234], who: 'Core switch', mark: [368, 172] },
];
