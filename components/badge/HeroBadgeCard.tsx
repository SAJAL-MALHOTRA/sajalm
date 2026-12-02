'use client';

import React, { useState } from 'react';
import CardFlip from '@/components/kokonutui/card-flip';
import { getAssetPath } from '@/utils/asset';
import { profile } from '@/data/profile';
import { useSound } from '@/hooks/useSound';
import { useToast } from '@/components/ui/ToastProvider';
import {
  Maximize2,
  RotateCw,
  CheckCircle2,
  ShieldCheck,
  Mail,
  Phone,
  Copy,
  Check,
  UserPlus,
} from 'lucide-react';

interface HeroBadgeCardProps {
  onOpenPhotoZoom: () => void;
}

export default function HeroBadgeCard({ onOpenPhotoZoom }: HeroBadgeCardProps) {
  const { playClick, playHover } = useSound();
  const { toast } = useToast();
  const [flipped, setFlipped] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const toggleFlip = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    playClick();
    setFlipped((prev) => !prev);
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    playClick();
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    toast({
      title: 'Email Copied',
      description: profile.email,
      type: 'copy',
    });
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDownloadVCard = (e: React.MouseEvent) => {
    e.stopPropagation();
    playClick();
    const cleanPhone = profile.phone.replace(/\s+/g, '');
    const vcardContent = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Malhotra;Sajal;;;',
      'FN:Sajal Malhotra',
      'ORG:NIT Jalandhar',
      'TITLE:Software Engineer',
      `EMAIL;TYPE=INTERNET,PREF:${profile.email}`,
      `TEL;TYPE=CELL:${cleanPhone}`,
      'URL:https://sajal-malhotra.github.io/sajalm/',
      'NOTE:B.Tech Information Technology, NIT Jalandhar Class of 2029',
      'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Sajal_Malhotra.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({
      title: 'Contact vCard Downloaded',
      description: 'Sajal_Malhotra.vcf saved to contacts',
      type: 'success',
    });
  };

  return (
    <div className="w-full max-w-[310px] sm:w-[300px] md:w-[320px] shrink-0 self-center md:self-start select-none">
      <CardFlip
        axis="y"
        flipped={flipped}
        onFlippedChange={setFlipped}
        label="Sajal Malhotra Engineering Credential ID Badge"
        className="w-full aspect-[4/5.4] group/flick"
        faceClassName="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-3 shadow-xs overflow-hidden flex flex-col justify-between"
        front={
          <div className="w-full h-full flex flex-col justify-between">
            {/* Top Minimal Header */}
            <div className="w-full flex items-center justify-between px-1 pb-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                <span>NITJ &apos;29</span>
              </div>
              <button
                type="button"
                data-no-flip
                onClick={toggleFlip}
                className="flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-mono text-[#52525B] hover:text-[#09090B] dark:text-[#A1A1AA] dark:hover:text-white bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                title="Flip to view contact dossier"
              >
                <span>FLIP</span>
                <RotateCw size={10} />
              </button>
            </div>

            {/* Clean Portrait Photo Frame (No Viewfinder Overlays) */}
            <div className="relative w-full aspect-[4/4.8] rounded-xl overflow-hidden bg-[#09090B] border border-black/10 dark:border-white/10 group">
              <img
                src={getAssetPath('/avatar.jpg')}
                alt={profile.name}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 pointer-events-none"
              />

              {/* Subtle Photo Zoom Trigger */}
              <button
                type="button"
                data-no-flip
                onClick={(e) => {
                  e.stopPropagation();
                  playClick();
                  onOpenPhotoZoom();
                }}
                onMouseEnter={playHover}
                className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                title="Click to enlarge portrait"
              >
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-black text-xs font-mono font-semibold shadow-md">
                  <Maximize2 size={12} />
                  <span>View Portrait</span>
                </div>
              </button>
            </div>

            {/* Clean Footer Caption */}
            <div className="pt-3 px-1 flex items-center justify-between text-xs font-mono text-[#71717A] dark:text-[#A1A1AA]">
              <div className="flex flex-col">
                <span className="font-semibold font-sans text-sm text-[#09090B] dark:text-white leading-tight">
                  Sajal Malhotra
                </span>
                <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                  Jalandhar, India
                </span>
              </div>
              <span className="text-[11px] font-mono text-amber-600 dark:text-amber-500 font-medium">
                B.Tech IT
              </span>
            </div>
          </div>
        }
        back={
          <div className="w-full h-full flex flex-col justify-between text-left font-mono">
            {/* Top Minimal Header */}
            <div className="w-full flex items-center justify-between px-1 pb-2 border-b border-[#E4E4E7] dark:border-[#27272A]">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#09090B] dark:text-white tracking-wide">
                <ShieldCheck size={12} className="text-amber-600 dark:text-amber-500" />
                <span>OPERATOR DOSSIER</span>
              </div>
              <button
                type="button"
                data-no-flip
                onClick={toggleFlip}
                className="flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] text-[#52525B] hover:text-[#09090B] dark:text-[#A1A1AA] dark:hover:text-white bg-black/5 dark:bg-white/5 transition-colors cursor-pointer"
                title="Flip back to portrait"
              >
                <span>PHOTO</span>
                <RotateCw size={10} />
              </button>
            </div>

            {/* Dossier Credential Fields */}
            <div className="space-y-3 py-2 px-1 text-xs">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#71717A] block">
                  Identity &amp; Institution
                </span>
                <p className="font-sans font-semibold text-sm text-[#09090B] dark:text-white leading-snug mt-0.5">
                  Sajal Malhotra
                </p>
                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  NIT Jalandhar · IT &apos;29
                </p>
              </div>

              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#71717A] block">
                  Focus Areas
                </span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  <span className="px-2 py-0.5 rounded-md text-[11px] bg-[#F4F4F5] dark:bg-[#18181B] text-[#09090B] dark:text-[#EDEDED] border border-[#E4E4E7] dark:border-[#27272A]">
                    Systems
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[11px] bg-[#F4F4F5] dark:bg-[#18181B] text-[#09090B] dark:text-[#EDEDED] border border-[#E4E4E7] dark:border-[#27272A]">
                    Applied ML
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[11px] bg-[#F4F4F5] dark:bg-[#18181B] text-[#09090B] dark:text-[#EDEDED] border border-[#E4E4E7] dark:border-[#27272A]">
                    WebRTC
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#71717A] block">
                  Direct Contact
                </span>
                <div className="space-y-1 text-[11px] text-[#52525B] dark:text-[#A1A1AA] mt-1">
                  <div className="flex items-center gap-1.5 truncate">
                    <Mail size={11} className="shrink-0 text-[#71717A]" />
                    <span className="truncate">malhotrasajal243@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone size={11} className="shrink-0 text-[#71717A]" />
                    <span>+91 62845 96119</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-2 px-1 border-t border-[#E4E4E7] dark:border-[#27272A] space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#71717A]">
                <span>ID: NITJ-SM-2029</span>
                <span className="flex items-center gap-1 text-amber-600 dark:text-amber-500 font-medium">
                  <CheckCircle2 size={11} />
                  <span>Verified</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  data-no-flip
                  onClick={handleCopyEmail}
                  className="flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg bg-[#F4F4F5] hover:bg-[#E4E4E7] dark:bg-[#18181B] dark:hover:bg-[#27272A] text-[#09090B] dark:text-white border border-[#E4E4E7] dark:border-[#27272A] text-[11px] font-mono font-medium transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={12} className="text-amber-600 dark:text-amber-500" />
                      <span className="text-amber-600 dark:text-amber-500 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} className="text-[#71717A]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  data-no-flip
                  onClick={handleDownloadVCard}
                  className="flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg bg-[#09090B] text-white dark:bg-white dark:text-[#09090B] hover:opacity-90 text-[11px] font-mono font-semibold transition-opacity cursor-pointer"
                  title="Download vCard contact"
                >
                  <UserPlus size={12} />
                  <span>vCard</span>
                </button>
              </div>
            </div>
          </div>
        }
      />
    </div>
  );
}
