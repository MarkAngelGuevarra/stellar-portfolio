import { EMAIL, LINKS, jobs, skills, projects, events } from '../data/site.js';
import { labGroups, labCount, LAB_BASE } from '../data/labs.js';
import { certGroups } from '../data/certs.js';

const pad = (s, n) => String(s).padEnd(n);
const link = (text, href) => ({ text, href });
const certTotal = certGroups.reduce((n, g) => n + g.certs.length, 0);
const all = labGroups.flatMap((g) => g.labs);
const up = all.filter((l) => l[2] === 'up').length;
const manila = () => new Date().toLocaleString('en-GB', { timeZone: 'Asia/Manila', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });

const showProject = (p) => (sh) => {
  sh.print([['b', p.name], `, ${p.line}`]);
  sh.print(`  Status: ${p.status}`);
  p.text.forEach((t) => sh.print('  ' + t));
  p.facts?.forEach(([n, t]) => sh.print(`  ${n} ${t}`));
  p.ratings?.forEach(([t, n]) => sh.print(`  ${n} out of 4: ${t}`));
  p.links.forEach(([t, h]) => sh.print(['  ', link(t, h)]));
};
const projectKey = (p) => ({ auditor: 'sorobanauditor', palazan: 'palazan-alert', mms: 'maintenance-desk' }[p.id] || p.id);

const labKeys = { Routing: 'routing', Switching: 'switching', Security: 'security', Services: 'services', 'Capture the flag': 'ctf', 'Office practice': 'office' };

const hosts = { 'gigpay.tech': 'https://gigpay.tech/', 'klass-pay.vercel.app': 'https://klass-pay.vercel.app/', 'mms-prototype-liart.vercel.app': 'https://mms-prototype-liart.vercel.app/' };

async function ping(sh, [host = 'gigpay.tech']) {
  const url = hosts[host.toLowerCase()];
  if (!url) {
    sh.print(`% Unrecognized host or address, or it is not mine to knock on.`);
    sh.print(`  Try: ${Object.keys(hosts).join(', ')}`);
    return;
  }
  sh.print('Type escape sequence to abort.');
  sh.print(`Sending 5 real HTTPS requests to ${host}, timeout is 4 seconds:`);
  const row = sh.print('');
  const times = [];
  for (let i = 0; i < 5; i++) {
    const t = performance.now();
    try {
      await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(4000) });
      times.push(performance.now() - t);
      row.textContent += '!';
    } catch { row.textContent += '.'; }
    sh.scroll();
  }
  const r = times.map(Math.round);
  sh.print(`Success rate is ${r.length * 20} percent (${r.length}/5)` + (r.length ? `, round-trip min/avg/max = ${Math.min(...r)}/${Math.round(r.reduce((a, b) => a + b, 0) / r.length)}/${Math.max(...r)} ms` : ''));
}

async function trace(sh) {
  sh.print('Type escape sequence to abort.');
  sh.print('Tracing the route to your team');
  const hops = [
    ['May 2024', 'IT Essentials, Cisco Networking Academy'],
    ['Nov 2024', 'Linux Essentials, Cisco Networking Academy'],
    ['Jul 2025', 'Ethical Hacker, Cisco Networking Academy'],
    ['Jan 2026', 'AWS Academy Cloud Operations, Cisco Student Congress'],
    ['Aug 2026', 'Fortinet NSE 3, Qualys VMDR'],
    ['Dec 2026', 'Telework PH, 600 hours completed'],
    ['Sep 2027', 'BS Information Technology, expected'],
  ];
  for (let i = 0; i < hops.length; i++) {
    await sh.wait(170);
    sh.print(` ${String(i + 1).padStart(2)}  ${pad(hops[i][0], 10)}${hops[i][1]}`);
  }
  await sh.wait(420);
  sh.print([`  8  *  *  *  Waiting for your reply: `, link(EMAIL, `mailto:${EMAIL}`)]);
}

