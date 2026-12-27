// Real touch-tone frequencies, played only when a visitor presses a key.
const TONES = { 1: [697, 1209], 2: [697, 1336], 3: [697, 1477], 0: [941, 1336] };
let audio;

const read = () => { try { return localStorage.getItem('tones') !== 'off'; } catch { return true; } };
let on = read();
export const soundOn = () => on;
export function setSound(v) {
  on = v;
  try { localStorage.setItem('tones', v ? 'on' : 'off'); } catch { /* private mode */ }
}

export function beep(list, len = 0.14, type = 'sine', vol = 0.05) {
  if (!on) return;
  try {
    audio ||= new AudioContext();
    if (audio.state === 'suspended') audio.resume();
    const g = audio.createGain();
    const t = audio.currentTime;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.setValueAtTime(vol, t + len - 0.02);
    g.gain.linearRampToValueAtTime(0, t + len);
    g.connect(audio.destination);
    for (const f of list) {
      const o = audio.createOscillator();
      o.type = type;
      o.frequency.value = f;
      o.connect(g);
      o.start(t);
      o.stop(t + len);
    }
  } catch { /* no audio on this device */ }
}
export const tone = (k) => TONES[k] && beep(TONES[k]);

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Colour spreads from the pressed key, then the next page opens.
export function dial(link, key) {
  tone(key);
  link.classList.add('is-pressed');
  const dot = link.matches('.key') ? link : link.querySelector('.key') || link;
  const r = dot.getBoundingClientRect();
  let w = document.getElementById('wipe');
  if (!w) { w = document.createElement('div'); w.id = 'wipe'; document.body.append(w); }
  w.style.setProperty('--wx', `${r.left + r.width / 2}px`);
  w.style.setProperty('--wy', `${r.top + r.height / 2}px`);
  w.style.setProperty('--wc', getComputedStyle(link).getPropertyValue('--c') || '#14181d');
  void w.offsetWidth;
  setTimeout(() => w.classList.add('go'), 90);
  setTimeout(() => { location.href = link.href; }, calm() ? 60 : 470);
}

export function wireKeys({ typing = () => false } = {}) {
  const links = [...document.querySelectorAll('a[data-key]')];
  for (const a of links) {
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.hasAttribute('aria-current')) return;
      e.preventDefault();
      dial(a, a.dataset.key);
    });
  }
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || typing() || /input|textarea|select/i.test(e.target.tagName)) return;
    const a = links.find((l) => l.dataset.key === e.key && !l.hasAttribute('aria-current'));
    if (a) dial(a, e.key);
  });
  // Coming back with the browser's back button must not show a covered page.
  addEventListener('pageshow', () => {
    document.getElementById('wipe')?.remove();
    links.forEach((l) => l.classList.remove('is-pressed'));
  });
}
