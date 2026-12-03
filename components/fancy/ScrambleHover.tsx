'use client';

/**
 * Adapted from Fancy Components by Daniel Petho (https://github.com/danielpetho/fancy/blob/main/src/fancy/components/text/scramble-hover.tsx)
 * License: MIT
 * Adapted for SAJDEX: clean event-driven scramble timer, zero React 19 synchronous effect-state issues, honors `prefers-reduced-motion`.
 */

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface ScrambleHoverProps {
  text: string;
  scrambleSpeed?: number;
  maxIterations?: number;
  characters?: string;
  className?: string;
  scrambledClassName?: string;
}

const DEFAULT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/_-';

export function ScrambleHover({
  text,
  scrambleSpeed = 32,
  maxIterations = 7,
  characters = DEFAULT_CHARS,
  className = '',
  scrambledClassName = 'text-amber-600 dark:text-amber-500',
}: ScrambleHoverProps) {
  const shouldReduceMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopScramble = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsScrambling(false);
    setDisplayText(text);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startScramble = () => {
    if (shouldReduceMotion || !text) return;
    if (timerRef.current) clearInterval(timerRef.current);

    let iteration = 0;
    setIsScrambling(true);

    timerRef.current = setInterval(() => {
      iteration += 1;
      const revealCount = Math.floor((iteration / maxIterations) * text.length);

      const scrambled = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < revealCount) return text[idx];
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join('');

      setDisplayText(scrambled);

      if (iteration >= maxIterations) {
        stopScramble();
      }
    }, scrambleSpeed);
  };

  return (
    <span
      onMouseEnter={startScramble}
      onMouseLeave={stopScramble}
      onFocus={startScramble}
      onBlur={stopScramble}
      className={`inline-block whitespace-pre ${isScrambling ? scrambledClassName : ''} ${className}`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}
