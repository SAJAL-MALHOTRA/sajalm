'use client';

/**
 * Adapted from Magic UI (https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/lens.tsx)
 * License: MIT
 * Adapted for SAJDEX: optical zoom reticle, `framer-motion` integration, and `prefers-reduced-motion` safety.
 */

import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion, useMotionTemplate, useReducedMotion } from 'framer-motion';

interface Position {
  x: number;
  y: number;
}

export interface LensProps {
  children: React.ReactNode;
  zoomFactor?: number;
  lensSize?: number;
  ariaLabel?: string;
  className?: string;
  badgeLabel?: string;
}

export function Lens({
  children,
  zoomFactor = 1.65,
  lensSize = 156,
  ariaLabel = 'Interactive UI Magnifier',
  className = '',
  badgeLabel = 'Inspect UI',
}: LensProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState<Position>({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      setIsHovering(false);
    }
  }, []);

  const maskImage = useMotionTemplate`radial-gradient(circle ${lensSize / 2}px at ${mousePosition.x}px ${mousePosition.y}px, black 98%, transparent 100%)`;

  const canUseHoverLens = () =>
    !shouldReduceMotion &&
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches;

  return (
    <div
      className={`relative z-10 overflow-hidden ${className}`}
      onMouseEnter={() => {
        if (canUseHoverLens()) setIsHovering(true);
      }}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label={ariaLabel}
    >
      {children}

      {/* Subtle Corner Affordance Hint (Desktop Pointer) */}
      {badgeLabel && !isHovering && (
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#09090B]/80 text-white border border-white/15 text-[11px] font-mono pointer-events-none absolute top-2.5 right-2.5 z-20 transition-opacity"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span>{badgeLabel}</span>
        </span>
      )}

      {/* Magnified Layer */}
      <AnimatePresence>
        {isHovering && !shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 overflow-hidden z-30"
            style={{
              maskImage,
              WebkitMaskImage: maskImage,
              transformOrigin: `${mousePosition.x}px ${mousePosition.y}px`,
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                transform: `scale(${zoomFactor})`,
                transformOrigin: `${mousePosition.x}px ${mousePosition.y}px`,
              }}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hairline Circular Loupe Reticle Ring */}
      {isHovering && !shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-40 rounded-full border border-amber-500/80 dark:border-amber-400/80 shadow-[0_0_0_1px_rgba(0,0,0,0.25),0_10px_25px_rgba(0,0,0,0.25)]"
          style={{
            width: lensSize,
            height: lensSize,
            left: mousePosition.x - lensSize / 2,
            top: mousePosition.y - lensSize / 2,
          }}
        />
      )}
    </div>
  );
}
