'use client';

import { useState, useEffect } from 'react';
import NavigationHeader from '@/components/home/NavigationHeader';
import EditorialHero from '@/components/home/EditorialHero';
import SocialsAndGithubCalendar from '@/components/home/SocialsAndGithubCalendar';
import ProjectsSection from '@/components/home/ProjectsSection';
import DualSpectrum from '@/components/home/DualSpectrum';
import VisitorRegistry from '@/components/home/VisitorRegistry';
import OpportunitiesSection from '@/components/home/OpportunitiesSection';
import MinimalFooter from '@/components/home/MinimalFooter';
import ProjectModal from '@/components/ui/ProjectModal';
import DeveloperTerminal from '@/components/terminal/DeveloperTerminal';
import PhotoLightboxModal from '@/components/ui/PhotoLightboxModal';
import VisitorSignaturePill from '@/components/ui/VisitorSignaturePill';
import CommandPalette from '@/components/ui/CommandPalette';
import { ToastProvider } from '@/components/ui/ToastProvider';
import SmoothScroll from '@/components/atelier/SmoothScroll';
import PullCord from '@/components/kokonutui/pull-cord';
import { ScrollIndexRail } from '@/components/kokonutui/ScrollIndexRail';
import { useTheme } from '@/components/theme/ThemeProvider';
import KonamiEasterEgg from '@/components/ui/KonamiEasterEgg';
import { projects } from '@/data/projects';
import { useSound } from '@/hooks/useSound';
import { X, ArrowUp } from 'lucide-react';

export type ViewType = 'overview' | 'hero' | 'home' | 'work' | 'about' | 'skills' | 'contact' | 'resume' | 'terminal';

