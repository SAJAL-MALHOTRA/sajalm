'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import ThemeToggle from '@/components/theme/ThemeToggle';
import KeycapBadge from '@/components/ui/KeycapBadge';
import AudioWaveformToggle from '@/components/ui/AudioWaveformToggle';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { useSound } from '@/hooks/useSound';
import { Terminal, Search, Menu, X } from 'lucide-react';

interface NavigationHeaderProps {
  onOpenTerminal: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS = [
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Stack' },
  { id: 'guestbook', label: 'Guestbook' },
  { id: 'contact', label: 'Contact' },
];

export default function NavigationHeader({ onOpenTerminal, onOpenCommandPalette }: NavigationHeaderProps) {
  const { playClick, playHover } = useSound();
  const [activeSection, setActiveSection] = useState('intro');
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sectionIds = ['intro', 'projects', 'skills', 'guestbook', 'contact'];

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (intersecting.length > 0) {
          const topVisible = intersecting.reduce((prev, curr) =>
            curr.intersectionRatio > prev.intersectionRatio ? curr : prev
          );
          if (topVisible.target.id) {
            setActiveSection(topVisible.target.id);
          }
        }
      },
      {
        rootMargin: '-15% 0px -65% 0px',
        threshold: [0, 0.2, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleMobileNav = () => {
    playClick();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAFAFA]/90 dark:bg-[#09090B]/90 backdrop-blur-md border-b border-[#E4E4E7] dark:border-[#27272A] select-none">
      <div className="w-full max-w-[1020px] mx-auto px-4 sm:px-6 flex items-center justify-between py-2.5 text-xs gap-2">
        
        {/* Brand & Identity */}
        <a
          href="#intro"
          onClick={() => {
            playClick();
            setMobileMenuOpen(false);
          }}
          className="font-semibold font-sans text-sm tracking-tight text-[#09090B] dark:text-[#FAFAFA] hover:opacity-80 transition-opacity shrink-0"
        >
          Sajal Malhotra
        </a>

        {/* Desktop Center Anchors with Sliding Pill Background (>= lg) */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden lg:flex items-center gap-1 text-xs font-sans text-[#71717A] dark:text-[#A1A1AA] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isHighlighted = (hoveredNav ?? activeSection) === item.id;
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={playClick}
                onMouseEnter={() => {
                  playHover();
                  setHoveredNav(item.id);
                }}
                className={`relative px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#09090B] dark:text-white font-semibold'
                    : 'hover:text-[#09090B] dark:hover:text-white'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-md bg-black/5 dark:bg-white/10 -z-0"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Utility Controls (Strictly compact below lg so mobile fits comfortably in 360px+) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Quick Search / Command Palette (⌘K) */}
          <button
            type="button"
            onClick={() => {
              playClick();
              onOpenCommandPalette();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#F4F4F5] dark:bg-[#111114] dark:hover:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-[#FAFAFA] font-mono text-xs transition-colors cursor-pointer"
            title="Open Command Palette (⌘K / Ctrl+K)"
            aria-label="Open Command Palette"
          >
            <Search size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />
            <span className="hidden sm:inline">Search</span>
            <KeycapBadge size="xs" reactiveKey="k" className="hidden sm:inline-flex">⌘K</KeycapBadge>
          </button>

          {/* Desktop Audio SFX & CLI buttons (moved into Drawer on mobile for zero width bloat) */}
          <div className="hidden sm:flex items-center gap-1.5 sm:gap-2">
            <AudioWaveformToggle />
            <button
              type="button"
              onClick={() => {
                playClick();
                onOpenTerminal();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#F4F4F5] dark:bg-[#111114] dark:hover:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-[#FAFAFA] font-mono text-xs transition-colors cursor-pointer"
              title="Open Developer Terminal (~)"
              aria-label="Open Developer Terminal"
            >
              <Terminal size={13} className="text-[#71717A] dark:text-[#A1A1AA]" />
              <span>CLI</span>
              <KeycapBadge size="xs" reactiveKey="~" className="hidden md:inline-flex">~</KeycapBadge>
            </button>
          </div>

          {/* Theme Mode Toggle */}
          <ThemeToggle />

          {/* Mobile & Tablet Menu Trigger (< lg) */}
          <button
            type="button"
            onClick={() => {
              playClick();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden flex items-center justify-center p-1.5 rounded-lg bg-white hover:bg-[#F4F4F5] dark:bg-[#111114] dark:hover:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-[#FAFAFA] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>

      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#09090B]"
          >
            <div className="px-4 py-3 space-y-3">
              <div className="flex flex-wrap gap-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleMobileNav}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                      activeSection === item.id
                        ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B] font-semibold'
                        : 'bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] text-[#52525B] dark:text-[#A1A1AA]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="sm:hidden flex items-center gap-2 pt-2 border-t border-[#E4E4E7] dark:border-[#27272A]">
                <AudioWaveformToggle />
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setMobileMenuOpen(false);
                    onOpenTerminal();
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-[#FAFAFA] font-mono text-xs"
                >
                  <Terminal size={12} className="text-[#71717A]" />
                  <span>Open Terminal</span>
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Scroll Reading Progress Bar */}
      <ScrollProgress />
    </header>
  );
}
