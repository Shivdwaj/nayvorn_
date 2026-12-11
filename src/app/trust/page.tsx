import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { TrustSection } from "@/components/home/TrustSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "Security & Trust",
  description:
    "How NetrIQ approaches sensor trust, control-plane self-defense, operational safety gates, adversarial resilience testing, and transparent data handling.",
};

export default function TrustPage() {
  return (
    <>
      <PageHero
        eyebrow="SECURITY & TRUST CENTER"
        title="Trustworthy Security Requires Self-Verifying Infrastructure."
        description="We believe enterprise cybersecurity platforms must be transparent about how telemetry is validated, how autonomous actions are bounded, and which capabilities are implemented versus planned."
        primaryCta={{ label: "Explore Technology", href: "/technology" }}
        secondaryCta={{ label: "Contact Security Team", href: "/contact" }}
      />
      <TrustSection />
      <FinalCtaSection />
    </>
  );
}
