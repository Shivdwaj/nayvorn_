import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ArchitectureSection } from "@/components/home/ArchitectureSection";
import { AutonomousDemoSection } from "@/components/home/AutonomousDemoSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { ShieldCheck, Cpu, Lock, Crosshair } from "lucide-react";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Deep dive into NetrIQ's architecture: Sensor Trust Engine, Autonomous Response Controller (ARC), Staged Autonomous Containment, Self-Defense Architecture, and Adversarial Testing.",
};

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="NETRIQ TECHNOLOGY"
        title="Trusted Telemetry. Safety-Gated Autonomy."
        description="Cybersecurity requires more than raising alerts—it requires verifying that sensors can be trusted, safeguarding the control plane, and applying graduated containment under strict policy governance."
        primaryCta={{ label: "Explore Platform Modules", href: "/platform" }}
        secondaryCta={{ label: "Request Architecture Briefing", href: "/contact" }}
      />

      <section className="border-b border-[#8b0d1a]/25 bg-[#fff5e1] py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="border border-[#8b0d1a]/30 divide-y divide-[#8b0d1a]/20">
            <div
              id="sensor-trust"
              className="scroll-mt-24 grid gap-8 bg-[#fff5e1] p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#8b0d1a]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>SENSOR TRUST ENGINE</span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#000000] sm:text-3xl">
                  Validating Telemetry Before Decisions Are Made
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4a1b20] sm:text-base">
                  NetrIQ ingests network telemetry from supported sensors including
                  Suricata and Zeek, then evaluates collector reliability and
                  feed continuity through the Sensor Trust Engine. Suspicious
                  drop-offs, altered behavior, or anomalous sensor output are
                  flagged so downstream analysis never treats compromised
                  telemetry as ground truth.
                </p>
              </div>
              <div className="lg:col-span-4 bg-[#8b0d1a] p-5 font-mono text-xs text-[#f2dfc4] space-y-2.5">
                <div className="text-[#fff5e1] font-semibold">SUPPORTED INGESTION</div>
                <div>• Suricata alert &amp; event streams</div>
                <div>• Zeek protocol &amp; connection logs</div>
                <div>• Continuous collector health signals</div>
              </div>
            </div>

            <div
              id="arc"
              className="scroll-mt-24 grid gap-8 bg-[#f6e8ce] p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#8b0d1a]">
                  <Cpu className="h-4 w-4" />
                  <span>AUTONOMOUS RESPONSE CONTROLLER (ARC)</span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#000000] sm:text-3xl">
                  Graduated, Safety-Checked Staged Containment
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4a1b20] sm:text-base">
                  Rather than forcing defenders into slow manual queues or rigid
                  all-or-nothing blocking, ARC coordinates controlled autonomous
                  responses by evaluating threat confidence, sensor trust status,
                  and configured safety policies. Staged Autonomous Containment
                  applies proportionate measures tailored to severity and risk.
                </p>
              </div>
              <div className="lg:col-span-4 bg-[#8b0d1a] p-5 font-mono text-xs text-[#f2dfc4] space-y-2.5">
                <div className="text-[#fff5e1] font-semibold">CONTAINMENT PRINCIPLES</div>
                <div>• Severity &amp; confidence weighted</div>
                <div>• Sensor-trust gated execution</div>
                <div>• Graduated, reversible isolation</div>
              </div>
            </div>

            <div id="resilience" className="scroll-mt-24 grid divide-y divide-[#8b0d1a]/20 lg:grid-cols-2 lg:divide-y-0 lg:divide-x">
              <div className="bg-[#fff5e1] p-7 sm:p-10">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#8b0d1a]">
                  <Lock className="h-4 w-4" />
                  <span>SELF-DEFENSE ARCHITECTURE</span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
                  Control-Plane Integrity
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4a1b20]">
                  Security infrastructure is itself a high-value target. NetrIQ
                  incorporates a Self-Defense Architecture designed to protect
                  critical platform components and preserve control-plane
                  integrity when adversaries attempt to disrupt defensive systems.
                </p>
              </div>

              <div className="bg-[#fff5e1] p-7 sm:p-10">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#000000]">
                  <Crosshair className="h-4 w-4 text-[#8b0d1a]" />
                  <span>ADVERSARIAL TESTING</span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
                  Continuous Resilience Validation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4a1b20]">
                  NetrIQ evaluates its own defensive chain against structured
                  adversarial scenarios—exercising telemetry ingestion, sensor
                  trust scoring, watchdog sweeps, and ARC response logic to
                  surface gaps before real incidents occur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ArchitectureSection />
      <AutonomousDemoSection />
      <FinalCtaSection />
    </>
  );
}
