import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { CorePillarsSection } from "@/components/home/CorePillarsSection";
import { ProblemSection } from "@/components/home/ProblemSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { ArchitectureSection } from "@/components/home/ArchitectureSection";
import { DifferentiatorsSection } from "@/components/home/DifferentiatorsSection";
import { AutonomousDemoSection } from "@/components/home/AutonomousDemoSection";
import { DashboardPreviewSection } from "@/components/home/DashboardPreviewSection";
import { AudienceSection } from "@/components/home/AudienceSection";
import { TrustSection } from "@/components/home/TrustSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CorePillarsSection />
      <ProblemSection />
      <CapabilitiesSection />
      <ArchitectureSection />
      <DifferentiatorsSection />
      <AutonomousDemoSection />
      <DashboardPreviewSection />
      <AudienceSection />
      <TrustSection />
      <FinalCtaSection />
    </>
  );
}
