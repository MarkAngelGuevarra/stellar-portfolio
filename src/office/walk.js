import { W, H, things, walls } from './map.js';
import { T } from './art.js';

const C = 8;
const cols = (W * T) / C, rows = (H * T) / C;
export const solids = [...walls, ...things.filter((t) => t.solid).map((t) => t.solid)];
export const addSolid = (r) => { solids.push(r); build(); };

// The walker's feet: 10 wide, 6 deep, standing on (x, y).
export const blocked = (x, y) => solids.some(([a, b, w, h]) => x + 5 > a && x - 5 < a + w && y > b && y - 6 < b + h);
let grid;
function build() { grid = new Uint8Array(cols * rows); for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) grid[r * cols + c] = blocked(c * C + 4, r * C + 6) ? 1 : 0; }
build();

const cell = (x, y) => [Math.max(0, Math.min(cols - 1, Math.floor(x / C))), Math.max(0, Math.min(rows - 1, Math.floor((y - 2) / C)))];
function nearestFree([c, r]) {
  for (let d = 0; d < 12; d++) for (let y = -d; y <= d; y++) for (let x = -d; x <= d; x++) {
    if (Math.max(Math.abs(x), Math.abs(y)) !== d) continue;
    const a = c + x, b = r + y;
    if (a >= 0 && b >= 0 && a < cols && b < rows && !grid[b * cols + a]) return [a, b];
  }
  return null;
}

// Shortest way around the furniture.
export function route(from, to) {
  const s = nearestFree(cell(...from)), e = nearestFree(cell(...to));
  if (!s || !e) return [];
  const prev = new Int32Array(cols * rows).fill(-1), cost = new Float32Array(cols * rows).fill(1e9);
  const start = s[1] * cols + s[0], end = e[1] * cols + e[0];
  const open = [[0, start]];
  cost[start] = 0;
  while (open.length) {
    let k = 0;
    for (let i = 1; i < open.length; i++) if (open[i][0] < open[k][0]) k = i;
    const [, at] = open.splice(k, 1)[0];
    if (at === end) break;
    const c = at % cols, r = (at - c) / cols;
    for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) {
      if (!x && !y) continue;
      const a = c + x, b = r + y;
      if (a < 0 || b < 0 || a >= cols || b >= rows || grid[b * cols + a]) continue;
      if (x && y && (grid[r * cols + a] || grid[b * cols + c])) continue;
      const g = cost[at] + (x && y ? 1.414 : 1), n = b * cols + a;
      if (g < cost[n] - 1e-4) { cost[n] = g; prev[n] = at; open.push([g + Math.hypot(e[0] - a, e[1] - b), n]); }
    }
  }
  if (prev[end] < 0 && end !== start) return [];
  const path = [];
  for (let at = end; at !== start && at >= 0; at = prev[at]) path.unshift([(at % cols) * C + 4, Math.floor(at / cols) * C + 6]);
  if (path.length && !blocked(...to) && Math.hypot(path.at(-1)[0] - to[0], path.at(-1)[1] - to[1]) < 12) path.push(to);
  return path;
}
