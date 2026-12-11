import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { INTEGRATIONS_DATA } from "@/data/site-content";
import { Network, AlertTriangle, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Integrations & Telemetry Ingestion",
  description:
    "Supported NetrIQ network telemetry sources including Suricata and Zeek, schema normalization workflow, current limitations, and planned integrations roadmap.",
};

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        eyebrow="INTEGRATIONS // DATA INGESTION"
        title="Built on Open, Verifiable Network Telemetry."
        description="NetrIQ currently focuses on ingesting and normalizing network security telemetry from Suricata and Zeek, validating collector trust before intelligence or containment decisions occur."
        primaryCta={{ label: "Explore Platform", href: "/platform" }}
        secondaryCta={{ label: "Request a Demo", href: "/request-demo" }}
      />

      {/* Currently Supported Sources */}
      <section className="border-b border-[#000000]/20 bg-[#8b0d1a] py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f2dfc4]">
            CURRENTLY SUPPORTED TELEMETRY SOURCES
          </div>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-normal text-[#fff5e1]">
            Suricata &amp; Zeek Ingestion
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {INTEGRATIONS_DATA.supported.map((src) => (
              <article
                key={src.name}
                className="border border-[#000000]/25 bg-[#fff5e1] p-7 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#8b0d1a]">
                    <Network className="h-4 w-4" />
                    <span>{src.role}</span>
                  </span>
                  <span className="bg-[#8b0d1a] px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#fff5e1]">
                    Supported
                  </span>
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
                  {src.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4a1b20]">
                  {src.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#8b0d1a]/15 pt-4">
                  {src.formats.map((fmt) => (
                    <span
                      key={fmt}
                      className="border border-[#8b0d1a]/30 bg-[#f6e8ce] px-2.5 py-1 font-mono text-[11px] text-[#2d090d]"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ingestion & Normalization Workflow + Limitations */}
      <section className="border-b border-[#8b0d1a]/25 bg-[#fff5e1] py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b0d1a]">
                INGESTION &amp; NORMALIZATION WORKFLOW
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-normal text-[#000000]">
                From Raw Sensor Logs to Trusted Events
              </h2>
              <div className="mt-7 border border-[#8b0d1a]/25 divide-y divide-[#8b0d1a]/15">
                {INTEGRATIONS_DATA.workflow.map((w) => (
                  <div key={w.step} className="flex items-start gap-4 bg-[#f6e8ce]/60 p-5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#8b0d1a] font-mono text-xs font-semibold text-[#fff5e1]">
                      {w.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#000000]">
                        {w.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4a1b20]">
                        {w.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#8b0d1a] bg-[#8b0d1a] p-6 text-[#fff5e1]">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Scope &amp; Integration Boundaries</span>
                </div>
                <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#f2dfc4]">
                  {INTEGRATIONS_DATA.limitations.map((lim) => (
                    <li key={lim} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#000000]" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#000000]/20 bg-[#f6e8ce] p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#000000]">
                  <Clock className="h-4 w-4 text-[#8b0d1a]" />
                  <span>Planned Roadmap Integrations</span>
                </div>
                <div className="mt-4 space-y-3">
                  {INTEGRATIONS_DATA.planned.map((item) => (
                    <div
                      key={item.name}
                      className="border border-[#8b0d1a]/20 bg-[#fff5e1] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#000000]">
                          {item.name}
                        </span>
                        <span className="border border-[#000000]/40 px-2 py-0.5 font-mono text-[10px] uppercase text-[#000000]">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#4a1b20]">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
