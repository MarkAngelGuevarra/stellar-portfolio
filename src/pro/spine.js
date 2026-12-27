import { drawPair } from '../shared/wires.js';

// One repeat of the blue pair, tiled down the page. A bright spot on it shows how far you have read.
export function hangWire() {
  const line = document.querySelector('.spine');
  if (!line) return;
  const wave = 56, w = 26, scale = 2;
  const c = document.createElement('canvas');
  c.width = w * scale;
  c.height = wave * scale;
  const ctx = c.getContext('2d');
  ctx.scale(scale, scale);
  const pts = [];
  for (let y = -wave; y <= wave * 2; y += 1) pts.push([w / 2, y]);
  drawPair(ctx, pts, 'blue', { width: 7, amp: 5, wave, step: 1, shadow: false });
  line.style.backgroundImage = `url(${c.toDataURL()})`;
  line.style.backgroundSize = `${w}px ${wave}px`;
  const dot = line.querySelector('i');
  let queued = false;
  const move = () => {
    queued = false;
    const r = line.getBoundingClientRect();
    const at = Math.min(r.height - 10, Math.max(10, innerHeight * 0.5 - r.top));
    dot.style.transform = `translate(-50%, ${at}px)`;
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true });
  addEventListener('resize', move);
  move();
}
