import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND, FOOTER_LINKS } from "@/data/site-content";
import { NayvornLogo } from "@/components/ui/NayvornLogo";

export function Footer() {
  return (
    <footer className="relative border-t-2 border-[#8b0d1a] bg-[#fff5e1]">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Nayvorn Home" className="inline-block">
              <NayvornLogo size="lg" />
            </Link>
            <p className="mt-5 font-[family-name:var(--font-display)] text-lg font-medium text-[#8b0d1a]">
              {BRAND.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5c2a30]">
              {BRAND.mission}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/request-demo"
                className="inline-flex items-center gap-2 bg-[#8b0d1a] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fff5e1] transition-colors hover:bg-[#000000]"
              >
                <span>Request a Demo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center border border-[#8b0d1a] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8b0d1a] transition-colors hover:bg-[#8b0d1a] hover:text-[#fff5e1]"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* 4 Structured Footer Columns (Part 11) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000]">
                Platform
              </h3>
              <ul className="mt-5 space-y-3">
                {FOOTER_LINKS.platform.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#5c2a30] transition-colors hover:text-[#8b0d1a]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000]">
                Company
              </h3>
              <ul className="mt-5 space-y-3">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#5c2a30] transition-colors hover:text-[#8b0d1a]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000]">
                Resources
              </h3>
              <ul className="mt-5 space-y-3">
                {FOOTER_LINKS.resources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#5c2a30] transition-colors hover:text-[#8b0d1a]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000]">
                Legal
              </h3>
              <ul className="mt-5 space-y-3">
                {FOOTER_LINKS.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#5c2a30] transition-colors hover:text-[#8b0d1a]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#8b0d1a]/20 pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#5c2a30]">{BRAND.copyright}</p>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8b0d1a]">
            {BRAND.brandMessage}
          </span>
        </div>
      </div>
    </footer>
  );
}
