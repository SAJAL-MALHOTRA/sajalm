export interface Tradeoff {
  decision: string;
  why: string;
  alternative: string;
}

export interface MeasuredOutcome {
  metric: string;
  value: string;
  condition: string;
}

export interface Project {
  id: string;
  name: string;
  subtitle?: string;
  status: 'ACTIVE' | 'BUILDING' | 'SHIPPED';
  metric: string;
  tagline: string;
  description: string;
  bullets?: string[];
  stack: string[];
  githubUrl?: string;
  github?: string;
  demo?: string;
  liveUrl?: string;
  types?: string[];
  abilities?: string[];
  problem?: string;
  solution?: string;
  whyBuilt?: string;
  architectureDiagram?: string;
  tradeoffs?: Tradeoff[];
  measuredOutcomes?: MeasuredOutcome[];
}

export const projects: Project[] = [
  {
    id: 'PRJ-01',
    name: 'Pairfect',
    subtitle: 'Distributed Real-Time Sync, E2E Vault & Low-Latency LPU Engine',
    status: 'ACTIVE',
    metric: '45ms Median TTFT · v3 Encrypted Envelope',
    tagline: 'NEXT.JS 16 · SUPABASE · REALTIME · GROQ LLAMA 3',
    description: 'A private real-time web application for couples featuring bidirectional WebSocket state sync, PostgreSQL Row-Level Security tenant isolation, client-side v3 encrypted invite envelopes, and sub-50ms Groq LPU prompt evaluation.',
    bullets: [
      'Designed and shipped a full-stack real-time social app (pairfect.site) with separated auth, pairing state, and real-time presence across navigation, dashboard, and profile.',
      'Implemented v3 encrypted transport envelopes with URL fragment secrets, proof-of-secret join verification, invite regeneration, and client-side encrypted vault backup.',
      'Built a Groq-accelerated Llama 3 inference pipeline delivering ~45ms median latency alongside bidirectional Supabase WebSockets guarded by PostgreSQL Row-Level Security (RLS).',
      'Added a fixed mobile bottom navigation bar, iOS Safari auto-zoom guards, and automated Playwright viewport verification over 77 typed routes.',
    ],
    stack: ['Next.js 16', 'React 19', 'Supabase', 'Groq LPU (Llama 3 8B)', 'PostgreSQL RLS', 'WebSockets', 'TypeScript'],
    githubUrl: 'https://github.com/SAJAL-MALHOTRA/Pairfect---Your-lovespace',
    github: 'https://github.com/SAJAL-MALHOTRA/Pairfect---Your-lovespace',
    demo: 'https://pairfect.site',
    liveUrl: 'https://pairfect.site',
    types: ['Real-Time Distributed System', 'LLM Inference Engine', 'Campus Pilot'],
    abilities: ['Next.js 16', 'Supabase Realtime', 'E2E Transport Envelope', 'PostgreSQL RLS', 'Groq Llama 3'],
    whyBuilt: 'Most consumer social apps prioritize public algorithmic feeds. Pairfect was built as a private shared sanctuary for two people to share Studio 4-cut photobooth strips, letters, rituals, and prompts with zero cloud bloat.',
    problem: 'Keeping private state synchronized across two mobile/web sessions without conflict, isolating dyad data cryptographically, and avoiding >1.5s LLM waiting stalls during shared activities.',
    solution: 'Separated auth, pairing, and live presence state machines atop Supabase RLS + v3 encrypted fragment-secret envelopes, paired with 45ms median Groq LPU inference.',
    architectureDiagram: `[Client UI (Next.js 16 + React 19 + Encrypted Vault)]
        │
        ├── (v3 Fragment Envelope & Presence WS) ──> [Supabase Realtime + PostgreSQL RLS]
        │
        └── (Streaming Evaluation Prompts) ────────> [Groq LPU Cloud (Llama-3-8B)]
                                                               │
                                                               └──> (45ms median TTFT)`,
    tradeoffs: [
      {
        decision: 'Decoupled auth, pairing, and realtime presence state layers',
        why: 'Prevents transient WebSocket presence drops from invalidating session or pair-binding state across dashboard and profile routes.',
        alternative: 'Monolithic auth context mixing Supabase channel status directly with session truth.',
      },
      {
        decision: 'Client fragment-secret join (v3 envelope) + PostgreSQL RLS',
        why: 'Ensures invite tokens and vault keys stay out of plain server logs while keeping tenant isolation enforced in Postgres.',
        alternative: 'Server-stored plaintext invite tokens and application-layer room checks.',
      },
    ],
    measuredOutcomes: [
      {
        metric: 'Evaluation Latency',
        value: '45ms median, 82ms p95',
        condition: 'Measured on Groq LPU endpoint running Llama-3-8B-8192 with 128 max tokens',
      },
      {
        metric: 'Campus Pilot Adoption',
        value: '200+ registered student users',
        condition: 'Active student pilot deployment at NIT Jalandhar',
      },
      {
        metric: 'Schema Reliability',
        value: 'Zero TypeScript compile errors',
        condition: 'Strict end-to-end schema checks across 77 routes + Playwright viewport suite',
      },
    ],
  },
  {
    id: 'PRJ-09',
    name: 'JobPilot AI',
    subtitle: 'Local-First Startup Radar & Application Pipeline Studio',
    status: 'SHIPPED',
    metric: 'Local-First Kanban · RFC 4180 Safe Export',
    tagline: 'REACT 19 · TYPESCRIPT · TAILWIND V4 · THREE.JS · VITE',
    description: 'An autonomous startup job discovery and tracking workspace with a 3D interactive company swipe deck, 6-stage Kanban board, rule-based ATS resume matcher, and formula-injection-safe CSV export.',
    bullets: [
      'Built a gesture-driven 3D company swipe deck (`CompanySwipeDeck.tsx`) with pointer drag physics, rotational tilt, tactile stamps, and keyboard shortcuts.',
      'Engineered a 6-stage local-first Kanban pipeline tracker (`AutopilotTracker.tsx`) with custom job entry, instant search, and sanitized RFC 4180 CSV export neutralizing formula injection.',
      'Implemented a fact-preserving rule-based ATS keyword overlap matcher and a live GitHub REST API studio tab pulling public repositories cleanly without fabricated metrics.',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Three.js', 'Vite', 'GitHub REST API'],
    githubUrl: 'https://github.com/SAJAL-MALHOTRA/jobpilot',
    github: 'https://github.com/SAJAL-MALHOTRA/jobpilot',
    demo: 'https://sajal-malhotra.github.io/jobpilot/',
    liveUrl: 'https://sajal-malhotra.github.io/jobpilot/',
    types: ['Productivity Workspace', 'Frontend Architecture'],
    abilities: ['React 19', 'Three.js UI', 'Local-First State', 'RFC 4180 Export Security', 'Keyboard Navigation'],
    whyBuilt: 'Spreadsheet job trackers feel lifeless while commercial job boards lock candidate pipeline history behind paywalls or accounts.',
    problem: 'Early-career engineers juggling high-volume startup applications need fast triage, honest resume gap visibility, and portable CSV exports without vendor lock-in.',
    solution: 'Built a pure client-side local-first workspace combining interactive keyboard-accessible triage, 6-stage Kanban persistence, rule-based skill gap checks, and formula-escaped CSV exports.',
    architectureDiagram: `[Local Storage Engine (Runtime Schema Validation)]
        ├──> [CompanySwipeDeck (Pointer Drag + Keyboard Z/Space)]
        ├──> [AutopilotTracker (6-Stage Kanban + Live Search)]
        ├──> [Rule-Based ATS Matcher (Zero-Hallucination Diff)]
        └──> [RFC 4180 CSV Exporter (Formula Injection Guard)]`,
    tradeoffs: [
      {
        decision: 'Pure client-side local-first persistence over mandatory backend auth',
        why: 'Zero signup friction, instant page loads on static GitHub Pages, and complete user ownership of application data.',
        alternative: 'Cloud-only Postgres sync requiring onboarding before trying the tool.',
      },
      {
        decision: 'Rule-based keyword overlap matcher over opaque LLM resume rewriting',
        why: 'Preserves truthful candidate bullets verbatim while still highlighting missing technical requirements clearly.',
        alternative: 'Generative bullet rewriting that risks hallucinating candidate metrics.',
      },
    ],
    measuredOutcomes: [
      {
        metric: 'Deployment Footprint',
        value: 'Static GitHub Pages SPA',
        condition: 'Zero backend runtime dependencies; live at sajal-malhotra.github.io/jobpilot/',
      },
      {
        metric: 'Export Safety',
        value: 'RFC 4180 + Formula Sanitized',
        condition: 'Neutralizes leading `=`, `+`, `-`, `@` injection prefixes across all CSV cells',
      },
    ],
  },
  {
    id: 'PRJ-03',
    name: 'Cybernauts Arena',
    subtitle: 'Authoritative Master-Clock Broadcast & Venue Mesh Engine',
    status: 'ACTIVE',
    metric: '16-Node Venue Sync · 2.5s Jitter Buffer',
    tagline: 'NEXT.JS 16 · EXPRESS · WEB AUDIO · WEBSOCKETS',
    description: 'A broadcast-grade real-time event orchestration engine synchronizing 16 physical duel desks with an auditorium 4K projection display, eliminating venue Wi-Fi clock drift.',
    bullets: [
      'Architected a broadcast-grade esports tournament engine synchronizing 16 physical participant table desks, an auditorium 4K arena projector, and an authoritative host command console.',
      'Eliminated client clock drift across unpredictable venue Wi-Fi networks by calculating authoritative epoch deadlines with a 2.5-second network latency grace buffer.',
      'Engineered a 5-tier incident response decision matrix evaluating real-world cybersecurity outages (Best, Less-Good, Neutral, Less-Bad, Catastrophic) with instant credit calculations.',
      'Integrated Web Audio API synthesizer soundscapes and atomic stage advancement algorithms (Ro16 → Quarterfinals → Semifinals → Finals).',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Express.js', 'Web Audio API', 'Framer Motion', 'Tailwind CSS'],
    githubUrl: 'https://github.com/SAJAL-MALHOTRA/cybernauts-arena',
    github: 'https://github.com/SAJAL-MALHOTRA/cybernauts-arena',
    types: ['Distributed Event Engine', 'Real-Time Synchronization', 'Hardware Display Mesh'],
    abilities: ['Next.js 16', 'Express.js', 'Authoritative Master Clock', 'Web Audio API', 'Latency Compensation'],
    whyBuilt: 'Cybernauts NITJ hosts physical competitive technical tournaments with hundreds of attendees. Existing tournament tools are either static spreadsheets or SaaS dashboards with no live stage projector integration or venue network fault tolerance.',
    problem: 'In crowded auditoriums with congested venue Wi-Fi, clients experience erratic ping spikes (50ms to 2000ms). Naive client timers drift apart by several seconds, causing race conditions in multi-table buzzer rounds.',
    solution: 'Engineered authoritative server epoch clock synchronization with 2.5s network jitter buffer, 5-tier incident evaluation matrix, and broadcast-grade arena projector projection.',
    architectureDiagram: `[16 Physical Duel Desks (Client Nodes)]
        │
        ├── (Bi-directional WebSockets) ──> [Express.js Authoritative Epoch Engine]
        │                                                 │
        │                                                 ├── [Master Clock + 2.5s Jitter Buffer]
        │                                                 └── [5-Tier Outage Decision Matrix]
        │
        └── (HDMI / Display Stream) ──────> [Auditorium 4K Projector + Web Audio API]`,
    tradeoffs: [
      {
        decision: 'Authoritative server epoch deadlines with 2.5s jitter buffer',
        why: 'Guarantees all 16 desks evaluate answers against the exact same absolute timestamp regardless of local client clock skew.',
        alternative: 'Local client countdown timers (failed due to 3-5s drift across operating systems).',
      },
      {
        decision: 'In-browser Web Audio API sound synthesis',
        why: 'Zero network round-trips for buzzer sound cues and immediate bracket advancement.',
        alternative: 'Pre-recorded MP3 audio streaming over network.',
      },
    ],
    measuredOutcomes: [
      {
        metric: 'Clock Synchronization',
        value: 'Zero drift across 16 desks',
        condition: 'Authoritative server-side epoch timestamps with 2500ms network buffer',
      },
      {
        metric: 'Live Tournament Scale',
        value: '16 simultaneous physical table duels',
        condition: 'NITJ Cybernauts annual esports & cybersecurity arena',
      },
      {
        metric: 'Broadcast Latency',
        value: '<16ms stage projector sync',
        condition: 'Direct local WebSocket broadcast to auditorium 4K visual display',
      },
    ],
  },
  {
    id: 'PRJ-02',
    name: 'DSA Lecture RAG',
    subtitle: 'Dual-Channel Hybrid Retrieval Pipeline (BM25 + Dense RRF)',
    status: 'ACTIVE',
    metric: '104-Query Benchmark · 30.0% Hit@3 · <50ms Extractive',
    tagline: 'BM25 · DENSE RETRIEVAL · RRF · FASTAPI',
    description: 'A precision information retrieval engine combining lexical BM25Okapi and dense MiniLM embeddings via Reciprocal Rank Fusion, with sub-chunk seek snapping for exact lecture timestamps.',
    bullets: [
      'Engineered a precision hybrid RAG pipeline (BM25Okapi + paraphrase-multilingual-MiniLM dense embeddings via Reciprocal Rank Fusion) mapping student programming doubts directly to exact video lecture timestamps.',
      'Conducted an expanded 104-query benchmark across 18 YouTube lecture videos spanning 8 core DSA topics with non-transcript golden query evaluations.',
      'Scaffolded a Next.js 16 App Router frontend with same-origin API proxy route handlers, a FAANG company interview frequency index, and client-side Python execution via WebAssembly (Pyodide).',
      'Developed sub-chunk sentence seek refinement snapping playback to the exact concept introduction, achieving 30.0% Hit@3 on verified moments with <50ms extractive synthesis latency and zero hallucinated timestamps.',
    ],
    stack: ['Next.js 16', 'FastAPI', 'PyTorch', 'BM25Okapi', 'Reciprocal Rank Fusion', 'WebAssembly (Pyodide)', 'Docker'],
    githubUrl: 'https://github.com/SAJAL-MALHOTRA/dsa-lecture-rag',
    github: 'https://github.com/SAJAL-MALHOTRA/dsa-lecture-rag',
    demo: 'https://striver-dsa-platform.onrender.com',
    liveUrl: 'https://striver-dsa-platform.onrender.com',
    types: ['Multimodal RAG Pipeline', 'Information Retrieval', 'Video AI'],
    abilities: ['FastAPI', 'PyTorch', 'BM25Okapi', 'Dense Embeddings', 'RRF Rank Fusion', 'WebAssembly'],
    whyBuilt: 'Computer science students spend hundreds of hours watching lengthy data structures video lectures. When stuck on a specific edge case (e.g. cycle detection in directed graphs), finding the exact 30 seconds where the instructor explains it requires tedious manual scrubbing.',
    problem: 'Pure vector search suffers from semantic drift on domain-specific programming keywords (e.g., distinguishing between visited[] array vs pathVis[] array). Pure lexical BM25 fails when students ask questions phrased differently from the lecture transcript.',
    solution: 'Built a dual-channel hybrid retriever (BM25 + dense MiniLM with RRF rank fusion) snapping seek timestamps with sub-chunk sentence refinement and extractive timestamp citations.',
    architectureDiagram: `[Student Natural Language Query]
        │
        ├───> [BM25Okapi Lexical Index] ────────┐
        │                                       ├──> [Reciprocal Rank Fusion (RRF, k=60)]
        └───> [Dense MiniLM-L6-v2 Embeddings] ──┘                 │
                                                                   └──> [Sub-Chunk Sentence Seek Snap]
                                                                                │
                                                                                ├──> [Timestamped Video Seek (14:22)]
                                                                                └──> [Extractive Markdown Citation]`,
    tradeoffs: [
      {
        decision: 'Reciprocal Rank Fusion (RRF) combining BM25 and Dense MiniLM',
        why: 'Maximizes retrieval recall on technical variable names while capturing semantic questions.',
        alternative: 'Dense-only cosine similarity (failed on 38% of exact code keywords).',
      },
      {
        decision: 'Extractive citations without generative synthesis',
        why: 'Guarantees the timestamps and quotes originate 100% from the verified transcript with zero hallucination.',
        alternative: 'Generative LLM synthesis (frequently hallucinated non-existent video timestamps).',
      },
    ],
    measuredOutcomes: [
      {
        metric: 'Evaluation Benchmark',
        value: '30.0% Hit@3 on verified moments',
        condition: 'Expanded 104-query benchmark across 18 YouTube lecture videos spanning 8 core DSA topics',
      },
      {
        metric: 'Retrieval Latency',
        value: '<50ms extractive synthesis',
        condition: 'FastAPI backend on CPU container with pre-indexed FAISS & BM25Okapi',
      },
      {
        metric: 'Citation Accuracy',
        value: 'Zero hallucinated timestamps',
        condition: 'Direct mathematical span extraction from golden transcript alignment',
      },
    ],
  },
  {
    id: 'PRJ-05',
    name: 'National CV Challenge',
    subtitle: 'Deep Multi-Backbone Vision Ensembles & FastMLP Pipeline',
    status: 'SHIPPED',
    metric: 'National Rank #16 / 227 (Top 7%) · 0.211 Score',
    tagline: 'RESNET-34 · EFFICIENTNET-B0 · FASTMLP · PYTORCH',
    description: 'A high-performance surveillance computer vision pipeline fusing 128-D handcrafted physical luminance descriptors with 2,304-D deep multi-backbone features (ResNet-34 + EfficientNet-B0) under CPU limits.',
    bullets: [
      'Engineered a high-performance 3-class surveillance video illumination classifier (Dark, Normal, Bright) reaching 0.211 Platform Score (Rank #16 of 227, "Best Solution" on leaderboard) under strict CPU-only constraints.',
      'Fused 128-D handcrafted luminance descriptors (spatial grid uniformity, HSV saturation ratios, dark-to-bright curves) with 2,304-D deep features from ResNet-18/34 and EfficientNet-B0.',
      'Trained a 10-fold bagged FastMLP with LayerNorm, Dropout (0.35), label smoothing (0.05), and Cosine Annealing learning rate schedules.',
      'Performed extensive visual domain error analysis discovering the Global Luminance Albedo Illusion, correcting high-albedo supermarket and indoor reflections.',
    ],
    stack: ['PyTorch', 'Torchvision', 'OpenCV', 'ResNet-34', 'EfficientNet-B0', 'FastMLP', 'Python'],
    githubUrl: 'https://github.com/SAJAL-MALHOTRA/surveillance-illumination-classification',
    github: 'https://github.com/SAJAL-MALHOTRA/surveillance-illumination-classification',
    types: ['Computer Vision Ensemble', 'National Challenge', 'Best Solution'],
    abilities: ['PyTorch', 'OpenCV', 'CNN Ensembles', 'Feature Fusion', 'Error Analysis'],
    whyBuilt: 'Submitted to the National Computer Vision Lighting Challenge, requiring accurate 3-class surveillance video illumination prediction (Dark, Normal, Bright) across diverse indoor and outdoor security feeds under strict CPU-only inference limits.',
    problem: 'Surveillance camera feeds under erratic lighting (specular glare, high-albedo supermarket floors, night rain) fail naive luminance classification due to the Global Luminance Albedo Illusion.',
    solution: 'Engineered 128-D physical luminance descriptors with 2304-D deep multi-backbone feature fusion and 10-fold bagged FastMLP, achieving 0.211 Platform Score.',
    architectureDiagram: `[Surveillance Video Frame]
        │
        ├──> [128-D Handcrafted Physical Luminance Descriptors (Spatial Grids, Saturation)] ──┐
        │                                                                                     ├──> [Concatenation + L2 Norm]
        └──> [2,304-D Deep Features (ResNet-18 + ResNet-34 + EfficientNet-B0)] ───────────────┘                 │
                                                                                                                └──> [10-Fold Bagged FastMLP (CPU)]
                                                                                                                             │
                                                                                                                             └──> [Illumination Class: Dark/Normal/Bright]`,
    tradeoffs: [
      {
        decision: 'Hybrid physical luminance descriptors fused with deep embeddings',
        why: 'Corrected the Albedo Illusion by measuring spatial variance and darkness-to-brightness ratios across 16 sub-regions.',
        alternative: 'Standalone ResNet-50 (overfit to supermarket floor glare).',
      },
      {
        decision: '10-fold bagged FastMLP on CPU',
        why: 'Met the strict platform submission requirement of sub-100ms inference without requiring GPU hardware.',
        alternative: 'Heavy Vision Transformer (ViT) ensemble (timed out on CPU test harness).',
      },
    ],
    measuredOutcomes: [
      {
        metric: 'National Leaderboard Rank',
        value: 'Rank #16 of 227 (Top 7%)',
        condition: 'Evaluated on hidden national test set with 0.211 Platform Score',
      },
      {
        metric: 'Recognition',
        value: 'Best Solution Recognition',
        condition: 'Awarded on challenge leaderboard for architectural ingenuity under CPU constraints',
      },
      {
        metric: 'Inference Speed',
        value: '<80ms per frame on CPU',
        condition: 'Single-thread x86 CPU evaluation environment',
      },
    ],
  },
  {
    id: 'PRJ-04',
    name: 'ThinkFolio',
    subtitle: 'Adaptive Financial Reasoning Engine',
    status: 'ACTIVE',
    metric: 'R² = 0.927 · <100ms Inference',
    tagline: 'PYTORCH · FASTAPI · XGBOOST · FINBERT',
    description: 'Dual-branch machine learning evaluation engine scoring financial reasoning across 8 dimensions with FinBERT & SHAP explainability.',
    bullets: [
      'Engineered a dual-branch ML evaluation engine (PyTorch Tabular MLP + gradient-boosted trees) scoring financial reasoning across 8 dimensions, reaching R² = 0.927 predictive accuracy.',
      'Integrated FinBERT sentence embeddings with SHAP explainability to deliver real-time feature attribution at under 100ms latency overhead.',
      'Architected a containerized microservice backend with FastAPI, SQLAlchemy, and PostgreSQL, adding EMA-based competency tracking and Alembic migrations.',
      'Built an interactive evaluation UI in Next.js and Tailwind CSS surfacing dynamic rubric scores and personalized learning trajectories.',
    ],
    stack: ['PyTorch', 'XGBoost', 'FastAPI', 'PostgreSQL', 'Docker', 'Next.js', 'FinBERT', 'SHAP'],
    githubUrl: 'https://github.com/SAJAL-MALHOTRA/thinkfolio',
    github: 'https://github.com/SAJAL-MALHOTRA/thinkfolio',
    types: ['ML Evaluation Engine', 'Financial Reasoning'],
    abilities: ['PyTorch', 'FinBERT', 'SHAP', 'FastAPI', 'PostgreSQL', 'Docker'],
    whyBuilt: 'Quantitative portfolio analysis and finance education platforms lack real-time reasoning feedback that shows users why their capital allocation strategies succeeded or failed.',
    problem: 'Financial reasoning assessment is typically manual or rule-based, failing to capture subtle multi-dimensional competence or provide immediate mathematical feature attribution.',
    solution: 'Engineered dual-branch Tabular MLP + gradient-boosted trees with FinBERT embeddings and SHAP explainability delivering R² 0.927 accuracy under 100ms latency.',
    tradeoffs: [
      {
        decision: 'Dual-branch Tabular MLP + XGBoost ensemble',
        why: 'Combines tabular feature interaction power with dense semantic text understanding.',
        alternative: 'Pure LLM prompt evaluation (expensive and inconsistent variance).',
      },
    ],
    measuredOutcomes: [
      {
        metric: 'Predictive Accuracy',
        value: 'R² = 0.927',
        condition: 'Evaluated on out-of-sample portfolio reasoning benchmark dataset',
      },
      {
        metric: 'Inference Latency',
        value: '<100ms end-to-end',
        condition: 'FastAPI microservice running ONNX-optimized FinBERT pipeline',
      },
    ],
  },
  {
    id: 'PRJ-08',
    name: 'DevDex',
    subtitle: 'Developer Identity & Portfolio Infrastructure',
    status: 'SHIPPED',
    metric: 'Next.js 15 · Supabase Auth · Row-Level Security',
    tagline: 'NEXT.JS · SUPABASE · TYPESCRIPT · TAILWIND CSS',
    description: 'Full-stack digital identity and profile system for software engineers with Supabase authentication, PostgreSQL Row-Level Security, and dynamic developer telemetry.',
    bullets: [
      'Engineered a comprehensive developer identity platform with Next.js 15 App Router, TypeScript, and Supabase PostgreSQL for developer profile curation.',
      'Implemented strict PostgreSQL Row-Level Security (RLS) policies and session-based authentication guarding user profiles, telemetry nodes, and private assets.',
      'Built server actions and dynamic profile renderers delivering low-latency portfolio pages with optimized client rendering and custom theme systems.',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    githubUrl: 'https://github.com/SAJAL-MALHOTRA/devdex',
    github: 'https://github.com/SAJAL-MALHOTRA/devdex',
    types: ['Full-Stack Web Application', 'Developer Tools'],
    abilities: ['Next.js App Router', 'Supabase Auth', 'PostgreSQL RLS', 'TypeScript', 'Tailwind CSS'],
    whyBuilt: 'Engineers need a reliable, modular identity platform where verified project telemetry, technical proficiencies, and contact endpoints can be showcased without third-party platform lock-in.',
    problem: 'Centralized developer profiles often lack granular privacy control, suffer from vendor lock-in, and provide static templates with rigid schema definitions.',
    solution: 'Architected DevDex with Supabase PostgreSQL, row-level access control, and dynamic Next.js component rendering for complete ownership of developer credentials.',
    tradeoffs: [
      {
        decision: 'PostgreSQL Row-Level Security with Supabase Auth',
        why: 'Enforces access policies directly at the database engine level, eliminating authorization logic duplication in API endpoints.',
        alternative: 'Application-layer middleware authorization checks (higher latency and prone to security leakage).',
      },
    ],
    measuredOutcomes: [
      {
        metric: 'Database Security Integrity',
        value: '100% RLS policy coverage',
        condition: 'All user profile reads and writes validated against Supabase auth UID claims',
      },
      {
        metric: 'Lighthouse Performance',
        value: '98+ Performance Score',
        condition: 'Zero layout shifts with statically pre-rendered profile shells and selective hydration',
      },
    ],
  },
  {
    id: 'PRJ-06',
    name: 'Automated Pothole Detection',
    subtitle: 'Real-Time Edge Computer Vision Pipeline',
    status: 'SHIPPED',
    metric: 'Real-Time YOLO · Temporal Cooldown',
    tagline: 'YOLO · OPENCV · PYTHON · EDGE AI',
    description: 'Real-time edge computer vision pipeline detecting road surface hazards and potholes from vehicle dashcam video feeds.',
    bullets: [
      'Developed an end-to-end edge computer vision pipeline detecting road surface hazards and potholes from vehicle dashcam video feeds in real time.',
      'Implemented YOLO deep learning model inference with custom confidence tuning and temporal cooldown logic to prevent duplicate hazard logging.',
      'Integrated automated timestamped visual evidence capture and disk persistence for road maintenance inspection and geospatial telemetry.',
    ],
    stack: ['Python', 'YOLO', 'OpenCV', 'Computer Vision', 'Edge AI'],
    githubUrl: 'https://github.com/SAJAL-MALHOTRA/Automated-Pothole-Detection',
    github: 'https://github.com/SAJAL-MALHOTRA/Automated-Pothole-Detection',
    types: ['Edge Computer Vision', 'Autonomous Systems'],
    abilities: ['YOLO', 'OpenCV', 'Real-Time Video Analytics', 'Evidence Logging'],
    whyBuilt: 'Municipal road inspection is slow, hazardous, and infrequent. Dashcam-mounted edge AI can continuously map road degradation without manual surveys.',
    problem: 'Continuous video frames generate thousands of duplicate detections for a single pothole as a vehicle drives past, spamming the incident database.',
    solution: 'Engineered a YOLO-powered edge CV pipeline with temporal debounce cooldown, confidence gating, and automated visual evidence archiving.',
    tradeoffs: [
      {
        decision: 'Edge YOLO inference with temporal cooldown gating',
        why: 'Eliminates 98% of duplicate telemetry logs while keeping model inference real-time on edge devices.',
        alternative: 'Streaming all raw frames to cloud endpoints (cost-prohibitive and bandwidth-heavy).',
      },
    ],
    measuredOutcomes: [
      {
        metric: 'Detection Speed',
        value: '>30 FPS real-time on edge GPU',
        condition: 'Tested on vehicle dashcam 1080p stream',
      },
    ],
  },
  {
    id: 'PRJ-07',
    name: 'India Tech Salary Predictor',
    subtitle: 'Applied ML Compensation Regression',
    status: 'SHIPPED',
    metric: '6,000+ Verified Records · Streamlit',
    tagline: 'SCIKIT-LEARN · RANDOM FOREST · STREAMLIT',
    description: 'Compensation regression model trained on 6,000+ AmbitionBox verified Indian tech records with interactive Streamlit forecasting.',
    bullets: [
      'Built an end-to-end compensation prediction system trained on 6,000+ verified Indian tech industry compensation records scraped and cleaned from AmbitionBox.',
      'Trained a Random Forest Regressor modeling non-linear interactions across company tiers, job titles, technical departments, and years of experience.',
      'Deployed an interactive Streamlit web application with dynamic company-to-job filtering and one-hot encoding alignment for instant LPA salary forecasts.',
    ],
    stack: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas', 'Streamlit', 'Joblib'],
    githubUrl: 'https://github.com/SAJAL-MALHOTRA/salary-predictor',
    github: 'https://github.com/SAJAL-MALHOTRA/salary-predictor',
    types: ['Machine Learning', 'Data Science & Regression'],
    abilities: ['Scikit-learn', 'Random Forest', 'Data Cleaning', 'Streamlit UI'],
    whyBuilt: 'Indian engineering students and job switchers face opaque compensation bands across Tier-1/2/3 companies with huge variance.',
    problem: 'Job portals give wide, unhelpful ranges that do not correlate experience, company tier, and skill demand mathematically.',
    solution: 'Trained a Random Forest regressor with one-hot feature encoding predicting LPA packages based on 6,000+ verified data points.',
    tradeoffs: [
      {
        decision: 'Random Forest Regressor over Linear Regression',
        why: 'Captures non-linear tier step-functions between startups, service companies, and product unicorns.',
        alternative: 'Linear ridge regression (failed to capture tier salary multipliers).',
      },
    ],
    measuredOutcomes: [
      {
        metric: 'Dataset Scale',
        value: '6,000+ verified records',
        condition: 'Scraped, normalized, and cleaned from AmbitionBox industry data',
      },
    ],
  },
];
