'use client';

/**
 * Adapted from Motion Primitives (https://github.com/ibelick/motion-primitives/blob/main/components/core/scroll-progress.tsx)
 * License: MIT
 * Adapted for SAJDEX: uses installed `framer-motion`, single warm-amber accent token, and honors `prefers-reduced-motion`.
 */

import { motion, useScroll, useSpring, useReducedMotion, type SpringOptions } from 'framer-motion';

export interface ScrollProgressProps {
  className?: string;
  springOptions?: SpringOptions;
}

const DEFAULT_SPRING_OPTIONS: SpringOptions = {
  stiffness: 220,
  damping: 38,
  restDelta: 0.001,
};

export function ScrollProgress({
  className = '',
  springOptions,
}: ScrollProgressProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    ...DEFAULT_SPRING_OPTIONS,
    ...(springOptions ?? {}),
  });

  return (
    <motion.div
      aria-hidden="true"
      className={`h-[2px] w-full origin-left bg-amber-600 dark:bg-amber-500 ${className}`}
      style={{
        scaleX: shouldReduceMotion ? scrollYProgress : scaleX,
      }}
    />
  );
}
