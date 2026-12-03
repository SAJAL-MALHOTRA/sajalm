'use client';

/**
 * Adapted from Kokonut UI Card Stack / Throw Deck (https://github.com/kokonut-labs/kokonutui/blob/main/components/kokonutui/card-stack.tsx)
 * License: MIT
 * Adapted for SAJDEX: interactive drag-to-flick photo stack with keyboard controls, click-to-open zoom, and `prefers-reduced-motion`.
 */

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useSound } from '@/hooks/useSound';

export interface ThrowDeckCard {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tag: string;
  imageSrc: string;
  description: string;
}

interface ThrowDeckProps {
  cards: ThrowDeckCard[];
  onOpenZoom?: (card: ThrowDeckCard) => void;
}

const SLOT_POSES = [
  { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 30 },
  { x: 10, y: 8, rotate: 3, scale: 0.95, zIndex: 20 },
  { x: -10, y: 14, rotate: -3.5, scale: 0.9, zIndex: 10 },
];

export function ThrowDeck({ cards, onOpenZoom }: ThrowDeckProps) {
  const { playClick, playHover } = useSound();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  if (cards.length === 0) return null;

  const currentCard = cards[activeIndex];

  const cycleNext = () => {
    playClick();
    setActiveIndex((prev) => (prev + 1) % cards.length);
  };

  const cyclePrev = () => {
    playClick();
    setActiveIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 55 || Math.abs(info.velocity.x) > 350) {
      if (info.offset.x < 0) cycleNext();
      else cyclePrev();
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
      {/* Interactive Stacked Photo Deck */}
      <div className="md:col-span-5 flex flex-col items-center">
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              cycleNext();
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              cyclePrev();
            }
          }}
          aria-label="Interactive lookbook deck. Drag card or use Left and Right arrow keys."
          className="relative w-full max-w-[230px] sm:max-w-[260px] aspect-[4/5] touch-pan-y select-none focus:outline-none"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {cards.map((card, i) => {
              const offset = (i - activeIndex + cards.length) % cards.length;
              if (offset > 2) return null;
              const pose = SLOT_POSES[offset] ?? SLOT_POSES[2];
              const isFront = offset === 0;

              return (
                <motion.div
                  key={card.id}
                  style={{
                    zIndex: pose.zIndex,
                    originX: 0.5,
                    originY: 0.65,
                  }}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0.85, scale: 0.92, y: 18 }
                  }
                  animate={{
                    x: pose.x,
                    y: pose.y,
                    rotate: shouldReduceMotion ? 0 : pose.rotate,
                    scale: pose.scale,
                    opacity: 1,
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { x: 160, opacity: 0, rotate: 10, scale: 0.9 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 320, damping: 28 }
                  }
                  drag={isFront && !shouldReduceMotion ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.45}
                  onDragEnd={isFront ? handleDragEnd : undefined}
                  onClick={() => {
                    if (isFront) {
                      cycleNext();
                    }
                  }}
                  className={`absolute inset-0 rounded-2xl overflow-hidden bg-[#111114] border shadow-lg ${
                    isFront
                      ? 'border-neutral-300 dark:border-neutral-700 cursor-grab active:cursor-grabbing'
                      : 'border-[#E4E4E7] dark:border-[#27272A] pointer-events-none'
                  }`}
                >
                  <Image
                    src={card.imageSrc}
                    alt={card.title}
                    fill
                    sizes="260px"
                    draggable={false}
                    className="object-cover object-center grayscale contrast-105 hover:grayscale-0 transition-all duration-300 pointer-events-none"
                  />

                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/80 text-white text-[11px] font-mono tracking-wider">
                    {card.index} · {card.tag}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Deck Controls */}
        <div className="flex items-center gap-3 mt-6">
          <button
            type="button"
            onClick={cyclePrev}
            onMouseEnter={playHover}
            aria-label="Previous lookbook photo"
            className="p-2 rounded-lg bg-white hover:bg-[#F4F4F5] dark:bg-[#111114] dark:hover:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-[#FAFAFA] transition-colors cursor-pointer"
          >
            <ChevronLeft size={14} />
          </button>

          <span className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] tabular-nums">
            {activeIndex + 1} / {cards.length}
          </span>

          <button
            type="button"
            onClick={cycleNext}
            onMouseEnter={playHover}
            aria-label="Next lookbook photo"
            className="p-2 rounded-lg bg-white hover:bg-[#F4F4F5] dark:bg-[#111114] dark:hover:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-[#FAFAFA] transition-colors cursor-pointer"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Editorial Metadata & Controls for Active Frame */}
      <div className="md:col-span-7 space-y-4 text-left">
        <div className="rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#71717A] dark:text-[#A1A1AA]">
            <span className="text-amber-600 dark:text-amber-500 font-medium">
              FRAME {currentCard.index} · {currentCard.tag}
            </span>
            <span>Drag or click card to cycle</span>
          </div>

          <div className="space-y-1.5">
            <h4 className="text-lg font-semibold font-sans text-[#09090B] dark:text-white tracking-tight">
              {currentCard.title}
            </h4>
            <p className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA]">
              {currentCard.subtitle}
            </p>
          </div>

          <p className="text-sm font-sans text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
            {currentCard.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
            <div className="flex items-center gap-1.5">
              {cards.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setActiveIndex(idx);
                  }}
                  aria-label={`Select frame ${c.index}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-6 bg-amber-600 dark:bg-amber-500'
                      : 'w-2 bg-[#D4D4D8] dark:bg-[#3F3F46] hover:bg-[#A1A1AA]'
                  }`}
                />
              ))}
            </div>

            {onOpenZoom && (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onOpenZoom(currentCard);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F4F5] hover:bg-[#E4E4E7] dark:bg-[#18181B] dark:hover:bg-[#27272A] border border-[#E4E4E7] dark:border-[#27272A] text-xs font-mono text-[#09090B] dark:text-white transition-colors cursor-pointer"
              >
                <Maximize2 size={12} />
                <span>Inspect Full Frame</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
