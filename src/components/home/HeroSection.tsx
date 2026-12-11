"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HERO_CONTENT } from "@/data/site-content";
import { HeroNetwork3D } from "@/components/visuals/HeroNetwork3D";

export function HeroSection() {
  const [phase, setPhase] = useState<
    "MONITORING" | "ANOMALY DETECTED" | "STAGED ISOLATION"
  >("MONITORING");

  const handlePhaseChange = useCallback(
    (next: "MONITORING" | "ANOMALY DETECTED" | "STAGED ISOLATION") => {
      setPhase(next);
    },
    []
  );

  const phaseColor =
    phase === "ANOMALY DETECTED"
      ? "text-[#fff5e1] border-[#8b0d1a] bg-[#8b0d1a]"
      : phase === "STAGED ISOLATION"
        ? "text-[#fff5e1] border-[#000000] bg-[#000000]"
        : "text-[#8b0d1a] border-[#8b0d1a]/45 bg-[#fff5e1]/90";

  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#fff5e1] pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-trace-grid opacity-70"
      />

      {/* Soft Crimson ambient wash on right behind 3D mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[520px] w-[520px] rounded-full bg-[#8b0d1a]/12 blur-[150px]"
      />

      <HeroNetwork3D onPhaseChange={handlePhaseChange} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#fff5e1] via-[#fff5e1]/86 to-transparent lg:via-[#fff5e1]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#fff5e1] to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 items-center px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid w-full items-end gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#8b0d1a]">
              <span className="h-2 w-2 bg-[#000000]" />
              <span>{HERO_CONTENT.eyebrow}</span>
            </div>

            <h1 className="mt-7 font-[family-name:var(--font-display)] text-4xl font-normal tracking-[-0.03em] text-[#000000] sm:text-6xl lg:text-[4.35rem] lg:leading-[1.04]">
              {HERO_CONTENT.headlineLine1}
              <span className="mt-2 block text-[#8b0d1a]">
                {HERO_CONTENT.headlineLine2}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#5c2a30] sm:text-lg">
              {HERO_CONTENT.supportingText}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex items-center justify-center gap-3 bg-[#8b0d1a] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#fff5e1] transition-all hover:bg-[#000000]"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href={HERO_CONTENT.secondaryCta.href}
                className="inline-flex items-center justify-center border border-[#8b0d1a] bg-[#fff5e1]/85 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#8b0d1a] backdrop-blur-md transition-colors hover:bg-[#8b0d1a] hover:text-[#fff5e1]"
              >
                {HERO_CONTENT.secondaryCta.label}
              </Link>
            </div>
          </motion.div>

          <div className="hidden lg:flex lg:col-span-5 lg:justify-end">
            <div className="border-l-2 border-[#8b0d1a] pl-4 text-right backdrop-blur-sm">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5c2a30]">
                SIGNAL TRACE // ILLUSTRATIVE MESH
              </div>
              <div
                className={`mt-2 inline-flex items-center gap-2 border px-3 py-1 font-mono text-[11px] tracking-wider transition-colors duration-300 ${phaseColor}`}
              >
                <span className="h-1.5 w-1.5 bg-current" />
                {phase}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Solid Crimson Architectural Telemetry Strip */}
      <div className="relative z-10 border-t border-[#000000]/20 bg-[#8b0d1a]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-y divide-[#fff5e1]/15 sm:grid-cols-4 sm:divide-y-0">
          {[
            { code: "01", label: "Suricata & Zeek Ingestion" },
            { code: "02", label: "Sensor Trust Engine" },
            { code: "03", label: "Watchdog Sweeps" },
            { code: "04", label: "ARC Staged Containment" },
          ].map((item) => (
            <div
              key={item.code}
              className="flex items-center gap-3 px-5 py-4 sm:px-6"
            >
              <span className="bg-[#000000] px-1.5 py-0.5 font-mono text-[10px] text-[#fff5e1]">
                {item.code}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#fff5e1]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
