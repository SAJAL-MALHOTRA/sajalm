export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  active?: boolean;
  link?: { label: string; href: string };
}

export const experiences: ExperienceItem[] = [
  {
    id: 'EXP-01',
    role: 'B.Tech in Information Technology',
    organization: 'NIT Jalandhar',
    period: '2025 — 2029',
    location: 'Jalandhar, Punjab',
    summary: 'Dr. B. R. Ambedkar National Institute of Technology Jalandhar.',
    highlights: [
      'Coursework in Data Structures & Algorithms, OOP, Operating Systems, DBMS, Machine Learning, and Computer Networks.',
      'Compiled and open-sourced nitj-sem3-master-kit: 6 theory volumes and 22 solved previous-year exam papers for IT/CS peers.',
    ],
    link: { label: 'nitj-sem3-master-kit', href: 'https://github.com/SAJAL-MALHOTRA/nitj-sem3-master-kit' },
  },
  {
    id: 'EXP-02',
    role: 'Core Member',
    organization: 'Cybernauts, NIT Jalandhar',
    period: '2025 — Present',
    location: 'NIT Jalandhar',
    summary: 'Organizes coding contests and technical events; built the tournament sync platform for live campus competitions.',
    highlights: [
      'Engineered Cybernauts Arena with authoritative server clock synchronization and a 2.5s network jitter buffer.',
    ],
    link: { label: 'cybernauts-arena', href: 'https://github.com/SAJAL-MALHOTRA/cybernauts-arena' },
  },
  {
    id: 'EXP-03',
    role: 'Member',
    organization: 'Fashion & Modelling Club, NITJ',
    period: '2025 — Present',
    location: 'NIT Jalandhar',
    summary: 'Participates in campus fashion shows, styling, and stage workshops.',
    highlights: [
      'Takes part in annual campus stage events and lookbook shoots.',
    ],
  },
];
