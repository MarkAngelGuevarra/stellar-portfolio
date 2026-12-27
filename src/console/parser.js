// Works like the real thing: any short form is fine as long as only one command matches it.
export function parse(tree, line) {
  const words = [...line.matchAll(/\S+/g)].map((m) => ({ w: m[0], at: m.index }));
  let node = tree;
  const path = [];
  for (let i = 0; i < words.length; i++) {
    const { w, at } = words[i];
    if (w === '?') return { help: options(node), path };
    if (w.endsWith('?')) return { help: options(node).filter(([k]) => k.startsWith(w.slice(0, -1).toLowerCase())), path };
    const subs = node.sub || {};
    const low = w.toLowerCase();
    const hits = Object.keys(subs).filter((k) => !k.startsWith('<') && k.startsWith(low));
    const exact = hits.includes(low) ? [low] : hits;
    if (exact.length > 1) return { error: 'ambiguous', text: line };
    if (exact.length === 1) { node = subs[exact[0]]; path.push(exact[0]); continue; }
    const free = Object.keys(subs).find((k) => k.startsWith('<'));
    if (free) return { run: subs[free].run, args: words.slice(i).map((x) => x.w), path };
    return { error: 'invalid', at };
  }
  if (node.run) return { run: node.run, args: [], path };
  return { error: 'incomplete' };
}

export const options = (node) => Object.entries(node.sub || {}).filter(([, v]) => !v.hidden).map(([k, v]) => [k, v.help || '']).concat(node.run && node.sub ? [['<cr>', '']] : []);

export function complete(tree, line) {
  const words = line.trimStart().split(/\s+/);
  let node = tree;
  for (const w of words.slice(0, -1)) {
    const subs = Object.keys(node.sub || {});
    const hits = subs.filter((k) => k.startsWith(w.toLowerCase()));
    const k = subs.includes(w.toLowerCase()) ? w.toLowerCase() : hits.length === 1 ? hits[0] : null;
    if (!k) return line;
    node = node.sub[k];
  }
  const last = words[words.length - 1].toLowerCase();
  const hits = Object.keys(node.sub || {}).filter((k) => !k.startsWith('<') && k.startsWith(last));
  if (!last || hits.length !== 1) return line;
  return [...words.slice(0, -1), hits[0]].join(' ') + ' ';
}
