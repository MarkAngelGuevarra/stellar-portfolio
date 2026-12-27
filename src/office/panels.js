import { EMAIL, LINKS, jobs, projects } from '../data/site.js';
import { labGroups, labCount, LAB_BASE } from '../data/labs.js';
import { certGroups } from '../data/certs.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const a = (t, h) => `<a href="${esc(h)}"${/^https?:|\.pdf$/.test(h) ? ' target="_blank" rel="noreferrer"' : ''}>${esc(t)}</a>`;

export const panels = {
  experience: ['Mark’s desk', () => jobs.map((j) => `<section><p class="when">${esc(j.when)}</p><h3>${esc(j.what)}</h3><p>${esc(j.where)}</p><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></section>`).join('') + `<p>${a('Download my resume', LINKS.resume)}</p>`],
  projects: ['Server room', () => '<p>Five racks, five projects.</p>' + projects.map((p) => `<section>${p.img ? `<img src="${p.img[0]}" width="${p.img[1]}" height="${p.img[2]}" alt="${esc(p.img[3])}">` : ''}<p class="when">${esc(p.status)}</p><h3>${esc(p.name)}</h3><p><b>${esc(p.line)}</b></p><p>${esc(p.text[0])}</p>${p.facts ? `<ul>${p.facts.map(([n, t]) => `<li>${esc(n)} ${esc(t)}</li>`).join('')}</ul>` : ''}${p.links.length ? `<p class="plinks">${p.links.map(([t, h]) => a(t, h)).join(' ')}</p>` : ''}</section>`).join('')],
  labs: ['Lab bench', () => `<p>${labCount} Cisco Packet Tracer files. The light shows the result: green is finished, amber is unfinished or below full marks.</p>` + labGroups.map((g) => `<section><h3>${esc(g.name)}</h3>${g.note ? `<p>${esc(g.note)}</p>` : ''}<ul class="leds">${g.labs.map((l) => `<li><i class="${l[2]}"></i><span>${a(l[0], LAB_BASE + l[3])}, ${esc(l[1])}</span></li>`).join('')}</ul></section>`).join('')],
  certificates: ['Certificate wall', () => certGroups.map((g) => `<section><h3>${esc(g.name)}</h3><ul>${g.certs.map((c) => `<li>${c.url ? a(c.title, c.url) : esc(c.title)}, ${esc(c.issuer)}, ${esc(c.date)}</li>`).join('')}</ul></section>`).join('') + `<p>${a('See the certificates themselves', '/professional/#certificates')}</p>`],
  contact: ['Phone booth', () => `<p>You found the phone. I’m looking for work in IT support, networks or junior security.</p><ul class="big"><li>${a(EMAIL, `mailto:${EMAIL}`)}</li><li>${a('LinkedIn', LINKS.linkedin)}</li><li>${a('GitHub', LINKS.github)}</li><li>${a('Leave a message', '/professional/#contact')}</li></ul>`],
  done: ['All links are up', () => `<p>Your shift is over, and the sun is out. Five out of five links restored.</p><p>I’d like to take the next one, on your network.</p><ul class="big"><li>${a('Email me', `mailto:${EMAIL}`)}</li><li>${a('Download my resume', LINKS.resume)}</li><li>${a('See everything on one page', '/professional/')}</li></ul>`],
};
