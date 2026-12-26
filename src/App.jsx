import { useEffect, useRef, useState } from 'react';
import Topology from './components/Topology.jsx';
import { EMAIL, LINKS, skills, timeline, events, labs, ctfLabs, vmLab } from './data/site.js';
import { certGroups, certCount } from './data/certs.js';

const ext = { target: '_blank', rel: 'noreferrer' };
const labCount = labs.reduce((n, l) => n + l.items.length, 0);

function Nav() {
  const items = [
    ['#experience', 'Experience'],
    ['#work', 'Projects'],
    ['#labs', 'Labs'],
    ['#credentials', 'Credentials'],
    ['#contact', 'Contact'],
  ];
  return (
    <header className="nav">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap nav-row">
        <a className="nav-name" href="#top">Mark Angel Guevarra</a>
        <nav aria-label="Main">
          {items.map(([h, t]) => <a key={h} href={h}>{t}</a>)}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>When the network goes down, I pick up.</h1>
          <p className="lead">
            I’m Mark, a graduating BSIT student in Bulacan, Philippines. I completed a 600-hour
            IT operations and security internship at Telework PH, and I’m looking for a job in IT
            support, networks or junior security.
          </p>
          <p className="actions">
            <a className="btn" href={LINKS.resume} {...ext}>Download resume</a>
            <a className="btn btn-line" href="#contact">Contact Mark</a>
          </p>
        </div>
        <img
          className="hero-photo"
          src="/img/mark-phone.webp"
          width="960"
          height="960"
          fetchPriority="high"
          alt="Mark in a phone booth, holding the receiver to his ear"
        />
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="block wrap" id="experience">
      <h2>Experience</h2>
      <ol className="jobs">
        {timeline.map((t) => (
          <li key={t.what}>
            <p className="when">{t.when}</p>
            <div>
              <h3>{t.what}</h3>
              <p className="where">{t.where}</p>
              <p>{t.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="split">
        <div>
          <h3>What I can help with</h3>
          <dl className="skills">
            {skills.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
        <figure>
          <img src="/img/cisco-congress.webp" width="1080" height="810" loading="lazy" alt="Mark and four other Baliuag University delegates at a table with a laptop and network cables" />
          <figcaption>With the Baliuag University team at the Cisco Networking Academy Student Congress, January 2026.</figcaption>
          <ul className="events">
            {events.map(([d, t]) => <li key={t}><span>{d}</span>{t}</li>)}
          </ul>
        </figure>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="block work" id="work">
      <div className="wrap">
        <h2>Projects</h2>

        <article className="lead-project">
          <a className="shot" href="https://gigpay.tech" {...ext} aria-label="Open GigPay">
            <img src="/img/gigpay.webp" width="1380" height="858" loading="lazy" alt="GigPay home page. Its headline reads: Locked before work. Paid on approval." />
          </a>
          <div className="lead-text">
            <div>
              <h3>GigPay</h3>
              <p>
                Freelancers often finish work and wait to be paid. GigPay locks the client’s money
                in a smart contract before work starts and releases it when the client approves. I
                lead the project and write most of the code: React, Supabase and the Rust contracts.
              </p>
              <p>
                It runs on Stellar Testnet with practice money. The usage figures come from a script
                that reads the chain, and it labels every team and test wallet so anyone can
                check the count.
              </p>
              <p className="links">
                <a href="https://gigpay.tech" {...ext}>Live app</a>
                <a href="https://github.com/MarkAngelGuevarra/gigpay" {...ext}>Code</a>
                <a href="https://github.com/MarkAngelGuevarra/gigpay/blob/main/EVIDENCE_TABLE.md" {...ext}>On-chain evidence</a>
              </p>
            </div>
            <table>
              <caption>GigPay in numbers</caption>
              <tbody>
                <tr><th scope="row">Escrows created on Testnet</th><td>75</td></tr>
                <tr><th scope="row">Between outside wallets, duplicates removed</th><td>21</td></tr>
                <tr><th scope="row">Of those, paid out</th><td>19</td></tr>
                <tr><th scope="row">Automated app tests</th><td>352</td></tr>
                <tr><th scope="row">Smart contract tests</th><td>48</td></tr>
              </tbody>
              <tfoot><tr><td colSpan="2">Escrows as of 17 November 2026</td></tr></tfoot>
            </table>
          </div>
        </article>

        <article className="project">
          <pre className="ios" tabIndex={0} aria-label="Example output from SorobanAuditor">{`$ python soroban_auditor.py vulnerable_contract.rs

TOTAL ISSUES: 4
CRITICAL: 0  HIGH: 3  MEDIUM: 1  LOW: 0

[01] SOROB-002  Missing Authorization Check
     Severity : HIGH
     CWE Ref  : CWE-862
     Location : Line 29
     Fix      : Add caller.require_auth();`}</pre>
          <div>
            <h3>SorobanAuditor</h3>
            <p>
              A Python command-line tool that reads Stellar smart contracts and flags five common
              mistakes, such as hardcoded secrets and functions anyone can call. Each finding
              gives the line, the matching CWE number and a fix.
            </p>
            <p className="links"><a href="https://github.com/MarkAngelGuevarra/soroban-auditor" {...ext}>Code</a></p>
          </div>
        </article>

        <article className="project">
          <img src="/img/mms.webp" width="1024" height="490" loading="lazy" alt="Request calendar in the maintenance system" />
          <div>
            <h3>Campus maintenance desk</h3>
            <p>
              A ticketing prototype for Baliuag University. Students and faculty report a broken
              light or a dead projector, then follow the request. Facilities staff get their own
              view with a queue, calendar and messages.
            </p>
            <p className="links">
              <a href="https://mms-prototype-liart.vercel.app" {...ext}>Prototype</a>
              <a href="https://github.com/MarkAngelGuevarra/mms-prototype" {...ext}>Code</a>
            </p>
          </div>
        </article>

        <article className="project">
          <img src="/img/klasspay.webp" width="724" height="346" loading="lazy" alt="KlassPay home page" />
          <div>
            <h3>KlassPay</h3>
            <p>
              Bill splitting for classmates. Contributors pay into a shared contract and the app
              covers their network fee, so nobody has to buy crypto just to chip in. A finalist
              submission for APAC Stellar Demo Day Manila in July 2026.
            </p>
            <p className="links">
              <a href="https://klass-pay.vercel.app" {...ext}>Demo</a>
              <a href="https://dev.to/markyy0411/building-klasspay-a-gasless-split-payment-engine-on-stellar-soroban-85p" {...ext}>How I built it</a>
            </p>
          </div>
        </article>

        <article className="project text-only">
          <div>
            <h3>Pulong Palazan Alert</h3>
            <p>
              My capstone, built by a team of four for a flood-prone barangay in Candaba, Pampanga.
              Residents report a problem from their Android phone with a photo and location, then
              follow it from pending to resolved. Officials post announcements in the same app.
              Built with Kotlin and Firebase.
            </p>
            <p>
              Forty residents and barangay staff tried it and rated it 3.35 out of 4 for usefulness
              and ease of use. Ten IT professionals rated its software quality 3.39 out of 4.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

function Labs() {
  return (
    <section className="block wrap" id="labs">
      <h2>{labCount} finished Cisco labs</h2>
      <p className="intro">
        Every one is a Packet Tracer file you can download, open and check.
      </p>
      <div className="labs">
        {labs.map((l) => (
          <div key={l.name}>
            <h3><a href={l.href} {...ext}>{l.name}</a></h3>
            <ul>{l.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="intro">
        I designed and solved three Capture the Flag challenges in Packet Tracer: recovering a
        lost router password, investigating an undocumented router, and repairing VLANs and
        routing.{' '}
        <a href={ctfLabs} {...ext}>See the challenges</a>
      </p>
      <p className="intro">
        I also keep a VirtualBox security lab: Security Onion for monitoring, Kali and
        Parrot for testing, and Metasploitable2 and OWASP BWA as safe targets.{' '}
        <a href={vmLab} {...ext}>See the lab setup</a>
      </p>
    </section>
  );
}

function Credentials() {
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  useEffect(() => {
    if (open && ref.current && !ref.current.open) ref.current.showModal();
  }, [open]);

  return (
    <section className="block creds" id="credentials">
      <div className="wrap">
        <h2>{certCount} certificates</h2>
        <p className="intro">Select one to see the certificate and check it with the issuer.</p>
        <div className="directory">
          {certGroups.map((g) => (
            <div className="dir-group" key={g.name}>
              <h3>{g.name}</h3>
              <ul>
                {g.certs.map((cert) => (
                  <li key={cert.title}>
                    <button type="button" onClick={() => setOpen(cert)}>
                      <span className="dir-title">{cert.title}</span>
                      <span className="dir-dots" aria-hidden="true" />
                      <span className="dir-issuer">{cert.issuer}, {cert.date}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <dialog
        ref={ref}
        aria-labelledby="cert-title"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === ref.current && ref.current.close()}
      >
        {open && (
          <div className="cert">
            <img src={open.img} alt={`Certificate: ${open.title}, ${open.issuer}`} />
            <h3 id="cert-title">{open.title}</h3>
            <p>{open.issuer}, {open.date}</p>
            {open.id && <p className="cert-id">Credential ID {open.id}</p>}
            <p className="actions">
              {open.url && <a className="btn" href={open.url} {...ext}>{open.via}</a>}
              <button type="button" className="btn btn-line" onClick={() => ref.current.close()}>Close</button>
            </p>
          </div>
        )}
      </dialog>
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
    } catch {
      setState('failed');
    }
  };
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Need someone on the line?</h2>
          <p className="lead">
            Tell me about the role, the team and when you need someone to start.
          </p>
          <ul className="reach">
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
          <button className="btn" type="submit" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending message' : 'Send message'}
          </button>
          <p className="form-note" role="status">
            {state === 'sent' && 'Message sent. I’ll reply by email.'}
            {state === 'failed' && <>The message didn’t send. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> instead.</>}
          </p>
        </form>
      </div>
      <footer className="wrap foot">
        <p>Mark Angel Guevarra, 2026</p>
        <p><a href="https://github.com/MarkAngelGuevarra/stellar-portfolio" {...ext}>Source code for this site</a></p>
      </footer>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Topology email={EMAIL} />
        <Experience />
        <Work />
        <Labs />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
