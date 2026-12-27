import { useEffect, useRef, useState } from 'react';
import { NAME, EMAIL, LINKS, modes, jobs, skills, projects, events } from '../data/site.js';
import { labGroups, labCount, LAB_BASE } from '../data/labs.js';
import { certGroups } from '../data/certs.js';
import { hangWire } from './spine.js';
import { wireKeys } from '../shared/phone.js';

const ext = { target: '_blank', rel: 'noreferrer' };

function Nav() {
  return (
    <header className="nav">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap nav-row">
        <a className="nav-name" href="/">{NAME}</a>
        <nav aria-label="Sections">
          {[['#experience', 'Experience'], ['#projects', 'Projects'], ['#labs', 'Labs'], ['#certificates', 'Certificates'], ['#contact', 'Contact']].map(([h, t]) => <a key={h} href={h}>{t}</a>)}
        </nav>
        <nav className="switch" aria-label="Change view">
          {modes.map((m) => (
            <a key={m.key} className={`key ${m.pair}`} data-key={m.key} href={m.href} title={m.name} aria-label={`${m.key}, ${m.name}`} aria-current={m.key === '1' ? 'page' : undefined}>{m.key}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div>
        <h1>IT support, networks and security.</h1>
        <p className="lead">
          I’m Mark, a graduating BSIT student at Baliuag University. I finished a 600-hour internship
          helping keep a 24/7 call center’s computers and network running, and I’m ready to do that for your team.
        </p>
        <p className="actions">
          <a className="btn" href={LINKS.resume} {...ext}>Download resume</a>
          <a className="btn outline" href="#contact">Contact me</a>
        </p>
      </div>
      <div className="card">
        <img src="/img/mark-face.webp" width="560" height="560" alt="Mark, wearing glasses, on the phone" />
        <dl>
          <div><dt>Looking for</dt><dd>IT support, network or junior security role</dd></div>
          <div><dt>Based in</dt><dd>Bulacan, Philippines</dd></div>
          <div><dt>Graduating</dt><dd>September 2027</dd></div>
        </dl>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <ol className="jobs">
        {jobs.map((j) => (
          <li key={j.what}>
            <p className="when">{j.when}</p>
            <div>
              <h3>{j.what}</h3>
              <p className="where">{j.where}</p>
              {j.points.length > 1 ? <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul> : <p>{j.points[0]}</p>}
            </div>
          </li>
        ))}
      </ol>
      <dl className="skills">
        {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  );
}

function Visual({ p }) {
  if (p.img) return <img src={p.img[0]} width={p.img[1]} height={p.img[2]} alt={p.img[3]} loading="lazy" />;
  if (p.code) return <pre tabIndex={0} aria-label={`Example output from ${p.name}`}>{p.code}</pre>;
  return (
    <div className="ratings">
      {p.ratings.map(([t, n]) => (
        <div key={t}>
          <p><strong>{n}</strong> out of 4</p>
          <span className="bar"><i style={{ width: `${(n / 4) * 100}%` }} /></span>
          <p className="bar-label">{t}</p>
        </div>
      ))}
    </div>
  );
}

function Projects() {
  const [first, ...rest] = projects;
  const Text = ({ p }) => (
    <>
      <p className="status">{p.status}</p>
      <h3>{p.name}</h3>
      <p className="line">{p.line}</p>
      {p.text.map((t) => <p key={t}>{t}</p>)}
      {p.facts && <dl className="facts">{p.facts.map(([n, t]) => <div key={t}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>}
      {p.links.length > 0 && <p className="links">{p.links.map(([t, h]) => <a key={h} href={h} {...ext}>{t}</a>)}</p>}
    </>
  );
  return (
    <section id="projects">
      <h2>Projects</h2>
      <article className="lead-project">
        <Visual p={first} />
        <div className="lead-text"><Text p={first} /></div>
      </article>
      <div className="more">
        {rest.map((p) => (
          <article key={p.id} id={p.id}>
            <div className="visual"><Visual p={p} /></div>
            <div><Text p={p} /></div>
          </article>
        ))}
      </div>
    </section>
  );
}

const ports = labGroups.flatMap((g) => g.labs.map((l) => ({ g: g.name, t: l[0], r: l[1], s: l[2], h: LAB_BASE + l[3] })));
const upCount = ports.filter((p) => p.s === 'up').length;
const partCount = ports.filter((p) => p.s === 'part').length;

function Labs() {
  const start = ports.findIndex((p) => p.t === 'GRE over IPsec');
  const [at, setAt] = useState(start);
  const now = ports[at];
  let n = 0;
  return (
    <section id="labs">
      <h2>Every lab has a port</h2>
      <p className="intro">
        These are my {labCount} Cisco Packet Tracer files. Green means finished, amber means unfinished or below full
        marks, and I left those in on purpose. Pick a port to see the lab and its score.
      </p>
      <div className="panel">
        {labGroups.map((g) => (
          <fieldset key={g.name}>
            <legend>{g.name}</legend>
            <div className="ports">
              {g.labs.map((l) => {
                const i = n++;
                return (
                  <button key={l[3]} type="button" className={`port ${l[2]}`} aria-pressed={i === at} aria-label={`${l[0]}, ${l[1]}`} onClick={() => setAt(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setAt(i)} onFocus={() => setAt(i)}>
                    <i aria-hidden="true" />
                    <span aria-hidden="true">{i + 1}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
        <div className="readout" aria-live="polite">
          <span className={`lamp ${now.s}`} aria-hidden="true" />
          <p><b>{now.t}</b><span>{now.g}, {now.r}</span></p>
          <a href={now.h} {...ext}>Open lab notes</a>
        </div>
      </div>
      <p className="tally">
        <span><i className="lamp up" /> {upCount} finished</span>
        <span><i className="lamp part" /> {partCount} unfinished or below full marks</span>
        <span><i className="lamp off" /> {labCount - upCount - partCount} not scored</span>
        <a href={LINKS.labs} {...ext}>See the whole repository</a>
      </p>
    </section>
  );
}

function Certificates() {
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  useEffect(() => { if (open && ref.current && !ref.current.open) ref.current.showModal(); }, [open]);
  return (
    <section id="certificates">
      <h2>Certificates</h2>
      <p className="intro">Select one to see the certificate and check it with the issuer.</p>
      <div className="directory">
        {certGroups.map((g) => (
          <div key={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.certs.map((c) => (
                <li key={c.title}>
                  {c.img
                    ? <button type="button" onClick={() => setOpen(c)}><span>{c.title}</span><i /><small>{c.issuer}, {c.date}</small></button>
                    : <p><span>{c.title}</span><i /><small>{c.issuer}, {c.date}</small></p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <dialog ref={ref} aria-labelledby="cert-title" onClose={() => setOpen(null)} onClick={(e) => e.target === ref.current && ref.current.close()}>
        {open && (
          <div className="cert">
            <img src={open.img} alt={`Certificate: ${open.title}, ${open.issuer}`} />
            <h3 id="cert-title">{open.title}</h3>
            <p>{open.issuer}, {open.date}</p>
            {open.id && <p className="cert-id">Credential ID {open.id}</p>}
            <p className="actions">
              {open.url && <a className="btn" href={open.url} {...ext}>{open.via}</a>}
              <button type="button" className="btn outline" onClick={() => ref.current.close()}>Close</button>
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}

function Community() {
  return (
    <section className="community" id="community">
      <figure>
        <img src="/img/cisco-congress.webp" width="1080" height="810" loading="lazy" alt="Mark and four other Baliuag University delegates at a table with a laptop and network cables" />
        <figcaption>With the Baliuag University team at the Cisco Networking Academy Student Congress, January 2026.</figcaption>
      </figure>
      <div>
        <h2>Outside class</h2>
        <ul>{events.map(([d, t]) => <li key={t}><b>{d}</b>{t}</li>)}</ul>
      </div>
    </section>
  );
}

function Contact() {
  const [state, setState] = useState('idle');
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState('sent');
    } catch { setState('failed'); }
  };
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div>
          <h2>Leave a message.</h2>
          <p className="lead">Tell me about the role, the team and when you need someone to start.</p>
          <ul>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={LINKS.linkedin} {...ext}>LinkedIn</a></li>
            <li><a href={LINKS.github} {...ext}>GitHub</a></li>
            <li><a href={LINKS.devto} {...ext}>Articles on DEV</a></li>
            <li><a href={LINKS.resume} {...ext}>Resume (PDF)</a></li>
          </ul>
        </div>
        <form onSubmit={submit}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" required />
          <label htmlFor="email">Your email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required />
          <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending message' : 'Send message'}</button>
          <p className="note" role="status">
            {state === 'sent' && 'Message sent. I’ll reply by email.'}
            {state === 'failed' && <>The message didn’t send. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> instead.</>}
          </p>
        </form>
      </div>
      <footer className="wrap">
        <p>{NAME}, 2026</p>
        <p><a href={LINKS.source} {...ext}>Source code for this site</a></p>
      </footer>
    </section>
  );
}

let ready = false;
export default function Pro() {
  useEffect(() => {
    hangWire();
    if (!ready) wireKeys();
    ready = true;
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: 'instant' });
  }, []);
  return (
    <>
      <Nav />
      <main id="main">
        <div className="wrap body">
          <div className="spine" aria-hidden="true"><i /></div>
          <Hero />
          <Experience />
          <Projects />
          <Labs />
          <Certificates />
          <Community />
        </div>
        <Contact />
      </main>
    </>
  );
}
