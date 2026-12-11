import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { BRAND } from "@/data/site-content";
import { Compass, ShieldCheck, Cpu, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "About Nayvorn",
  description:
    "Learn about Nayvorn, the cybersecurity technology company behind NetrIQ, and our mission to advance trusted telemetry and controlled autonomous defense.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT NAYVORN"
        title="Nayvorn. Building the Next Layer of Cyber Defense."
        description="Nayvorn is a cybersecurity technology company focused on developing intelligent, resilient, and autonomous security solutions—starting with our flagship platform, NetrIQ."
        primaryCta={{ label: "Explore NetrIQ", href: "/platform" }}
        secondaryCta={{ label: "Contact Our Team", href: "/contact" }}
      />

      <section className="bg-[#8b0d1a] py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="border border-[#000000]/25 bg-[#fff5e1] p-8 sm:p-12 lg:p-14">
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#8b0d1a]">
              <Compass className="h-4 w-4" />
              <span>Our Mission</span>
            </div>
            <blockquote className="mt-5 max-w-4xl font-[family-name:var(--font-display)] text-2xl font-normal leading-snug text-[#000000] sm:text-3xl lg:text-4xl">
              &ldquo;{BRAND.mission}&rdquo;
            </blockquote>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#4a1b20]">
              Cybersecurity is no longer solely about generating alerts when
              anomalies appear. Modern defensive systems must also validate
              whether their underlying telemetry can be trusted, safeguard their
              own control planes, and execute autonomous responses with strict,
              staged discipline.
            </p>
          </div>

          <div className="mt-10 grid border border-[#000000]/25 bg-[#fff5e1] md:grid-cols-3 divide-y divide-[#8b0d1a]/20 md:divide-y-0 md:divide-x">
            <div className="p-8">
              <ShieldCheck className="h-6 w-6 text-[#8b0d1a]" />
              <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
                Telemetry Integrity First
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4a1b20]">
                Every defensive decision depends on reliable inputs. We design
                sensor validation directly into the core platform rather than
                treating sensor feeds as unquestioned facts.
              </p>
            </div>

            <div className="p-8">
              <Cpu className="h-6 w-6 text-[#000000]" />
              <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
                Controlled Autonomy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4a1b20]">
                Autonomous defense must remain accountable and proportional.
                NetrIQ applies staged containment governed by confidence, trust,
                and explicit policy safety conditions.
              </p>
            </div>

            <div className="p-8">
              <Lock className="h-6 w-6 text-[#8b0d1a]" />
              <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
                Self-Defending Architecture
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4a1b20]">
                Defenders cannot rely on fragile security tooling. We build
                self-defense mechanisms and adversarial testing workflows into
                NetrIQ so the platform continuously challenges its own resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
