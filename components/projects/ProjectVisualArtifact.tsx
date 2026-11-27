'use client';

import React from 'react';
import Image from 'next/image';
import { getAssetPath } from '@/utils/asset';
import { ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';

interface ProjectVisualArtifactProps {
  id: string;
  name: string;
  liveUrl?: string;
  onOpenModal?: () => void;
}

/** Clean visual artifact inside ProjectModal without fake browser chrome, radial glows, or deleted mock assets. */
export default function ProjectVisualArtifact({
  id,
  name,
  liveUrl,
}: ProjectVisualArtifactProps) {
  const realScreenshots: Record<string, string> = {
    'PRJ-01': '/projects/real_pairfect.png',
    'PRJ-02': '/projects/real_dsa_rag.png',
  };

  const imageSrc = realScreenshots[id];
  const project = projects.find((p) => p.id === id);

  if (imageSrc) {
    return (
      <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#121215] border border-[#E4E4E7] dark:border-[#27272A]">
        <Image
          src={getAssetPath(imageSrc)}
          alt={`${name} live interface screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, 680px"
          className="object-cover object-top"
        />
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09090B]/90 hover:bg-[#09090B] text-white border border-white/15 text-xs font-mono font-medium transition-colors"
          >
            <span>Open Live App</span>
            <ExternalLink size={12} />
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full rounded-xl bg-[#121215] border border-[#27272A] p-6 flex flex-col justify-between gap-4 text-left select-none">
      <div className="flex items-center justify-between text-xs font-mono text-[#A1A1AA]">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <span>{project?.subtitle || 'System Specification'}</span>
        </span>
        <span className="text-amber-500 font-medium">{project?.status || 'SHIPPED'}</span>
      </div>

      <div className="py-2 space-y-1">
        <div className="text-xl sm:text-2xl font-bold font-mono text-[#FAFAFA] tracking-tight">
          {project?.metric || name}
        </div>
        <div className="text-xs font-sans text-[#A1A1AA]">
          {project?.tagline}
        </div>
      </div>

      {liveUrl && (
        <div className="pt-2 border-t border-white/10 flex justify-end">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-500 hover:text-amber-400 transition-colors"
          >
            <span>Visit Deployment</span>
            <ExternalLink size={12} />
          </a>
        </div>
      )}
    </div>
  );
}
