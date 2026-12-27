import '../shared/base.css';
import '@fontsource/jersey-10/latin-400.css';
import './office.css';
import { inject } from '../shared/insights.js';
import { wireKeys, beep } from '../shared/phone.js';
import { PAIRS } from '../shared/wires.js';
import { T, paintRooms, paintWindow } from './art.js';
import { makePerson, makeCat } from './people.js';
import { W, H, things, cables, places, extras, windows, doormat } from './map.js';
import { route, blocked, addSolid } from './walk.js';
import { panels } from './panels.js';

const cv = document.getElementById('game');
const out = cv.getContext('2d');
const buf = document.createElement('canvas'), g = buf.getContext('2d');
const dark = document.createElement('canvas'), d = dark.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WW = W * T, HH = H * T;

const rooms = paintRooms(W, H, cables);
const me = { x: 368, y: 396, dir: 'down', step: 0, moving: false, art: makePerson({}, { glasses: true }) };
const guard = { x: 430, y: 412, dir: 'left', art: makePerson({ j: '#2f4e86', J: '#5b7fc0', p: '#22283c', h: '#1c1b20', w: '#2f4e86' }, { cap: '#22345c' }) };
const agents = [
  { seat: 0, art: makePerson({ h: '#4a2b22', H: '#6d4433', j: '#7a3f8c', J: '#a467b8' }, { headset: true }) },
  { seat: 4, art: makePerson({ h: '#1f1d26', H: '#383544', j: '#2f8f6b', J: '#57b893' }, { headset: true }) },
];
const cat = { x: 660, y: 366, art: makeCat(), purr: 0 };
addSolid([guard.x - 6, guard.y - 6, 12, 7]);
addSolid([cat.x - 7, cat.y - 6, 14, 7]);

const up = new Set();
let dawn = 0, dawnTo = 0, path = [], goal = null, near = null, boost = 0, scale = 3, dpr = 1, view = [480, 300], cam = [0, 0], last = 0, now = 0, tapped = null;
const pulses = [];
const held = new Set();

// ---------- screen ----------
function resize() {
  dpr = Math.min(3, devicePixelRatio || 1);
  const w = cv.clientWidth, h = cv.clientHeight;
  cv.width = Math.round(w * dpr);
  cv.height = Math.round(h * dpr);
  scale = Math.max(1, Math.round(Math.max(cv.width / (w < 700 ? 210 : 500), cv.height / 420)));
  view = [Math.ceil(cv.width / scale), Math.ceil(cv.height / scale)];
  for (const c of [buf, dark]) { c.width = view[0]; c.height = view[1]; }
}
new ResizeObserver(resize).observe(cv);
resize();

function aim(dt) {
  const want = [0, 1].map((i) => {
    const size = [WW, HH][i], v = view[i], p = [me.x, me.y - 14][i];
    return size <= v ? (size - v) / 2 : Math.max(0, Math.min(size - v, p - v / 2));
  });
  const k = dt ? 1 - Math.exp(-dt * 7) : 1;
  cam = cam.map((c, i) => c + (want[i] - c) * k);
}
aim(0);

// ---------- drawing ----------
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const blink = (seed, rate = 1) => Math.sin(now * 0.004 * rate + seed * 12.9898) > (Math.sin(seed * 78.2) * 0.5);

function person(p, frame = 0) { const s = p.art[p.dir][frame]; g.fillStyle = 'rgba(12,14,30,.35)'; g.fillRect(Math.round(p.x) - 6, Math.round(p.y) - 2, 12, 3); g.drawImage(s, Math.round(p.x) - 7, Math.round(p.y) - 20); }

function lights() {
  const list = [[me.x, me.y - 8, 60, '#70708c']];
  things.forEach((t) => { if (t.screen) list.push([t.x + 24, t.y + 12, 62, '#6088c8']); if (t.rack !== undefined) list.push([t.x + 16, t.y + 34, 46, up.has('projects') ? '#5fd0a0' : '#4f7fc0']); });
  things.forEach((t) => { if (t.lamp) list.push([t.x + 10, t.y + 22, 104, '#e0a860']); });
  list.push([488, 356, 96, '#d8a864'], [368, 200, 76, up.size ? '#5fb898' : '#c08848'], [616, 100, 104, '#a8b8cc'], [300, 40, 70, '#c8a878'], [368, 40, 96, '#c8a878'], [440, 40, 70, '#c8a878'], [676, 224, 110, '#d8a868'], [711, 312, 60, '#e07838'], [368, 436, 70, '#c8a070']);
  return list;
}

