'use client';

/**
 * Adapted from Motion Primitives (https://github.com/ibelick/motion-primitives/blob/main/components/core/text-effect.tsx)
 * License: MIT
 * Adapted for SAJDEX: crisp inline word spacing, instant clarity on first paint, and honors `prefers-reduced-motion`.
 */

import React from 'react';
import { motion, useReducedMotion, type Transition, type Variants } from 'framer-motion';

export interface TextEffectProps {
  children: string;
  per?: 'word' | 'line';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
}

export function TextEffect({
  children,
  per = 'word',
  as = 'p',
  className = '',
  delay = 0,
  stagger = 0.025,
  duration = 0.24,
}: TextEffectProps) {
  const shouldReduceMotion = useReducedMotion();

  const words = per === 'line' ? children.split('\n') : children.split(' ');
  const MotionTag = motion[as];

  const containerVariants: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : {
            staggerChildren: stagger,
            delayChildren: delay,
          },
    },
  };

  const transition: Transition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration,
        ease: [0.22, 1, 0.36, 1],
      };

  const itemVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0, transition },
      }
    : {
        hidden: { opacity: 0.72, y: 4 },
        visible: { opacity: 1, y: 0, transition },
      };

  return (
    <MotionTag
      initial={shouldReduceMotion ? false : 'hidden'}
      animate="visible"
      variants={containerVariants}
      className={className}
    >
      {per !== 'line' && <span className="sr-only">{children}</span>}
      {words.map((word, index) =>
        per === 'line' ? (
          <motion.span key={`${index}-${word}`} variants={itemVariants} className="block">
            {word}
          </motion.span>
        ) : (
          <React.Fragment key={`${index}-${word}`}>
            <motion.span
              aria-hidden="true"
              variants={itemVariants}
              className="inline-block"
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        )
      )}
    </MotionTag>
  );
}
