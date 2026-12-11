import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AudienceSection } from "@/components/home/AudienceSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { Building2, Shield, Users, ServerCog } from "lucide-react";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "How NetrIQ serves Enterprise Security Teams, SOCs, SMEs, and MSSPs with trustworthy telemetry and policy-governed autonomous defense.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="SOLUTIONS"
        title="Designed for Defenders Across Every Operational Scale."
        description="From lean security teams needing high-confidence network visibility to SOCs and MSSPs validating telemetry across segmented environments, NetrIQ adapts to real-world operational constraints."
        primaryCta={{ label: "Request a Demo", href: "/request-demo" }}
        secondaryCta={{ label: "View Architecture", href: "/technology" }}
      />

      <section className="border-b border-[#8b0d1a]/25 bg-[#fff5e1] py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="border border-[#8b0d1a]/25 divide-y divide-[#8b0d1a]/20">
            {[
              {
                id: "enterprise",
                icon: Building2,
                tag: "ENTERPRISE SECURITY",
                title: "Unified Telemetry & Controlled Containment at Scale",
                body: "Large environments require consistent telemetry validation across segmented subnets. NetrIQ combines Suricata and Zeek ingestion with Sensor Trust checks and ARC safety-gated containment so teams contain risk without disrupting mission-critical services.",
                outcomes: [
                  "Cross-segment network telemetry normalization",
                  "Sensor Trust validation across distributed collectors",
                  "Control-plane Self-Defense Architecture",
                ],
              },
              {
                id: "soc",
                icon: Shield,
                tag: "SECURITY OPERATIONS CENTERS (SOC)",
                title: "Trusted Signals & Auditable Response Timelines",
                body: "SOC teams gain higher-context escalations by pairing correlated threat analysis with live collector trust posture and deterministic ARC policy audit logs.",
                outcomes: [
                  "Reduced ambiguity around degraded or silent sensors",
                  "Multi-protocol correlation across flows and alerts",
                  "Step-by-step response audit logs",
                ],
              },
              {
                id: "sme",
                icon: Users,
                tag: "SMALL & MEDIUM ENTERPRISES",
                title: "High-Confidence Defense Without Excessive Overhead",
                body: "Growing organizations get structured network visibility, continuous Watchdog environment checks, and graduated containment governed by clear policy guardrails.",
                outcomes: [
                  "Clear operational posture without alert overload",
                  "Graduated containment rather than blunt network cutoffs",
                  "Watchdog sweeps monitoring ingestion readiness",
                ],
              },
              {
                id: "mssp",
                icon: ServerCog,
                tag: "MANAGED SECURITY SERVICE PROVIDERS (MSSPs)",
                title: "Resilient Monitoring & Collector Integrity Verification",
                body: "MSSPs depend on knowing when client sensors degrade or stop reporting authentically. NetrIQ surfaces collector health and policy-aligned containment posture consistently.",
                outcomes: [
                  "Early surfacing of collector anomalies or drop-offs",
                  "Policy-driven containment tailored per environment",
                  "Adversarial scenario testing for readiness validation",
                ],
              },
            ].map((track, idx) => {
              const Icon = track.icon;
              return (
                <div
                  key={track.id}
                  id={track.id}
                  className={`scroll-mt-24 grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center ${
                    idx % 2 === 1 ? "bg-[#f6e8ce]/65" : "bg-[#fff5e1]"
                  }`}
                >
                  <div className="lg:col-span-8">
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#8b0d1a]">
                      <Icon className="h-4 w-4" />
                      <span>{track.tag}</span>
                    </div>
                    <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#000000] sm:text-3xl">
                      {track.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#4a1b20] sm:text-base">
                      {track.body}
                    </p>
                  </div>
                  <div className="lg:col-span-4 bg-[#8b0d1a] p-5 text-xs text-[#f2dfc4] space-y-2.5">
                    <div className="font-mono font-semibold text-[#fff5e1]">
                      RELEVANT CAPABILITIES
                    </div>
                    {track.outcomes.map((o) => (
                      <div key={o}>• {o}</div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AudienceSection />
      <FinalCtaSection />
    </>
  );
}
