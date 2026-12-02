'use client';

/**
 * Adapted from Motion Primitives (https://github.com/ibelick/motion-primitives/blob/main/components/core/disclosure.tsx)
 * License: MIT
 * Adapted for SAJDEX: strict React 19 clean context without cloneElement prop spreading, honors `prefers-reduced-motion`.
 */

import React, { createContext, useContext, useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface DisclosureContextValue {
  open: boolean;
  toggle: () => void;
  contentId: string;
}

const DisclosureContext = createContext<DisclosureContextValue | null>(null);

function useDisclosureContext() {
  const ctx = useContext(DisclosureContext);
  if (!ctx) {
    throw new Error('Disclosure compound components must be used inside <Disclosure>');
  }
  return ctx;
}

export interface DisclosureProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
}

export function Disclosure({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
  className = '',
}: DisclosureProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const contentId = useId();
  const isOpen = controlledOpen ?? uncontrolledOpen;

  const toggle = () => {
    const next = !isOpen;
    if (controlledOpen === undefined) {
      setUncontrolledOpen(next);
    }
    onOpenChange?.(next);
  };

  return (
    <DisclosureContext.Provider value={{ open: isOpen, toggle, contentId }}>
      <div className={className}>{children}</div>
    </DisclosureContext.Provider>
  );
}

export function DisclosureTrigger({
  children,
  className = '',
  onClick,
}: {
  children: React.ReactNode | ((open: boolean) => React.ReactNode);
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const { open, toggle, contentId } = useDisclosureContext();

  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={contentId}
      onClick={(e) => {
        onClick?.(e);
        toggle();
      }}
      className={className}
    >
      {typeof children === 'function' ? children(open) : children}
    </button>
  );
}

export function DisclosureContent({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { open, contentId } = useDisclosureContext();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="overflow-hidden">
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={contentId}
            initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
            className={className}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
