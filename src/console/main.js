import '../shared/base.css';
import '@fontsource-variable/martian-mono/wght.css';
import './console.css';
import { inject } from '../shared/insights.js';
import { wireKeys, dial, beep } from '../shared/phone.js';
import { parse, complete, options } from './parser.js';
import { tree } from './commands.js';

const log = document.getElementById('log');
const form = document.getElementById('line');
const input = document.getElementById('cmd');
const promptEl = document.getElementById('prompt');
const main = document.querySelector('main');
const past = [];
let at = 0, busy = false, prompt = 'mark-r1>';
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const piece = (p) => {
  if (Array.isArray(p)) { const b = document.createElement('b'); b.textContent = p[1]; return b; }
  if (p && p.href) {
    const a = document.createElement('a');
    a.textContent = p.text;
    a.href = p.href;
    if (/^https?:|\.pdf$/.test(p.href)) { a.target = '_blank'; a.rel = 'noreferrer'; }
    return a;
  }
  return document.createTextNode(String(p));
};
const sh = {
  print(parts, cls) {
    const el = document.createElement('p');
    if (cls) el.className = cls;
    (Array.isArray(parts) ? parts : [parts]).forEach((p) => el.append(piece(p)));
    if (!el.textContent) el.append('\u00a0');
    if (parts === '') el.textContent = '';
    log.append(el);
    sh.scroll();
    return el;
  },
  table(head, rows, commandCol = -1) {
    const box = document.createElement('div');
    box.className = 'tbl';
    const t = document.createElement('table');
    const h = t.createTHead().insertRow();
    head.forEach((c) => { const th = document.createElement('th'); th.scope = 'col'; th.textContent = c; h.append(th); });
    const b = t.createTBody();
    rows.forEach((r) => {
      const tr = b.insertRow();
      r.forEach((c, i) => {
        const td = tr.insertCell();
        if (i === commandCol) td.append(button(c)); else td.append(piece(c));
        if (/^(up|down|completed|administratively down|waiting)/.test(c)) td.className = /^(down|waiting)/.test(c) ? 'warn' : '';
      });
    });
    box.append(t);
    log.append(box);
    sh.scroll();
  },
  scroll: () => { main.scrollTop = main.scrollHeight; },
  clear: () => { log.textContent = ''; },
  wait: (ms) => new Promise((r) => setTimeout(r, calm.matches ? 0 : ms)),
  history: () => past,
  setPrompt: (p) => { prompt = p; promptEl.textContent = p; },
  isEnabled: () => prompt.endsWith('#'),
  go(href) { const a = document.createElement('a'); a.href = href; a.className = 'green'; a.style.cssText = 'position:fixed;left:3rem;bottom:3rem'; document.body.append(a); dial(a, '2'); },
  help() { list(options(tree)); sh.print('Short forms work too: sh ip int br. Press Tab to finish a word, or type ? after a command.'); },
  boot,
};

function list(items) {
  const dl = document.createElement('dl');
  items.forEach(([k, v]) => { const a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v; dl.append(a, b); });
  log.append(dl);
  sh.scroll();
}
function button(cmd) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = cmd;
  b.addEventListener('click', () => run(cmd));
  return b;
}

async function run(line) {
  if (busy) return;
  sh.print([['b', prompt], ' ' + line], 'typed');
  const text = line.trim();
  if (!text) return;
  past.push(text);
  at = past.length;
  busy = true;
  form.hidden = true;
  const r = parse(tree, line);
  try {
    if (r.help) r.help.length ? list(r.help) : sh.print('% Unrecognized command');
    else if (r.error === 'ambiguous') sh.print(`% Ambiguous command:  "${r.text}"`);
    else if (r.error === 'incomplete') sh.print('% Incomplete command. Type ? after it to see what comes next.');
    else if (r.error === 'invalid') {
      sh.print(' '.repeat(prompt.length + 1 + r.at) + '^', 'caret');
      sh.print(`% Invalid input detected at '^' marker. Type ? for a list.`);
      beep([220], 0.09, 'square', 0.015);
    } else await r.run(sh, r.args);
  } finally {
    busy = false;
    form.hidden = false;
    sh.scroll();
    if (matchMedia('(hover: hover)').matches) input.focus({ preventScroll: true });
  }
}

form.addEventListener('submit', (e) => { e.preventDefault(); const v = input.value; input.value = ''; run(v); });
input.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' && at > 0) { e.preventDefault(); input.value = past[--at]; }
  else if (e.key === 'ArrowDown') { e.preventDefault(); at = Math.min(past.length, at + 1); input.value = past[at] || ''; }
  else if (e.key === 'Tab' && !e.shiftKey && input.value.trim()) { const v = complete(tree, input.value); if (v !== input.value) { e.preventDefault(); input.value = v; } }
  else if (e.key === '?' && !e.ctrlKey) {
    // A real router answers the moment you press the question mark.
    e.preventDefault();
    const v = input.value;
    const r = parse(tree, v + '?');
    sh.print([['b', prompt], ' ' + v + '?'], 'typed');
    r.help?.length ? list(r.help) : sh.print('% Unrecognized command');
  } else if (e.key.toLowerCase() === 'l' && e.ctrlKey) { e.preventDefault(); sh.clear(); }
});
main.addEventListener('click', (e) => { if (!e.target.closest('a,button,input') && !String(getSelection())) input.focus(); });

const chips = [['show ip interface brief', 'sh ip int br'], ['show experience'], ['show projects'], ['show labs security'], ['traceroute'], ['ping gigpay.tech'], ['show contact']];
document.getElementById('chips').append(...chips.map(([c, short]) => { const b = button(c); if (short) { b.textContent = short; } return b; }));

async function boot() {
  sh.clear();
  sh.setPrompt('mark-r1>');
  form.hidden = true;
  for (const [l, ms] of [['System Bootstrap, version 2026.12', 90], ['Self decompressing the image: ##################### [OK]', 260], ['', 40], ['mark-r1 con0 is now available', 160], ['', 0]]) { sh.print(l); await sh.wait(ms); }
  sh.print('This router belongs to Mark Angel Guevarra. Ask it about his work.', 'motd');
  sh.print(['Type ', ['b', '?'], ' for a list, or tap a command below. If you know Cisco IOS, your short forms work here.']);
  sh.print('');
  form.hidden = false;
  if (matchMedia('(hover: hover)').matches) input.focus();
}
wireKeys({ typing: () => document.activeElement === input });
boot().then(() => run('show ip interface brief'));
inject();