export default function Home() {
  const [modalProjectId, setModalProjectId] = useState<string | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [photoZoomOpen, setPhotoZoomOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { theme, setTheme, toggleTheme } = useTheme();
  const { playClick, playModalOpen } = useSound();

  const isLight = theme === 'light';

  const activeModalProject = modalProjectId
    ? projects.find((p) => p.id === modalProjectId) || null
    : null;

  // Keyboard shortcut listener (`Cmd+K` for command palette, `~` for terminal, `L` to toggle lamp, Esc to close modals)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const targetTag = (e.target as HTMLElement)?.tagName?.toUpperCase();
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        playModalOpen();
        setCommandPaletteOpen((prev) => !prev);
      } else if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        playClick();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        playClick();
        toggleTheme();
      } else if (e.key === 'Escape') {
        if (commandPaletteOpen) setCommandPaletteOpen(false);
        else if (terminalOpen) setTerminalOpen(false);
        else if (modalProjectId) setModalProjectId(null);
        else if (photoZoomOpen) setPhotoZoomOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playClick, playModalOpen, toggleTheme, commandPaletteOpen, terminalOpen, modalProjectId, photoZoomOpen]);

  // Scroll listener for Back to Top button (Throttled with state change guard)
  useEffect(() => {
    let ticking = false;
    let isShown = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const shouldShow = window.scrollY > 400;
          if (shouldShow !== isShown) {
            isShown = shouldShow;
            setShowScrollTop(shouldShow);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <ToastProvider>
      <SmoothScroll>
        <div className="min-h-screen w-full bg-[#FAFAFA] dark:bg-[#09090B] text-[#09090B] dark:text-[#FAFAFA] font-sans antialiased selection:bg-amber-500/20 selection:text-[#09090B] dark:selection:text-white flex flex-col items-center relative overflow-x-clip">
        
        {/* ── SUBTLE NEUTRAL CANVAS TEXTURE (ZERO RADIAL GLOWS / GRADIENTS) ── */}
        <div className="fixed inset-0 bg-[radial-gradient(#E4E4E7_1px,transparent_1px)] dark:bg-[radial-gradient(#1E1E24_1px,transparent_1px)] [background-size:24px_24px] opacity-35 dark:opacity-30 pointer-events-none -z-10" />

        {/* ── ON-SCREEN TACTILE CEILING PULL-CORD LAMP (GLOBAL THEME SWITCHER) ── */}
        <div
          className="hidden xl:block fixed top-0 z-50 pointer-events-none select-none transition-transform duration-300 origin-top scale-90"
          style={{
            right: 'max(-15px, calc((100vw - 1020px) / 2 - 195px))',
          }}
          title="Tactile Ceiling Pull-Cord Lamp · Pull or drag cord to switch Day/Night"
        >
          <PullCord
            frameless
            checked={isLight}
            onCheckedChange={(checked) => {
              playClick();
              const x = typeof window !== 'undefined' ? window.innerWidth - 110 : undefined;
              setTheme(checked ? 'light' : 'dark', x !== undefined ? { x, y: 80 } : undefined);
            }}
            label="Ceiling Lamp"
          />
        </div>

        {/* ── FLOATING LEFT-GUTTER SCROLL INDEX RAIL (2XL+ ONLY) ── */}
        <ScrollIndexRail />

        {/* ── PERSISTENT TOP AMBIENT STATUS NAVIGATION ── */}
        <NavigationHeader
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />

      {/* ── MAIN EDITORIAL SCROLLING CONTAINER ── */}
      <main className="relative z-10 w-full min-w-0 flex flex-col items-center px-4 sm:px-6">
        
        {/* 0. Hero: Editorial Introduction & Operator Dossier */}
        <EditorialHero
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenPhotoZoom={() => setPhotoZoomOpen(true)}
        />

        {/* 01 // SOCIALS & GITHUB ACTIVITY CALENDAR (SEAMLESS IN LIGHT & DARK MODE) */}
        <SocialsAndGithubCalendar />

        {/* 02 // SHIPPED SYSTEMS: Pairfect Flagship + Clean Editorial Grid */}
        <ProjectsSection
          onOpenProjectModal={(id) => {
            playModalOpen();
            setModalProjectId(id);
          }}
        />

        {/* 03 // STACK & DISCIPLINES */}
        <DualSpectrum />

        {/* 04 // VISITOR REGISTRY & GUESTBOOK */}
        <VisitorRegistry />

        {/* 05 // CONTACT & OPPORTUNITIES */}
        <OpportunitiesSection />

      </main>

      {/* ── MINIMALIST EDITORIAL FOOTER (MATCHING DESIGN SPEC) ── */}
      <MinimalFooter />

      {/* ── FLOATING VISITOR DOSSIER SIGNATURE PILL ── */}
      <VisitorSignaturePill />

      {/* ── FLOATING BACK TO TOP BUTTON ── */}
      {showScrollTop && (
        <a
          href="#intro"
          onClick={playClick}
          aria-label="Scroll to top"
          className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40 p-2.5 sm:p-3 rounded-full bg-[#09090B] text-white dark:bg-white dark:text-[#09090B] border border-[#E4E4E7] dark:border-[#27272A] shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Scroll to Top"
        >
          <ArrowUp size={15} />
        </a>
      )}

      {/* ── PROJECT ARCHITECTURE SPEC MODAL ── */}
      {activeModalProject && (
        <ProjectModal
          key={activeModalProject.id}
          project={activeModalProject}
          onClose={() => setModalProjectId(null)}
        />
      )}

      {/* ── DEVELOPER TERMINAL OVERLAY ── */}
      {terminalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/60 dark:bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-3xl max-h-[90vh] bg-white dark:bg-[#0E0E11] border border-[#E2E4E8] dark:border-[#27272A] rounded-xl shadow-2xl overflow-hidden flex flex-col">
            <div className="h-9 px-3 sm:px-4 bg-[#F4F4F6] dark:bg-[#141417] text-[#09090B] dark:text-white font-mono text-xs font-medium flex items-center justify-between border-b border-[#E2E4E8] dark:border-[#27272A] select-none shrink-0">
              <span className="tracking-wide text-[11px] sm:text-xs">DEVDEX TERMINAL // SHELL</span>
              <button
                onClick={() => setTerminalOpen(false)}
                className="hover:bg-black/10 dark:hover:bg-white/10 p-1 rounded text-[#71717A] hover:text-[#09090B] dark:hover:text-white cursor-pointer transition-colors"
              >
                <X size={14} />
              </button>
            </div>
            <div className="h-[380px] sm:h-[460px] max-h-[75vh] overflow-hidden">
              <DeveloperTerminal
                onOpenModalProject={(id) => {
                  setTerminalOpen(false);
                  setModalProjectId(id);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* ── PORTRAIT ZOOM LIGHTBOX MODAL ── */}
      <PhotoLightboxModal
        isOpen={photoZoomOpen}
        onClose={() => setPhotoZoomOpen(false)}
      />

      {/* ── COMMAND PALETTE (⌘K / CTRL+K) ── */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenProjectModal={(id) => setModalProjectId(id)}
      />

      {/* ── KONAMI EASTER EGG ── */}
      <KonamiEasterEgg />

    </div>
    </SmoothScroll>
    </ToastProvider>
  );
}
