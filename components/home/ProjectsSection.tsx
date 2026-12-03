'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useSound } from '@/hooks/useSound';
import { ArrowUpRight, ChevronDown, Code2, ExternalLink, FileText } from 'lucide-react';
import { projects, Project } from '@/data/projects';
import { getAssetPath } from '@/utils/asset';
import { Disclosure, DisclosureContent, DisclosureTrigger } from '@/components/motion/Disclosure';
import { Lens } from '@/components/magicui/Lens';
import { InkUnderline } from '@/components/fancy/InkUnderline';

interface ProjectsSectionProps {
  onOpenProjectModal: (id: string) => void;
}

const SHORT_MONTH_FORMAT = 'Next.js 16 · Supabase · Groq LPU';

/** Featured Full-Width Flagship Card ONLY for Pairfect (keeps Pairfect screenshot display, zero chrome/glow slop). */
function FlagshipPairfectCard({
  project,
  onOpenModal,
}: {
  project: Project;
  onOpenModal: () => void;
}) {
  const { playClick, playHover } = useSound();
  const liveUrl = project.liveUrl || project.demo;
  const githubUrl = project.githubUrl || project.github;

  return (
    <div
      onClick={() => {
        playClick();
        onOpenModal();
      }}
      onMouseEnter={playHover}
      className="rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center group cursor-pointer shadow-2xs min-w-0"
    >
      {/* Left Narrative Column */}
      <div className="lg:col-span-6 min-w-0 space-y-4 text-left flex flex-col justify-between h-full">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-500 font-medium uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>01 · Featured App</span>
            </span>

            <span className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA]">
              pairfect.site
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold font-sans text-[#09090B] dark:text-[#FAFAFA] tracking-tight group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
            {project.name}
          </h3>

          <p className="text-xs font-mono text-amber-600 dark:text-amber-500">
            {project.subtitle || SHORT_MONTH_FORMAT}
          </p>

          <p className="text-sm text-[#3F3F46] dark:text-[#D4D4D8] leading-relaxed font-sans">
            {project.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA] font-medium block">
                Problem
              </span>
              <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans">
                {project.problem}
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-500 font-medium block">
                Architecture
              </span>
              <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans">
                {project.solution}
              </p>
            </div>
          </div>
        </div>

        {/* Stack + Clean Action Bar */}
        <div className="space-y-4 pt-2 border-t border-[#E4E4E7] dark:border-[#27272A]">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] text-[11px] font-mono text-[#3F3F46] dark:text-[#D4D4D8]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  playClick();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#09090B] hover:bg-neutral-800 text-white dark:bg-[#FAFAFA] dark:hover:bg-neutral-200 dark:text-[#09090B] text-xs font-mono font-medium transition-colors"
              >
                <span>Open pairfect.site</span>
                <ArrowUpRight size={13} />
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  playClick();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAFAFA] hover:bg-[#F4F4F5] dark:bg-[#18181B] dark:hover:bg-[#27272A] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-[#FAFAFA] text-xs font-mono font-medium transition-colors"
              >
                <Code2 size={13} />
                <span>Source</span>
              </a>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playClick();
                onOpenModal();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-amber-600 dark:text-amber-500 cursor-pointer"
            >
              <InkUnderline>Architecture Spec</InkUnderline>
              <FileText size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Real Pairfect Screenshot with Interactive Magnifier Lens (ONLY visual display in Projects) */}
      <div className="lg:col-span-6 min-w-0 w-full">
        <Lens
          zoomFactor={1.65}
          lensSize={156}
          badgeLabel="Hover to zoom"
          ariaLabel="Pairfect live web application interactive zoom preview"
          className="rounded-xl bg-[#121215] border border-[#E4E4E7] dark:border-[#27272A] group-hover:border-amber-500/40 transition-colors"
        >
          <div className="relative w-full aspect-[16/10]">
            <Image
              src={getAssetPath('/projects/real_pairfect.png')}
              alt="Pairfect live web application screenshot"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover object-top"
            />
          </div>
        </Lens>
      </div>
    </div>
  );
}

