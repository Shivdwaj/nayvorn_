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

                  {/* Technical Illustration per Differentiator */}
                  <div className="my-5 border border-[#8b0d1a]/20 bg-[#f6e8ce] p-3 group-hover:border-[#fff5e1]/25 group-hover:bg-[#6b0913]">
                    <DiffTechnicalDiagram index={idx} />
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#000000] group-hover:text-[#fff5e1]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8b0d1a] group-hover:text-[#f2dfc4]">
                    {item.headline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a1b20] group-hover:text-[#f2dfc4]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 space-y-3 border-t border-[#8b0d1a]/20 pt-4 group-hover:border-[#fff5e1]/20">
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

function DiffTechnicalDiagram({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 220 56" className="h-12 w-full" aria-hidden="true">
      {index === 0 && (
        <>
          <rect x="10" y="14" width="46" height="28" fill="#fff5e1" stroke="#8b0d1a" strokeWidth="1.2" />
          <text x="33" y="31" textAnchor="middle" fill="#8b0d1a" fontSize="7" fontFamily="monospace">FEED</text>
          <line x1="56" y1="28" x2="88" y2="28" stroke="#000000" strokeWidth="1.2" />
          <polygon points="110,8 134,28 110,48 86,28" fill="#8b0d1a" stroke="#000000" strokeWidth="1.2" />
          <text x="110" y="31" textAnchor="middle" fill="#fff5e1" fontSize="7" fontFamily="monospace">TRUST</text>
          <line x1="134" y1="28" x2="164" y2="28" stroke="#8b0d1a" strokeWidth="1.2" />
          <rect x="164" y="14" width="46" height="28" fill="#000000" />
          <text x="187" y="31" textAnchor="middle" fill="#fff5e1" fontSize="7" fontFamily="monospace">PASS</text>
        </>
      )}
      {index === 1 && (
        <>
          <rect x="10" y="16" width="54" height="24" fill="#fff5e1" stroke="#8b0d1a" strokeWidth="1.2" />
          <text x="37" y="31" textAnchor="middle" fill="#8b0d1a" fontSize="7" fontFamily="monospace">STAGE 1</text>
          <rect x="83" y="16" width="54" height="24" fill="#8b0d1a" stroke="#000000" strokeWidth="1.2" />
          <text x="110" y="31" textAnchor="middle" fill="#fff5e1" fontSize="7" fontFamily="monospace">STAGE 2</text>
          <rect x="156" y="16" width="54" height="24" fill="#000000" />
          <text x="183" y="31" textAnchor="middle" fill="#fff5e1" fontSize="7" fontFamily="monospace">STAGE 3</text>
        </>
      )}
      {index === 2 && (
        <>
          <rect x="18" y="8" width="184" height="40" fill="none" stroke="#8b0d1a" strokeDasharray="4 3" strokeWidth="1.4" />
          <rect x="50" y="16" width="120" height="24" fill="#8b0d1a" stroke="#000000" strokeWidth="1.2" />
          <text x="110" y="31" textAnchor="middle" fill="#fff5e1" fontSize="7.5" fontFamily="monospace">CONTROL PLANE</text>
        </>
      )}
      {index === 3 && (
        <>
          <rect x="14" y="16" width="48" height="24" fill="#000000" />
          <text x="38" y="31" textAnchor="middle" fill="#fff5e1" fontSize="7" fontFamily="monospace">PROBE</text>
          <line x1="62" y1="28" x2="92" y2="28" stroke="#8b0d1a" strokeDasharray="3 2" strokeWidth="1.4" />
          <rect x="92" y="14" width="60" height="28" fill="#8b0d1a" stroke="#000000" strokeWidth="1.2" />
          <text x="122" y="31" textAnchor="middle" fill="#fff5e1" fontSize="7" fontFamily="monospace">RESILIENCE</text>
          <line x1="152" y1="28" x2="176" y2="28" stroke="#000000" strokeWidth="1.2" />
          <rect x="176" y="18" width="30" height="20" fill="#fff5e1" stroke="#8b0d1a" strokeWidth="1.2" />
          <text x="191" y="31" textAnchor="middle" fill="#8b0d1a" fontSize="7" fontFamily="monospace">OK</text>
        </>
      )}
    </svg>
  );
}
