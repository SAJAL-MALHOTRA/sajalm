'use client';

import React, { useState, useEffect } from 'react';
import SignaturePad from '@/components/kokonutui/signature-pad';
import { useSound } from '@/hooks/useSound';
import { useToast } from '@/components/ui/ToastProvider';
import SpotlightCard from '@/components/ui/SpotlightCard';
import {
  PenTool,
  CheckCircle2,
  Send,
  RotateCcw,
  ShieldCheck,
  User,
  Briefcase,
  MessageSquare,
  Download,
} from 'lucide-react';

export interface SignatureEntry {
  id: string;
  name: string;
  role?: string;
  note?: string;
  signatureSvg: string;
  timestamp: string;
}

const STORAGE_KEY = 'sajdex_guestbook_signatures';
const ACTIVE_USER_KEY = 'sajdex_signed_user';

export default function VisitorRegistry() {
  const { playClick } = useSound();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [note, setNote] = useState('');
  const [signatureSvg, setSignatureSvg] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);
  const [mySignature, setMySignature] = useState<SignatureEntry | null>(null);
  const [entries, setEntries] = useState<SignatureEntry[]>([]);

  // Load signatures asynchronously after mount to avoid SSR hydration mismatch & synchronous setState warnings
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            const realEntries = parsed.filter(
              (e: SignatureEntry) => !e.id.startsWith('SIG-FOUNDER') && !e.id.startsWith('SIG-NITJ')
            );
            setEntries(realEntries);
          }
        }

        const activeUser = localStorage.getItem(ACTIVE_USER_KEY);
        if (activeUser) {
          const parsedUser = JSON.parse(activeUser);
          if (parsedUser && parsedUser.name) {
            setMySignature(parsedUser);
            setHasSigned(true);
          }
        }
      } catch {
        // Ignore localStorage errors
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handleSubmitSignature = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !signatureSvg) return;

    playClick();
    setIsSubmitting(true);

    const newEntry: SignatureEntry = {
      id: `SIG-${Date.now().toString().slice(-6)}`,
      name: name.trim(),
      role: role.trim() || 'Visitor',
      note: note.trim() || undefined,
      signatureSvg,
      timestamp: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    // 1. Save to local storage
    try {
      const updatedEntries = [newEntry, ...entries];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
      localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(newEntry));
      setEntries(updatedEntries);
      setMySignature(newEntry);
      setHasSigned(true);
      toast({
        title: 'Dossier Signed',
        description: `Thank you, ${newEntry.name}! Entry saved and relayed to Sajal.`,
        type: 'success',
      });
    } catch {
      // Continue even if localStorage is disabled
    }

    // 2. Dispatch to email relay (FormSubmit API) so Sajal receives it directly
    try {
      await fetch('https://formsubmit.co/ajax/malhotrasajal243@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New SajDex Dossier Signature from ${newEntry.name}`,
          'Visitor Name': newEntry.name,
          'Role / Affiliation': newEntry.role,
          'Personal Note': newEntry.note || 'None',
          'Timestamp': new Date().toISOString(),
          'Signature SVG Code': newEntry.signatureSvg,
        }),
      });
    } catch {
      // Non-blocking email dispatch
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetSignature = () => {
    playClick();
    setHasSigned(false);
    setSignatureSvg(null);
  };

  const handleDownloadSvg = () => {
    if (!mySignature?.signatureSvg) return;
    playClick();
    const blob = new Blob([mySignature.signatureSvg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${mySignature.name.replace(/\s+/g, '_')}_Signature.svg`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({
      title: 'Vector Signature Saved',
      description: 'Downloaded SVG vector file',
      type: 'success',
    });
  };

  return (
    <section id="guestbook" className="w-full min-w-0 max-w-[1020px] mx-auto py-12 text-left select-none space-y-6">
      
      {/* ── SECTION HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E4E4E7] dark:border-[#27272A] pb-4 gap-4">
        <div className="space-y-1">
          <div className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider font-medium flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
            <span>04 // Visitor Guestbook</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
            Leave your signature.
          </h2>
        </div>

        <span className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] self-start sm:self-auto">
          Vector Signature Log
        </span>
      </div>

      <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] font-sans leading-relaxed max-w-2xl">
        Sign the visitor dossier with your cursor or trackpad. Entries save locally and send directly to my inbox.
      </p>

      {/* ── TWO-COLUMN INTERACTIVE REGISTRY SPREAD ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Signature Form / Verified Signed Card */}
        <div className="md:col-span-6 space-y-4">
          {!hasSigned ? (
            <SpotlightCard className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E4E4E7] dark:border-[#27272A]">
                <div className="flex items-center gap-2">
                  <PenTool size={14} className="text-[#09090B] dark:text-white" />
                  <span className="text-sm font-semibold font-sans text-[#09090B] dark:text-white">
                    Signature Pad
                  </span>
                </div>
                <span className="text-[11px] font-mono text-amber-600 dark:text-amber-500 font-medium uppercase tracking-wider">
                  Live Input
                </span>
              </div>

              <form onSubmit={handleSubmitSignature} className="space-y-3.5">
                {/* Name Input */}
                <div className="space-y-1">
                  <label className="flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                    <User size={10} />
                    <span>Your Name / Handle *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Chen"
                    className="w-full px-3 py-2 text-xs font-sans rounded-lg bg-[#F9F9FB] dark:bg-[#15161B] border border-[#E2E4E8] dark:border-[#27272A] text-[#09090B] dark:text-white placeholder:text-[#A1A1AA] focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                  />
                </div>

                {/* Role / Affiliation Input */}
                <div className="space-y-1">
                  <label className="flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                    <Briefcase size={10} />
                    <span>Role / Affiliation (optional)</span>
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. SWE @ Stripe or NITJ Peer"
                    className="w-full px-3 py-2 text-xs font-sans rounded-lg bg-[#F9F9FB] dark:bg-[#15161B] border border-[#E2E4E8] dark:border-[#27272A] text-[#09090B] dark:text-white placeholder:text-[#A1A1AA] focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                  />
                </div>

                {/* Personal Note */}
                <div className="space-y-1">
                  <label className="flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                    <MessageSquare size={10} />
                    <span>Quick Note / Thoughts (optional)</span>
                  </label>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g. Loved the low-latency benchmarks!"
                    className="w-full px-3 py-2 text-xs font-sans rounded-lg bg-[#F9F9FB] dark:bg-[#15161B] border border-[#E2E4E8] dark:border-[#27272A] text-[#09090B] dark:text-white placeholder:text-[#A1A1AA] focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                  />
                </div>

                {/* Kokonut UI Signature Pad */}
                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#71717A] dark:text-[#A1A1AA]">
                    <span>DRAW SIGNATURE WITH PEN / TOUCH *</span>
                    <span>{signatureSvg ? '● INK CAPTURED' : 'EMPTY'}</span>
                  </div>
                  <div className="w-full overflow-hidden rounded-xl border border-[#E2E4E8] dark:border-[#27272A] bg-[#FAFAFC] dark:bg-[#0A0B0E]">
                    <SignaturePad
                      onChange={(svg) => setSignatureSvg(svg)}
                      className="w-full border-0 rounded-none max-w-full"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={!name.trim() || !signatureSvg || isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#09090B] hover:bg-neutral-800 disabled:bg-[#D4D4D8] dark:bg-white dark:hover:bg-neutral-200 dark:disabled:bg-[#27272A] text-white dark:text-[#09090B] dark:disabled:text-[#71717A] text-xs font-mono font-bold transition-all shadow-xs cursor-pointer disabled:cursor-not-allowed active:scale-[0.98]"
                >
                  <Send size={12} />
                  <span>{isSubmitting ? 'Relaying Signature...' : 'Sign Dossier & Submit'}</span>
                </button>
              </form>
            </SpotlightCard>
          ) : (
            /* Verified Signed Confirmation Card */
            <SpotlightCard className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111114] border border-amber-500/40 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E4E4E7] dark:border-[#27272A]">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-500">
                  <CheckCircle2 size={16} />
                  <span className="text-sm font-semibold font-sans">
                    Dossier Entry Verified
                  </span>
                </div>
                <span className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA]">
                  {mySignature?.id}
                </span>
              </div>

              {/* Rendered SVG Signature Display */}
              <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#0D0E12] border border-[#E2E4E8] dark:border-[#22242B] flex flex-col items-center justify-center min-h-[140px] relative overflow-hidden">
                <span className="absolute top-2 left-2 text-[11px] font-mono text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider">
                  AUTHENTICATED VECTOR
                </span>
                {mySignature?.signatureSvg ? (
                  <div
                    className="w-full max-w-[280px] h-[90px] flex items-center justify-center dark:invert dark:hue-rotate-180"
                    dangerouslySetInnerHTML={{ __html: mySignature.signatureSvg }}
                  />
                ) : (
                  <div className="text-xs font-mono text-[#71717A]">Signature verified.</div>
                )}
                <div className="w-full flex items-center justify-between pt-2 border-t border-[#ECEEF2] dark:border-[#22242B] text-[11px] font-mono text-[#71717A] dark:text-[#A1A1AA]">
                  <span className="font-semibold text-[#09090B] dark:text-white">
                    {mySignature?.name}
                  </span>
                  <span>{mySignature?.role}</span>
                </div>
              </div>

              {mySignature?.note && (
                <div className="p-2.5 rounded-lg bg-black/5 dark:bg-white/5 text-xs text-[#52525B] dark:text-[#A1A1AA] font-sans italic">
                  &ldquo;{mySignature.note}&rdquo;
                </div>
              )}

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 text-xs font-mono text-[#09090B] dark:text-white transition-colors cursor-pointer"
                >
                  <Download size={12} />
                  <span>Download SVG</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetSignature}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E2E4E8] dark:border-[#22242B] text-xs font-mono text-[#71717A] hover:text-[#09090B] dark:text-[#A1A1AA] dark:hover:text-white transition-colors cursor-pointer"
                  title="Draw a new signature"
                >
                  <RotateCcw size={12} />
                  <span>Re-Sign</span>
                </button>
              </div>
            </SpotlightCard>
          )}
        </div>

        {/* Right Column: Recent Visitors Log Wall */}
        <div className="md:col-span-6 space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#09090B] dark:text-white">
              <ShieldCheck size={14} className="text-amber-600 dark:text-amber-500" />
              <span>RECENT SIGNATURES</span>
            </div>
            <span className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA]">
              {entries.length} entries
            </span>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            {entries.length === 0 ? (
              <div className="p-8 rounded-2xl border border-dashed border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] flex flex-col items-center justify-center text-center space-y-3 text-[#71717A] dark:text-[#A1A1AA] min-h-[220px]">
                <div className="w-10 h-10 rounded-full bg-[#F4F4F5] dark:bg-[#18181B] flex items-center justify-center text-[#71717A] dark:text-[#A1A1AA]">
                  <PenTool size={16} />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-mono font-semibold text-[#09090B] dark:text-white">
                    No signatures yet
                  </p>
                  <p className="text-xs font-sans text-[#71717A] dark:text-[#A1A1AA] max-w-[240px]">
                    Draw your signature on the pad to leave an entry.
                  </p>
                </div>
              </div>
            ) : (
              entries.map((entry) => (
                <SpotlightCard
                  key={entry.id}
                  className="p-4 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] space-y-2 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#71717A] dark:text-[#A1A1AA]">
                    <span className="font-semibold text-[#09090B] dark:text-white font-sans text-sm">
                      {entry.name}
                    </span>
                    <span>{entry.timestamp}</span>
                  </div>

                  {entry.role && (
                    <div className="text-xs font-mono text-amber-600 dark:text-amber-500">
                      {entry.role}
                    </div>
                  )}

                  {/* Vector Stroke Showcase */}
                  <div className="h-16 w-full flex items-center justify-start overflow-hidden py-1 opacity-90 dark:invert dark:hue-rotate-180">
                    <div
                      className="w-full h-full [&>svg]:w-auto [&>svg]:h-full [&>svg]:max-w-[200px]"
                      dangerouslySetInnerHTML={{ __html: entry.signatureSvg }}
                    />
                  </div>

                  {entry.note && (
                    <p className="text-[11.5px] font-sans text-[#52525B] dark:text-[#A1A1AA] italic pt-1 border-t border-[#ECEEF2] dark:border-[#22242B]">
                      &ldquo;{entry.note}&rdquo;
                    </p>
                  )}
                </SpotlightCard>
              ))
            )}
          </div>
        </div>

      </div>

    </section>
  );
}
