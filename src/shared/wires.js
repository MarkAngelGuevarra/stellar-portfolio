// Draws twisted pairs the way they look inside an Ethernet cable: one solid
// strand, one white strand with a stripe, crossing over and under each other.
export const PAIRS = {
  blue: ['#1f56c8', '#123b91'],
  orange: ['#e8701a', '#a84c0c'],
  green: ['#17804a', '#0b5630'],
  brown: ['#74462a', '#4a2a17'],
};

export function bezier(p0, p1, p2, p3, step = 1.5) {
  const raw = [];
  const n = 260;
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    raw.push([
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ]);
  }
  return even(raw, step);
}

export function even(raw, step = 1.5) {
  const out = [];
  let left = 0;
  for (let i = 1; i < raw.length; i++) {
    const [ax, ay] = raw[i - 1], [bx, by] = raw[i];
    const d = Math.hypot(bx - ax, by - ay);
    if (!d) continue;
    let at = left;
    while (at < d) {
      out.push([ax + ((bx - ax) * at) / d, ay + ((by - ay) * at) / d]);
      at += step;
    }
    left = at - d;
  }
  out.push(raw[raw.length - 1]);
  return out;
}

const normals = (pts) => pts.map((_, i) => {
  const a = pts[Math.max(0, i - 2)], b = pts[Math.min(pts.length - 1, i + 2)];
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
});

function stroke(ctx, pts, from, to, w, color, dash) {
  ctx.beginPath();
  for (let i = from; i <= to; i++) i === from ? ctx.moveTo(...pts[i]) : ctx.lineTo(...pts[i]);
  ctx.setLineDash(dash || []);
  ctx.lineWidth = w;
  ctx.strokeStyle = color;
  ctx.stroke();
}

export function drawPair(ctx, pts, name, { width = 7, amp = 5, wave = 46, step = 1.5, shadow = true } = {}) {
  const [main, dark] = PAIRS[name];
  const nrm = normals(pts);
  const half = wave / 2 / step;
  const strand = (sign) => pts.map((p, i) => {
    const o = sign * amp * Math.sin((i / half) * Math.PI);
    return [p[0] + nrm[i][0] * o, p[1] + nrm[i][1] * o];
  });
  const solid = strand(1), white = strand(-1);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (shadow) {
    ctx.save();
    ctx.translate(2, 5);
    stroke(ctx, pts, 0, pts.length - 1, width + amp * 1.6, 'rgba(20,24,29,.10)');
    ctx.restore();
  }
  const paintSolid = (a, b) => {
    stroke(ctx, solid, a, b, width + 2, dark);
    stroke(ctx, solid, a, b, width, main);
    stroke(ctx, solid.map((p, i) => [p[0] + nrm[i][0] * -1.6, p[1] + nrm[i][1] * -1.6]), a, b, 1.6, 'rgba(255,255,255,.38)');
  };
  const paintWhite = (a, b) => {
    stroke(ctx, white, a, b, width + 2, '#8d98a1');
    stroke(ctx, white, a, b, width, '#fbfcfc');
    ctx.lineCap = 'butt';
    stroke(ctx, white, a, b, width * 0.36, main, [22, 5]);
    ctx.lineCap = 'round';
  };
  let from = 0, k = 0;
  while (from < pts.length - 1) {
    const to = Math.min(pts.length - 1, Math.round(half * (k + 0.5)));
    const a = Math.max(0, from - 1);
    if (k % 2) { paintSolid(a, to); paintWhite(a, to); } else { paintWhite(a, to); paintSolid(a, to); }
    from = to;
    k++;
  }
  ctx.restore();
}

export function drawJacket(ctx, pts, { width = 34, text = '' } = {}) {
  ctx.save();
  ctx.lineCap = 'butt';
  ctx.save();
  ctx.translate(3, 8);
  stroke(ctx, pts, 0, pts.length - 1, width, 'rgba(20,24,29,.16)');
  ctx.restore();
  [['#77828b', 1], ['#97a2ab', 0.9], ['#aeb8bf', 0.7], ['#bfc8ce', 0.45], ['#cdd5da', 0.2]].forEach(([c, k]) => stroke(ctx, pts, 0, pts.length - 1, width * k, c));
  if (text) {
    ctx.font = '600 11px "Radio Canada Big Variable", sans-serif';
    ctx.fillStyle = '#3b454d';
    ctx.textBaseline = 'middle';
    let i = 14;
    for (const ch of text) {
      const j = Math.round(i);
      if (j + 3 >= pts.length) break;
      const a = pts[j], b = pts[j + 3];
      ctx.save();
      ctx.translate(...a);
      ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
      ctx.fillText(ch, 0, 1);
      ctx.restore();
      i += (ctx.measureText(ch).width + 1.4) / 1.5;
    }
  }
  ctx.restore();
}
