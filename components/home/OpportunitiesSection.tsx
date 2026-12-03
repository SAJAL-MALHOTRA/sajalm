'use client';

import { profile } from '@/data/profile';
import { getAssetPath } from '@/utils/asset';
import { useSound } from '@/hooks/useSound';
import SpotlightCard from '@/components/ui/SpotlightCard';
import MicroCopyButton from '@/components/ui/MicroCopyButton';
import HoldButton from '@/components/kokonutui/hold-button';
import {
  Mail,
  Phone,
  Download,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

export default function OpportunitiesSection() {
  const { playClick, playHover } = useSound();

  return (
    <section id="contact" className="w-full min-w-0 max-w-[1020px] mx-auto py-12 text-left select-none space-y-6">
      
      {/* ── SECTION HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E4E4E7] dark:border-[#27272A] pb-4 gap-4">
        <div className="space-y-1">
          <div className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider font-medium flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>05 // Contact</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
            Let&apos;s build together.
          </h2>
        </div>

        <span className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] self-start sm:self-auto">
          malhotrasajal243@gmail.com
        </span>
      </div>

      <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] font-sans leading-relaxed max-w-2xl">
        Open to software engineering and applied ML internships for Winter &apos;26 and Summer &apos;27.
      </p>

      {/* ── TWO PRIMARY PATHS ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Path 1: Direct Collaboration */}
        <SpotlightCard className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] space-y-4 flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-[#71717A] uppercase font-medium">
              <span>Direct Contact</span>
              <span className="text-amber-600 dark:text-amber-500 font-medium">Available</span>
            </div>

            <h3 className="text-base font-semibold text-[#09090B] dark:text-white font-sans">
              Engineering Opportunities
            </h3>

            <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans">
              Software engineering, real-time systems, and applied ML research collaborations.
            </p>
          </div>

          {/* Email & Phone Contact Relays */}
          <div className="space-y-2 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] font-mono text-xs">
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                onClick={playClick}
                className="flex-1 p-2.5 rounded-lg bg-[#FAFAFA] hover:bg-[#F4F4F5] dark:bg-[#18181B] dark:hover:bg-[#27272A] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-white flex items-center gap-2 transition-colors cursor-pointer min-w-0"
                title="Send Email"
              >
                <Mail size={13} className="text-[#71717A] shrink-0" />
                <span className="truncate text-xs font-medium">{profile.email}</span>
              </a>

              <MicroCopyButton
                text={profile.email}
                label="COPY"
                copiedLabel="COPIED"
                title="Copy Email to Clipboard"
              />
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${profile.phone}`}
                onClick={playClick}
                className="flex-1 p-2.5 rounded-lg bg-[#FAFAFA] hover:bg-[#F4F4F5] dark:bg-[#18181B] dark:hover:bg-[#27272A] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-white flex items-center gap-2 transition-colors cursor-pointer min-w-0"
                title="Call Phone"
              >
                <Phone size={13} className="text-[#71717A] shrink-0" />
                <span className="text-xs font-medium">{profile.phone}</span>
              </a>

              <MicroCopyButton
                text={profile.phone}
                label="COPY"
                copiedLabel="COPIED"
                title="Copy Phone to Clipboard"
              />
            </div>

            <div className="pt-2 text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] flex items-center justify-between">
              <span>Jalandhar, Punjab</span>
              <span>NIT Jalandhar &apos;29</span>
            </div>
          </div>
        </SpotlightCard>

        {/* Path 2: Selected Assets */}
        <SpotlightCard className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] space-y-4 flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-[#71717A] uppercase font-medium">
              <span>Documents &amp; Links</span>
              <ShieldCheck size={14} className="text-amber-600 dark:text-amber-500" />
            </div>

            <h3 className="text-base font-semibold text-[#09090B] dark:text-white font-sans">
              Resume &amp; Profiles
            </h3>

            <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans">
              Download the latest resume PDF or connect on GitHub and LinkedIn.
            </p>
          </div>

          {/* Quick Action Grid */}
          <div className="space-y-2 pt-3 border-t border-[#ECEEF2] dark:border-white/10 font-mono text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div className="col-span-2">
                <HoldButton
                  variant="mono"
                  className="w-full h-10 font-mono font-bold text-[11px] justify-between px-3"
                  holdDuration={850}
                  completeLabel="DOWNLOADING RESUME.PDF"
                  holdingLabel="HOLDING TO VERIFY DOWNLOAD..."
                  icon={Download}
                  onClick={() => {
                    playClick();
                    window.open(getAssetPath('/resume.pdf'), '_blank');
                  }}
                  onHoldComplete={() => {
                    playClick();
                    const link = document.createElement('a');
                    link.href = getAssetPath('/resume.pdf');
                    link.download = 'Sajal_Malhotra_Resume.pdf';
                    link.target = '_blank';
                    link.click();
                  }}
                >
                  HOLD TO DOWNLOAD RESUME.PDF
                </HoldButton>
              </div>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={playHover}
                className="p-2.5 rounded-lg bg-white hover:bg-[#F4F4F6] dark:bg-[#16171B] dark:hover:bg-[#202227] border border-[#E2E4E8] dark:border-[#22242B] text-[#09090B] dark:text-[#EDEDED] flex items-center justify-between transition-colors cursor-pointer font-bold"
              >
                <span className="text-[11px]">LINKEDIN</span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={playHover}
                className="p-2.5 rounded-lg bg-white hover:bg-[#F4F4F6] dark:bg-[#16171B] dark:hover:bg-[#202227] border border-[#E2E4E8] dark:border-[#22242B] text-[#09090B] dark:text-[#EDEDED] flex items-center justify-between transition-colors cursor-pointer font-medium"
              >
                <span className="text-[11px]">GITHUB</span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href={profile.links.twitter}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={playHover}
                className="p-2.5 rounded-lg bg-white hover:bg-[#F4F4F6] dark:bg-[#16171B] dark:hover:bg-[#202227] border border-[#E2E4E8] dark:border-[#22242B] text-[#09090B] dark:text-[#EDEDED] flex items-center justify-between transition-colors cursor-pointer font-medium"
              >
                <span className="text-[11px]">X (TWITTER)</span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href={profile.links.instagram}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={playHover}
                className="p-2.5 rounded-lg bg-white hover:bg-[#F4F4F6] dark:bg-[#16171B] dark:hover:bg-[#202227] border border-[#E2E4E8] dark:border-[#22242B] text-[#09090B] dark:text-[#EDEDED] flex items-center justify-between transition-colors cursor-pointer font-medium"
              >
                <span className="text-[11px]">INSTAGRAM</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </SpotlightCard>

      </div>

    </section>
  );
}
