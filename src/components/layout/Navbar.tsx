"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────
   BRAND — Change these per project
   ───────────────────────────────────────── */
const BRAND_NAME = "YOUR BRAND";
const BRAND_HREF = "/";
const NAV_LINKS = [
  { label: "Services",  href: "#services" },
  { label: "About",    href: "#about"    },
  { label: "Pricing",  href: "#pricing"  },
  { label: "Contact",  href: "#contact"   },
];
/* ───────────────────────────────────────── */

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/[0.05]"
      role="banner"
    >
      <nav
        className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <a
          href={BRAND_HREF}
          className="text-xl font-bold tracking-tight text-text-primary hover:text-brand transition-colors"
        >
          {BRAND_NAME}
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-text-secondary hover:text-white transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-brand hover:bg-brand-light hover:scale-105 transition-all glow-brand"
        >
          Get Started
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-text-secondary hover:text-white"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass border-t border-white/[0.05] px-6 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-text-secondary hover:text-white transition-colors py-1"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="block text-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-brand mt-2"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
}
