// A small link-state model: every router knows every link, and the best path
// is the one with the lowest total cost. Same idea as OSPF, in ~40 lines.
export const LINKS = [
  { id: 'r1r2', a: 'R1', b: 'R2', cost: 10, net: '10.0.12.0/30' },
  { id: 'r2r4', a: 'R2', b: 'R4', cost: 10, net: '10.0.24.0/30' },
  { id: 'r1r3', a: 'R1', b: 'R3', cost: 10, net: '10.0.13.0/30' },
  { id: 'r3r4', a: 'R3', b: 'R4', cost: 20, net: '10.0.34.0/30' },
  { id: 'r2r3', a: 'R2', b: 'R3', cost: 5, net: '10.0.23.0/30' },
];

export function shortestPath(cut, from = 'R1', to = 'R4') {
  const dist = { [from]: 0 };
  const prev = {};
  const open = new Set(['R1', 'R2', 'R3', 'R4']);
  while (open.size) {
    let at = null;
    for (const n of open) if (dist[n] !== undefined && (at === null || dist[n] < dist[at])) at = n;
    if (at === null) break;
    open.delete(at);
    for (const l of LINKS) {
      if (cut.includes(l.id) || (l.a !== at && l.b !== at)) continue;
      const next = l.a === at ? l.b : l.a;
      const d = dist[at] + l.cost;
      if (dist[next] === undefined || d < dist[next]) {
        dist[next] = d;
        prev[next] = { node: at, link: l.id };
      }
    }
  }
  if (dist[to] === undefined) return null;
  const nodes = [to];
  const links = [];
  while (nodes[0] !== from) {
    const p = prev[nodes[0]];
    nodes.unshift(p.node);
    links.unshift(p.link);
  }
  return { nodes, links, cost: dist[to] };
}

// "O 10.4.0.0/24 [110/21] via 10.0.12.2": the line R1 would print.
export function routeLine(path) {
  if (!path) return '% Network not in table';
  const first = LINKS.find((l) => l.id === path.links[0]);
  return `O  10.4.0.0/24 [110/${path.cost + 1}] via ${first.net.replace('.0/30', '.2')}`;
}
