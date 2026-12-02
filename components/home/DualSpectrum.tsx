'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSound } from '@/hooks/useSound';
import SpotlightCard from '@/components/ui/SpotlightCard';
import EditorialLookbookStrip from '@/components/ui/EditorialLookbookStrip';
import NeuralPlayground from '@/components/ml/NeuralPlayground';
import {
  Cpu,
  Palette,
  Layers,
  Camera,
  Compass,
  Disc3,
  Code2,
  Network,
  GitBranch,
  Terminal,
} from 'lucide-react';

export default function DualSpectrum() {
  const [activeTab, setActiveTab] = useState<'tech' | 'passions'>('tech');
  const { playClick, playHover } = useSound();

  const technicalCategories = [
    {
      index: '01',
      title: 'Full-Stack Engineering',
      icon: <Code2 size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />,
      detail: 'Architecting end-to-end applications with strict type safety, modular component systems, and low-latency client rendering.',
      skills: ['React 19', 'Next.js 16', 'TypeScript', 'FastAPI', 'Tailwind CSS', 'Node.js'],
    },
    {
      index: '02',
      title: 'Machine Learning & Research',
      icon: <Cpu size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />,
      detail: 'Deep CNN backbones, heterogeneous ensembles, tabular feature engineering, and rigorous statistical evaluation.',
      skills: ['PyTorch', 'Torchvision', 'Scikit-learn', 'NumPy', 'Pandas', 'OpenCV'],
    },
    {
      index: '03',
      title: 'Retrieval & AI Systems',
      icon: <GitBranch size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />,
      detail: 'Dual-channel hybrid search, Reciprocal Rank Fusion, dense semantic embeddings, and low-latency Groq LPU inference.',
      skills: ['BM25Okapi', 'Dense MiniLM', 'RRF Fusion', 'LangChain', 'Groq API', 'SentenceTransformers'],
    },
    {
      index: '04',
      title: 'Infrastructure & Real-Time',
      icon: <Network size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />,
      detail: 'Authoritative server master clocks, WebSockets state synchronization, PostgreSQL schemas with Row-Level Security, and Docker.',
      skills: ['Supabase', 'PostgreSQL', 'WebSockets', 'Docker', 'Express.js', 'Linux'],
    },
    {
      index: '05',
      title: 'Core Computer Science Foundations',
      icon: <Terminal size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />,
      detail: 'Theoretical computer science, algorithmic complexity, operating system concurrency, and database internals at NIT Jalandhar.',
      skills: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS Internals', 'Computer Networks', 'OOP Design'],
    },
  ];

  const creativeDimensions = [
    {
      index: '01',
      title: 'Runway & Stage Architecture',
      subtitle: 'NIT Jalandhar Fashion & Modelling Club',
      icon: <Camera size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />,
      detail: 'Active runway model for NIT Jalandhar FMC. Spatial choreography, stage lighting composure, and high-impact live presentations.',
      tags: ['NITJ FMC', 'Runway', 'Editorial Shoots', '@malhotra.sajal'],
    },
    {
      index: '02',
      title: 'Architectural Style & Silhouettes',
      subtitle: 'Proportion, drape, and monochrome palettes',
      icon: <Layers size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />,
      detail: 'Disciplined focus on tailoring geometry, texture contrast, and structural silhouettes. Applying the exact same rigor of proportion to garments as to layout systems.',
      tags: ['Monochrome', 'Structured Tailoring', 'Geometry', 'Proportion'],
    },
    {
      index: '03',
      title: 'Mindfulness & Cognitive Recovery',
      subtitle: 'Deliberate detachment and focused stillness',
      icon: <Compass size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />,
      detail: 'Disciplined daily meditation and digital detachment routines. Sustaining mental clarity, zero cognitive thrashing, and high-focus engineering sprints.',
      tags: ['Meditation', 'Focus', 'Discipline', 'Stillness'],
    },
    {
      index: '04',
      title: 'Acoustic Focus Environments',
      subtitle: 'Audio landscapes for deep architecture cycles',
      icon: <Disc3 size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />,
      detail: 'Atmospheric sound design on repeat during late-night systems engineering. Ambient electronic textures, precision synth lines, and modern production.',
      tags: ['Frank Ocean', 'Aphex Twin', 'Travis Scott', 'Dijon'],
    },
  ];

  return (
    <section id="skills" className="w-full min-w-0 max-w-[1020px] mx-auto py-12 text-left select-none space-y-6">
      
      {/* ── SECTION HEADER & TWO-STATE MATRIX SWITCHER ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E4E4E7] dark:border-[#27272A] pb-4 gap-4">
        <div className="space-y-1">
          <div className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider font-medium flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>04 // Stack &amp; Disciplines</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
            Engineering &amp; Creative Work.
          </h2>
        </div>

        <div className="w-full sm:w-auto grid grid-cols-2 sm:flex items-center gap-1 p-1 rounded-lg bg-[#F4F4F5] dark:bg-[#141417] border border-[#E4E4E7] dark:border-[#27272A] text-xs font-mono relative">
          {[
            { id: 'tech', label: 'Engineering', icon: <Cpu size={13} className="shrink-0" /> },
            { id: 'passions', label: 'Visual & Stage', icon: <Palette size={13} className="shrink-0" /> },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playClick();
                  setActiveTab(tab.id as 'tech' | 'passions');
                }}
                onMouseEnter={playHover}
                className={`relative flex items-center justify-center gap-2 px-3 py-1.5 rounded-md cursor-pointer text-center text-xs transition-colors duration-150 ${
                  isActive
                    ? 'text-white dark:text-[#09090B] font-semibold'
                    : 'text-[#71717A] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="spectrumTabPill"
                    className="absolute inset-0 rounded-md bg-[#09090B] dark:bg-[#FAFAFA] shadow-2xs"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {tab.icon}
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── ENGINEERING STACK GRID ── */}
      {activeTab === 'tech' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {technicalCategories.map((cat, idx) => {
              const isFullWidth = idx === 4;

              return (
                <SpotlightCard
                  key={cat.title}
                  className={`${isFullWidth ? 'sm:col-span-2' : ''} p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] space-y-3 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors flex flex-col justify-between`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-[#71717A] uppercase font-medium">
                      <div className="flex items-center gap-2 text-[#09090B] dark:text-[#FAFAFA]">
                        {cat.icon}
                        <span>{cat.title}</span>
                      </div>
                      <span className="font-mono text-[#A1A1AA]">{cat.index}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] font-sans leading-relaxed">
                      {cat.detail}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-[#EDEDED] font-mono text-[11px] font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          <div id="ml-lab" className="pt-2">
            <NeuralPlayground />
          </div>

        </div>
      )}

      {/* ── VISUAL & STAGE DISCIPLINES ── */}
      {activeTab === 'passions' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] space-y-2 select-none">
            <div className="flex items-center justify-between font-mono text-xs tracking-wider uppercase text-[#71717A] dark:text-[#A1A1AA]">
              <span>NIT Jalandhar Fashion &amp; Modelling Club</span>
              <span className="text-amber-600 dark:text-amber-500">FMC</span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold font-sans tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
              Runway, silhouette styling, and disciplined daily craft.
            </h3>
            <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans max-w-2xl">
              Active runway model for the NIT Jalandhar Fashion &amp; Modelling Club alongside structured styling, daily meditation, and minimalist visual work.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {creativeDimensions.map((p) => (
              <SpotlightCard
                key={p.title}
                className="p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] space-y-3 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-[#71717A] uppercase font-medium">
                    <div className="flex items-center gap-2 text-[#09090B] dark:text-[#FAFAFA]">
                      {p.icon}
                      <span>{p.title}</span>
                    </div>
                    <span className="font-mono text-[#A1A1AA]">{p.index}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-[#09090B] dark:text-white font-sans">
                    {p.subtitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans">
                    {p.detail}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-[#EDEDED] font-mono text-[11px] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>

          <EditorialLookbookStrip />

        </div>
      )}

    </section>
  );
}
