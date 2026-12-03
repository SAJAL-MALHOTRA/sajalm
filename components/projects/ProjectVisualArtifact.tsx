'use client';

import React from 'react';
import Image from 'next/image';
import { getAssetPath } from '@/utils/asset';
import { ExternalLink } from 'lucide-react';
import { Lens } from '@/components/magicui/Lens';

interface ProjectVisualArtifactProps {
  id: string;
  name: string;
  liveUrl?: string;
  onOpenModal?: () => void;
}

/** Shows the live verified screenshot exclusively for Pairfect; omits awkward fallback display boxes elsewhere. */
export default function ProjectVisualArtifact({
  id,
  name,
  liveUrl,
}: ProjectVisualArtifactProps) {
  if (id !== 'PRJ-01') {
    return null;
  }

  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-[#121215] border border-[#E4E4E7] dark:border-[#27272A]">
      <Lens
        zoomFactor={1.6}
        lensSize={140}
        badgeLabel="Hover to zoom"
        ariaLabel={`${name} live application magnifier`}
      >
        <div className="relative w-full aspect-[16/9]">
          <Image
            src={getAssetPath('/projects/real_pairfect.png')}
            alt={`${name} live application preview`}
            fill
            sizes="(max-width: 768px) 100vw, 680px"
            className="object-cover object-top"
          />
        </div>
      </Lens>
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-3 z-40 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09090B]/90 hover:bg-[#09090B] text-white border border-white/15 text-xs font-mono font-medium transition-colors"
        >
          <span>Open Live App</span>
          <ExternalLink size={12} />
        </a>
      )}
    </div>
  );
}
