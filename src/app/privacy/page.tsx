import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Nayvorn Privacy Policy for website visitors and inquiries.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL // PRIVACY"
        title="Privacy Policy"
        description="How Nayvorn handles information submitted through our website and direct inquiry channels."
      />
      <section className="bg-[#8b0d1a] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl bg-[#fff5e1] p-8 sm:p-12 space-y-8 text-sm leading-relaxed text-[#4a1b20]">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#000000]">
              1. Information You Provide
            </h2>
            <p className="mt-2.5">
              When you submit an inquiry via our contact form, we collect the
              contact details and contextual information you choose to share
              (such as your name, work email, organization, and inquiry message)
              solely to respond to your request.
            </p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#000000]">
              2. Purpose &amp; Use of Information
            </h2>
            <p className="mt-2.5">
              Submitted inquiry information is used strictly to communicate with
              you regarding Nayvorn and the NetrIQ platform, provide requested
              technical briefings, and maintain operational communication records.
            </p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#000000]">
              3. Data Protection &amp; Inquiries
            </h2>
            <p className="mt-2.5">
              We apply reasonable administrative and technical safeguards to
              protect inquiry data. To request updates or deletion of contact
              details you have submitted, please reach out through our Contact
              page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
