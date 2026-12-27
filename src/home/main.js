import '../shared/base.css';
import './home.css';
import { inject } from '../shared/insights.js';
import { bezier, even, drawPair, drawJacket, PAIRS } from '../shared/wires.js';
import { wireKeys, soundOn, setSound, tone } from '../shared/phone.js';

const stage = document.getElementById('stage');
const canvas = document.getElementById('wires');
const ctx = canvas.getContext('2d');
const opts = [...document.querySelectorAll('.opt')];
const colors = ['blue', 'green', 'orange', 'brown'];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let still, paths = [], size = [0, 0], dpr = 1;

function layout() {
  const box = stage.getBoundingClientRect();
  dpr = Math.min(2, devicePixelRatio || 1);
  size = [box.width, box.height];
  canvas.width = box.width * dpr;
  canvas.height = box.height * dpr;
  const keys = opts.map((o) => {
    const r = o.querySelector('.key').getBoundingClientRect();
    return [r.left - box.left, r.top - box.top + r.height / 2, r.width];
  });
  const photo = document.querySelector('.booth').getBoundingClientRect();
  const right = photo.right - box.left, bottom = photo.bottom - box.top;
  const small = box.width <= 860;

  still = document.createElement('canvas');
  still.width = canvas.width;
  still.height = canvas.height;
  const s = still.getContext('2d');
  s.scale(dpr, dpr);

  const midY = (keys[0][1] + keys[3][1]) / 2;
  let jacket, mouth, dir;
  if (small) {
    // The cable drops out of the booth and runs down the left edge.
    const x = 29;
    jacket = even([[x, -20], [x, bottom - 10], [x, keys[0][1] - 74]]);
    mouth = [x, keys[0][1] - 76];
    dir = [0, 1];
  } else {
    jacket = bezier([right - 150, box.height + 20], [right - 150, box.height - 120], [right - 170, midY], [right + 34, midY]);
    mouth = [right + 32, midY];
    dir = [1, 0];
  }
  paths = keys.map(([x, y], i) => {
    const o = (i - 1.5) * (small ? 6.5 : 7);
    if (small) {
      const a = [mouth[0] + o, mouth[1]];
      const lane = 14 + i * 1.5;
      if (i === 0) return bezier(a, [a[0], y - 20], [x - 40, y], [x + 4, y]);
      const down = [12 + (3 - i) * 11, y - 40];
      return even([...bezier(a, [a[0], a[1] + 50], [down[0], a[1] + 40], [down[0], a[1] + 90]), ...bezier([down[0], Math.max(a[1] + 92, down[1] - 1)], [down[0], y - 6], [down[0] + lane, y], [x + 4, y])]);
    }
    const a = [mouth[0], mouth[1] + o];
    return bezier(a, [a[0] + (x - a[0]) * 0.62, a[1]], [x - (x - a[0]) * 0.62, y], [x + 6, y]);
  });
  const order = small ? [3, 2, 1, 0] : [0, 3, 1, 2];
  for (const i of order) drawPair(s, paths[i], colors[i], small ? { width: 5, amp: 3.4, wave: 34 } : {});
  drawJacket(s, jacket, { width: small ? 28 : 36, text: small ? '' : 'MARK ANGEL GUEVARRA    IT SUPPORT    NETWORKS    SECURITY    BULACAN, PHILIPPINES    ' });
  // The cut edge of the jacket.
  s.save();
  s.translate(...mouth);
  s.rotate(Math.atan2(dir[1], dir[0]));
  s.fillStyle = '#59646d';
  s.beginPath();
  s.ellipse(0, 0, 4, small ? 14 : 18, 0, 0, Math.PI * 2);
  s.fill();
  s.restore();
  for (const i of order) drawPair(s, paths[i].slice(0, 10), colors[i], { shadow: false, ...(small ? { width: 5, amp: 3.4, wave: 34 } : {}) });
  paint();
}

const pulses = [];
function paint(now = 0) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (still) ctx.drawImage(still, 0, 0);
  ctx.scale(dpr, dpr);
  for (const p of pulses) {
    const path = paths[p.i];
    const at = Math.floor(((now - p.start) / p.time) * path.length);
    for (let k = 0; k < 16; k++) {
      const q = path[at - k * 3];
      if (!q) continue;
      ctx.fillStyle = k ? `rgba(255,255,255,${0.85 - k * 0.05})` : '#fff';
      ctx.strokeStyle = PAIRS[colors[p.i]][0];
      ctx.beginPath();
      ctx.arc(q[0], q[1], Math.max(1, 6 - k * 0.32), 0, 7);
      ctx.fill();
      if (!k) { ctx.lineWidth = 2.5; ctx.stroke(); }
    }
  }
}
let running = false;
function frame(now) {
  for (let i = pulses.length - 1; i >= 0; i--) if (now - pulses[i].start > pulses[i].time + 90) pulses.splice(i, 1);
  paint(now);
  if (pulses.length) requestAnimationFrame(frame);
  else running = false;
}
function send(i, time = 620, wait = 0) {
  if (calm.matches) return;
  pulses.push({ i, time, start: performance.now() + wait });
  if (!running) { running = true; requestAnimationFrame(frame); }
}

opts.forEach((o, i) => {
  o.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && send(i));
  o.addEventListener('focus', () => send(i));
});

const sound = document.getElementById('sound');
const label = () => { sound.textContent = soundOn() ? 'Key tones on' : 'Key tones off'; sound.setAttribute('aria-pressed', soundOn()); };
sound.addEventListener('click', () => { setSound(!soundOn()); label(); tone('1'); });
label();
wireKeys();

new ResizeObserver(layout).observe(stage);
document.fonts.ready.then(() => { layout(); opts.forEach((_, i) => send(i, 900, 250 + i * 130)); });
inject();
