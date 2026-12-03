'use client';

/**
 * Adapted from Motion Primitives (https://github.com/ibelick/motion-primitives/blob/main/components/core/transition-panel.tsx)
 * License: MIT
 * Adapted for SAJDEX: installed `framer-motion` and hydration-safe `prefers-reduced-motion` support.
 */

import React from 'react';
import { AnimatePresence, motion, useReducedMotion, type Transition, type Variants } from 'framer-motion';

export interface TransitionPanelProps {
  children: React.ReactNode[];
  activeIndex: number;
  className?: string;
  transition?: Transition;
  variants?: Variants;
}

export function TransitionPanel({
  children,
  activeIndex,
  className = '',
  transition,
  variants,
}: TransitionPanelProps) {
  const shouldReduceMotion = useReducedMotion();

  const resolvedVariants: Variants = variants ?? {
    enter: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 },
    center: { opacity: 1, y: 0 },
    exit: shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: -6 },
  };

  const resolvedTransition: Transition = shouldReduceMotion
    ? { duration: 0 }
    : (transition ?? { duration: 0.18, ease: [0.22, 1, 0.36, 1] });

  return (
    <div className={`relative ${className}`}>
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={activeIndex}
          variants={resolvedVariants}
          transition={resolvedTransition}
          initial="enter"
          animate="center"
          exit="exit"
        >
          {children[activeIndex]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
