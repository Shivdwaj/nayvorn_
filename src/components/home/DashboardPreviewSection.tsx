"use client";

import React, { useState } from "react";
import {
  Activity,
  ShieldCheck,
  AlertCircle,
  Cpu,
  HeartPulse,
  BarChart3,
  Radio,
  Lock,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/MotionPrimitives";

type ConsoleView = "overview" | "trust" | "containment";

export function DashboardPreviewSection() {
  const [view, setView] = useState<ConsoleView>("overview");

  return (
    <section
      id="dashboard"
      className="relative border-t border-[#8b0d1a]/25 bg-[#fff5e1] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            tone="cream"
            eyebrow="NETRIQ DASHBOARD CONCEPT"
            title="Unified Visibility Across Telemetry, Trust, and Containment."
            description="An illustrative product interface concept bringing network overview, security events, sensor trust, threat intelligence, Watchdog status, ARC activity, containment history, and system health into one operational workspace."
          />

          <div className="self-start border border-[#8b0d1a] bg-[#8b0d1a] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fff5e1] lg:self-end">
            CONCEPT PREVIEW // DEMONSTRATION DATA ONLY
          </div>
        </div>

        <div className="mt-10 border border-[#000000]/25 bg-[#fff5e1]">
          <div className="h-[3px] w-full bg-[#000000]" />

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#8b0d1a]/20 bg-[#f6e8ce] px-5 py-3.5">
            <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.16em] text-[#000000]">
              <span className="h-2 w-2 bg-[#8b0d1a]" />
              <span>NAYVORN NETRIQ // CONSOLE CONCEPT</span>
            </div>

            <div className="flex items-center border border-[#8b0d1a]/35 bg-[#fff5e1]">
              {(
                [
                  { id: "overview", label: "Overview" },
                  { id: "trust", label: "Sensor Trust" },
                  { id: "containment", label: "Containment & ARC" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    view === tab.id
                      ? "bg-[#8b0d1a] text-[#fff5e1] font-semibold"
                      : "text-[#5c2a30] hover:text-[#000000]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Top Status Panels */}
          <div className="grid divide-y divide-[#8b0d1a]/15 border-b border-[#8b0d1a]/20 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <ConsoleMetric
              icon={<Radio className="h-4 w-4 text-[#8b0d1a]" />}
              label="Network Overview"
              value="Segmented Mesh"
              subtext="Illustrative zones: Core, DMZ, Edge"
            />
            <ConsoleMetric
              icon={<ShieldCheck className="h-4 w-4 text-[#000000]" />}
              label="Sensor Trust"
              value="Validated"
              subtext="Suricata & Zeek feeds integrity-checked"
            />
            <ConsoleMetric
              icon={<Lock className="h-4 w-4 text-[#8b0d1a]" />}
              label="ARC & Watchdog Status"
              value="Guarded // Nominal"
              subtext="Safety gates armed & sweeps active"
            />
            <ConsoleMetric
              icon={<HeartPulse className="h-4 w-4 text-[#000000]" />}
              label="System Health"
              value="Control Plane OK"
              subtext="Self-Defense perimeter operational"
            />
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left: Security Analytics + Event Timelines */}
            <div className="border-b border-[#8b0d1a]/20 p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BarChart3 className="h-4 w-4 text-[#8b0d1a]" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#000000]">
                    {view === "trust"
                      ? "Sensor Trust Telemetry Profile (Sample)"
                      : view === "containment"
                        ? "ARC & Containment History (Sample)"
                        : "Security Events & Event Timeline (Sample)"}
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-[#5c2a30]">
                  ILLUSTRATIVE CONCEPT
                </span>
              </div>

              <div className="mt-5 border border-[#8b0d1a]/20 bg-[#f6e8ce] p-4">
                <svg
                  viewBox="0 0 540 150"
                  className="h-36 w-full"
                  aria-label="Illustrative security analytics visualization"
                >
                  <defs>
                    <linearGradient id="dt-area-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b0d1a" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#8b0d1a" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="35" x2="540" y2="35" stroke="#e2cfaf" strokeWidth="1" />
                  <line x1="0" y1="75" x2="540" y2="75" stroke="#e2cfaf" strokeWidth="1" />
                  <line x1="0" y1="115" x2="540" y2="115" stroke="#e2cfaf" strokeWidth="1" />
                  <path
                    d="M0 112 C 65 108, 120 96, 180 100 C 245 104, 290 88, 355 92 C 420 96, 480 86, 540 90"
                    fill="none"
                    stroke="#000000"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                  <path
                    d={
                      view === "trust"
                        ? "M0 44 C 70 42, 130 46, 200 40 C 270 36, 330 45, 400 38 C 460 34, 500 37, 540 35 L 540 150 L 0 150 Z"
                        : "M0 102 C 60 95, 110 78, 175 86 C 235 92, 275 42, 330 58 C 395 76, 460 48, 540 62 L 540 150 L 0 150 Z"
                    }
                    fill="url(#dt-area-fill)"
                  />
                  <path
                    d={
                      view === "trust"
                        ? "M0 44 C 70 42, 130 46, 200 40 C 270 36, 330 45, 400 38 C 460 34, 500 37, 540 35"
                        : "M0 102 C 60 95, 110 78, 175 86 C 235 92, 275 42, 330 58 C 395 76, 460 48, 540 62"
                    }
                    fill="none"
                    stroke="#8b0d1a"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div className="mt-5 divide-y divide-[#8b0d1a]/15 border border-[#8b0d1a]/20 bg-[#f6e8ce]/65">
                {[
                  {
                    tag: "INGEST",
                    msg: "Zeek & Suricata telemetry synchronized across sample collectors",
                    status: "VERIFIED",
                  },
                  {
                    tag: "WATCHDOG",
                    msg: "Watchdog sweep confirmed ingestion & trust pipeline readiness",
                    status: "NOMINAL",
                  },
                  {
                    tag: "ARC",
                    msg: "Safety gate evaluated on sample lateral anomaly pattern",
                    status: "STAGED",
                  },
                ].map((row) => (
                  <div
                    key={row.msg}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="bg-[#8b0d1a] px-2 py-0.5 font-mono text-[10px] text-[#fff5e1]">
                        {row.tag}
                      </span>
                      <span className="text-[#2d090d]">{row.msg}</span>
                    </div>
                    <span className="font-mono text-[10px] font-semibold text-[#8b0d1a]">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Threat Intelligence, Security Events, ARC Activity & Containment History */}
            <div className="divide-y divide-[#8b0d1a]/15 lg:col-span-5">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-[#8b0d1a]" />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#000000]">
                      Threat Intelligence
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-[#8b0d1a]">
                    CORRELATION
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4a1b20]">
                  Correlates multi-protocol network observations with sensor
                  trust metadata so analysts inspect verified context rather
                  than isolated alerts.
                </p>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-[#8b0d1a]" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#000000]">
                    Security Events (Sample)
                  </h3>
                </div>
                <div className="mt-3.5 space-y-2.5">
                  <div className="flex items-center justify-between border border-[#8b0d1a] bg-[#8b0d1a] px-3.5 py-2.5 text-xs">
                    <span className="text-[#fff5e1]">
                      Simulated east-west SMB probe pattern
                    </span>
                    <span className="font-mono text-[10px] text-[#fff5e1]">
                      STAGE 2
                    </span>
                  </div>
                  <div className="flex items-center justify-between border border-[#8b0d1a]/25 bg-[#f6e8ce] px-3.5 py-2.5 text-xs">
                    <span className="text-[#2d090d]">
                      Watchdog sweep: collector heartbeat check
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#000000]">
                      CLEARED
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-[#000000]" />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#000000]">
                      ARC Activity &amp; Containment History
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-[#5c2a30]">
                    AUDIT LOG
                  </span>
                </div>
                <div className="mt-4 space-y-2.5 text-xs text-[#2d090d]">
                  <div className="flex items-center justify-between border-b border-[#8b0d1a]/15 pb-2">
                    <span>Policy safety conditions verified</span>
                    <span className="font-mono font-semibold text-[#8b0d1a]">PASS</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Last staged containment scope (demo)</span>
                    <span className="font-mono font-semibold text-[#000000]">TARGETED</span>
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

function ConsoleMetric({
  icon,
  label,
  value,
  subtext,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtext: string;
}) {
  return (
    <div className="p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5c2a30]">
          {label}
        </span>
        {icon}
      </div>
      <div className="mt-3 font-[family-name:var(--font-display)] text-xl font-normal text-[#000000]">
        {value}
      </div>
      <p className="mt-1 text-xs text-[#4a1b20]">{subtext}</p>
    </div>
  );
}
