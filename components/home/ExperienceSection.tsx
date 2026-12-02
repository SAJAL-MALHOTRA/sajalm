'use client';

import React from 'react';
import { experiences } from '@/data/experience';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineIndicator,
  TimelineHeader,
  TimelineDate,
  TimelineTitle,
  TimelineContent,
} from '@/components/ui/Timeline';
import { Disclosure, DisclosureContent, DisclosureTrigger } from '@/components/motion/Disclosure';
import { useSound } from '@/hooks/useSound';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

export default function ExperienceSection() {
  const { playClick } = useSound();

  return (
    <section id="experience" className="w-full min-w-0 max-w-[1020px] mx-auto py-12 text-left select-none space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E4E4E7] dark:border-[#27272A] pb-4 gap-3">
        <div className="space-y-1">
          <div className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider font-medium flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>03 // Background &amp; Experience</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
            Where I build &amp; contribute.
          </h2>
        </div>

        <span className="text-xs font-mono text-[#71717A] dark:text-[#A1A1AA] self-start sm:self-auto">
          2025 — Present
        </span>
      </div>

      {/* Editorial Timeline Adapted from Origin UI */}
      <div className="rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] p-5 sm:p-7">
        <Timeline defaultValue={experiences.length}>
          {experiences.map((item, idx) => (
            <TimelineItem key={item.id} step={idx + 1}>
              <TimelineSeparator />
              <TimelineIndicator active={item.active} />

              <TimelineHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <TimelineDate>
                    {item.period} · {item.location}
                  </TimelineDate>
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClick}
                      className="inline-flex items-center gap-1 text-xs font-mono text-amber-600 dark:text-amber-500 hover:underline"
                    >
                      <span>{item.link.label}</span>
                      <ArrowUpRight size={11} />
                    </a>
                  )}
                </div>

                <TimelineTitle>
                  {item.role}{' '}
                  <span className="font-normal text-[#71717A] dark:text-[#A1A1AA]">
                    — {item.organization}
                  </span>
                </TimelineTitle>
              </TimelineHeader>

              <TimelineContent className="space-y-2 pt-1">
                <p>{item.summary}</p>

                {item.highlights.length > 0 && (
                  <Disclosure defaultOpen={idx < 2}>
                    <DisclosureTrigger
                      onClick={playClick}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#71717A] hover:text-[#09090B] dark:text-[#A1A1AA] dark:hover:text-white transition-colors cursor-pointer"
                    >
                      {(open) => (
                        <>
                          <span>{open ? 'Hide highlights' : 'View highlights'}</span>
                          <ChevronDown
                            size={13}
                            className={`transition-transform duration-200 ${open ? 'rotate-180 text-amber-500' : ''}`}
                          />
                        </>
                      )}
                    </DisclosureTrigger>
                    <DisclosureContent className="pt-2">
                      <ul className="space-y-1.5 pl-3 border-l border-[#E4E4E7] dark:border-[#27272A] text-xs sm:text-[13px] text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                        {item.highlights.map((h, hIdx) => (
                          <li key={hIdx}>{h}</li>
                        ))}
                      </ul>
                    </DisclosureContent>
                  </Disclosure>
                )}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </div>

    </section>
  );
}