function pathPoint(c, dist) {
  for (let i = 1; i < c.length; i++) {
    const len = Math.abs(c[i][0] - c[i - 1][0]) + Math.abs(c[i][1] - c[i - 1][1]);
    if (dist <= len) return [c[i - 1][0] + ((c[i][0] - c[i - 1][0]) * dist) / len, c[i - 1][1] + ((c[i][1] - c[i - 1][1]) * dist) / len];
    dist -= len;
  }
  return null;
}
const lengthOf = (c) => c.reduce((n, p, i) => (i ? n + Math.abs(p[0] - c[i - 1][0]) + Math.abs(p[1] - c[i - 1][1]) : 0), 0);

function drawCable(p) {
  const c = cables[p.id], on = up.has(p.id);
  const col = PAIRS[p.pair][0];
  for (let i = 1; i < c.length; i++) {
    const [a, b] = [c[i - 1], c[i]];
    const across = a[1] === b[1];
    const x = Math.min(a[0], b[0]) - 1, y = Math.min(a[1], b[1]) - 1, w = Math.abs(a[0] - b[0]) + 3, h = Math.abs(a[1] - b[1]) + 3;
    g.fillStyle = on ? col : blink(1, 0.8) ? '#f0a017' : '#8a5a12';
    g.fillRect(x, y, w, h);
    g.fillStyle = on ? '#fff' : '#5c3b0c';
    if (across) for (let k = 0; k < w; k += 8) g.fillRect(x + k, y + 1, 4, 1);
    else for (let k = 0; k < h; k += 8) g.fillRect(x + 1, y + k, 1, 4);
  }
  if (!on) return;
  const L = lengthOf(c);
  for (let k = 0; k < 2; k++) {
    const q = pathPoint(c, calm ? L / 2 : ((now * 0.09 + (k * L) / 2) % L));
    if (q) { g.fillStyle = '#fff'; g.fillRect(Math.round(q[0]) - 2, Math.round(q[1]) - 2, 5, 5); g.fillStyle = col; g.fillRect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3); }
  }
}

function drawThing(t) {
  g.drawImage(t.s, t.x, t.y);
  if (t.rack !== undefined) for (let i = 0; i < 8; i++) for (let k = 0; k < 2; k++) {
    const on = blink(t.rack * 20 + i * 2 + k, 1.6);
    g.fillStyle = up.has('projects') ? (on ? '#5ff0a8' : '#1f7a50') : on ? '#f0a017' : '#4a3310';
    g.fillRect(t.x + 23 + k * 3, t.y + 10 + i * 5, 2, 2);
  }
  if (t.core) {
    places.forEach((p, i) => {
      const on = up.has(p.id);
      g.fillStyle = on ? PAIRS[p.pair][0] : '#3a2a0c';
      g.fillRect(t.x + 7 + i * 5, t.y + 13, 4, 9);
      g.fillStyle = on ? '#fff' : blink(i, 1.2) ? '#f0a017' : '#7a5212';
      g.fillRect(t.x + 7 + i * 5, t.y + (on ? 13 : 20), 4, 2);
    });
    for (let i = 0; i < 20; i++) { g.fillStyle = i < up.size * 4 ? (blink(i, 2) ? '#5ff0a8' : '#1f7a50') : '#20283a'; g.fillRect(t.x + 6 + (i % 10) * 3, t.y + 29 + (i > 9 ? 8 : 0), 2, 1); }
  }
  if (t.arcade) { const f = Math.floor(now / 260) % 6; g.fillStyle = '#5ff0a8'; g.fillRect(t.x + 6 + f * 2, t.y + 19, 3, 2); g.fillStyle = '#ffd34d'; g.fillRect(t.x + 7 + ((f * 5) % 12), t.y + 12, 2, 2); }
  const agent = agents.find((a) => a.seat === t.seat && t.seat !== undefined);
  if (agent) { const bob = Math.floor(now / 700 + t.seat) % 2; g.drawImage(agent.art.up[0], 0, 0, 14, 15, t.x + 1, t.y - 11 + bob, 14, 15); g.drawImage(t.s, 0, 5, 16, 15, t.x, t.y + 5, 16, 15); }
}

