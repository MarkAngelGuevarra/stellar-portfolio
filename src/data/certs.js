const credly = (id) => ({ id, url: `https://www.credly.com/badges/${id}`, via: 'Verify on Credly' });
const c = (img, title, issuer, date, proof) => ({ img: `/img/certs/${img}.webp`, title, issuer, date, ...proof });

export const certGroups = [
  {
    name: 'Security',
    certs: [
      { title: 'Recognized Cybersecurity Professional, Level 2 Intermediate', issuer: 'DICT', date: 'Oct 2026' },
      c('fortinet-nse3', 'NSE 3 Certified in Cybersecurity', 'Fortinet', 'Aug 2026', credly('a517e1e0-244c-4425-ac79-a73ee5332df8')),
      c('fortinet-operator', 'FortiGate 7.6 Operator', 'Fortinet', 'Sep 2026', { id: '7860897770MA', url: 'https://training.fortinet.com', via: 'Open Fortinet Training' }),
      c('qualys-vmdr', 'Vulnerability Management (VMDR) Specialist', 'Qualys', 'Aug 2026', { id: '34a46083-ca69-4d71-9213-b176aca517bf', url: 'https://www.qualys.com/training/', via: 'Open Qualys Training' }),
      c('google-cyber', 'Google Cybersecurity Professional', 'Google', 'Jul 2026', credly('851998ed-3d5b-4ed3-93b5-63ec5bb29e60')),
      c('cisco-ethical', 'Ethical Hacker', 'Cisco', 'Jul 2025', credly('b5d36473-5cfb-4281-85ea-a4f26ae85439')),
      c('fortinet-ngfw', 'Introduction to Next Generation Firewall', 'Fortinet', 'Aug 2026', { id: 'FNT-NGFW10-20260831', url: 'https://training.fortinet.com', via: 'Open Fortinet Training' }),
      c('fortinet-cloud', 'Cybersecurity and Cloud Fundamentals', 'Fortinet', 'Aug 2026', { id: 'FNT-CCF10-20260831', url: 'https://training.fortinet.com', via: 'Open Fortinet Training' }),
      c('cisco-cyber', 'Introduction to Cybersecurity', 'Cisco', '2025', credly('437f35d9-be6e-42d4-90f7-3b221725e2d5')),
      c('knowbe4-awareness', 'Security Awareness Training', 'KnowBe4', 'Dec 2026', {}),
      c('eastwest-cyber', 'Introduction to Cybersecurity 1', 'East West', 'Mar 2025', credly('55dd99a5-f7ff-41d4-8076-484f2fb80e0d')),
    ],
  },
  {
    name: 'Networks, systems and cloud',
    certs: [
      c('aws-cloud', 'AWS Academy Graduate, Cloud Operations', 'AWS', 'Jan 2026', credly('8a510a04-b86d-4170-afc3-34e387a1a4e7')),
      c('cisco-networking', 'Networking Basics', 'Cisco', '2025', credly('3fd3c79f-1906-4631-a788-986747166767')),
      c('cisco-linux', 'Linux Essentials', 'Cisco', 'Nov 2024', credly('dd8c9f3f-ebc3-4b1c-bafe-ba3721074683')),
      c('cisco-ite', 'IT Essentials', 'Cisco', 'May 2024', credly('8c6d1b2e-3905-424e-ae40-0cffdded1655')),
      c('cisco-os-basics', 'Operating Systems Basics', 'Cisco', '2025', credly('f7bc993d-1a03-4257-af44-911cce59d82a')),
      c('cisco-hardware', 'Computer Hardware Basics', 'Cisco', '2025', credly('5d7f447d-c596-49f3-b780-cfb8a831c15d')),
      c('cisco-iot', 'Introduction to IoT', 'Cisco', '2025', credly('14ff4624-5864-47c4-8068-2b35bbd08f8c')),
    ],
  },
  {
    name: 'Automation, data and office',
    certs: [
      c('google-python', 'Google IT Automation with Python', 'Google', 'Jul 2026', credly('ac8499cf-025c-4b72-84b1-92f836ad95b7')),
      c('microsoft', 'Office Specialist, Excel Associate', 'Microsoft', '2024', { id: '47299149', url: 'https://verify.certiport.com', via: 'Check on Certiport' }),
      c('cisco-ai', 'Introduction to Modern AI', 'Cisco', 'Jul 2025', credly('b0527a73-a92c-4ab2-85dd-27e529084793')),
      c('cisco-data-analytics', 'Data Analytics Essentials', 'Cisco', '2025', credly('87cb6c58-e1d1-48c7-96d6-bf68b7b1f243')),
      c('cisco-data-science', 'Introduction to Data Science', 'Cisco', '2025', credly('e96f5357-69b0-4416-ad9d-d51818948396')),
      c('fit-academy', 'Smartbooks and Power BI DBMS', 'FIT Academy', '2025', { id: '4abc3aebb5b251a9a4fc3fbbf7a4113023300bb9ec39e6efc4c7b57705c9d749' }),
      c('cisco-digital-awareness', 'Digital Awareness', 'Cisco', '2025', credly('c425f47e-9cb1-4262-95a2-e55f5f630cc4')),
    ],
  },
];
export const certCount = certGroups.reduce((n, g) => n + g.certs.length, 0);
