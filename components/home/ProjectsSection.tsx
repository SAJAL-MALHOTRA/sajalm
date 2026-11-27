'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useSound } from '@/hooks/useSound';
import { ExternalLink, FileText } from 'lucide-react';
import { projects, Project } from '@/data/projects';
import { getAssetPath } from '@/utils/asset';

interface ProjectsSectionProps {
  onOpenProjectModal: (id: string) => void;
}

const ARCH_PREVIEW_META: Record<string, { label: string; headline: string; detail: string }> = {
  'PRJ-03': {
    label: '16-Desk Synchronized Venue Mesh',
    headline: '00:14.82',
    detail: '2.5s authoritative epoch jitter buffer · Express + WebSockets',
  },
  'PRJ-04': {
    label: 'Dual-Branch Reasoning Model',
    headline: 'R² = 0.927',
    detail: 'Tabular MLP + FinBERT embeddings with SHAP attribution',
  },
  'PRJ-05': {
    label: 'Computer Vision Challenge · Top 7%',
    headline: 'Rank #16 / 227',
    detail: '128-D luminance descriptors + 10-fold bagged FastMLP',
  },
  'PRJ-06': {
    label: 'Real-Time Edge Vision Pipeline',
    headline: '>30 FPS',
    detail: 'YOLOv8 inference with temporal cooldown debounce lock',
  },
  'PRJ-07': {
    label: 'Indian Tech Compensation Model',
    headline: '6,000+ Records',
    detail: 'Random Forest regression verified on AmbitionBox data',
  },
  'PRJ-08': {
    label: 'Row-Level Tenant Identity',
    headline: '100% RLS',
    detail: 'Next.js 15 + Supabase Auth + PostgreSQL schema policies',
  },
};

