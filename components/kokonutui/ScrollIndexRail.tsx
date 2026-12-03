'use client';

/**
 * Adapted from Kokonut UI Scroll Index (https://github.com/kokonut-labs/kokonutui/blob/main/components/kokonutui/scroll-index.tsx)
 * License: MIT
 * Adapted for SAJDEX: responsive right-edge scroll index across desktop, tablet, and mobile with touch-scrubbing & Arrow-key navigation.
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
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [flashLabel, setFlashLabel] = useState(false);
  const [progress, setProgress] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastIndexRef = useRef(0);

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
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections]);

  const jumpTo = (idx: number, smooth = true) => {
    const target = sections[idx];
    if (!target) return;
    if (lastIndexRef.current !== idx) {
      playClick();
      lastIndexRef.current = idx;
    }
    const el = document.getElementById(target.id);
    if (el) {
      el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    }
    setActiveIndex(idx);
    setFlashLabel(true);
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    flashTimerRef.current = setTimeout(() => setFlashLabel(false), 950);
  };

  const indexFromPointerY = (clientY: number) => {
    const rail = railRef.current;
    if (!rail) return activeIndex;
    const rect = rail.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)));
    return Math.min(sections.length - 1, Math.floor(ratio * sections.length));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsScrubbing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    const idx = indexFromPointerY(e.clientY);
    setHoveredIndex(idx);
    jumpTo(idx, false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing) return;
    const idx = indexFromPointerY(e.clientY);
    setHoveredIndex(idx);
    if (idx !== activeIndex) {
      jumpTo(idx, false);
    }
  };

  const handlePointerUp = () => {
    if (!isScrubbing) return;
    setIsScrubbing(false);
    setHoveredIndex(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      jumpTo(Math.min(sections.length - 1, idx + 1));
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      jumpTo(Math.max(0, idx - 1));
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
      className="flex fixed right-0.5 sm:right-2 lg:right-4 2xl:right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end select-none"
    >
      <div
        ref={railRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseLeave={() => {
          if (!isScrubbing) setHoveredIndex(null);
        }}
        className="relative touch-none flex flex-col items-end gap-2 sm:gap-2.5 xl:gap-3 py-2 px-1 sm:px-1.5 xl:pl-4 xl:pr-0 xl:py-3 rounded-full xl:rounded-none bg-white/85 dark:bg-[#111114]/85 xl:bg-transparent xl:dark:bg-transparent backdrop-blur-md xl:backdrop-blur-none border border-[#E4E4E7]/90 dark:border-[#27272A]/90 xl:border-0 shadow-xs xl:shadow-none opacity-85 hover:opacity-100 active:opacity-100 transition-opacity"
      >
        {/* Subtle Scroll Depth Hairline Indicator on Right Edge (xl+) */}
        <div
          aria-hidden="true"
          className="hidden xl:block absolute right-0 top-3 bottom-3 w-px bg-[#E4E4E7] dark:bg-[#27272A]"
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
          const showLabel =
            hoveredIndex === idx ||
            (isCurrent && (flashLabel || isScrubbing));

          return (
            <button
              key={sec.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                jumpTo(idx);
              }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onFocus={() => setHoveredIndex(idx)}
              onBlur={() => setHoveredIndex(null)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              aria-label={`Jump to ${sec.label}`}
              aria-current={isCurrent ? 'location' : undefined}
              className="group relative h-4 sm:h-5 xl:pr-3 flex items-center justify-end cursor-pointer focus:outline-none"
            >
              {/* Floating Label Pill (legible over cards on mobile, sleek inline text on xl+) */}
              <span
                className={`pointer-events-none absolute right-4 sm:right-5 xl:static xl:mr-3 px-2 py-0.5 xl:p-0 rounded-md xl:rounded-none bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B] xl:bg-transparent xl:dark:bg-transparent shadow-sm xl:shadow-none text-[11px] font-mono transition-all duration-150 whitespace-nowrap ${
                  showLabel
                    ? 'opacity-100 translate-x-0'
                    : isCurrent
                    ? 'opacity-0 xl:opacity-100 translate-x-1 xl:translate-x-0'
                    : 'opacity-0 translate-x-1'
                } ${
                  isCurrent
                    ? 'xl:text-amber-600 xl:dark:text-amber-500 font-semibold'
                    : 'xl:text-[#52525B] xl:dark:text-[#A1A1AA]'
                }`}
              >
                {sec.label}
              </span>

              <span
                aria-hidden="true"
                className={`block h-[2px] w-1.5 sm:w-2 xl:w-3 origin-right rounded-full transition-all duration-150 ${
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