function scene() {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#0c0f1e';
  g.fillRect(0, 0, ...view);
  const cx = Math.round(cam[0]), cy = Math.round(cam[1]);
  g.translate(-cx, -cy);
  g.drawImage(rooms, 0, 0);
  windows.forEach((x) => paintWindow((X, Y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(X), Y, w, h); }, Math.round(x), dawn));
  g.drawImage(...doormat);
  places.forEach(drawCable);
  if (tapped && now - tapped[2] < 500) { g.fillStyle = '#fff'; const r = 3 + Math.floor((now - tapped[2]) / 90); [[-r, 0], [r, 0], [0, -r], [0, r]].forEach(([a, b]) => g.fillRect(Math.round(tapped[0]) + a, Math.round(tapped[1]) + b, 2, 2)); }

  const items = things.map((t) => [t.base, () => drawThing(t)]);
  const frame = me.moving ? [0, 1, 0, 2][Math.floor(me.step) % 4] : 0;
  items.push([me.y, () => person(me, frame)], [guard.y, () => person(guard)], [cat.y, () => { g.fillStyle = 'rgba(12,14,30,.35)'; g.fillRect(cat.x - 6, cat.y - 1, 13, 2); g.drawImage(cat.art, cat.x - 8, cat.y - 11 + (Math.floor(now / 900) % 2 ? 0 : 0)); }]);
  items.sort((a, b) => a[0] - b[0]).forEach((i) => i[1]());

  // Night: everything is multiplied by a dark blue map with pools of lamp light in it.
  d.setTransform(1, 0, 0, 1, 0, 0);
  d.globalCompositeOperation = 'source-over';
  d.fillStyle = `rgb(${mix([92, 98, 168], [255, 242, 226], dawn).join(',')})`;
  d.fillRect(0, 0, ...view);
  d.translate(-cx, -cy);
  d.globalCompositeOperation = 'lighter';
  d.globalAlpha = 1 - dawn;
  if (dawn < 1) for (const [x, y, r, c] of lights()) {
    const q = d.createRadialGradient(x, y, 0, x, y, r);
    [['c8', 0], ['b0', 0.3], ['70', 0.55], ['2c', 0.8], ['00', 1]].forEach(([al, s]) => q.addColorStop(s, c + al));
    d.fillStyle = q;
    d.fillRect(x - r, y - r, r * 2, r * 2);
  }
  d.globalAlpha = 1;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'multiply';
  g.drawImage(dark, 0, 0);
  g.globalCompositeOperation = 'source-over';
  g.translate(-cx, -cy);

  // Things that glow stay bright in the dark
  if (cat.purr > now) for (let i = 0; i < 3; i++) { const t = ((now / 900 + i / 3) % 1); g.fillStyle = '#ff7a90'; const X = Math.round(cat.x - 2 + i * 5), Y = Math.round(cat.y - 14 - t * 14); g.fillRect(X, Y, 2, 2); g.fillRect(X + 3, Y, 2, 2); g.fillRect(X, Y + 2, 5, 1); g.fillRect(X + 1, Y + 3, 3, 1); g.fillRect(X + 2, Y + 4, 1, 1); }
  for (let i = pulses.length - 1; i >= 0; i--) {
    const p = pulses[i], t = (now - p.t) / 900;
    if (t >= 1) { pulses.splice(i, 1); continue; }
    const q = pathPoint(cables[p.id], t * lengthOf(cables[p.id]));
    if (q) { g.fillStyle = PAIRS[p.pair][0]; g.fillRect(Math.round(q[0]) - 5, Math.round(q[1]) - 5, 11, 11); g.fillStyle = '#fff'; g.fillRect(Math.round(q[0]) - 3, Math.round(q[1]) - 3, 7, 7); }
  }

  out.imageSmoothingEnabled = false;
  out.setTransform(1, 0, 0, 1, 0, 0);
  const fx = Math.round((cam[0] - cx) * scale), fy = Math.round((cam[1] - cy) * scale);
  out.drawImage(buf, 0, 0, view[0], view[1], -fx, -fy, view[0] * scale, view[1] * scale);
  labels();
}

