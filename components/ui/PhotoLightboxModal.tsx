'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '@/data/profile';
import { getAssetPath } from '@/utils/asset';
import { X } from 'lucide-react';

interface PhotoLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PhotoLightboxModal({ isOpen, onClose }: PhotoLightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md cursor-pointer select-none"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', damping: 28, stiffness: 340 }}
            className="relative flex flex-col items-center cursor-default max-w-sm sm:max-w-md w-full"
          >
            {/* Clean Portrait Frame without Glow Halo or Corner Brackets */}
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-[#27272A] shadow-2xl bg-[#09090B]">
              <button
                onClick={onClose}
                className="absolute top-3 right-3 z-30 p-2 rounded-full bg-black/75 hover:bg-white hover:text-black text-white border border-white/25 transition-colors cursor-pointer"
                title="Close (Esc)"
              >
                <X size={16} />
              </button>

              <img
                src={getAssetPath('/avatar.jpg')}
                alt={profile.name}
                className="w-full h-full object-cover object-center"
              />

              {/* Bottom Caption */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-8 flex items-center justify-between text-white font-mono text-xs z-10">
                <div>
                  <div className="font-sans font-semibold text-white text-sm">{profile.name}</div>
                  <div className="text-[11px] text-[#A1A1AA]">NIT Jalandhar · IT &apos;29</div>
                </div>
                <span className="text-[11px] text-amber-400 font-medium">
                  Jalandhar, IN
                </span>
              </div>
            </div>

            <div className="mt-3 text-center font-mono text-[11px] text-white/70 tracking-wider uppercase">
              Press Esc to close
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
