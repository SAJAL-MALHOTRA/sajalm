'use client';

/**
 * Adapted from Motion Primitives (https://github.com/ibelick/motion-primitives/blob/main/components/core/sliding-number.tsx)
 * License: MIT
 * Adapted for SAJDEX: pure `framer-motion` + CSS vertical digit reel (zero `react-use-measure` dependency), honors `prefers-reduced-motion`.
 */

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function Digit({ digit }: { digit: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1.15em] w-[1ch] overflow-hidden align-middle tabular-nums leading-[1.15em]"
    >
      <motion.span
        initial={false}
        animate={{ y: `-${digit * 10}%` }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 300, damping: 24, mass: 0.45 }
        }
        className="flex flex-col will-change-transform"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="h-[1.15em] flex items-center justify-center">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export interface SlidingNumberProps {
  value: number;
  padStart?: boolean;
  className?: string;
}

export function SlidingNumber({
  value,
  padStart = false,
  className = '',
}: SlidingNumberProps) {
  const safeVal = Math.max(0, Math.round(value));
  const raw = padStart && safeVal < 10 ? `0${safeVal}` : String(safeVal);
  const chars = raw.split('');

  return (
    <span className={`inline-flex items-center tabular-nums ${className}`}>
      <span className="sr-only">{raw}</span>
      {chars.map((char, idx) => {
        const digit = Number(char);
        if (Number.isNaN(digit)) return <span key={idx}>{char}</span>;
        return <Digit key={`${chars.length - idx}-${idx}`} digit={digit} />;
      })}
    </span>
  );
}
