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
    summary: 'Dr. B. R. Ambedkar National Institute of Technology Jalandhar · 8.13 CGPA.',
    active: true,
    highlights: [
      'Coursework in Data Structures & Algorithms, OOP, Operating Systems, DBMS, Machine Learning, and Computer Networks.',
      'Compiled and open-sourced nitj-sem3-master-kit: 6 theory volumes and 22 solved previous-year exam papers for IT/CS peers.',
    ],
    link: { label: 'nitj-sem3-master-kit', href: 'https://github.com/SAJAL-MALHOTRA/nitj-sem3-master-kit' },
  },
  {
    id: 'EXP-02',
    role: 'Creator & Full-Stack Engineer',
    organization: 'Pairfect (pairfect.site)',
    period: '2026 — Present',
    location: 'Shipped Web Product',
    summary: 'Private shared application for couples with WebSocket presence, encrypted transport envelopes, and Groq Llama 3 scoring.',
    active: true,
    highlights: [
      'Separated auth, pairing verification, and real-time presence state atop Supabase Realtime and PostgreSQL Row-Level Security (RLS).',
      'Built v3 encrypted invite envelopes using URL fragment secrets, proof-of-secret join checks, and client-side encrypted vault backups.',
      'Reached 200+ pilot users at NIT Jalandhar across 77 typed Next.js routes with Playwright mobile viewport test coverage.',
    ],
    link: { label: 'pairfect.site', href: 'https://pairfect.site' },
  },
  {
    id: 'EXP-03',
    role: 'Core Member & Systems Lead',
    organization: 'Cybernauts, NIT Jalandhar',
    period: '2025 — Present',
    location: 'NIT Jalandhar',
    summary: 'Organizes coding contests and technical arena competitions; built the synchronized broadcast tournament platform.',
    highlights: [
      'Engineered Cybernauts Arena: authoritative server epoch clock sync with a 2.5s jitter buffer across 16 live participant desks.',
      'Designed 5-tier incident response scoring and auditorium display broadcasting with Web Audio cues.',
    ],
    link: { label: 'cybernauts-arena', href: 'https://github.com/SAJAL-MALHOTRA/cybernauts-arena' },
  },
  {
    id: 'EXP-04',
    role: 'Applied ML & Open Tooling',
    organization: 'Independent Projects',
    period: '2026',
    location: 'Open Source',
    summary: 'Shipped JobPilot AI, DSA Lecture RAG (104-query retrieval benchmark), and ThinkFolio alongside competitive ML benchmarks.',
    highlights: [
      'Ranked #16 of 227 ("Best Solution" on leaderboard, 0.211 score) in the National CV Lighting Challenge with CPU-only bagged FastMLP + 128-D luminance fusion.',
      'Shipped JobPilot AI on GitHub Pages with 3D deck interactions, local-first 6-stage Kanban pipeline, and formula-escaped CSV export.',
    ],
    link: { label: 'jobpilot', href: 'https://sajal-malhotra.github.io/jobpilot/' },
  },
  {
    id: 'EXP-05',
    role: 'Runway Model & Stage Performer',
    organization: 'Fashion & Modelling Club, NITJ',
    period: '2025 — Present',
    location: 'NIT Jalandhar',
    summary: 'Stage choreography, campus runway shows, and editorial creative direction.',
    highlights: [
      'Participates in NIT Jalandhar FMC runway productions, workshops, and monochrome styling lookbooks.',
    ],
  },
];
