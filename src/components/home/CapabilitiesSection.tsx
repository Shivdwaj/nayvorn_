"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { NETRIQ_CAPABILITIES, type NetriqCapability } from "@/data/site-content";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

interface CapabilitiesSectionProps {
  mode?: "interactive" | "expanded";
}

export function CapabilitiesSection({
  mode = "interactive",
}: CapabilitiesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = NETRIQ_CAPABILITIES[activeIndex];

  if (mode === "expanded") {
    return (
      <section
        id="capabilities"
        className="relative border-t border-[#8b0d1a]/25 bg-[#fff5e1] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <SectionHeading
            tone="cream"
            eyebrow="THE NETRIQ PLATFORM"
            title="Intelligence Behind Every Defense."
            description="Nine integrated architectural modules unifying raw network visibility, sensor trust verification, continuous environment sweeps, and safety-gated autonomous containment."
          />
          <div className="mt-14 border-t border-[#8b0d1a]/25">
            {NETRIQ_CAPABILITIES.map((cap, idx) => (
              <CapabilityBand key={cap.id} capability={cap} index={idx} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="capabilities"
      className="relative border-t border-[#8b0d1a]/25 bg-[#fff5e1] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            tone="cream"
            eyebrow="INTRODUCING NETRIQ"
            title="Intelligence Behind Every Defense."
            description="Inspect all nine core NetrIQ modules—including each module's inputs, processing responsibility, outputs, and architectural role."
          />

          <Link
            href="/platform"
            className="inline-flex items-center gap-2 self-start bg-[#8b0d1a] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fff5e1] transition-colors hover:bg-[#000000] lg:self-end"
          >
            <span>Full Platform Breakdown</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid border border-[#8b0d1a]/30 bg-[#f6e8ce] lg:grid-cols-12">
          {/* Left Rail: All 9 Modules */}
          <div className="divide-y divide-[#8b0d1a]/15 border-b border-[#8b0d1a]/25 lg:col-span-5 lg:border-b-0 lg:border-r">
            {NETRIQ_CAPABILITIES.map((cap, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors ${
                    isSelected
                      ? "bg-[#8b0d1a] text-[#fff5e1]"
                      : "bg-transparent text-[#2d090d] hover:bg-[#8b0d1a]/[0.08]"
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[4px] bg-[#000000]"
                    />
                  )}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        isSelected ? "text-[#fff5e1]" : "text-[#8b0d1a]"
                      }`}
                    >
                      {cap.number}
                    </span>
                    <span className="truncate text-sm font-medium">
                      {cap.title}
                    </span>
                  </div>
                  <span
                    className={`hidden sm:inline-block shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                      isSelected ? "text-[#f2dfc4]" : "text-[#5c2a30]"
                    }`}
                  >
                    {isSelected ? "ACTIVE" : cap.category.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Selected Module Input / Processing / Output / Graphic / Detail Link */}
          <div className="flex flex-col justify-between bg-[#fff5e1] p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8b0d1a]">
                      <span className="h-1.5 w-1.5 bg-[#000000]" />
                      <span>{`MODULE ${active.number} // ${active.category}`}</span>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#5c2a30]">
                      {active.telemetryTag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#000000] sm:text-3xl">
                    {active.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#4a1b20] sm:text-base">
                    {active.description}
                  </p>

                  {/* Animated Trace Schematic */}
                  <div className="my-5 border border-[#8b0d1a]/25 bg-[#f6e8ce] p-4">
                    <div className="mb-2.5 flex items-center justify-between border-b border-[#8b0d1a]/15 pb-2 font-mono text-[10px] tracking-[0.16em] text-[#5c2a30]">
                      <span>{`SCHEMATIC // ${active.number}`}</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#8b0d1a]">
                        <span className="h-1.5 w-1.5 bg-[#000000]" />
                        ACTIVE TRACE
                      </span>
                    </div>
                    <CapabilityGraphic index={activeIndex} />
                  </div>

                  {/* Input -> Processing -> Output Spec */}
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="border border-[#8b0d1a]/20 bg-[#f6e8ce]/65 p-3.5">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b0d1a]">
                        Input
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#2d090d]">
                        {active.input}
                      </p>
                    </div>
                    <div className="border border-[#8b0d1a]/20 bg-[#f6e8ce]/65 p-3.5">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#000000]">
                        Processing
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#2d090d]">
                        {active.processing}
                      </p>
                    </div>
                    <div className="border border-[#8b0d1a] bg-[#8b0d1a] p-3.5">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f2dfc4]">
                        Output
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#fff5e1]">
                        {active.output}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#8b0d1a]/20 pt-4">
                  <Link
                    href={active.detailHref}
                    className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b0d1a] hover:text-[#000000]"
                  >
                    <span>{`Inspect Module ${active.number} Architecture`}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + NETRIQ_CAPABILITIES.length) %
                            NETRIQ_CAPABILITIES.length
                        )
                      }
                      className="border border-[#8b0d1a] bg-[#fff5e1] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#8b0d1a] hover:bg-[#8b0d1a] hover:text-[#fff5e1]"
                    >
                      PREV
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex + 1) % NETRIQ_CAPABILITIES.length
                        )
                      }
                      className="border border-[#8b0d1a] bg-[#8b0d1a] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#fff5e1] hover:bg-[#000000]"
                    >
                      NEXT
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function CapabilityBand({
  capability,
  index,
}: {
  capability: NetriqCapability;
  index: number;
}) {
  const visualLeft = index % 2 === 1;

  return (
    <Reveal delay={0.04}>
      <article
        id={`cap-${capability.id}`}
        className="scroll-mt-24 grid border-b border-[#8b0d1a]/25 lg:grid-cols-12"
      >
        <div
          className={`flex flex-col justify-between bg-[#fff5e1] p-6 sm:p-10 lg:col-span-6 lg:p-12 ${
            visualLeft
              ? "lg:order-2 lg:border-l lg:border-[#8b0d1a]/20"
              : "lg:order-1 lg:border-r lg:border-[#8b0d1a]/20"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8b0d1a]">
                <span className="h-1.5 w-1.5 bg-[#000000]" />
                <span>{`MODULE ${capability.number}`}</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5c2a30]">
                {capability.category}
              </span>
            </div>

            <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#000000] sm:text-3xl">
              {capability.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#4a1b20]">
              {capability.description}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="border border-[#8b0d1a]/20 bg-[#f6e8ce]/65 p-3">
                <div className="font-mono text-[10px] font-semibold uppercase text-[#8b0d1a]">
                  Input
                </div>
                <p className="mt-1 text-xs text-[#2d090d]">{capability.input}</p>
              </div>
              <div className="border border-[#8b0d1a]/20 bg-[#f6e8ce]/65 p-3">
                <div className="font-mono text-[10px] font-semibold uppercase text-[#000000]">
                  Processing
                </div>
                <p className="mt-1 text-xs text-[#2d090d]">{capability.processing}</p>
              </div>
              <div className="border border-[#8b0d1a] bg-[#8b0d1a] p-3">
                <div className="font-mono text-[10px] font-semibold uppercase text-[#f2dfc4]">
                  Output
                </div>
                <p className="mt-1 text-xs text-[#fff5e1]">{capability.output}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#8b0d1a]/15 pt-4">
            <Link
              href={capability.detailHref}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b0d1a] hover:text-[#000000]"
            >
              <span>Deep Dive Specification</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <span className="font-mono text-[10px] text-[#5c2a30]">{`NETRIQ // ${capability.number}`}</span>
          </div>
        </div>

        <div
          className={`relative flex items-center justify-center overflow-hidden bg-[#8b0d1a] p-6 sm:p-10 lg:col-span-6 ${
            visualLeft ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="relative w-full border border-[#000000]/20 bg-[#fff5e1] p-5 sm:p-6">
            <CapabilityGraphic index={index} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function CapabilityGraphic({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 420 140"
      className="h-32 w-full"
      aria-hidden="true"
    >
      <line x1="0" y1="70" x2="420" y2="70" stroke="#e8d6bc" strokeWidth="1" />
      <line x1="210" y1="10" x2="210" y2="130" stroke="#e8d6bc" strokeWidth="1" />

      {index === 0 && (
        <>
          <rect x="20" y="22" width="96" height="34" fill="#fff5e1" stroke="#8b0d1a" strokeWidth="1.4" />
          <text x="68" y="42" textAnchor="middle" fill="#8b0d1a" fontSize="10" fontFamily="monospace">SURICATA</text>
          <rect x="20" y="84" width="96" height="34" fill="#fff5e1" stroke="#000000" strokeWidth="1.2" />
          <text x="68" y="104" textAnchor="middle" fill="#000000" fontSize="10" fontFamily="monospace">ZEEK</text>
          <path d="M116 39 C 165 39, 165 70, 224 70" fill="none" stroke="#8b0d1a" strokeWidth="1.6" />
          <path d="M116 101 C 165 101, 165 70, 224 70" fill="none" stroke="#000000" strokeWidth="1.4" />
          <rect x="224" y="44" width="172" height="52" fill="#8b0d1a" stroke="#000000" strokeWidth="1.2" />
          <text x="310" y="67" textAnchor="middle" fill="#fff5e1" fontSize="10" fontFamily="monospace">TELEMETRY INGESTION</text>
          <text x="310" y="83" textAnchor="middle" fill="#f2dfc4" fontSize="8" fontFamily="monospace">NORMALIZED STREAM</text>
        </>
      )}

      {index === 1 && (
        <>
          <rect x="22" y="48" width="88" height="44" fill="#fff5e1" stroke="#8b0d1a" strokeWidth="1.4" />
          <text x="66" y="73" textAnchor="middle" fill="#8b0d1a" fontSize="9.5" fontFamily="monospace">COLLECTOR</text>
          <line x1="110" y1="70" x2="156" y2="70" stroke="#000000" strokeWidth="1.4" />
          <polygon points="210,24 266,70 210,116 154,70" fill="#8b0d1a" stroke="#000000" strokeWidth="1.4" />
          <text x="210" y="67" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">TRUST</text>
          <text x="210" y="80" textAnchor="middle" fill="#f2dfc4" fontSize="8" fontFamily="monospace">ENGINE</text>
          <line x1="266" y1="70" x2="312" y2="70" stroke="#8b0d1a" strokeWidth="1.5" />
          <rect x="312" y="48" width="88" height="44" fill="#000000" stroke="#8b0d1a" strokeWidth="1.4" />
          <text x="356" y="73" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">VERIFIED</text>
        </>
      )}

      {index === 2 && (
        <>
          <line x1="24" y1="70" x2="396" y2="70" stroke="#8b0d1a" strokeOpacity="0.35" strokeWidth="2" />
          {[64, 154, 244, 334].map((x, idx) => (
            <g key={x}>
              <rect x={x - 24} y="42" width="48" height="56" fill={idx === 2 ? "#8b0d1a" : "#fff5e1"} stroke={idx === 2 ? "#000000" : "#8b0d1a"} strokeWidth="1.4" />
              <rect x={x - 4} y="66" width="8" height="8" fill={idx === 2 ? "#fff5e1" : "#000000"} />
              <text x={x} y="32" textAnchor="middle" fill="#5c2a30" fontSize="8" fontFamily="monospace">
                {`NODE-0${idx + 1}`}
              </text>
              <text x={x} y="116" textAnchor="middle" fill="#8b0d1a" fontSize="7.5" fontFamily="monospace">
                SWEEP OK
              </text>
            </g>
          ))}
        </>
      )}

      {index === 3 && (
        <>
          <path d="M24 108 C 80 104, 108 48, 158 64 C 206 80, 236 26, 286 42 C 330 56, 360 36, 398 32" fill="none" stroke="#8b0d1a" strokeWidth="2" />
          <path d="M24 114 C 95 110, 145 88, 210 92 C 280 96, 335 76, 398 80" fill="none" stroke="#000000" strokeOpacity="0.55" strokeWidth="1.3" />
          <rect x="256" y="34" width="8" height="8" fill="#000000" />
          <circle cx="260" cy="38" r="14" fill="none" stroke="#8b0d1a" strokeDasharray="3 3" strokeWidth="1.5" />
          <text x="260" y="16" textAnchor="middle" fill="#8b0d1a" fontSize="8.5" fontFamily="monospace">CORRELATED ANOMALY</text>
        </>
      )}

      {index === 4 && (
        <>
          <rect x="24" y="49" width="96" height="42" fill="#fff5e1" stroke="#8b0d1a" strokeWidth="1.3" />
          <text x="72" y="73" textAnchor="middle" fill="#8b0d1a" fontSize="9.5" fontFamily="monospace">THREAT EVENT</text>
          <line x1="120" y1="70" x2="160" y2="70" stroke="#000000" strokeWidth="1.4" />
          <rect x="160" y="36" width="104" height="68" fill="#8b0d1a" stroke="#000000" strokeWidth="1.4" />
          <text x="212" y="67" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">RESPONSE</text>
          <text x="212" y="81" textAnchor="middle" fill="#f2dfc4" fontSize="8" fontFamily="monospace">POLICY MATRIX</text>
          <line x1="264" y1="70" x2="304" y2="70" stroke="#8b0d1a" strokeWidth="1.4" />
          <rect x="304" y="49" width="94" height="42" fill="#000000" stroke="#8b0d1a" strokeWidth="1.2" />
          <text x="351" y="73" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">COORDINATED</text>
        </>
      )}

      {index === 5 && (
        <>
          <rect x="32" y="30" width="356" height="80" fill="#fff5e1" stroke="#8b0d1a" strokeWidth="1.3" />
          <rect x="138" y="40" width="144" height="60" fill="#8b0d1a" stroke="#000000" strokeWidth="1.4" />
          <text x="210" y="67" textAnchor="middle" fill="#fff5e1" fontSize="11" fontFamily="monospace">ARC GATE</text>
          <text x="210" y="83" textAnchor="middle" fill="#f2dfc4" fontSize="8" fontFamily="monospace">CONFIDENCE + SAFETY</text>
          <rect x="52" y="60" width="56" height="20" fill="#fff5e1" stroke="#8b0d1a" strokeWidth="1.2" />
          <text x="80" y="73" textAnchor="middle" fill="#8b0d1a" fontSize="8" fontFamily="monospace">TRUST</text>
          <rect x="312" y="60" width="56" height="20" fill="#000000" />
          <text x="340" y="73" textAnchor="middle" fill="#fff5e1" fontSize="8" fontFamily="monospace">DIRECTIVE</text>
          <line x1="108" y1="70" x2="138" y2="70" stroke="#8b0d1a" strokeWidth="1.4" />
          <line x1="282" y1="70" x2="312" y2="70" stroke="#000000" strokeWidth="1.4" />
        </>
      )}

      {index === 6 && (
        <>
          {[
            { x: 24, label: "STAGE 1", sub: "OBSERVE", bg: "#fff5e1", fg: "#8b0d1a", stroke: "#8b0d1a" },
            { x: 122, label: "STAGE 2", sub: "RESTRICT", bg: "#f6e8ce", fg: "#000000", stroke: "#000000" },
            { x: 220, label: "STAGE 3", sub: "ISOLATE", bg: "#8b0d1a", fg: "#fff5e1", stroke: "#8b0d1a" },
            { x: 318, label: "AUDIT", sub: "MONITOR", bg: "#000000", fg: "#fff5e1", stroke: "#000000" },
          ].map((s, idx) => (
            <g key={s.label}>
              <rect x={s.x} y="42" width="80" height="56" fill={s.bg} stroke={s.stroke} strokeWidth="1.4" />
              <text x={s.x + 40} y="65" textAnchor="middle" fill={s.fg} fontSize="9.5" fontFamily="monospace">{s.label}</text>
              <text x={s.x + 40} y="81" textAnchor="middle" fill={s.fg} fontSize="8" fontFamily="monospace">{s.sub}</text>
              {idx < 3 && (
                <line x1={s.x + 80} y1="70" x2={s.x + 98} y2="70" stroke="#8b0d1a" strokeWidth="1.4" />
              )}
            </g>
          ))}
        </>
      )}

      {index === 7 && (
        <>
          <rect x="44" y="18" width="332" height="104" fill="none" stroke="#8b0d1a" strokeDasharray="6 4" strokeWidth="1.6" />
          <rect x="100" y="38" width="220" height="64" fill="#8b0d1a" stroke="#000000" strokeWidth="1.3" />
          <text x="210" y="67" textAnchor="middle" fill="#fff5e1" fontSize="10.5" fontFamily="monospace">NETRIQ CONTROL PLANE</text>
          <text x="210" y="83" textAnchor="middle" fill="#f2dfc4" fontSize="8" fontFamily="monospace">HARDENED SELF-DEFENSE PERIMETER</text>
        </>
      )}

      {index === 8 && (
        <>
          <rect x="28" y="49" width="88" height="42" fill="#000000" />
          <text x="72" y="73" textAnchor="middle" fill="#fff5e1" fontSize="9" fontFamily="monospace">SCENARIO</text>
          <line x1="116" y1="70" x2="162" y2="70" stroke="#8b0d1a" strokeDasharray="4 3" strokeWidth="1.5" />
          <rect x="162" y="38" width="110" height="64" fill="#8b0d1a" stroke="#000000" strokeWidth="1.3" />
          <text x="217" y="67" textAnchor="middle" fill="#fff5e1" fontSize="9.5" fontFamily="monospace">ADVERSARIAL</text>
          <text x="217" y="81" textAnchor="middle" fill="#f2dfc4" fontSize="8" fontFamily="monospace">VALIDATION</text>
          <line x1="272" y1="70" x2="312" y2="70" stroke="#8b0d1a" strokeWidth="1.5" />
          <rect x="312" y="49" width="82" height="42" fill="#fff5e1" stroke="#8b0d1a" strokeWidth="1.4" />
          <text x="353" y="73" textAnchor="middle" fill="#8b0d1a" fontSize="9" fontFamily="monospace">RESILIENT</text>
        </>
      )}
    </svg>
  );
}
