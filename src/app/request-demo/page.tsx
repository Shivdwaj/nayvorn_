import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { ShieldCheck, Cpu, Activity, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Request a Demo",
  description:
    "Request a tailored NetrIQ cybersecurity demonstration covering Suricata/Zeek ingestion, Sensor Trust Engine, ARC staged containment, and Self-Defense Architecture.",
};

export default function RequestDemoPage() {
  return (
    <>
      <PageHero
        eyebrow="ENTERPRISE DEMONSTRATION"
        title="See NetrIQ in Action."
        description="Request a technical walkthrough with the Nayvorn team. We tailor every session around your network topology, telemetry sources, and response governance goals."
      />

      <section className="bg-[#8b0d1a] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#000000]/20 bg-[#fff5e1] p-7 sm:p-8">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#8b0d1a]">
                What to Expect in Your Walkthrough
              </div>
              <div className="mt-6 space-y-5 divide-y divide-[#8b0d1a]/15">
                <div className="flex items-start gap-4">
                  <Activity className="mt-0.5 h-5 w-5 shrink-0 text-[#8b0d1a]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[#000000]">
                      1. Telemetry Ingestion &amp; Normalization
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#4a1b20]">
                      Review how Suricata alerts and Zeek logs flow into NetrIQ
                      with collector provenance intact.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#000000]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[#000000]">
                      2. Sensor Trust &amp; Watchdog Verification
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#4a1b20]">
                      Explore how NetrIQ detects degraded, tampered, or silent
                      sensors before automated actions occur.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5">
                  <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-[#8b0d1a]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[#000000]">
                      3. ARC Policy Gates &amp; Staged Containment
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#4a1b20]">
                      Walk through safety-checked graduated containment and
                      audit logging aligned to your operational constraints.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5">
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#000000]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[#000000]">
                      4. Self-Defense &amp; Adversarial Testing
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#4a1b20]">
                      Discuss control-plane integrity and structured adversarial
                      testing workflows in lab or staging environments.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm mode="demo" />
          </div>
        </div>
      </section>
    </>
  );
}
