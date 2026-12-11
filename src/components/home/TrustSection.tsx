"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TRUST_CONTROLS } from "@/data/site-content";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function TrustSection() {
  return (
    <section
      id="trust"
      className="relative border-t border-[#8b0d1a]/25 bg-[#fff5e1] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            tone="cream"
            eyebrow="SECURITY & TRUST"
            title="Built Around Verifiable Telemetry and Safety Controls."
            description="Security infrastructure earns trust through transparency. Below we distinguish NetrIQ's core architectural controls from capabilities planned on our roadmap."
          />

          <Link
            href="/trust"
            className="inline-flex items-center gap-2 self-start border border-[#8b0d1a] bg-[#fff5e1] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8b0d1a] transition-colors hover:bg-[#8b0d1a] hover:text-[#fff5e1] lg:self-end"
          >
            <span>Security &amp; Trust Center</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid border border-[#8b0d1a]/25 md:grid-cols-2 lg:grid-cols-3">
          {TRUST_CONTROLS.map((ctrl, idx) => {
            const isPlanned = ctrl.status === "Planned / Roadmap";

            return (
              <Reveal key={ctrl.id} delay={(idx % 3) * 0.05} className="h-full">
                <article
                  id={ctrl.id}
                  className="scroll-mt-24 flex h-full flex-col justify-between border-b border-[#8b0d1a]/20 bg-[#fff5e1] p-7 md:border-r"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold text-[#8b0d1a]">
                        {`0${idx + 1} // CONTROL`}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          isPlanned
                            ? "border border-[#000000]/40 bg-[#f6e8ce] text-[#000000]"
                            : "bg-[#8b0d1a] text-[#fff5e1]"
                        }`}
                      >
                        {ctrl.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-normal text-[#000000]">
                      {ctrl.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4a1b20]">
                      {ctrl.summary}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#8b0d1a]/15 pt-4">
                    {ctrl.details.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2.5 text-xs text-[#2d090d]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#8b0d1a]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
