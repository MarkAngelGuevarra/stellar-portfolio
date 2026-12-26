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
    when: 'Aug to Dec 2026',
    what: 'IT Operations and Security Intern',
    where: 'Telework PH, San Rafael, Bulacan',
    detail:
      'I completed a 600-hour internship. I set up and repaired workstations for a 24/7 BPO floor, worked Level 1 and 2 helpdesk tickets in Slack, handled user access and patching, and helped the network team trace LAN and VLAN faults.',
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
  ['Nov 2026', 'Student hackathon judge and technical facilitator, Cryptita Plays Builders Workshop, STI College Global City'],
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
    items: ['EIGRP skills challenge', 'Point-to-point OSPFv2', 'Modify single-area OSPFv2', 'OSPF DR and BDR election', 'OSPF default route', 'EIGRP summary routes', 'IPv4 and IPv6 static routes', 'Floating static routes', 'VLSM', 'IPv6 configuration', 'IPv6 static routes'],
  },
  {
    name: 'Switching',
    href: `${LAB}2_Switching_and_LANs`,
    items: ['Spanning Tree', 'Rapid STP', 'EtherChannel', 'CDP and LLDP', 'HSRP', 'STP and HSRP synchronization'],
  },
  {
    name: 'Security',
    href: `${LAB}3_Network_Security`,
    items: ['GRE over IPsec', 'Configuring VPNs', 'GRE tunnels', 'Configuring GRE', 'Two-site VPN (own build)', 'Four-router OSPF (own build)', 'Extended ACLs', 'Extended ACLs, scenario 1', 'Extended ACLs, scenario 2', 'Numbered standard ACLs', 'Named standard ACLs', 'Modifying standard ACLs', 'ACL demonstration', 'Port security', 'Switch security', 'DHCP Snooping', 'Dynamic ARP Inspection'],
  },
  {
    name: 'Services',
    href: `${LAB}5_Miscellaneous_and_Basics`,
    items: ['Configuring DHCPv4', 'Implementing DHCPv4', 'DNS', 'Static NAT', 'Dynamic NAT', 'PAT', 'Configuration backup', 'Basic connectivity'],
  },
];
export const ctfLabs = `${LAB}6_Capture_the_Flag`;
export const vmLab = `${LAB}4_CyberOps_and_Industrial`;