function tag(text, x, y, bg, fg, lift = 0) {
  const sx = (x - cam[0]) * scale, sy = (y - cam[1]) * scale;
  const side = sx < 0 ? 'l' : sx > cv.width ? 'r' : sy > cv.height ? 'd' : sy < 0 ? 'u' : '';
  const size = Math.round(20 * dpr);
  out.font = `${size}px "Jersey 10", sans-serif`;
  const w = Math.round(out.measureText(text).width + (side ? 36 : 18) * dpr), h = Math.round(28 * dpr);
  let X = Math.round((x - cam[0]) * scale - w / 2), Y = Math.round((y - cam[1]) * scale - h - lift * scale);
  X = Math.max(8 * dpr, Math.min(cv.width - w - 8 * dpr, X));
  Y = Math.max(Math.round(8 * dpr), Math.min(cv.height - h - Math.round(8 * dpr), Y));
  if (side) {
    // Pointers at the edge stack up instead of covering each other.
    for (const t of taken) if (X < t[0] + t[2] && X + w > t[0] && Y < t[1] + h + 6 * dpr && Y + h + 6 * dpr > t[1]) Y = t[1] + (side === 'd' ? -1 : 1) * (h + Math.round(8 * dpr));
    taken.push([X, Y, w]);
  }
  const u = Math.max(2, Math.round(2 * dpr));
  out.fillStyle = '#14161f';
  out.fillRect(X - u, Y, w + u * 2, h);
  out.fillRect(X, Y - u, w, h + u * 2);
  out.fillStyle = bg;
  out.fillRect(X, Y, w, h);
  out.fillStyle = fg;
  out.textBaseline = 'middle';
  out.textAlign = 'center';
  out.fillText(text, X + w / 2 + (side === 'r' ? -8 : side ? 8 : 0) * dpr, Y + h / 2 + 1 * dpr);
  if (side) {
    const ax = side === 'r' ? X + w - 12 * dpr : X + 12 * dpr, ay = Y + h / 2, k = 5 * dpr;
    const pts = { l: [[-k, 0], [k, -k], [k, k]], r: [[k, 0], [-k, -k], [-k, k]], u: [[0, -k], [-k, k], [k, k]], d: [[0, k], [-k, -k], [k, -k]] }[side];
    out.beginPath();
    pts.forEach(([a, b], i) => (i ? out.lineTo(ax + a, ay + b) : out.moveTo(ax + a, ay + b)));
    out.fill();
  }
}
const taken = [];
function labels() {
  taken.length = 0;
  const bob = calm ? 0 : Math.round(Math.sin(now * 0.005) * 1.4);
  for (const p of places) {
    const here = near === p;
    if (here) tag(touch ? 'Tap to open' : 'E  Open', p.mark[0], p.mark[1], '#fff', '#14161f');
    else tag(p.name, p.mark[0], p.mark[1], up.has(p.id) ? PAIRS[p.pair][0] : '#f0a017', up.has(p.id) ? '#fff' : '#14161f', up.has(p.id) ? 0 : bob);
  }
  if (near && !places.includes(near)) tag((touch ? 'Tap  ' : 'E  ') + { coffee: 'Get coffee', arcade: 'Play', cat: 'Pet the cat', guard: 'Talk', agent: 'Talk', core: 'Check the core' }[near.id], near.mark[0], near.mark[1], '#fff', '#14161f');
}