function ProjectCardVisual({
  project,
  onOpenModal,
}: {
  project: Project;
  onOpenModal: () => void;
}) {
  const realScreenshots: Record<string, string> = {
    'PRJ-01': '/projects/real_pairfect.png',
    'PRJ-02': '/projects/real_dsa_rag.png',
  };

  const imageSrc = realScreenshots[project.id];
  const meta = ARCH_PREVIEW_META[project.id] || {
    label: 'System Architecture',
    headline: project.name,
    detail: project.metric,
  };

  return (
    <div
      onClick={onOpenModal}
      className="relative w-full h-48 sm:h-52 rounded-xl overflow-hidden bg-[#121215] border border-[#E4E4E7] dark:border-[#27272A] group-hover:border-amber-500/40 transition-colors duration-200 select-none cursor-pointer"
    >
      {imageSrc ? (
        <div className="relative w-full h-full bg-[#121215]">
          <Image
            src={getAssetPath(imageSrc)}
            alt={`${project.name} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </div>
      ) : (
        /* Clean Unified Monochrome + Single Warm Amber Schematic Panel */
        <div className="relative w-full h-full flex flex-col justify-between p-5 bg-[#121215]">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
              <span className="truncate">{meta.label}</span>
            </span>
          </div>

          <div className="my-auto text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-bold font-mono text-[#FAFAFA] tracking-tight">
              {meta.headline}
            </div>
            <div className="text-xs font-sans text-[#A1A1AA] line-clamp-1 px-2">
              {meta.detail}
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-[#71717A] border-t border-white/10 pt-2">
            <span>Verified Specification</span>
            <span className="text-amber-500 font-medium">Read Spec →</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection({ onOpenProjectModal }: ProjectsSectionProps) {
  const { playClick, playHover } = useSound();
  const [filter, setFilter] = useState<'all' | 'systems' | 'ai'>('all');

  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'systems') {
      return ['PRJ-01', 'PRJ-03', 'PRJ-06', 'PRJ-08'].includes(project.id);
    }
    if (filter === 'ai') {
      return ['PRJ-02', 'PRJ-05', 'PRJ-04', 'PRJ-07'].includes(project.id);
    }
    return true;
  });

  return (
    <section id="projects" className="w-full max-w-[1020px] mx-auto py-12 text-left select-none space-y-6">
      
      {/* ── SECTION HEADER ── */}
      <div className="w-full space-y-2 border-b border-[#E4E4E7] dark:border-[#27272A] pb-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider font-medium">
                02 // Selected Systems
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
              Selected systems.
            </h2>
          </div>

          {/* Filter Control */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F4F4F5] dark:bg-[#141417] border border-[#E4E4E7] dark:border-[#27272A] text-xs font-mono self-start sm:self-auto relative">
            {[
              { id: 'all', label: `All (${projects.length})` },
              { id: 'systems', label: 'Systems & Real-Time' },
              { id: 'ai', label: 'ML & Research' },
            ].map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    playClick();
                    setFilter(tab.id as 'all' | 'systems' | 'ai');
                  }}
                  onMouseEnter={playHover}
                  className={`relative px-3 py-1.5 rounded-md transition-colors duration-150 cursor-pointer text-xs ${
                    isActive
                      ? 'text-[#09090B] dark:text-white font-semibold'
                      : 'text-[#71717A] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="projectTabPill"
                      className="absolute inset-0 rounded-md bg-white dark:bg-[#27272A] shadow-2xs"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] font-sans">
          Production web apps, distributed state protocols, retrieval benchmarks, and applied ML models.
        </p>
      </div>

      {/* ── SCANNABLE 3-COLUMN CARD GRID ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => {
          const indexFormatted = String(index + 1).padStart(2, '0');
          const liveUrl = project.liveUrl || project.demo;

          return (
            <div
              key={project.id}
              onClick={() => {
                playClick();
                onOpenProjectModal(project.id);
              }}
              onMouseEnter={playHover}
              className="rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors duration-200 p-5 flex flex-col justify-between group cursor-pointer shadow-2xs"
            >
              {/* TOP: CLEAN PREVIEW BOX */}
              <ProjectCardVisual
                project={project}
                onOpenModal={() => onOpenProjectModal(project.id)}
              />

              {/* MIDDLE: SCANNABLE PROBLEM / HOW COPY */}
              <div className="space-y-4 text-left flex-1 flex flex-col justify-between pt-4">
                
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] font-medium">
                        {indexFormatted}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold font-sans text-[#09090B] dark:text-[#FAFAFA] tracking-tight leading-tight group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                        {project.name}
                      </h3>
                    </div>

                    {/* Clean Circular Icon Actions (Max 2) */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {liveUrl && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                            playClick();
                          }}
                          className="w-8 h-8 rounded-full border border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#18181B] hover:border-amber-500/50 flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white transition-colors cursor-pointer"
                          title="Open Live App"
                        >
                          <ExternalLink size={13} />
                        </a>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playClick();
                          onOpenProjectModal(project.id);
                        }}
                        className="w-8 h-8 rounded-full border border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#18181B] hover:border-amber-500/50 flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white transition-colors cursor-pointer"
                        title="Architecture Specification"
                      >
                        <FileText size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Single Accent Subtitle */}
                  <p className="text-xs font-mono text-amber-600 dark:text-amber-500 mt-1.5 leading-snug">
                    {project.subtitle || project.tagline}
                  </p>
                </div>

                {project.problem && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA] font-medium block">
                      Problem
                    </span>
                    <p className="text-xs sm:text-[13px] text-[#3F3F46] dark:text-[#D4D4D8] leading-relaxed font-sans line-clamp-2">
                      {project.problem}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-500 font-medium block">
                      How
                    </span>
                    <p className="text-xs sm:text-[13px] text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans line-clamp-2">
                      {project.solution}
                    </p>
                  </div>
                )}

                {/* Concise Tech Stack (Max 3-4 tags) */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A] mt-auto">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] text-[11px] font-mono text-[#3F3F46] dark:text-[#D4D4D8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
