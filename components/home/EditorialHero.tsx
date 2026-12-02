'use client';

import { getAssetPath } from '@/utils/asset';
import { useSound } from '@/hooks/useSound';
import MagneticButton from '@/components/ui/MagneticButton';
import HeroBadgeCard from '@/components/badge/HeroBadgeCard';
import { TextEffect } from '@/components/motion/TextEffect';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';

interface EditorialHeroProps {
  onOpenTerminal: () => void;
  onOpenPhotoZoom: () => void;
}

export default function EditorialHero({
  onOpenPhotoZoom,
}: EditorialHeroProps) {
  const { playClick } = useSound();

  return (
    <section id="intro" className="relative w-full min-w-0 max-w-[1020px] mx-auto pt-8 sm:pt-14 pb-8 select-none">
      <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8 md:gap-12">
        
        {/* Left Column: Clear Hierarchy, Specific Copy & Two CTAs Max */}
        <div className="flex-1 min-w-0 w-full space-y-5 text-left">
          
          {/* Single Status Indicator */}
          <div className="flex items-center gap-2 text-xs font-mono text-[#71717A] dark:text-[#A1A1AA]">
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
            <span>NIT Jalandhar IT &apos;29 · Open to Winter &apos;26 &amp; Summer &apos;27 internships</span>
          </div>

          {/* Headline & Outcomes-First Subhead */}
          <div className="space-y-2.5">
            <TextEffect
              as="h1"
              per="word"
              stagger={0.05}
              className="text-4xl sm:text-5xl lg:text-[52px] font-sans font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA] leading-[1.08]"
            >
              Hey, I&apos;m Sajal.
            </TextEffect>
            <TextEffect
              as="p"
              per="word"
              delay={0.12}
              stagger={0.025}
              className="text-lg sm:text-xl font-medium text-[#27272A] dark:text-[#E4E4E7] font-sans leading-snug max-w-xl"
            >
              I build real-time full-stack applications and evaluated ML systems.
            </TextEffect>
          </div>

          {/* Specific, Grounded Bio Backed by Shipped GitHub Work */}
          <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans max-w-xl">
            B.Tech Information Technology at NIT Jalandhar (8.13 CGPA). Engineered{' '}
            <span className="font-medium text-[#09090B] dark:text-white">Pairfect</span> (real-time WebSocket presence, encrypted transport envelopes, and Groq LPU scoring),{' '}
            <span className="font-medium text-[#09090B] dark:text-white">JobPilot AI</span> (local-first application workspace),{' '}
            <span className="font-medium text-[#09090B] dark:text-white">DSA Lecture RAG</span>, and{' '}
            <span className="font-medium text-[#09090B] dark:text-white">Cybernauts Arena</span>.
          </p>

          {/* Strictly Two CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <MagneticButton>
              <a
                href="#projects"
                onClick={playClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#09090B] hover:bg-neutral-800 text-white dark:bg-[#FAFAFA] dark:hover:bg-neutral-200 dark:text-[#09090B] font-medium text-sm font-sans transition-colors cursor-pointer"
              >
                <span>View Work</span>
                <ArrowDown size={14} />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={getAssetPath('/resume.pdf')}
                target="_blank"
                rel="noreferrer"
                onClick={playClick}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#F4F4F5] dark:bg-[#111114] dark:hover:bg-[#18181B] text-[#09090B] dark:text-[#FAFAFA] border border-[#E4E4E7] dark:border-[#27272A] font-medium text-sm font-sans transition-colors cursor-pointer"
              >
                <FileText size={14} className="text-amber-600 dark:text-amber-500" />
                <span>Resume</span>
                <ArrowUpRight size={13} className="text-[#71717A]" />
              </a>
            </MagneticButton>
          </div>

        </div>

        {/* Right Column: Clean Portrait Credential Card */}
        <HeroBadgeCard onOpenPhotoZoom={onOpenPhotoZoom} />

      </div>
    </section>
  );
}