// ---------- talking ----------
const say = document.getElementById('say');
let sayTimer;
function speak(who, text, ms = 7000) {
  say.querySelector('b').textContent = who;
  say.querySelector('p').textContent = text;
  say.hidden = false;
  clearTimeout(sayTimer);
  sayTimer = setTimeout(() => { say.hidden = true; }, ms);
}
let cups = 0, guardLine = 0;
function chat(id) {
  if (id === 'coffee') { boost = now + 25000; cups++; speak('Coffee machine', cups > 3 ? 'That is cup number ' + cups + '. The machine is worried about you.' : 'Fresh barako. You walk faster for a while.'); beep([523, 784], 0.1, 'square', 0.02); }
  if (id === 'arcade') { speak('Arcade', 'High score: 600, set by MRK. One point for every internship hour.'); beep([330, 660], 0.12, 'square', 0.02); }
  if (id === 'cat') { cat.purr = now + 2600; speak('Cat', 'Prrrr. The cat keeps the uptime. Do not ask how.'); }
  if (id === 'guard') speak('Guard', up.size === 5 ? 'All five are up. Go home, get some sleep.' : [`${5 - up.size} still down. Follow the amber cables on the floor.`, 'The phone booth is right here if you need to call someone.', 'Server room is top left. The door is on its right side.'][guardLine++ % 3]);
  if (id === 'agent') speak('Agent on a call', 'One moment, sir, I am checking. (Mark’s desk is the one with the orange chair.)');
  if (id === 'core') speak('Core switch', up.size === 5 ? '5 of 5 links up. No errors.' : `${up.size} of 5 links up. Down: ${places.filter((p) => !up.has(p.id)).map((p) => p.name).join(', ')}.`);
}

// ---------- panels ----------
const panel = document.getElementById('panel');
let showing = null;
function openPanel(id) {
  showing = id;
  path = [];
  held.clear();
  document.getElementById('ptitle').textContent = panels[id][0];
  const body = document.getElementById('pbody');
  body.innerHTML = panels[id][1]();
  panel.style.setProperty('--c', `var(--${places.find((p) => p.id === id)?.pair || 'orange'})`);
  panel.showModal();
  body.scrollTop = 0;
}
panel.addEventListener('close', () => {
  const id = showing;
  showing = null;
  cv.focus({ preventScroll: true });
  const p = places.find((q) => q.id === id);
  if (!p || up.has(id)) return;
  up.add(id);
  pulses.push({ id, pair: p.pair, t: now });
  beep([523 + up.size * 70], 0.12, 'square', 0.025);
  setTimeout(() => beep([784 + up.size * 90], 0.16, 'square', 0.025), 130);
  paintPlaces();
  if (up.size === 5) {
    speak('Core switch', '5 of 5 links up. No errors.', 4000);
    dawnTo = 1;
    setTimeout(() => { if (!showing) openPanel('done'); }, calm ? 600 : 4200);
  } else speak('Core switch', `Link to ${p.name} is up. ${5 - up.size} to go.`, 5000);
});
document.getElementById('pclose').addEventListener('click', () => panel.close());
panel.addEventListener('click', (e) => { if (e.target === panel) panel.close(); });

const bar = document.getElementById('places');
function paintPlaces() {
  bar.replaceChildren(...places.map((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = up.has(p.id) ? `up ${p.pair}` : '';
    b.innerHTML = `<i></i>${p.name}<span class="sr">, link ${up.has(p.id) ? 'up' : 'down'}</span>`;
    b.addEventListener('click', () => { hint.hidden = true; walkTo(p); cv.focus({ preventScroll: true }); });
    return b;
  }));
}
paintPlaces();

// ---------- moving ----------
let touch = matchMedia('(hover: none)').matches;
const hint = document.getElementById('hint');
if (touch) hint.textContent = 'Tap where you want to go, or pick a place below.';
function walkTo(spot) {
  goal = spot;
  path = route([me.x, me.y], spot.at);
  if (!path.length) use(spot);
}
function use(s) { goal = null; if (s.look) me.dir = s.look; places.includes(s) ? openPanel(s.id) : chat(s.id); }
const spots = [...places, ...extras];

