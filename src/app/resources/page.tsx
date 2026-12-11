import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { RESOURCES_LIBRARY } from "@/data/site-content";
import { FileText, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "NetrIQ technical documentation, architecture guides, product explainers, research articles, cybersecurity insights, and product updates.",
};

const RESOURCE_SECTIONS = [
  { id: "documentation", label: "Technical Documentation & Architecture Guides" },
  { id: "research", label: "Research Articles" },
  { id: "insights", label: "Cybersecurity Insights" },
  { id: "updates", label: "Product Updates" },
] as const;

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="RESOURCES LIBRARY"
        title="Technical Perspectives on Trusted Autonomous Defense."
        description="Documentation, architectural explainers, research notes, and product updates covering Nayvorn and the NetrIQ cybersecurity platform."
        primaryCta={{ label: "Explore Architecture", href: "/technology" }}
        secondaryCta={{ label: "Request a Demo", href: "/request-demo" }}
      />

      <section className="bg-[#fff5e1] py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 space-y-14">
          {RESOURCE_SECTIONS.map((group) => {
            const entries = RESOURCES_LIBRARY.filter(
              (item) => item.section === group.id
            );

            return (
              <div key={group.id} id={group.id} className="scroll-mt-24">
                <div className="flex items-center justify-between border-b border-[#8b0d1a]/25 pb-4">
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-normal text-[#000000]">
                    {group.label}
                  </h2>
                  <span className="font-mono text-[11px] uppercase text-[#8b0d1a]">
                    {`${entries.length} ITEM${entries.length > 1 ? "S" : ""}`}
                  </span>
                </div>

                <div className="mt-6 grid border border-[#8b0d1a]/25 md:grid-cols-2">
                  {entries.map((brief) => (
                    <article
                      key={brief.id}
                      className="group relative flex flex-col justify-between border-b border-[#8b0d1a]/20 bg-[#fff5e1] p-7 transition-colors hover:bg-[#8b0d1a] md:odd:border-r"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[3px] bg-[#000000] opacity-0 transition-opacity group-hover:opacity-100"
                      />

                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#8b0d1a] group-hover:text-[#f2dfc4]">
                            <FileText className="h-3.5 w-3.5" />
                            <span>{brief.code}</span>
                          </span>
                          <span className="border border-[#8b0d1a]/25 bg-[#f6e8ce] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#5c2a30] group-hover:border-[#fff5e1]/30 group-hover:bg-[#6b0913] group-hover:text-[#fff5e1]">
                            {brief.statusNote || brief.category}
                          </span>
                        </div>

                        <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-normal text-[#000000] group-hover:text-[#fff5e1]">
                          {brief.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#4a1b20] group-hover:text-[#f2dfc4]">
                          {brief.summary}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-[#8b0d1a]/15 pt-4 group-hover:border-[#fff5e1]/20">
                        <Link
                          href={brief.href}
                          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#8b0d1a] group-hover:text-[#fff5e1]"
                        >
                          <span>{brief.cta}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
