"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  AlertTriangle,
} from "lucide-react";
import { AUTONOMOUS_DEMO_STEPS } from "@/data/site-content";
import { SectionHeading } from "@/components/ui/MotionPrimitives";

export function AutonomousDemoSection() {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % AUTONOMOUS_DEMO_STEPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const current = AUTONOMOUS_DEMO_STEPS[stepIndex];

  const handlePrev = () => {
    setIsPlaying(false);
    setStepIndex(
      (prev) =>
        (prev - 1 + AUTONOMOUS_DEMO_STEPS.length) % AUTONOMOUS_DEMO_STEPS.length
    );
  };

  const handleNext = () => {
    setIsPlaying(false);
    setStepIndex((prev) => (prev + 1) % AUTONOMOUS_DEMO_STEPS.length);
  };

  const handleReset = () => {
    setStepIndex(0);
    setIsPlaying(true);
  };

  const statusTone =
    current.statusColor === "amber" || current.statusColor === "crimson"
      ? "border-[#8b0d1a] bg-[#8b0d1a] text-[#fff5e1]"
      : "border-[#000000] bg-[#000000] text-[#fff5e1]";

  return (
    <section
      id="autonomous-demo"
      className="relative border-t border-[#000000]/20 bg-[#8b0d1a] py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-trace-grid-crimson opacity-50"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            tone="crimson"
            eyebrow="AUTONOMOUS DEFENSE SIMULATION"
            title="Respond With Intelligence. Contain With Control."
            description="Step through a simulated incident sequence illustrating how NetrIQ evaluates sensor telemetry, assesses threat confidence, and directs ARC staged containment. Actual response actions depend on configured integrations and policies."
          />

          <div className="inline-flex items-center gap-2.5 self-start border border-[#fff5e1]/40 bg-[#660812] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fff5e1] lg:self-end">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#fff5e1]" />
            <span>SIMULATED DATA — ILLUSTRATIVE DEMONSTRATION ONLY</span>
          </div>
        </div>

        <div className="mt-10 border border-[#000000]/25 bg-[#fff5e1]">
          <div className="h-[3px] w-full bg-[#000000]" />

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#8b0d1a]/20 bg-[#f6e8ce] px-5 py-4">
            <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#000000]">
              <span className="h-2 w-2 bg-[#8b0d1a]" />
              <span>NETRIQ // INCIDENT CONTAINMENT SIMULATOR</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="inline-flex items-center gap-1.5 border border-[#8b0d1a] bg-[#fff5e1] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8b0d1a] hover:bg-[#8b0d1a] hover:text-[#fff5e1]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> PAUSE
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> PLAY
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 border border-[#8b0d1a] bg-[#fff5e1] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8b0d1a] hover:bg-[#8b0d1a] hover:text-[#fff5e1]"
              >
                <SkipBack className="h-3.5 w-3.5" /> PREV
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 border border-[#8b0d1a] bg-[#fff5e1] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8b0d1a] hover:bg-[#8b0d1a] hover:text-[#fff5e1]"
              >
                <SkipForward className="h-3.5 w-3.5" /> NEXT
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 bg-[#000000] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#fff5e1] hover:bg-[#8b0d1a]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> RESET
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left Timeline */}
            <div className="border-b border-[#8b0d1a]/20 bg-[#f6e8ce]/65 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="border-b border-[#8b0d1a]/15 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5c2a30]">
                Simulated Event Timeline
              </div>
              <div className="divide-y divide-[#8b0d1a]/15">
                {AUTONOMOUS_DEMO_STEPS.map((item, idx) => {
                  const isCurrent = idx === stepIndex;
                  const isDone = idx < stepIndex;

                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIndex(idx);
                      }}
                      className={`relative flex w-full items-start gap-4 px-5 py-3.5 text-left transition-colors ${
                        isCurrent
                          ? "bg-[#8b0d1a] text-[#fff5e1]"
                          : isDone
                            ? "bg-transparent text-[#2d090d] hover:bg-[#8b0d1a]/[0.06]"
                            : "bg-transparent text-[#5c2a30] opacity-75 hover:opacity-100"
                      }`}
                    >
                      {isCurrent && (
                        <span className="absolute inset-y-0 left-0 w-[4px] bg-[#000000]" />
                      )}
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center font-mono text-[11px] font-semibold ${
                          isCurrent
                            ? "bg-[#000000] text-[#fff5e1]"
                            : isDone
                              ? "bg-[#8b0d1a] text-[#fff5e1]"
                              : "border border-[#8b0d1a]/40 text-[#8b0d1a]"
                        }`}
                      >
                        {item.step}
                      </span>
                      <div>
                        <div
                          className={`font-mono text-[10px] uppercase tracking-wider ${
                            isCurrent ? "text-[#f2dfc4]" : "text-[#8b0d1a]"
                          }`}
                        >
                          {`${item.timeOffset} · ${item.stage}`}
                        </div>
                        <div className="mt-1 text-sm font-medium">
                          {item.title}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Telemetry Canvas */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${statusTone}`}
                  >
                    <span className="h-1.5 w-1.5 bg-[#fff5e1]" />
                    {current.containmentStage}
                  </span>
                  <div className="flex items-center gap-3 font-mono text-xs text-[#5c2a30]">
                    <span className="border border-[#8b0d1a]/30 bg-[#f6e8ce] px-2.5 py-0.5 text-[10px] font-semibold text-[#8b0d1a]">
                      {`STATE: ${current.responseState}`}
                    </span>
                    <span>{`STEP ${current.step}/${AUTONOMOUS_DEMO_STEPS.length}`}</span>
                  </div>
                </div>

                <div className="mt-5 border border-[#8b0d1a]/25 bg-[#f6e8ce] p-5">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#5c2a30]">
                    <span>SIMULATED TOPOLOGY GRAPH</span>
                    <span>SAMPLE HOST: WKSTN-042</span>
                  </div>

                  <svg
                    viewBox="0 0 540 185"
                    className="h-44 w-full"
                    aria-label="Simulated node isolation sequence"
                  >
                    <line
                      x1="95"
                      y1="92"
                      x2="255"
                      y2="92"
                      stroke={stepIndex >= 4 ? "#000000" : "#8b0d1a"}
                      strokeWidth="1.6"
                      strokeDasharray={stepIndex >= 4 ? "4 4" : undefined}
                    />
                    <line x1="255" y1="92" x2="415" y2="46" stroke="#8b0d1a" strokeOpacity="0.45" strokeWidth="1.4" />
                    <line
                      x1="255"
                      y1="92"
                      x2="415"
                      y2="140"
                      stroke={stepIndex >= 4 ? "#000000" : "#8b0d1a"}
                      strokeWidth="1.4"
                      strokeDasharray={stepIndex >= 4 ? "3 4" : undefined}
                    />

                    <rect x="44" y="68" width="102" height="48" fill="#fff5e1" stroke="#8b0d1a" strokeWidth="1.4" />
                    <text x="95" y="90" textAnchor="middle" fill="#8b0d1a" fontSize="9.5" fontFamily="monospace">EDGE-03</text>
                    <text x="95" y="104" textAnchor="middle" fill="#5c2a30" fontSize="7.5" fontFamily="monospace">ZEEK / SURICATA</text>

                    <polygon points="255,48 310,92 255,136 200,92" fill="#8b0d1a" stroke="#000000" strokeWidth="1.5" />
                    <text x="255" y="90" textAnchor="middle" fill="#fff5e1" fontSize="10" fontFamily="monospace">NETRIQ</text>
                    <text x="255" y="104" textAnchor="middle" fill="#f2dfc4" fontSize="7.5" fontFamily="monospace">
                      {stepIndex >= 3 ? "ARC ACTIVE" : "TRUST ENGINE"}
                    </text>

                    <rect x="382" y="24" width="120" height="44" fill="#fff5e1" stroke="#000000" strokeWidth="1.2" />
                    <text x="442" y="44" textAnchor="middle" fill="#000000" fontSize="9.5" fontFamily="monospace">APP-CLUSTER</text>
                    <text x="442" y="57" textAnchor="middle" fill="#5c2a30" fontSize="7.5" fontFamily="monospace">UNINTERRUPTED</text>

                    {stepIndex >= 4 && (
                      <motion.rect
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        x="374"
                        y="110"
                        width="136"
                        height="60"
                        fill="none"
                        stroke="#000000"
                        strokeDasharray="5 3"
                        strokeWidth="1.5"
                      />
                    )}
                    <rect
                      x="382"
                      y="118"
                      width="120"
                      height="44"
                      fill={stepIndex >= 4 ? "#000000" : "#8b0d1a"}
                      stroke="#000000"
                      strokeWidth="1.4"
                    />
                    <text
                      x="442"
                      y="138"
                      textAnchor="middle"
                      fill="#fff5e1"
                      fontSize="9.5"
                      fontFamily="monospace"
                    >
                      WKSTN-042
                    </text>
                    <text x="442" y="151" textAnchor="middle" fill="#f2dfc4" fontSize="7.5" fontFamily="monospace">
                      {stepIndex >= 4 ? "STAGED ISOLATION" : "ANOMALY SOURCE"}
                    </text>
                  </svg>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4a1b20]">
                  {current.detail}
                </p>

                <div className="mt-4 border border-[#8b0d1a]/30 bg-[#f6e8ce] px-4 py-3 font-mono text-xs text-[#8b0d1a] overflow-x-auto">
                  {current.telemetry}
                </div>
              </div>

              <div className="mt-7 grid gap-5 border-t border-[#8b0d1a]/20 pt-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#5c2a30]">
                    <span>SIMULATED THREAT CONFIDENCE</span>
                    <span className="font-semibold text-[#8b0d1a]">{current.confidence}%</span>
                  </div>
                  <div className="mt-2 h-1.5 bg-[#ead6be]">
                    <motion.div
                      animate={{ width: `${current.confidence}%` }}
                      transition={{ duration: 0.4 }}
                      className="h-full bg-[#8b0d1a]"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#5c2a30]">
                    <span>SIMULATED SENSOR TRUST</span>
                    <span className="font-semibold text-[#000000]">{current.sensorTrust}%</span>
                  </div>
                  <div className="mt-2 h-1.5 bg-[#ead6be]">
                    <motion.div
                      animate={{ width: `${current.sensorTrust}%` }}
                      transition={{ duration: 0.4 }}
                      className="h-full bg-[#000000]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
