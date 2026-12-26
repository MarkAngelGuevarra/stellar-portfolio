import { useEffect, useMemo, useState } from 'react';
import { LINKS, shortestPath, routeLine } from '../lib-topology.js';

const WIDE = {
  box: [1200, 430],
  at: { you: [70, 300], R1: [290, 300], R2: [560, 130], R3: [560, 372], R4: [850, 250], mark: [1110, 250] },
};
const TALL = {
  box: [360, 600],
  at: { you: [62, 540], R1: [180, 450], R2: [70, 290], R3: [290, 290], R4: [180, 140], mark: [298, 60] },
};

const seg = (p, q) => `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`;

function Cable({ link, p, q, isCut, onRoute, onToggle }) {
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const u = [(q[0] - p[0]) / len, (q[1] - p[1]) / len];
  const gap = 30;
  const e1 = [mid[0] - u[0] * gap, mid[1] - u[1] * gap];
  const e2 = [mid[0] + u[0] * gap, mid[1] + u[1] * gap];
  const label = `Cable ${link.a} to ${link.b}, cost ${link.cost}. ${isCut ? 'Cut. Press to repair.' : 'Working. Press to cut.'}`;
  return (
    <g
      className={`cable${isCut ? ' is-cut' : ''}${onRoute ? ' on-route' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={isCut}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
    >
      <path className="cable-hit" d={seg(p, q)} />
      {isCut ? (
        <>
          <path className="cable-line" d={seg(p, e1)} />
          <path className="cable-line" d={seg(e2, q)} />
          {[[e1, 1], [e2, -1]].map(([e, dir]) =>
            [-0.6, 0, 0.6].map((spread) => (
              <path
                key={`${dir}${spread}`}
                className="fray"
                d={seg(e, [
                  e[0] + dir * u[0] * 13 - u[1] * spread * 13,
                  e[1] + dir * u[1] * 13 + u[0] * spread * 13,
                ])}
              />
            ))
          )}
        </>
      ) : (
        <>
          <path className="cable-line" d={seg(p, q)} />
          <g transform={`translate(${mid[0]} ${mid[1]})`} className="cost">
            <circle r="17" />
            <text dy="5.5">{link.cost}</text>
          </g>
        </>
      )}
    </g>
  );
}

function Router({ at, name, active }) {
  return (
    <g transform={`translate(${at[0]} ${at[1]})`} className={`router${active ? ' is-active' : ''}`}>
      <circle r="33" />
      <text dy="7">{name}</text>
    </g>
  );
}

export default function Topology({ email }) {
  const [cut, setCut] = useState([]);
  const [tunnel, setTunnel] = useState(true);
  const [layout, setLayout] = useState(WIDE);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const pick = () => setLayout(mq.matches ? TALL : WIDE);
    pick();
    mq.addEventListener('change', pick);
    return () => mq.removeEventListener('change', pick);
  }, []);

  const path = useMemo(() => shortestPath(cut), [cut]);
  const { at, box } = layout;
  const toggle = (id) => setCut((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  const route = path ? ['you', ...path.nodes, 'mark'].map((n) => at[n]) : null;
  const line = (pts) => `M${pts.map((p) => p.join(' ')).join('L')}`;
  const routeD = route && line(route);
  const tunnelD = path && line(path.nodes.map((n) => at[n]));

  let status;
  if (!path) status = 'No route left. This is the part where you call someone.';
  else if (cut.length === 0) status = `Traffic takes ${path.nodes.join(', ')}. Total cost ${path.cost}, the cheapest way through.`;
  else status = `Still connected. Traffic now takes ${path.nodes.join(', ')} at cost ${path.cost}.`;

  return (
    <section className="topo" id="network" aria-labelledby="topo-title">
      <div className="wrap topo-head">
        <h2 id="topo-title">Go ahead, cut a cable.</h2>
        <p>
          This network connects you to me. Select any numbered line to cut it, and traffic
          finds another way through, the way OSPF does in the four-router lab I built in Packet Tracer.
        </p>
      </div>

      <div className="wrap topo-stage">
        <svg viewBox={`0 0 ${box[0]} ${box[1]}`} role="group" aria-label="Network between you and Mark. Each cable can be cut or repaired.">
          <path className="cord" d={seg(at.mark, [at.mark[0], -4])} />
          <path className="cable-line fixed" d={seg(at.you, at.R1)} />
          <path className="cable-line fixed" d={seg(at.R4, at.mark)} />

          {routeD && <path className="route" d={routeD} />}
          {routeD && <path className="packets" d={routeD} />}
          {tunnelD && tunnel && (
            <>
              <path className="sheath" d={tunnelD} />
              <path className="sheath-in" d={tunnelD} />
              <path className="packets sealed" d={tunnelD} />
            </>
          )}

          {LINKS.map((l) => (
            <Cable
              key={l.id}
              link={l}
              p={at[l.a]}
              q={at[l.b]}
              isCut={cut.includes(l.id)}
              onRoute={path?.links.includes(l.id)}
              onToggle={() => toggle(l.id)}
            />
          ))}
          {['R1', 'R2', 'R3', 'R4'].map((r) => (
            <Router key={r} at={at[r]} name={r} active={path?.nodes.includes(r)} />
          ))}

          <g transform={`translate(${at.you[0]} ${at.you[1]})`} className="endpoint">
            <rect x="-46" y="-28" width="92" height="56" rx="5" />
            <text dy="7">You</text>
          </g>
          <g transform={`translate(${at.mark[0]} ${at.mark[1]})`} className={`endpoint${path ? '' : ' is-down'}`}>
            <rect x="-50" y="-28" width="100" height="56" rx="5" />
            <text dy="7">Mark</text>
          </g>
        </svg>
      </div>

      <div className="wrap topo-read">
        <div>
          <p className="topo-status" aria-live="polite">{status}</p>
          {!path && <a className="btn" href={`mailto:${email}`}>Email Mark instead</a>}
          {cut.length > 0 && (
            <button type="button" className="btn btn-line" onClick={() => setCut([])}>
              Repair all cables
            </button>
          )}
        </div>
        <div>
          <label className="switch">
            <input type="checkbox" checked={tunnel} onChange={(e) => setTunnel(e.target.checked)} />
            <span>IPsec tunnel between R1 and R4</span>
          </label>
          <pre className="ios" tabIndex={0} aria-label="Router output">
            {`R1# show ip route ospf\n${routeLine(path)}\n\nWhat a wiretap reads:\n`}
            {!path
              ? 'nothing, the line is dead'
              : tunnel
                ? 'ESP 10.1.0.1 > 10.4.0.1  spi 0x5c1e07a2\n8f 3a c1 90 4e d7 02 bb 61 fe 1d 7c'
                : 'GET /resume.pdf HTTP/1.1\nHost: mark.lab  (anyone can read this)'}
          </pre>
        </div>
      </div>
    </section>
  );
}
