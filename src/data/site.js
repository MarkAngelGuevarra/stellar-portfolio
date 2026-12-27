export const NAME = 'Mark Angel Guevarra';
export const EMAIL = 'marcangelguevarra@gmail.com';
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/markangelguevarra',
  github: 'https://github.com/MarkAngelGuevarra',
  devto: 'https://dev.to/markyy0411',
  labs: 'https://github.com/MarkAngelGuevarra/Packet-Tracer-Labs',
  source: 'https://github.com/MarkAngelGuevarra/stellar-portfolio',
  resume: '/resume.pdf',
};

export const modes = [
  { key: '1', name: 'Professional', href: '/professional/', pair: 'blue' },
  { key: '2', name: 'Console', href: '/console/', pair: 'green' },
  { key: '3', name: 'Night shift', href: '/office/', pair: 'orange' },
];

export const jobs = [
  {
    when: 'Aug to Dec 2026',
    what: 'IT Operations and Security Intern',
    where: 'Telework PH, San Rafael, Bulacan',
    points: [
      'Completed 600 hours on a call center floor that runs 24/7.',
      'Set up and repaired workstations, OS images and peripherals.',
      'Solved Level 1 and 2 hardware, software and network tickets from the Slack helpdesk.',
      'Handled user access, patching and endpoint security checks.',
      'Traced LAN, VLAN and switchport faults with the network engineers.',
    ],
  },
  {
    when: '2026 to now',
    what: 'Founder and lead developer, GigPay',
    where: 'Stellar Philippines Instawards',
    points: ['Leading an escrow app for Filipino freelancers. Two grants received, and the second sprint is active.'],
  },
  {
    when: 'Until Sept 2027',
    what: 'BS Information Technology',
    where: 'Baliuag University, Bulacan',
    points: ['Specializing in Network Administration and Security Management.'],
  },
];

export const skills = [
  ['IT support', 'Workstation setup and imaging, hardware and software troubleshooting, helpdesk tickets, user access, patching, Windows'],
  ['Networks', 'Cisco IOS, OSPF, EIGRP, VLANs, STP, HSRP, ACLs, GRE over IPsec VPN, DHCP, DNS, Syslog, Wireshark'],
  ['Security', 'Qualys VMDR, FortiGate fundamentals, SIEM fundamentals, Security Onion, Kali Linux, Layer 2 hardening'],
  ['Systems and code', 'Linux, AWS (EC2, S3, IAM, VPC, CloudWatch), Python, Bash, Git, JavaScript, React, SQL'],
];

export const projects = [
  {
    id: 'gigpay',
    name: 'GigPay',
    line: 'Escrow for Filipino freelancers',
    status: 'Live on Testnet',
    img: ['/img/gigpay.webp', 1380, 858, 'GigPay home page. Its headline reads: Locked before work. Paid on approval.'],
    text: [
      'Freelancers often finish the work and then wait to be paid. GigPay locks the client’s money in a smart contract before work starts and releases it when the client approves.',
      'I lead the project and write most of the code: React, Supabase and the Rust contracts. It runs on Stellar Testnet with practice money.',
    ],
    facts: [
      ['2', 'Stellar Community Fund Instawards, $5,000 each in XLM (Sep and Dec 2026)'],
      ['400', 'automated tests across the app and the contracts'],
    ],
    links: [
      ['Open the app', 'https://gigpay.tech'],
      ['Read the code', 'https://github.com/MarkAngelGuevarra/gigpay'],
      ['Check the on-chain evidence', 'https://github.com/MarkAngelGuevarra/gigpay/blob/main/EVIDENCE_TABLE.md'],
    ],
  },
  {
    id: 'auditor',
    name: 'SorobanAuditor',
    line: 'Security scanner for smart contracts',
    status: 'Python tool',
    code: `$ python soroban_auditor.py vulnerable_contract.rs

TOTAL ISSUES: 4
CRITICAL: 0  HIGH: 3  MEDIUM: 1  LOW: 0

[01] SOROB-002  Missing Authorization Check
     Severity : HIGH
     CWE Ref  : CWE-862
     Location : Line 29
     Fix      : Add caller.require_auth();`,
    text: ['A command-line tool that reads Stellar contracts and flags common mistakes, such as hardcoded secrets and functions anyone can call. Each finding gives the line, the matching CWE number and a fix.'],
    links: [['Read the code', 'https://github.com/MarkAngelGuevarra/soroban-auditor']],
  },
  {
    id: 'palazan',
    name: 'Pulong Palazan Alert',
    line: 'Issue reporting for a barangay',
    status: 'Capstone, team of four',
    ratings: [
      ['Software quality, 10 IT professionals', 3.39],
      ['Usefulness and ease of use, 40 users', 3.35],
    ],
    text: ['An Android app for a flood-prone barangay in Candaba, Pampanga. Residents report a problem with a photo and location, then follow it until it is fixed. Built with Kotlin and Firebase. My part was the project documentation.'],
    links: [],
  },
  {
    id: 'mms',
    name: 'Campus maintenance desk',
    line: 'Ticketing prototype for Baliuag University',
    status: 'Prototype',
    img: ['/img/mms.webp', 1024, 490, 'Request calendar in the maintenance system'],
    text: ['Students and faculty report a broken light or a dead projector, then follow the request. Facilities staff get their own view with a queue, calendar and messages.'],
    links: [
      ['Try the prototype', 'https://mms-prototype-liart.vercel.app'],
      ['Read the code', 'https://github.com/MarkAngelGuevarra/mms-prototype'],
    ],
  },
  {
    id: 'klasspay',
    name: 'KlassPay',
    line: 'Bill splitting for classmates',
    status: 'Demo Day finalist submission',
    img: ['/img/klasspay.webp', 724, 346, 'KlassPay home page'],
    text: ['Classmates pay into a shared contract and the app covers their network fee, so nobody has to buy crypto just to chip in. A finalist submission for APAC Stellar Demo Day Manila in July 2026.'],
    links: [
      ['Try the demo', 'https://klass-pay.vercel.app'],
      ['Read how I built it', 'https://dev.to/markyy0411/building-klasspay-a-gasless-split-payment-engine-on-stellar-soroban-85p'],
    ],
  },
];

export const events = [
  ['Nov 2026', 'Student hackathon judge and technical facilitator, Cryptita Plays Builders Workshop, STI College Global City'],
  ['Nov 2026', 'Panel speaker and exhibitor, Blockchain Campus Conference, University of Makati'],
  ['Jul 2026', 'Finalist submission, APAC Stellar Demo Day Manila'],
  ['Jan 2026', 'University delegate, Cisco Networking Academy Student Congress'],
  ['2025', 'Philippine representative, World Computer Hacker League'],
];
