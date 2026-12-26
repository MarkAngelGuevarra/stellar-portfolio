export const EMAIL = 'marcangelguevarra@gmail.com';
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/markangelguevarra',
  github: 'https://github.com/MarkAngelGuevarra',
  devto: 'https://dev.to/markyy0411',
  resume: '/resume.pdf',
};

export const skills = [
  ['IT support', 'Workstation setup and imaging, hardware and software troubleshooting, helpdesk tickets, user access, patching'],
  ['Networks', 'Cisco IOS, OSPF, EIGRP, VLANs, STP, HSRP, ACLs, GRE and IPsec VPN, DHCP, DNS, Syslog, Wireshark'],
  ['Security', 'Qualys VMDR, FortiGate basics, SIEM fundamentals, Security Onion, Kali Linux, Layer 2 hardening'],
  ['Systems and code', 'Linux, Windows, AWS fundamentals, Python, Bash, Git, JavaScript, React, SQL'],
];

export const timeline = [
  {
    when: 'Aug 2026 to now',
    what: 'IT Operations and Security Intern',
    where: 'Telework PH, San Rafael, Bulacan',
    detail:
      'I set up and repair workstations for a 24/7 BPO floor, work Level 1 and 2 helpdesk tickets in Slack, handle user access and patching, and help the network team trace LAN and VLAN faults.',
  },
  {
    when: '2026 to now',
    what: 'Founder and lead developer, GigPay',
    where: 'Stellar Philippines Instawards',
    detail:
      'I lead a milestone escrow app for Filipino freelancers. Sprint 1 is complete and Sprint 2 is active on Stellar Testnet.',
  },
  {
    when: 'Graduating Sept 2027',
    what: 'BS Information Technology',
    where: 'Baliuag University, Bulacan',
    detail: 'Specializing in Network Administration and Security Management.',
  },
];

export const events = [
  ['Nov 2026', 'Panel speaker and exhibitor, Blockchain Campus Conference, University of Makati'],
  ['Jul 2026', 'Finalist submission, APAC Stellar Demo Day Manila'],
  ['Jan 2026', 'University delegate, Cisco Networking Academy Student Congress'],
  ['2025', 'Philippine representative, World Computer Hacker League'],
];

const LAB = 'https://github.com/MarkAngelGuevarra/Packet-Tracer-Labs/tree/main/';
export const labs = [
  {
    name: 'Routing',
    href: `${LAB}1_Routing_and_Protocols`,
    items: ['OSPF skills challenge', 'EIGRP skills challenge', 'Point-to-point OSPFv2', 'Modify single-area OSPFv2', 'EIGRP summary routes', 'Floating static routes', 'VLSM', 'IPv6 configuration', 'IPv6 static routes'],
  },
  {
    name: 'Switching',
    href: `${LAB}2_Switching_and_LANs`,
    items: ['Spanning Tree', 'Rapid STP', 'EtherChannel', 'CDP and LLDP', 'STP and HSRP synchronization'],
  },
  {
    name: 'Security',
    href: `${LAB}3_Network_Security`,
    items: ['GRE over IPsec', 'Configuring VPNs', 'GRE tunnels', 'Configuring GRE', 'Troubleshooting GRE', 'Extended ACLs', 'Numbered standard ACLs', 'DHCP Snooping', 'Dynamic ARP Inspection', 'PPP authentication'],
  },
  {
    name: 'Services',
    href: `${LAB}5_Miscellaneous_and_Basics`,
    items: ['DHCPv4', 'DNS', 'Syslog and NTP'],
  },
];
export const ctfLabs = `${LAB}6_Capture_the_Flag`;
export const vmLab = `${LAB}4_CyberOps_and_Industrial`;
