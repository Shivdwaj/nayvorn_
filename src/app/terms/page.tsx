import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing the use of the Nayvorn website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL // TERMS"
        title="Terms & Conditions"
        description="Terms governing access to Nayvorn informational materials, architectural previews, and website resources."
      />
      <section className="bg-[#8b0d1a] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl bg-[#fff5e1] p-8 sm:p-12 space-y-8 text-sm leading-relaxed text-[#4a1b20]">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#000000]">
              1. Informational Purpose
            </h2>
            <p className="mt-2.5">
              Materials, architectural diagrams, incident simulations, and
              dashboard previews presented on this website are provided for
              informational and illustrative purposes regarding Nayvorn and
              NetrIQ.
            </p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#000000]">
              2. Intellectual Property
            </h2>
            <p className="mt-2.5">
              The Nayvorn name, NetrIQ product name, visual marks, text, and
              interface designs on this site remain the property of Nayvorn. All
              rights reserved.
            </p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#000000]">
              3. Acceptable Use
            </h2>
            <p className="mt-2.5">
              You agree not to disrupt, probe, or attempt unauthorized access to
              the website or its supporting services.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
