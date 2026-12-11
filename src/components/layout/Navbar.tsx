"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/site-content";
import { NayvornLogo } from "@/components/ui/NayvornLogo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#8b0d1a]/25 bg-[#fff5e1]/95 backdrop-blur-xl shadow-sm"
          : "border-b border-[#8b0d1a]/15 bg-[#fff5e1]/88 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          onClick={() => {
            setOpenDropdown(null);
            setMobileOpen(false);
          }}
          aria-label="Nayvorn Home"
          className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8b0d1a]"
        >
          <NayvornLogo />
        </Link>

        {/* Center Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-0.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-[#8b0d1a] font-semibold"
                      : "text-[#3d1519] hover:text-[#8b0d1a]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-3.5 -bottom-[19px] h-[2px] bg-[#8b0d1a]" />
                  )}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                    isActive || isOpen
                      ? "text-[#8b0d1a] font-semibold"
                      : "text-[#3d1519] hover:text-[#8b0d1a]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#8b0d1a]" : "text-[#7a3f44]"
                    }`}
                  />
                  {isActive && (
                    <span className="absolute inset-x-3.5 -bottom-[19px] h-[2px] bg-[#8b0d1a]" />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16, ease: "easeOut" }}
                      className="absolute left-0 top-full pt-[19px] w-[380px]"
                    >
                      <div className="border border-[#8b0d1a]/30 bg-[#fff5e1] shadow-[0_24px_50px_-16px_rgba(0,0,0,0.22)]">
                        <div className="h-[2px] w-full bg-[#8b0d1a]" />
                        <div className="max-h-[70vh] overflow-y-auto divide-y divide-[#8b0d1a]/15">
                          {item.children?.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="group flex items-start justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-[#8b0d1a]/[0.06]"
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="h-1.5 w-1.5 bg-[#8b0d1a] opacity-0 transition-opacity group-hover:opacity-100" />
                                  <span className="text-sm font-semibold text-[#000000] group-hover:text-[#8b0d1a]">
                                    {sub.label}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-xs leading-relaxed text-[#5c2a30]">
                                  {sub.description}
                                </p>
                              </div>
                              <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8b0d1a]/50 transition-all group-hover:translate-x-0.5 group-hover:text-[#8b0d1a]" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right: Contact Us + Request a Demo */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center border border-[#8b0d1a] bg-[#fff5e1] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8b0d1a] transition-colors hover:bg-[#8b0d1a] hover:text-[#fff5e1]"
          >
            Contact Us
          </Link>

          <Link
            href="/request-demo"
            className="hidden sm:inline-flex items-center gap-2 bg-[#8b0d1a] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#fff5e1] transition-all hover:bg-[#000000]"
          >
            <span>Request a Demo</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex lg:hidden items-center justify-center border border-[#8b0d1a] bg-[#fff5e1] p-2 text-[#8b0d1a] hover:bg-[#8b0d1a] hover:text-[#fff5e1]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-[#8b0d1a]/25 bg-[#fff5e1] overflow-hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto max-w-[1400px] divide-y divide-[#8b0d1a]/15 px-5 py-4"
            >
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const expanded = mobileExpanded === item.label;

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3.5 text-sm font-medium text-[#000000]"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="py-1">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded(expanded ? null : item.label)
                      }
                      className="flex w-full items-center justify-between py-3 text-sm font-medium text-[#000000]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#8b0d1a] transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="mb-3 space-y-1 border-l-2 border-[#8b0d1a] pl-4">
                        {item.children?.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-xs text-[#3d1519] hover:text-[#8b0d1a]"
                          >
                            <div className="font-semibold">{sub.label}</div>
                            <div className="text-[#5c2a30] mt-0.5">{sub.description}</div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="grid grid-cols-2 gap-3 pt-4">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center border border-[#8b0d1a] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#8b0d1a]"
                >
                  Contact Us
                </Link>
                <Link
                  href="/request-demo"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 bg-[#8b0d1a] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#fff5e1]"
                >
                  <span>Demo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
