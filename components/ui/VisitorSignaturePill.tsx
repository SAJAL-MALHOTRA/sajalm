'use client';

import React, { useState, useEffect } from 'react';
import { useSound } from '@/hooks/useSound';
import { PenTool, CheckCircle2 } from 'lucide-react';

const ACTIVE_USER_KEY = 'sajdex_signed_user';

export default function VisitorSignaturePill() {
  const { playClick, playHover } = useSound();
  const [signedName, setSignedName] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const checkSignedStatus = () => {
      try {
        const stored = localStorage.getItem(ACTIVE_USER_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed && parsed.name) {
            setSignedName(parsed.name);
          }
        }
      } catch {
        // Ignore localStorage error
      }
    };

    const handleScroll = () => {
      const pastHero = window.scrollY > 360;
      const guestbookEl = document.getElementById('guestbook');
      const guestbookReached = guestbookEl
        ? guestbookEl.getBoundingClientRect().top <= window.innerHeight * 0.85
        : false;
      setIsVisible(pastHero && !guestbookReached);
    };

    checkSignedStatus();
    handleScroll();
    window.addEventListener('storage', checkSignedStatus);
    window.addEventListener('scroll', handleScroll, { passive: true });
    const interval = setInterval(checkSignedStatus, 2500);

    return () => {
      window.removeEventListener('storage', checkSignedStatus);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    playClick();
    const target = document.getElementById('guestbook');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href="#guestbook"
      onClick={handleClick}
      onMouseEnter={playHover}
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed bottom-4 left-4 sm:bottom-5 sm:left-6 z-40 group flex items-center gap-2 px-3 py-2 rounded-full bg-white hover:bg-[#F4F4F5] dark:bg-[#111114] dark:hover:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] shadow-md hover:shadow-lg transition-all duration-200 text-xs font-mono select-none cursor-pointer active:scale-95 ${
        isVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
      title={signedName ? `You signed as ${signedName}` : 'Sign the visitor dossier log'}
    >
      {signedName ? (
        <>
          <CheckCircle2 size={13} className="text-amber-600 dark:text-amber-500 shrink-0" />
          <span className="text-[#09090B] dark:text-white font-medium max-w-[130px] truncate">
            Signed · {signedName}
          </span>
        </>
      ) : (
        <>
          <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
          <PenTool size={12} className="text-[#71717A] dark:text-[#A1A1AA] group-hover:text-black dark:group-hover:text-white transition-colors shrink-0" />
          <span className="text-[#52525B] dark:text-[#D4D4D8] group-hover:text-black dark:group-hover:text-white transition-colors font-medium">
            Sign Dossier
          </span>
        </>
      )}
    </a>
  );
}
