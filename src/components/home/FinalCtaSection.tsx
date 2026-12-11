"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-[#000000]/20 bg-[#8b0d1a] py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-trace-grid-crimson opacity-55"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      >
        <path
          d="M0,210 C320,110 580,270 920,150 C1150,70 1310,160 1440,120"
          fill="none"
          stroke="#fff5e1"
          strokeWidth="1.4"
          strokeOpacity="0.45"
        />
        <path
          d="M0,240 C360,150 640,290 980,180 C1200,110 1330,190 1440,155"
          fill="none"
          stroke="#000000"
          strokeWidth="1.2"
          strokeOpacity="0.3"
        />
      </svg>

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#f2dfc4]">
            <span className="h-2 w-2 bg-[#000000]" />
            <span>NAYVORN // NETRIQ</span>
          </div>

          <h2 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-normal tracking-[-0.03em] text-[#fff5e1] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Your Network. Your Intelligence. Your Defense.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#f2dfc4] sm:text-lg">
            Discover how NetrIQ can help your organization move towards more
            intelligent and resilient cybersecurity.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/platform"
              className="group inline-flex w-full items-center justify-center gap-3 bg-[#fff5e1] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#8b0d1a] transition-all hover:bg-[#000000] hover:text-[#fff5e1] sm:w-auto"
            >
              <span>Explore NetrIQ</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center border border-[#fff5e1]/60 bg-[#6b0913] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#fff5e1] transition-colors hover:bg-[#000000] hover:border-[#000000] sm:w-auto"
            >
              Contact Nayvorn
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
