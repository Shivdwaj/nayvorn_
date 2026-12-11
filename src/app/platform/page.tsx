import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { ArchitectureSection } from "@/components/home/ArchitectureSection";
import { DifferentiatorsSection } from "@/components/home/DifferentiatorsSection";
import { DashboardPreviewSection } from "@/components/home/DashboardPreviewSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "NetrIQ Platform",
  description:
    "Complete NetrIQ cybersecurity platform overview: nine core modules, interactive architecture, key differentiators, and product console concept.",
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="NETRIQ PLATFORM"
        title="Intelligence Behind Every Defense."
        description="NetrIQ transforms raw network activity into actionable security intelligence while validating sensor integrity, monitoring environment health, and governing staged autonomous threat containment."
        primaryCta={{ label: "Request a Demo", href: "/request-demo" }}
        secondaryCta={{ label: "Explore Technology", href: "/technology" }}
      />
      <CapabilitiesSection mode="expanded" />
      <ArchitectureSection />
      <DifferentiatorsSection />
      <DashboardPreviewSection />
      <FinalCtaSection />
    </>
  );
}
