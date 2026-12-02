'use client';

import { useState, useEffect } from 'react';
import { useSound } from '@/hooks/useSound';
import SpotlightCard from '@/components/ui/SpotlightCard';
import InteractiveCat from '@/components/ui/InteractiveCat';
import PluckedText from '@/components/kokonutui/plucked-text';
import { ArrowUp } from 'lucide-react';

const API_BASE = 'https://countapi.mileshilliard.com/api/v1';
const KEY = 'sajal_malhotra_sajalm';

export default function MinimalFooter() {
  const { playClick } = useSound();
  const [visitorCount, setVisitorCount] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function syncCount(isInitial = false) {
      try {
        const cached = typeof window !== 'undefined'
          ? localStorage.getItem('sajalm-visitor-count')
          : null;
        if (cached && isMounted) {
          const num = parseInt(cached, 10);
          if (!isNaN(num) && num < 10000) {
            setVisitorCount(String(num));
          }
        }

        const hasCountedSession = typeof window !== 'undefined' &&
          sessionStorage.getItem('sajalm-session-hit');

        const endpoint = (isInitial && !hasCountedSession)
          ? `${API_BASE}/hit/${KEY}`
          : `${API_BASE}/get/${KEY}`;

        const res = await fetch(endpoint, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.value !== 'undefined' && isMounted) {
            const realVal = String(data.value);
            setVisitorCount(realVal);
            localStorage.setItem('sajalm-visitor-count', realVal);
            if (isInitial && !hasCountedSession) {
              sessionStorage.setItem('sajalm-session-hit', '1');
            }
          }
        }
      } catch {
        // Offline / network fallback
      }
    }

    syncCount(true);
    const interval = setInterval(() => syncCount(false), 30000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <footer className="w-full min-w-0 max-w-[1020px] mx-auto z-30 pt-4 pb-12 select-none shrink-0 space-y-8 px-4 sm:px-6">
      
      {/* ── CLEAN COLOPHON ── */}
      <section id="colophon" className="w-full text-left space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E4E4E7] dark:border-[#27272A] pb-4 gap-3">
          <div className="space-y-1">
            <div className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider font-medium flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>07 // Colophon</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-sans text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Built in Jalandhar.
            </h2>
          </div>

          <span className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] self-start sm:self-auto">
            Sajal Malhotra · 2026
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SpotlightCard className="p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] space-y-2 flex flex-col justify-between">
            <div className="text-xs font-mono text-[#71717A] uppercase font-medium">
              Education
            </div>
            <h3 className="text-base font-semibold text-[#09090B] dark:text-white font-sans">
              Dr. B. R. Ambedkar NIT Jalandhar
            </h3>
            <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans">
              B.Tech in Information Technology (2025–2029) · 8.13 CGPA. Coursework in Data Structures, Algorithms, Operating Systems, DBMS, and Machine Learning.
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] space-y-2 flex flex-col justify-between">
            <div className="text-xs font-mono text-[#71717A] uppercase font-medium">
              Stack
            </div>
            <h3 className="text-base font-semibold text-[#09090B] dark:text-white font-sans">
              Next.js · TypeScript · Tailwind CSS
            </h3>
            <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans">
              Statically exported dossier set in Inter and JetBrains Mono with synthesized Web Audio tactile feedback.
            </p>
          </SpotlightCard>
        </div>
      </section>

      {/* ── INTERACTIVE PLUCKED TEXT SIGNATURE ── */}
      <div className="w-full flex flex-col items-center justify-center pt-4 pb-2 select-none overflow-hidden">
        <div className="flex items-center gap-2 text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <span>Interactive String · Sweep to Strum</span>
        </div>
        <div className="w-full max-w-lg flex justify-center py-2 px-4">
          <PluckedText
            text="Sajal Malhotra"
            className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-[#09090B] dark:text-white"
            tension={1.15}
            strum={true}
          />
        </div>
      </div>

      {/* ── INTERACTIVE CAT ── */}
      <div className="w-full flex flex-col items-center justify-center pt-2">
        <InteractiveCat size={110} />
      </div>

      {/* ── BOTTOM UTILITY STRIP (ZERO EMOJIS) ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
        <span>Built by Sajal Malhotra in Jalandhar.</span>

        <div className="flex items-center gap-4">
          {visitorCount && (
            <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              {visitorCount} visitors
            </span>
          )}

          <a
            href="#intro"
            onClick={playClick}
            className="flex items-center gap-1 hover:text-[#09090B] dark:hover:text-white transition-colors cursor-pointer font-medium"
            title="Scroll to Top"
          >
            <span>Top</span>
            <ArrowUp size={12} />
          </a>
        </div>
      </div>

    </footer>
  );
}