/** Clean Display-Free Editorial Engineering Card for All Remaining Projects */
function EditorialProjectCard({
  project,
  indexLabel,
  onOpenModal,
}: {
  project: Project;
  indexLabel: string;
  onOpenModal: () => void;
}) {
  const { playClick, playHover } = useSound();
  const liveUrl = project.liveUrl || project.demo;
  const githubUrl = project.githubUrl || project.github;

  return (
    <div
      onMouseEnter={playHover}
      className="rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-2xs min-w-0"
    >
      <div className="space-y-3 text-left">
        {/* Top Row: Index, Title & Max 2 Action Icons */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-xs font-mono text-[#71717A] dark:text-[#A1A1AA]">
              <span>{indexLabel}</span>
              <span>·</span>
              <span className="truncate">{project.metric}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                playClick();
                onOpenModal();
              }}
              className="text-left group cursor-pointer"
            >
              <h3 className="text-lg sm:text-xl font-bold font-sans text-[#09090B] dark:text-[#FAFAFA] tracking-tight group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                {project.name}
              </h3>
            </button>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="w-8 h-8 rounded-full border border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#18181B] hover:border-amber-500/50 flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white transition-colors"
                title={`Visit ${project.name}`}
                aria-label={`Visit ${project.name}`}
              >
                <ExternalLink size={13} />
              </a>
            ) : githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="w-8 h-8 rounded-full border border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#18181B] hover:border-amber-500/50 flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white transition-colors"
                title={`View ${project.name} source on GitHub`}
                aria-label={`View ${project.name} source on GitHub`}
              >
                <Code2 size={13} />
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => {
                playClick();
                onOpenModal();
              }}
              className="w-8 h-8 rounded-full border border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#18181B] hover:border-amber-500/50 flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white transition-colors cursor-pointer"
              title="Open Architecture Case Study"
              aria-label={`Open ${project.name} architecture case study`}
            >
              <FileText size={13} />
            </button>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-xs font-mono text-amber-600 dark:text-amber-500 leading-snug">
          {project.subtitle || project.tagline}
        </p>

        {/* Problem & Solution */}
        <div className="space-y-2.5 pt-1">
          {project.problem && (
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA] font-medium block">
                Problem
              </span>
              <p className="text-xs sm:text-[13px] text-[#3F3F46] dark:text-[#D4D4D8] leading-relaxed font-sans">
                {project.problem}
              </p>
            </div>
          )}

          {project.solution && (
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-500 font-medium block">
                Contribution
              </span>
              <p className="text-xs sm:text-[13px] text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans">
                {project.solution}
              </p>
            </div>
          )}
        </div>

        {/* Expandable Inline Engineering Notes (Adapted Motion Primitives Disclosure) */}
        {project.bullets && project.bullets.length > 0 && (
          <Disclosure className="pt-1">
            <DisclosureTrigger
              onClick={playClick}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#71717A] hover:text-[#09090B] dark:text-[#A1A1AA] dark:hover:text-white transition-colors cursor-pointer py-1"
            >
              {(open) => (
                <>
                  <span>{open ? 'Hide engineering notes' : 'Key technical details'}</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${open ? 'rotate-180 text-amber-500' : ''}`}
                  />
                </>
              )}
            </DisclosureTrigger>
            <DisclosureContent className="pt-2">
              <ul className="space-y-1.5 pl-3 border-l border-[#E4E4E7] dark:border-[#27272A] text-xs text-[#52525B] dark:text-[#A1A1AA] font-sans leading-relaxed">
                {project.bullets.slice(0, 3).map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </DisclosureContent>
          </Disclosure>
        )}
      </div>

      {/* Bottom Stack + Action Link */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] text-[11px] font-mono text-[#3F3F46] dark:text-[#D4D4D8]"
            >
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            playClick();
            onOpenModal();
          }}
          className="text-xs font-mono text-amber-600 dark:text-amber-500 inline-flex items-center gap-1 cursor-pointer shrink-0"
        >
          <InkUnderline>Full Spec</InkUnderline>
          <ArrowUpRight size={12} />
        </button>
      </div>
    </div>
  );
}

export default function ProjectsSection({ onOpenProjectModal }: ProjectsSectionProps) {
  const { playClick, playHover } = useSound();
  const [filter, setFilter] = useState<'all' | 'systems' | 'ai'>('all');
  const shouldReduceMotion = useReducedMotion();

  const pairfectProject = useMemo(
    () => projects.find((p) => p.id === 'PRJ-01'),
    []
  );

  const otherProjects = useMemo(() => {
    const rest = projects.filter((p) => p.id !== 'PRJ-01');
    if (filter === 'systems') {
      return rest.filter((p) => ['PRJ-09', 'PRJ-03', 'PRJ-06', 'PRJ-08'].includes(p.id));
    }
    if (filter === 'ai') {
      return rest.filter((p) => ['PRJ-02', 'PRJ-05', 'PRJ-04', 'PRJ-07'].includes(p.id));
    }
    return rest;
  }, [filter]);

  const showPairfectFeatured = pairfectProject && (filter === 'all' || filter === 'systems');

  return (
    <section id="projects" className="w-full min-w-0 max-w-[1020px] mx-auto py-12 text-left select-none space-y-6">
      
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
              Selected work.
            </h2>
          </div>

          {/* Filter Control */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F4F4F5] dark:bg-[#141417] border border-[#E4E4E7] dark:border-[#27272A] text-xs font-mono self-start sm:self-auto relative">
            {[
              { id: 'all', label: `All (${projects.length})` },
              { id: 'systems', label: 'Systems & Web' },
              { id: 'ai', label: 'ML & Retrieval' },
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
                  {isActive && !shouldReduceMotion && (
                    <motion.div
                      layoutId="projectTabPill"
                      className="absolute inset-0 rounded-md bg-white dark:bg-[#27272A] shadow-2xs"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    />
                  )}
                  {isActive && shouldReduceMotion && (
                    <div className="absolute inset-0 rounded-md bg-white dark:bg-[#27272A] shadow-2xs" />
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

      {/* ── FLAGSHIP PAIRFECT SHOWCASE (ONLY PROJECT WITH DISPLAY PREVIEW) ── */}
      {showPairfectFeatured && pairfectProject && (
        <FlagshipPairfectCard
          project={pairfectProject}
          onOpenModal={() => onOpenProjectModal(pairfectProject.id)}
        />
      )}

      {/* ── CLEAN EDITORIAL 2-COLUMN PROJECT GRID (ZERO BOX DISPLAYS) ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {otherProjects.map((project, idx) => {
          const baseOffset = showPairfectFeatured ? 2 : 1;
          const indexLabel = String(idx + baseOffset).padStart(2, '0');
          return (
            <EditorialProjectCard
              key={project.id}
              project={project}
              indexLabel={indexLabel}
              onOpenModal={() => onOpenProjectModal(project.id)}
            />
          );
        })}
      </div>

    </section>
  );
}
