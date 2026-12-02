'use client';

/**
 * Adapted from Origin UI / coss.com (https://github.com/cosscom/ui/blob/main/apps/origin/registry/default/ui/timeline.tsx)
 * License: MIT
 * Adapted for SAJDEX: zero external `@radix-ui/react-slot` dependency, clean matte neutral + amber token styling.
 */

import * as React from 'react';

interface TimelineContextValue {
  activeStep: number;
}

const TimelineContext = React.createContext<TimelineContextValue>({ activeStep: 1 });

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: number;
}

export function Timeline({
  defaultValue = 1,
  className = '',
  children,
  ...props
}: TimelineProps) {
  return (
    <TimelineContext.Provider value={{ activeStep: defaultValue }}>
      <div
        className={`group/timeline flex flex-col ${className}`}
        data-orientation="vertical"
        {...props}
      >
        {children}
      </div>
    </TimelineContext.Provider>
  );
}

export interface TimelineItemProps extends React.HTMLAttributes<HTMLDivElement> {
  step: number;
}

export function TimelineItem({ step, className = '', children, ...props }: TimelineItemProps) {
  const { activeStep } = React.useContext(TimelineContext);
  const completed = step <= activeStep;

  return (
    <div
      className={`group/timeline-item relative flex flex-1 flex-col gap-1.5 ps-8 not-last:pb-8 ${className}`}
      data-completed={completed ? 'true' : undefined}
      {...props}
    >
      {children}
    </div>
  );
}

export function TimelineSeparator({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute top-5 left-2 h-[calc(100%-1.5rem)] w-px bg-[#E4E4E7] dark:bg-[#27272A] group-last/timeline-item:hidden ${className}`}
    />
  );
}

export function TimelineIndicator({
  active = false,
  className = '',
}: {
  active?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute top-1.5 left-0 size-4 rounded-full border-2 flex items-center justify-center bg-[#FAFAFA] dark:bg-[#09090B] ${
        active
          ? 'border-amber-600 dark:border-amber-500'
          : 'border-[#D4D4D8] dark:border-[#3F3F46]'
      } ${className}`}
    >
      {active && <span className="size-1.5 rounded-full bg-amber-600 dark:bg-amber-500" />}
    </div>
  );
}

export function TimelineHeader({
  className = '',
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`space-y-1 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function TimelineDate({
  className = '',
  children,
  ...props
}: React.HTMLAttributes<HTMLTimeElement>) {
  return (
    <time
      className={`block font-mono text-xs text-[#71717A] dark:text-[#A1A1AA] ${className}`}
      {...props}
    >
      {children}
    </time>
  );
}

export function TimelineTitle({
  className = '',
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={`text-base font-semibold font-sans text-[#09090B] dark:text-[#FAFAFA] tracking-tight ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
}

export function TimelineContent({
  className = '',
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed font-sans ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
