'use client';

/**
 * Adapted from Kokonut UI Scroll Index (https://github.com/kokonut-labs/kokonutui/blob/main/components/kokonutui/scroll-index.tsx)
 * License: MIT
 * Adapted for SAJDEX: floating `xl+` section ruler with pointer-proximity tick swell, scrub drag, and Arrow-key navigation.
 */

import React, { useEffect, useRef, useState } from 'react';
import { useSound } from '@/hooks/useSound';

export interface ScrollSectionItem {
  id: string;
  label: string;
}

const DEFAULT_SECTIONS: ScrollSectionItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'activity', label: 'Activity' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Stack' },
  { id: 'guestbook', label: 'Guestbook' },
  { id: 'contact', label: 'Contact' },
  { id: 'colophon', label: 'Colophon' },
];

export function ScrollIndexRail({
  sections = DEFAULT_SECTIONS,
}: {
  sections?: ScrollSectionItem[];
}) {
  const { playClick } = useSound();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      setProgress(Math.min(1, Math.max(0, y / maxScroll)));

      const marker = y + window.innerHeight * 0.28;
      let current = 0;
      sections.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.getBoundingClientRect().top + y;
          if (top <= marker) current = idx;
        }
      });
      setActiveIndex(current);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections]);

  const jumpTo = (idx: number) => {
    const target = sections[idx];
    if (!target) return;
    playClick();
    const el = document.getElementById(target.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const next = Math.min(sections.length - 1, idx + 1);
      jumpTo(next);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = Math.max(0, idx - 1);
      jumpTo(prev);
    }
  };

  const getScale = (idx: number) => {
    if (hoveredIndex !== null) {
      const dist = Math.abs(hoveredIndex - idx);
      if (dist === 0) return 1.85;
      if (dist === 1) return 1.35;
    }
    if (idx === activeIndex) return 1.5;
    return 1;
  };

  return (
    <aside
      aria-label="Page section scroll index"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end select-none"
    >
      <div
        ref={railRef}
        onMouseLeave={() => setHoveredIndex(null)}
        className="relative flex flex-col items-end gap-3 py-3 pl-4"
      >
        {/* Subtle Scroll Depth Hairline Indicator on Right Edge */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-3 bottom-3 w-px bg-[#E4E4E7] dark:bg-[#27272A]"
        >
          <div
            className="w-px bg-amber-600 dark:bg-amber-500 transition-all duration-150"
            style={{ height: `${Math.round(progress * 100)}%` }}
          />
        </div>

        {sections.map((sec, idx) => {
          const isCurrent = idx === activeIndex;
          const isPassed = idx < activeIndex;
          const scale = getScale(idx);

          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(idx)}
              onMouseEnter={() => setHoveredIndex(idx)}
              onFocus={() => setHoveredIndex(idx)}
              onBlur={() => setHoveredIndex(null)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              aria-label={`Jump to ${sec.label}`}
              aria-current={isCurrent ? 'location' : undefined}
              className="group relative pr-3 h-5 flex items-center justify-end cursor-pointer focus:outline-none"
            >
              <span
                className={`mr-3 text-[11px] font-mono transition-all duration-150 whitespace-nowrap ${
                  hoveredIndex === idx || isCurrent
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-1 pointer-events-none'
                } ${
                  isCurrent
                    ? 'text-amber-600 dark:text-amber-500 font-semibold'
                    : 'text-[#52525B] dark:text-[#A1A1AA]'
                }`}
              >
                {sec.label}
              </span>

              <span
                aria-hidden="true"
                className={`block h-[2px] w-3 origin-right rounded-full transition-all duration-150 ${
                  isCurrent
                    ? 'bg-amber-600 dark:bg-amber-500'
                    : isPassed
                    ? 'bg-[#09090B] dark:bg-[#EDEDED]'
                    : 'bg-[#D4D4D8] dark:bg-[#3F3F46] group-hover:bg-[#71717A] dark:group-hover:bg-[#A1A1AA]'
                }`}
                style={{ transform: `scaleX(${scale})` }}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
