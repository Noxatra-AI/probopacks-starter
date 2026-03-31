"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────
   SECTION CONFIG — Edit this per project
   ───────────────────────────────────────── */
const SECTION_ID = "hero"; // anchor id

const HEADLINE = "Your Headline Here";
const HEADLINE_ACCENT = "That Stands Out"; // part that gets gradient-text
const SUBHEADLINE = "A supporting sentence that explains what you do, who you serve, and why it matters.";
const PRIMARY_CTA = { label: "Call to Action", href: "#contact" };
const SECONDARY_CTA = { label: "Learn More", href: "#about" };
const TRUST_BADGES = ["Feature One", "Feature Two", "Feature Three"];
/* ───────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export default function HeroSection() {
  return (
    <section
      id={SECTION_ID}
      className="relative min-h-screen flex items-center bg-mesh overflow-hidden"
      aria-label={SECTION_ID}
    >
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-brand-2/8 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">

          {/* LEFT: Typography */}
          <div className="flex-1 lg:w-[55%] space-y-8">
            {/* H1 — edit in config above */}
            <motion.h1
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[1.1]"
            >
              <span className="gradient-text">{HEADLINE_ACCENT}</span>
              <br />
              <span className="text-text-primary">{HEADLINE}</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-base sm:text-lg lg:text-xl text-text-secondary max-w-xl leading-relaxed"
            >
              {SUBHEADLINE}
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-4"
            >
              <a
                href={PRIMARY_CTA.href}
                className={cn(
                  "group inline-flex items-center gap-2 px-8 py-4 rounded-full",
                  "font-semibold text-white text-sm sm:text-base",
                  "bg-brand hover:bg-brand-light",
                  "hover:scale-105 active:scale-95",
                  "transition-all duration-200",
                  "glow-brand"
                )}
              >
                {PRIMARY_CTA.label}
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <a
                href={SECONDARY_CTA.href}
                className={cn(
                  "inline-flex items-center gap-2 px-8 py-4 rounded-full",
                  "font-semibold text-text-primary text-sm sm:text-base",
                  "glass glass-hover transition-all duration-200"
                )}
              >
                {SECONDARY_CTA.label}
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap items-center gap-3 text-text-muted text-xs sm:text-sm"
            >
              <span>Trusted by:</span>
              {TRUST_BADGES.map((badge) => (
                <span key={badge} className="px-3 py-1 rounded-full glass text-text-secondary text-xs font-medium">
                  {badge}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Visual — replace with your product image/visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 lg:w-[45%] relative flex items-center justify-center h-[340px] sm:h-[400px]"
          >
            {/* Replace this placeholder with your visual — photo, dashboard, product shot */}
            <div className="glass rounded-3xl w-full h-full flex items-center justify-center animate-float">
              <div className="text-center space-y-4 px-8">
                <div className="w-20 h-20 rounded-2xl bg-brand/20 border border-brand/30 flex items-center justify-center mx-auto text-3xl">
                  ✦
                </div>
                <p className="text-text-muted text-sm">Your product visual goes here</p>
              </div>
            </div>

            {/* Decorative floating shapes */}
            <motion.div
              animate={{ y: [-5, 5, -5], rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-8 right-8 w-10 h-10 border border-brand/30 rounded-lg rotate-12"
            />
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-8 left-8 w-8 h-8 rounded-full bg-brand-2/20 border border-brand-2/30"
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-base to-transparent pointer-events-none" />
    </section>
  );
}

/* ─────────────────────────────────────────
   HOW TO USE THIS COMPONENT:

   1. Copy this file to src/components/sections/
   2. Edit the CONFIG block at the top with your content
   3. Replace the placeholder visual on the right side
   4. All colors use CSS variables — just update globals.css

   CSS VARIABLES TO USE IN COMPONENTS:
   - --color-brand (primary accent — buttons, glows, highlights)
   - --color-brand-light (hover states)
   - --color-brand-dark (pressed states)
   - --color-brand-2 (secondary accent — links, tags)
   - --color-bg-base (page background)
   - --color-text-primary (headings)
   - --color-text-secondary (body text)
   - --color-text-muted (captions, labels)

   UTILITY CLASSES AVAILABLE:
   - .glass          → glassmorphism panel
   - .glass-hover    → hover state for glass panels
   - .glow-brand     → brand-colored glow shadow
   - .glow-brand-strong → stronger glow
   - .gradient-text  → brand gradient on text
   - .bg-mesh        → radial gradient mesh background
   - .text-glow      → text glow effect
   - .animate-float  → gentle floating animation
   - .animate-pulse-glow → pulsing glow animation
   - .animate-shimmer → shimmer sweep effect
   - .animate-marquee → infinite horizontal scroll

   TO CHANGE BRAND COLORS:
   Edit the @theme block in globals.css — change the hex values.
   The entire site updates automatically.
   ───────────────────────────────────────── */
