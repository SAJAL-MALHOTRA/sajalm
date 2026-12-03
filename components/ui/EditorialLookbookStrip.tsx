'use client';

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAssetPath } from '@/utils/asset';
import { useSound } from '@/hooks/useSound';
import { Camera, X, LayoutGrid, Layers } from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { ThrowDeck, type ThrowDeckCard } from '@/components/kokonutui/ThrowDeck';

interface LookbookItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tag: string;
  imageSrc: string;
  description: string;
}

const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'fmc-runway',
    index: '01',
    title: 'Stage & Runway Walks',
    subtitle: 'Campus Fashion & Modelling Club',
    tag: 'RUNWAY',
    imageSrc: '/avatar.jpg',
    description: 'Live runway shows and stage presentations with the campus Fashion & Modelling Club.',
  },
  {
    id: 'tailoring-geometry',
    index: '02',
    title: 'Structured Outerwear',
    subtitle: 'Proportion, leather & wool drapes',
    tag: 'TAILORING',
    imageSrc: '/fit_leather_jacket.png',
    description: 'Experimenting with structured outerwear, clean cuts, and monochrome palettes.',
  },
  {
    id: 'monochrome-purity',
    index: '03',
    title: 'Monochrome Lookbook',
    subtitle: 'Muted tonal palettes & shoots',
    tag: 'SHOOT',
    imageSrc: '/sajal.png',
    description: 'Outdoor portraits and lookbook photography pairing simple framing with sharp contrast.',
  },
];

export default function EditorialLookbookStrip() {
  const { playClick, playHover } = useSound();
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');
  const [activeImage, setActiveImage] = useState<ThrowDeckCard | null>(null);

  const resolvedCards: ThrowDeckCard[] = useMemo(
    () =>
      LOOKBOOK_ITEMS.map((item) => ({
        ...item,
        imageSrc: getAssetPath(item.imageSrc),
      })),
    []
  );

  return (
    <div className="space-y-4 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider pb-1">
        <span className="flex items-center gap-2 font-semibold text-[#09090B] dark:text-white">
          <Camera size={13} className="text-amber-600 dark:text-amber-500" />
          <span>Runway &amp; Lookbook</span>
        </span>

        {/* Interactive Deck / Grid Toggle */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F4F4F5] dark:bg-[#141417] border border-[#E4E4E7] dark:border-[#27272A]">
          <button
            type="button"
            onClick={() => {
              playClick();
              setViewMode('deck');
            }}
            className={`relative px-2.5 py-1 rounded-md text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'deck'
                ? 'text-[#09090B] dark:text-white font-semibold'
                : 'text-[#71717A] dark:text-[#A1A1AA]'
            }`}
          >
            {viewMode === 'deck' && (
              <motion.span
                layoutId="lookbookMode"
                className="absolute inset-0 rounded-md bg-white dark:bg-[#27272A] shadow-2xs"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
              />
            )}
            <Layers size={11} className="relative z-10" />
            <span className="relative z-10">Deck</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              setViewMode('grid');
            }}
            className={`relative px-2.5 py-1 rounded-md text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'grid'
                ? 'text-[#09090B] dark:text-white font-semibold'
                : 'text-[#71717A] dark:text-[#A1A1AA]'
            }`}
          >
            {viewMode === 'grid' && (
              <motion.span
                layoutId="lookbookMode"
                className="absolute inset-0 rounded-md bg-white dark:bg-[#27272A] shadow-2xs"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
              />
            )}
            <LayoutGrid size={11} className="relative z-10" />
            <span className="relative z-10">Grid</span>
          </button>
        </div>
      </div>

      {viewMode === 'deck' ? (
        <div className="rounded-2xl bg-[#FAFAFA] dark:bg-[#0D0E12] border border-[#E4E4E7] dark:border-[#27272A] p-5 sm:p-6">
          <ThrowDeck cards={resolvedCards} onOpenZoom={setActiveImage} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {resolvedCards.map((item) => (
            <SpotlightCard
              key={item.id}
              onClick={() => {
                playClick();
                setActiveImage(item);
              }}
              onMouseEnter={playHover}
              className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] p-4 space-y-3 cursor-pointer shadow-2xs hover:border-neutral-400 dark:hover:border-neutral-600 transition-all"
            >
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#09090B] border border-black/5 dark:border-white/10">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="w-full h-full object-cover object-center grayscale contrast-105 group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
                />

                <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/80 text-white text-[11px] font-mono font-medium tracking-wider">
                  {item.index} · {item.tag}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-semibold font-sans text-[#09090B] dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                  {item.title}
                </div>
                <div className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] line-clamp-1">
                  {item.subtitle}
                </div>
                <p className="text-xs font-sans text-[#52525B] dark:text-[#A1A1AA] leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}

      {/* ── LIGHTBOX ZOOM MODAL ── */}
      <AnimatePresence>
        {activeImage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md cursor-pointer select-none"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: 'spring', damping: 26, stiffness: 340 }}
              className="relative max-w-sm sm:max-w-md w-full bg-[#0E0F12] border border-white/20 rounded-2xl overflow-hidden shadow-2xl cursor-default"
            >
              <div className="relative aspect-[4/5] w-full bg-black">
                <img
                  src={activeImage.imageSrc}
                  alt={activeImage.title}
                  className="w-full h-full object-cover object-center"
                />
                <button
                  type="button"
                  onClick={() => setActiveImage(null)}
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-black/75 hover:bg-white hover:text-black text-white border border-white/30 transition-colors cursor-pointer"
                  title="Close"
                  aria-label="Close frame preview"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="p-4 space-y-1.5 bg-[#121316] border-t border-white/10 text-white font-sans">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
                  <span>[{activeImage.index}] {activeImage.tag}</span>
                  <span>LOOKBOOK</span>
                </div>
                <h4 className="text-base font-bold text-white tracking-tight">
                  {activeImage.title}
                </h4>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  {activeImage.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
