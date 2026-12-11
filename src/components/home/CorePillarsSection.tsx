"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Network, ShieldCheck, BrainCircuit, Cpu } from "lucide-react";
import { CORE_PILLARS } from "@/data/site-content";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const PILLAR_ICONS = [Network, ShieldCheck, BrainCircuit, Cpu];

export function CorePillarsSection() {
  return (
    <section className="relative border-t border-[#8b0d1a]/25 bg-[#fff5e1] py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          tone="cream"
          eyebrow="CORE CAPABILITIES"
          title="One Platform. Multiple Layers of Defense."
          description="NetrIQ unifies telemetry visibility, collector trust validation, analytical correlation, and safety-gated autonomous containment into a single defensive architecture."
        />

        <div className="mt-10 grid border border-[#8b0d1a]/25 md:grid-cols-2 xl:grid-cols-4">
          {CORE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <Reveal key={pillar.id} delay={idx * 0.05} className="h-full">
                <article className="group relative flex h-full flex-col justify-between border-b border-[#8b0d1a]/20 bg-[#fff5e1] p-7 transition-colors hover:bg-[#8b0d1a] md:border-r xl:border-b-0 last:border-r-0">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-[#000000] opacity-0 transition-opacity group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#8b0d1a] group-hover:text-[#f2dfc4]">
                        {pillar.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center bg-[#8b0d1a] text-[#fff5e1] group-hover:bg-[#000000]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#000000] group-hover:text-[#fff5e1]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4a1b20] group-hover:text-[#f2dfc4]">
                      {pillar.summary}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#5c2a30] group-hover:text-[#ead6be]">
                      {pillar.detail}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[#8b0d1a]/15 pt-4 group-hover:border-[#fff5e1]/20">
                    <Link
                      href={pillar.href}
                      className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b0d1a] group-hover:text-[#fff5e1]"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
