import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AutonomousDemoSection } from "@/components/home/AutonomousDemoSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { Cpu, ShieldCheck, Layers, FileCheck2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Autonomous Defense & ARC",
  description:
    "How NetrIQ's Autonomous Response Controller (ARC) governs staged autonomous containment with policy gates, sensor trust verification, safety conditions, and audit logging.",
};

export default function AutonomousDefensePage() {
  return (
    <>
      <PageHero
        eyebrow="AUTONOMOUS DEFENSE // ARC"
        title="Controlled Autonomy. Graduated Containment."
        description="NetrIQ moves past alert overload without resorting to reckless binary lockouts. Every autonomous decision passes through ARC safety gates that weigh threat confidence, live sensor trust, and configured policies."
        primaryCta={{ label: "Request a Demo", href: "/request-demo" }}
        secondaryCta={{ label: "Explore Architecture", href: "/technology" }}
      />

      <section
        id="arc"
        className="scroll-mt-24 border-b border-[#8b0d1a]/25 bg-[#fff5e1] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid border border-[#8b0d1a]/25 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Cpu,
                tag: "DECISION INPUTS",
                title: "Multi-Factor Evaluation",
                body: "ARC evaluates correlated threat confidence alongside live Sensor Trust Engine posture and Watchdog health signals before authorizing any action.",
              },
              {
                icon: ShieldCheck,
                tag: "POLICY GATES",
                title: "Safety Conditions First",
                body: "Deterministic policy gates verify asset criticality, trust thresholds, and allowed response bounds—deferring to analyst review if conditions are unmet.",
              },
              {
                icon: Layers,
                tag: "STAGED CONTAINMENT",
                title: "Graduated Escalation",
                body: "Rather than shutting down entire subnets, containment scales progressively from heightened observation and throttling to targeted host path isolation.",
                id: "staged-containment",
              },
              {
                icon: FileCheck2,
                tag: "AUDIT & RECOVERY",
                title: "Traceability & Scope",
                body: "Every ARC decision and containment action is recorded for audit. Actual execution and rollback capabilities depend on configured enforcement integrations and policies.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.tag}
                  id={card.id}
                  className="scroll-mt-24 border-b border-[#8b0d1a]/20 bg-[#fff5e1] p-7 lg:border-b-0 lg:border-r last:border-r-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#8b0d1a]">
                      {card.tag}
                    </span>
                    <Icon className="h-4 w-4 text-[#000000]" />
                  </div>
                  <h2 className="mt-5 font-[family-name:var(--font-display)] text-xl font-normal text-[#000000]">
                    {card.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a1b20]">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AutonomousDemoSection />
      <FinalCtaSection />
    </>
  );
}
