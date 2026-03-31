"use client";

/* ─────────────────────────────────────────
   HOW TO USE THIS FILE:

   1. Copy this file and rename it to your section name
   2. Edit the SECTION CONFIG block at the top
   3. Build your section content

   COPY FROM HeroSection.tsx OR BentoSection.tsx
   for animation patterns and styling examples.
   ───────────────────────────────────────── */

/* ─────────────────────────────────────────
   SECTION CONFIG — Edit this per project
   ───────────────────────────────────────── */
const SECTION_ID  = "your-section";
const SECTION_TAG = "Your Tag";        // e.g. "Innovación", "Why Us"
const HEADLINE    = "Your Headline Here";
const SUBHEADLINE = "Supporting text that explains this section.";
/* ───────────────────────────────────────── */

export default function SectionTemplate() {
  return (
    <section
      id={SECTION_ID}
      className="relative w-full py-24 bg-[var(--color-bg-base)]"
      aria-label={SECTION_ID}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section label */}
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-brand mb-4">
          {SECTION_TAG}
        </span>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary mb-6">
          {HEADLINE}
        </h2>

        {/* Subheadline */}
        <p className="text-text-secondary text-base sm:text-lg max-w-2xl mb-12">
          {SUBHEADLINE}
        </p>

        {/* ── YOUR CONTENT HERE ── */}
        <div className="glass rounded-2xl p-12 text-center">
          <p className="text-text-muted">
            Build your section content here.
          </p>
        </div>

      </div>
    </section>
  );
}
