"use client";

import React from "react";
import { AUDIENCE_USE_CASES } from "@/data/site-content";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function AudienceSection() {
  return (
    <section
      id="solutions"
      className="relative border-t border-[#000000]/20 bg-[#8b0d1a] py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-trace-grid-crimson opacity-45"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          tone="crimson"
          eyebrow="SOLUTIONS BY ENVIRONMENT"
          title="Built for Organizations That Take Security Seriously."
          description="Explore how NetrIQ addresses operational challenges across enterprise teams, SOCs, SMEs, MSSPs, network administrators, and cybersecurity research environments."
        />

        <div className="mt-10 grid border border-[#000000]/25 bg-[#fff5e1] md:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_USE_CASES.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 0.05} className="h-full">
              <article
                id={item.id}
                className="scroll-mt-24 group relative flex h-full flex-col justify-between border-b border-[#8b0d1a]/20 bg-[#fff5e1] p-7 transition-colors hover:bg-[#f6e8ce] md:border-r"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-[#8b0d1a] opacity-0 transition-opacity group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#8b0d1a]">
                    <span>{item.segment}</span>
                    <span className="text-[#000000] font-semibold">{`0${idx + 1}`}</span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#000000]">
                    {item.title}
                  </h3>

                  <div className="mt-3 border-l-2 border-[#8b0d1a] pl-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8b0d1a]">
                      Operational Challenge
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4a1b20]">
                      {item.problem}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#2d090d]">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#8b0d1a]/15 pt-4">
                  {item.focusAreas.map((focus) => (
                    <li
                      key={focus}
                      className="flex items-start gap-2.5 text-xs text-[#3d1519]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#8b0d1a]" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
