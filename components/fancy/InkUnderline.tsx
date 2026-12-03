'use client';

/**
 * Adapted from Fancy Components by Daniel Petho (https://github.com/danielpetho/fancy/blob/main/src/fancy/components/text/underline-comes-in-goes-out.tsx)
 * License: MIT
 * Adapted for SAJDEX: crisp CSS+Motion ink-draw underline without clsx dependency, honors `prefers-reduced-motion`.
 */

import React, { useRef, useState } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';

export interface InkUnderlineProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  className?: string;
}

export function InkUnderline({
  children,
  direction = 'left',
  className = '',
}: InkUnderlineProps) {
  const controls = useAnimationControls();
  const shouldReduceMotion = useReducedMotion();
  const busyRef = useRef(false);
  const [edge, setEdge] = useState<'left' | 'right'>(direction);

  const handleHoverStart = async () => {
    if (shouldReduceMotion || busyRef.current) return;
    busyRef.current = true;
    setEdge(direction);

    await controls.start({
      width: '100%',
      transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
    });

    setEdge(direction === 'left' ? 'right' : 'left');
    await controls.start({
      width: 0,
      transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
    });

    busyRef.current = false;
  };

  return (
    <motion.span
      onHoverStart={handleHoverStart}
      className={`relative inline-flex items-center ${className}`}
    >
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        animate={controls}
        initial={{ width: 0 }}
        className={`pointer-events-none absolute -bottom-0.5 h-[1.5px] bg-amber-600 dark:bg-amber-500 ${
          edge === 'left' ? 'left-0' : 'right-0'
        }`}
      />
    </motion.span>
  );
}
