import { getAssetPath } from "@/utils/asset";

export const profile = {
  id: "SM-NITJ-2029",
  name: "Sajal Malhotra",
  fullName: "Sajal Malhotra",
  handle: "@SAJAL-MALHOTRA",
  phone: "+91 62845 96119",
  email: "malhotrasajal243@gmail.com",
  title: "B.TECH INFORMATION TECHNOLOGY",
  department: "INFORMATION TECHNOLOGY",
  college: "NIT JALANDHAR",
  collegeFull: "Dr. B. R. Ambedkar National Institute of Technology Jalandhar",
  cgpa: "8.13 CGPA",
  batch: "2025 – 2029",
  location: "Jalandhar, Punjab, India",
  organization: "NIT JALANDHAR",
  model: "MODEL DX-042",
  quote: "Distributed systems, low-latency protocols, and applied machine learning.",
  tagline: "Software engineer specializing in distributed systems, low-latency protocols, and applied machine learning. Building evaluated inference pipelines and real-time infrastructure at NIT Jalandhar.",
  description:
    "Undergraduate building real-time web applications, retrieval pipelines, and applied machine learning tools. Core Member at Cybernauts.",
  transcript:
    "Sajal Malhotra builds real-time web applications, hybrid retrieval pipelines, and applied machine learning systems. Projects include DSA Lecture RAG, Cybernauts Arena, JobPilot AI, and Pairfect.",

  // Aspects of Personality requested by Sajal (Tech prioritized, clean & emoji-free)
  personality: [
    {
      id: "tech",
      code: "01",
      title: "Distributed Systems & Cloud Architecture",
      subtitle: "WebSockets, WebRTC mesh & low-latency APIs",
      detail: "Building real-time WebSockets, sub-50ms LLM pipelines (Groq LPU), and robust PostgreSQL/Supabase state machines serving real users.",
      badge: "SYSTEMS & NETWORKS",
    },
    {
      id: "nerd",
      code: "02",
      title: "Algorithmic Rigor & Applied ML",
      subtitle: "Dense embeddings, hybrid retrieval & statistical evaluation",
      detail: "Obsessed with algorithmic optimization, statistical test sets, Reciprocal Rank Fusion, and exploring modern AI research benchmarks.",
      badge: "RESEARCH & BENCHMARKS",
    },
    {
      id: "opportunities",
      code: "03",
      title: "Engineering Opportunities & High-Impact Roles",
      subtitle: "B.Tech IT '29 · Open to SWE & ML roles",
      detail: "Actively seeking Winter '26 and Summer '27 opportunities, co-ops, and high-impact engineering roles where I can ship production code.",
      badge: "OPEN FOR HIRE",
      isHighlight: true,
    },
    {
      id: "spirituality",
      code: "04",
      title: "Mindfulness & Cognitive Discipline",
      subtitle: "Focused stillness & high-pressure execution",
      detail: "Grounding technical rigor with daily meditation and introspection. Cultivating deep inner stillness and mental clarity amidst rapid execution and complex systems.",
      badge: "MINDFULNESS",
    },
    {
      id: "fashion",
      code: "05",
      title: "Structured Garment Architecture",
      subtitle: "Tailoring geometry & monochrome palettes",
      detail: "Curating tailored silhouettes, material textures, and high-precision visual aesthetics. Expressing intentional design both in code and wardrobe.",
      badge: "STYLE & SILHOUETTE",
    },
    {
      id: "modelling",
      code: "06",
      title: "Runway & Stage",
      subtitle: "Fashion & Modelling Club",
      detail: "Participates in campus fashion shows and lookbook photography with the Fashion & Modelling Club.",
      badge: "RUNWAY & STAGE",
    },
  ],

  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Operating Systems",
    "DBMS",
    "Machine Learning",
    "Computer Networks",
  ],

  achievements: [
    {
      title: "Shipped Pairfect",
      stat: "45MS TTFT",
      metricNumber: "45ms",
      detail: "Designed and deployed relationship platform (pairfect.site) with median ~45ms Groq Llama 3 API inference, Supabase real-time sync, and strict TypeScript over 77 production routes.",
      category: "Full-Stack Systems",
      highlight: true,
    },
    {
      title: "National Computer Vision Challenge",
      stat: "TOP 7%",
      metricNumber: "16/227",
      detail: "Ranked #16 of 227 (National Top 7%) on “Lighting Level” illumination prediction from camera images with a score of 0.211 using 128-D luminance descriptors and 10-fold bagged FastMLP on CPU.",
      category: "Machine Learning",
      highlight: true,
    },
    {
      title: "Cybernauts Arena Platform",
      stat: "16-TEAM SYNC",
      metricNumber: "2.5s BUFFER",
      detail: "Core Member at Cybernauts. Built the live tournament sync platform orchestrating 16 simultaneous table duels with authoritative epoch clocks and a 2.5s network jitter buffer.",
      category: "Distributed Systems",
      highlight: true,
    },
    {
      title: "NIT Jalandhar",
      stat: "B.TECH IT",
      metricNumber: "2029",
      detail: "Dr. B. R. Ambedkar National Institute of Technology Jalandhar (2025–2029). Core coursework in Data Structures, Machine Learning, OS, DBMS, and Networks.",
      category: "Academics",
    },
  ],

  links: {
    github: "https://github.com/SAJAL-MALHOTRA",
    linkedin: "https://linkedin.com/in/sajal-malhotra1",
    twitter: "https://x.com/slothinslowlane",
    instagram: "https://www.instagram.com/malhotra.sajal",
    email: "malhotrasajal243@gmail.com",
    resume: getAssetPath("/resume.pdf"),
    buyMeAChai: "https://buymeachai.in/sajalmalhotra",
  },

  // Backward compatibility for standalone showcase modules
  audioGreeting: "Hi, I'm Sajal.",
  audioBriefing: "Audio briefing for Sajal Malhotra · NIT Jalandhar",
  society: "Fashion & Modelling Club / Cybernauts NITJ",
  issue: "ISSUE N° 01 // 2026",
  issn: "ISSN 2026-NITJ",

  rotation: {
    building: "DSA Lecture RAG (FastAPI/PyTorch) & Cybernauts Arena (Next.js/Express)",
    wearing: "Dark brown leather blouson, olive zip fleece, tailored gray pleated trousers",
    listening: "Frank Ocean, Travis Scott, Aphex Twin, Dijon",
  },
};