export const tree = {
  sub: {
    show: {
      help: 'Show information about Mark',
      sub: {
        version: {
          help: 'Who this is', run: (sh) => {
            sh.print([['b', 'Mark Angel Guevarra'], ', BS Information Technology, Baliuag University']);
            sh.print('Track: Network Administration and Security Management');
            sh.print('Location: Bulacan, Philippines');
            sh.print('');
            sh.print('System image file is "flash:it-support-networks-security.bin"');
            sh.print('Next scheduled reload: graduation, September 2027');
            sh.print('');
            sh.print(`  1 completed internship (600 hours)`);
            sh.print(`  ${projects.length} project interfaces`);
            sh.print(`  ${labCount} lab files, ${certTotal} certificates in NVRAM`);
            sh.print('');
            sh.print('Configuration register is 0x2102 (boots normally, even on Mondays)');
          },
        },
        ip: {
          help: 'IP information', sub: {
            interface: {
              help: 'Interface status', sub: {
                brief: {
                  help: 'One line for each part of this site', run: (sh) => {
                    const rows = [
                      ['Telework0/0', 'Internship', 'administratively down', 'completed', 'show experience'],
                      ['GigPay0/1', 'Escrow app', 'up', 'up', 'show projects gigpay'],
                      ['Auditor0/2', 'Security scanner', 'up', 'up', 'show projects sorobanauditor'],
                      ['Labs1/0', `${labCount} files`, 'up', `${up} finished`, 'show labs'],
                      ['Certs1/1', `${certTotal} listed`, 'up', 'up', 'show certificates'],
                      ['Job2/0', 'unassigned', 'down', 'waiting for you', 'show contact'],
                    ];
                    sh.table(['Interface', 'Description', 'Status', 'Protocol', 'More'], rows, 4);
                  },
                },
              },
            },
            route: {
              help: 'Where to go next', run: (sh) => {
                sh.print('Gateway of last resort is my inbox');
                sh.print('');
                [['Professional page', '/professional/'], ['Night shift office', '/office/'], ['Resume (PDF)', LINKS.resume], ['GitHub', LINKS.github], ['LinkedIn', LINKS.linkedin]].forEach(([t, h]) => sh.print(['C    ', link(t, h), ' is directly connected']));
              },
            },
          },
        },
        experience: {
          help: 'Jobs and school', run: (sh) => jobs.forEach((j) => {
            sh.print([['b', j.what]]);
            sh.print(`  ${j.where}, ${j.when}`);
            j.points.forEach((p) => sh.print('  - ' + p));
            sh.print('');
          }),
        },
        projects: {
          help: 'Things I built',
          run: (sh) => {
            sh.table(['Name', 'What it is', 'Status'], projects.map((p) => [projectKey(p), p.line, p.status]));
            sh.print('');
            sh.print('Add a name for details, for example: show projects gigpay');
          },
          sub: Object.fromEntries(projects.map((p) => [projectKey(p), { help: p.line, run: showProject(p) }])),
        },
        labs: {
          help: 'Cisco Packet Tracer labs and scores',
          run: (sh) => {
            sh.table(['Area', 'Files', 'Finished'], labGroups.map((g) => [labKeys[g.name], g.labs.length, g.labs.filter((l) => l[2] === 'up').length]));
            sh.print('');
            sh.print('Add an area to see every score, for example: show labs security');
          },
          sub: Object.fromEntries(labGroups.map((g) => [labKeys[g.name], {
            help: `${g.labs.length} files`,
            run: (sh) => {
              if (g.note) sh.print(g.note);
              g.labs.forEach((l) => sh.print([l[2] === 'up' ? '  [ok]  ' : l[2] === 'part' ? '  [..]  ' : '  [--]  ', link(l[0], LAB_BASE + l[3]), `, ${l[1]}`]));
            },
          }])),
        },
        certificates: {
          help: 'Certificates by topic', run: (sh) => {
            certGroups.forEach((g) => {
              sh.print([['b', g.name]]);
              g.certs.forEach((c) => sh.print(['  ', c.url ? link(c.title, c.url) : c.title, `, ${c.issuer}, ${c.date}`]));
              sh.print('');
            });
          },
        },
        skills: { help: 'What I work with', run: (sh) => skills.forEach(([k, v]) => { sh.print([['b', k]]); sh.print('  ' + v); }) },
        events: { help: 'Talks, judging and competitions', run: (sh) => events.forEach(([d, t]) => sh.print(`  ${pad(d, 10)}${t}`)) },
        contact: {
          help: 'How to reach me', run: (sh) => {
            sh.print(['  Email     ', link(EMAIL, `mailto:${EMAIL}`)]);
            sh.print(['  LinkedIn  ', link('linkedin.com/in/markangelguevarra', LINKS.linkedin)]);
            sh.print(['  GitHub    ', link('github.com/MarkAngelGuevarra', LINKS.github)]);
            sh.print(['  Form      ', link('Leave a message', '/professional/#contact')]);
          },
        },
        'running-config': {
          help: 'My current setup', run: (sh) => {
            `Building configuration...
!
hostname mark-r1
!
banner motd ^ Looking for work in IT support, networks or junior security ^
!
interface Job2/0
 description The next team
 no ip address
 no shutdown
!
router ospf 1
 network 24/7-call-center area 0
 passive-interface Complaining
!
access-list 10 permit questions
access-list 10 permit night-shift
access-list 10 deny shared-passwords log
!
line vty 0 4
 transport input ssh
!
end`.split('\n').forEach((l) => sh.print(l));
          },
        },
        clock: { help: 'Time where I am', run: (sh) => sh.print(`${manila()}, Philippine time`) },
        cdp: { help: 'Neighbors', sub: { neighbors: { help: 'Connected profiles', run: (sh) => sh.table(['Device ID', 'Local interface', 'Platform'], [['GitHub', 'Code0/0', link('MarkAngelGuevarra', LINKS.github)], ['LinkedIn', 'Work0/0', link('markangelguevarra', LINKS.linkedin)], ['DEV', 'Writing0/0', link('markyy0411', LINKS.devto)]]) } } },
        history: { help: 'Commands you typed', run: (sh) => sh.history().forEach((h) => sh.print('  ' + h)) },
      },
    },
    ping: { help: 'Check that my live projects answer', run: ping, sub: { '<host>': { help: Object.keys(hosts).join(', '), run: ping } } },
    traceroute: { help: 'The path from my first course to your team', run: trace, sub: { '<host>': { help: 'any name', run: trace } } },
    open: {
      help: 'Leave the console', sub: {
        professional: { help: 'The one-page version', run: (sh) => sh.go('/professional/') },
        office: { help: 'The night shift', run: (sh) => sh.go('/office/') },
        resume: { help: 'My resume (PDF)', run: (sh) => { sh.print(['Opening ', link('resume.pdf', LINKS.resume)]); open(LINKS.resume, '_blank', 'noopener'); } },
      },
    },
    enable: { help: 'Turn on privileged commands', run: (sh) => { sh.setPrompt('mark-r1#'); sh.print('No password was set. In a real audit, that is finding number one.'); } },
    configure: { help: 'Change settings', sub: { terminal: { help: 'From this console', run: (sh) => sh.print(sh.isEnabled() ? ['% This router is read-only. To change what it works on, hire its owner: ', link('leave a message', '/professional/#contact')] : '% Turn on privileged commands first: enable') } } },
    disable: { help: 'Turn off privileged commands', run: (sh) => sh.setPrompt('mark-r1>') },
    clear: { help: 'Clear the screen', run: (sh) => sh.clear() },
    reload: { help: 'Restart the console', run: (sh) => sh.boot() },
    exit: { help: 'Back to the phone menu', run: (sh) => sh.go('/') },
    help: { help: 'What you can type', run: (sh) => sh.help() },
  },
};
