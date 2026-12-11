"use client";

import React from "react";
import { DIFFERENTIATORS } from "@/data/site-content";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function DifferentiatorsSection() {
  return (
    <section className="relative border-t border-[#8b0d1a]/25 bg-[#fff5e1] py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          tone="cream"
          eyebrow="WHY NETRIQ"
          title="Detection Is Only the Beginning."
          description="Trustworthy defense requires verifying telemetry at its source, governing autonomous actions with precision, protecting the security platform itself, and testing resilience continuously."
        />

        <div className="mt-10 grid border border-[#8b0d1a]/25 md:grid-cols-2 xl:grid-cols-4">
          {DIFFERENTIATORS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} className="h-full">
              <article className="group relative flex h-full flex-col justify-between border-b border-[#8b0d1a]/20 bg-[#fff5e1] p-7 transition-colors hover:bg-[#8b0d1a] hover:text-[#fff5e1] md:border-r xl:border-b-0 last:border-r-0">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-[#000000] opacity-0 transition-opacity group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-semibold text-[#8b0d1a] group-hover:text-[#f2dfc4]">
                      {`0${idx + 1} // PILLAR`}
                    </span>
                    <span className="h-1.5 w-1.5 bg-[#000000] group-hover:bg-[#fff5e1]" />
                  </div>

                  <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#000000] group-hover:text-[#fff5e1]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8b0d1a] group-hover:text-[#f2dfc4]">
                    {item.headline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#4a1b20] group-hover:text-[#f2dfc4]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 space-y-3 border-t border-[#8b0d1a]/20 pt-5 group-hover:border-[#fff5e1]/20">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5c2a30] group-hover:text-[#e5cbb0]">
                      Conventional Gap
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4a1b20] group-hover:text-[#f2dfc4]">
                      {item.contrast}
                    </p>
                  </div>
                  <div className="border-l-2 border-[#8b0d1a] pl-3 group-hover:border-[#000000]">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8b0d1a] group-hover:text-[#fff5e1]">
                      NetrIQ Approach
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#000000] group-hover:text-[#fff5e1]">
                      {item.advantage}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
