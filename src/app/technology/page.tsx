import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ArchitectureSection } from "@/components/home/ArchitectureSection";
import { AutonomousDemoSection } from "@/components/home/AutonomousDemoSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { NETRIQ_CAPABILITIES } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Technology & Architecture",
  description:
    "Technical deep dive into NetrIQ: Suricata and Zeek ingestion, normalization, Sensor Trust Engine, Watchdog, Threat Analysis, Response Engine, ARC, Staged Containment, Self-Defense, and Adversarial Testing.",
};

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="NETRIQ TECHNOLOGY & ARCHITECTURE"
        title="Trusted Telemetry. Safety-Gated Autonomy."
        description="Cybersecurity requires more than raising alerts—it requires verifying that sensors can be trusted, safeguarding the control plane, and applying graduated containment under strict policy governance."
        primaryCta={{ label: "Explore Integrations", href: "/integrations" }}
        secondaryCta={{ label: "Request Architecture Briefing", href: "/request-demo" }}
      />

      {/* Technical Credibility Breakdown across all core capabilities */}
      <section
        id="sensor-trust"
        className="scroll-mt-24 border-b border-[#8b0d1a]/25 bg-[#fff5e1] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8b0d1a]">
              <span className="h-2 w-2 bg-[#000000]" />
              <span>TECHNICAL SPECIFICATIONS // DATA FLOW</span>
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-normal text-[#000000] sm:text-4xl">
              End-to-End Subsystem Responsibilities
            </h2>
            <p className="mt-3 text-base text-[#5c2a30]">
              How each NetrIQ component solves a specific security challenge,
              processes incoming telemetry, makes bounded decisions, and
              interacts across the pipeline.
            </p>
          </div>

          <div className="mt-10 border border-[#8b0d1a]/25 divide-y divide-[#8b0d1a]/20">
            {NETRIQ_CAPABILITIES.map((cap) => (
              <article
                key={cap.id}
                id={cap.id === "adversarial-testing" ? "resilience" : undefined}
                className="scroll-mt-24 grid gap-6 bg-[#fff5e1] p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="font-mono text-xs font-semibold text-[#8b0d1a]">
                    {`${cap.number} // ${cap.category}`}
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a1b20]">
                    <span className="font-semibold text-[#000000]">Problem Solved: </span>
                    {cap.problemSolved}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4a1b20]">
                    <span className="font-semibold text-[#000000]">How It Works: </span>
                    {cap.howItWorks}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                  <div className="border border-[#8b0d1a]/20 bg-[#f6e8ce]/65 p-4">
                    <div className="font-mono text-[10px] font-semibold uppercase text-[#8b0d1a]">
                      Receives (Inputs)
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#2d090d]">
                      {cap.input}
                    </p>
                  </div>
                  <div className="border border-[#8b0d1a]/20 bg-[#f6e8ce]/65 p-4">
                    <div className="font-mono text-[10px] font-semibold uppercase text-[#000000]">
                      Decisions Made
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#2d090d]">
                      {cap.decisions}
                    </p>
                  </div>
                  <div className="border border-[#8b0d1a] bg-[#8b0d1a] p-4">
                    <div className="font-mono text-[10px] font-semibold uppercase text-[#f2dfc4]">
                      Produces (Output)
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#fff5e1]">
                      {cap.output}
                    </p>
                  </div>
                  <div className="border border-[#000000]/20 bg-[#fff5e1] p-4">
                    <div className="font-mono text-[10px] font-semibold uppercase text-[#8b0d1a]">
                      Component Interactions
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#2d090d]">
                      {cap.interactions}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ArchitectureSection />
      <AutonomousDemoSection />
      <FinalCtaSection />
    </>
  );
}