const keysOf = { ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down', ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right' };
addEventListener('keydown', (e) => {
  if (panel.open || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = keysOf[e.key] || keysOf[e.key.toLowerCase()];
  if (k) { e.preventDefault(); held.add(k); path = []; goal = null; touch = false; hint.hidden = true; return; }
  const onButton = e.target.closest?.('button, a');
  if ((e.key.toLowerCase() === 'e' || (!onButton && (e.key === 'Enter' || e.key === ' '))) && near) { e.preventDefault(); use(near); }
});
addEventListener('keyup', (e) => { const k = keysOf[e.key] || keysOf[e.key.toLowerCase()]; if (k) held.delete(k); });
addEventListener('blur', () => held.clear());

cv.addEventListener('pointerdown', (e) => {
  touch = e.pointerType !== 'mouse';
  const r = cv.getBoundingClientRect();
  const x = ((e.clientX - r.left) * dpr) / scale + cam[0], y = ((e.clientY - r.top) * dpr) / scale + cam[1];
  hint.hidden = true;
  // A tap on a label or on the furniture under it counts as that place.
  const hit = spots.map((s) => {
    const inBox = x > s.mark[0] - (places.includes(s) ? 46 : 18) && x < s.mark[0] + (places.includes(s) ? 46 : 18) && y > s.mark[1] - 18 && y < Math.max(s.at[1] - 8, s.mark[1] + 24);
    return inBox ? [Math.hypot(x - s.mark[0], y - s.mark[1]), s] : null;
  }).filter(Boolean).sort((a, b) => a[0] - b[0])[0];
  if (hit) return walkTo(hit[1]);
  goal = null;
  tapped = [x, y, now];
  path = route([me.x, me.y], [x, y]);
});

function step(dt) {
  const fast = boost > now ? 128 : 84;
  let vx = 0, vy = 0;
  if (held.size && !panel.open) {
    vx = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0);
    vy = (held.has('down') ? 1 : 0) - (held.has('up') ? 1 : 0);
  } else if (path.length) {
    const [tx, ty] = path[0];
    const far = Math.hypot(tx - me.x, ty - me.y);
    if (far < Math.max(1.5, fast * dt)) {
      [me.x, me.y] = path.shift();
      if (!path.length && goal) use(goal);
    } else { vx = (tx - me.x) / far; vy = (ty - me.y) / far; }
  }
  me.moving = Boolean(vx || vy);
  if (me.moving) {
    const n = Math.hypot(vx, vy);
    const nx = me.x + (vx / n) * fast * dt, ny = me.y + (vy / n) * fast * dt;
    if (path.length) { me.x = nx; me.y = ny; }
    else { if (!blocked(nx, me.y)) me.x = nx; if (!blocked(me.x, ny)) me.y = ny; }
    me.dir = Math.abs(vx) > Math.abs(vy) * 0.9 ? (vx > 0 ? 'right' : 'left') : vy > 0 ? 'down' : 'up';
    me.step += dt * (boost > now ? 12 : 8.5);
  } else me.step = 0;
  guard.dir = Math.hypot(me.x - guard.x, me.y - guard.y) < 60 ? (Math.abs(me.x - guard.x) > Math.abs(me.y - guard.y) ? (me.x < guard.x ? 'left' : 'right') : me.y < guard.y ? 'up' : 'down') : 'left';
  near = spots.map((s) => [Math.hypot(me.x - s.at[0], (me.y - s.at[1]) * 1.1), s]).filter(([n, s]) => n < (s.id === 'projects' ? 84 : s.id === 'labs' ? 60 : s.id === 'certificates' ? 74 : 24)).filter(([, s]) => (s.id === 'projects' || s.id === 'labs' || s.id === 'certificates' ? Math.abs(me.y - s.at[1]) < 22 : true)).sort((a, b) => a[0] - b[0])[0]?.[1] || null;
  dawn += Math.sign(dawnTo - dawn) * Math.min(Math.abs(dawnTo - dawn), calm ? 1 : dt / 5);
}

function loop(t) {
  const dt = Math.min(0.05, (t - last) / 1000 || 0);
  last = t;
  now = t;
  if (!document.hidden) { step(dt); aim(dt); scene(); }
  requestAnimationFrame(loop);
}
// Small doors for the automatic tests.
window.__office = { zoom: (z) => { scale = z; view = [Math.ceil(cv.width / z), Math.ceil(cv.height / z)]; for (const c of [buf, dark]) { c.width = view[0]; c.height = view[1]; } aim(0); }, sun: (v) => { dawn = dawnTo = v; }, me, up, places, extras, walkTo, route, state: () => ({ near: near?.id, dawn, path: path.length, showing }) };

document.fonts.load('20px "Jersey 10"').finally(() => requestAnimationFrame(loop));
wireKeys({ typing: () => panel.open });
setTimeout(() => speak('Guard', 'Evening. Five links went down tonight. Follow the amber cables and bring them back up.', 9000), 900);
inject();
