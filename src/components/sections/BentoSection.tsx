"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────
   SECTION CONFIG
   ───────────────────────────────────────── */
const SECTION_ID   = "features";
const LABEL        = "What We Offer";
const HEADLINE     = "Everything you need, nothing you don't";
const SUBHEADLINE  = "A brief supporting sentence about these features.";

/* Bento cards — each card has: icon, title, description, accent ("brand" | "brand-2") */
const CARDS = [
  {
    icon: "⚡",
    title: "Feature One",
    description: "A clear, concise description of what this feature does and why it matters to your customer.",
    accent: "brand",
    span: "md:col-span-2", // wide card
  },
  {
    icon: "🔒",
    title: "Feature Two",
    description: "Another great thing your product or service delivers.",
    accent: "brand-2",
    span: "md:row-span-2", // tall card
  },
  {
    icon: "🎯",
    title: "Feature Three",
    description: "Short punchy description.",
    accent: "brand",
    span: "",
  },
  {
    icon: "✨",
    title: "Feature Four",
    description: "Another great thing your product delivers.",
    accent: "brand-2",
    span: "",
  },
  {
    icon: "🚀",
    title: "Feature Five",
    description: "The final compelling reason to choose you. Make it count.",
    accent: "brand",
    span: "md:col-span-2", // wide card
  },
];
/* ───────────────────────────────────────── */

const ACCENT_COLORS = {
  brand:   "border-t-brand border-l-brand",
  "brand-2": "border-t-brand-2 border-l-brand-2",
};

const itemVariants: Variants = {
  hidden:  { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export default function BentoSection() {
  return (
    <section
      id={SECTION_ID}
      className="relative w-full py-24 bg-[var(--color-bg-base)]"
      aria-label={SECTION_ID}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-brand mb-4">
            {LABEL}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary mb-4">
            {HEADLINE}
          </h2>
          <p className="text-text-secondary text-base sm:text-lg max-w-2xl mx-auto">
            {SUBHEADLINE}
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {CARDS.map((card) => (
            <motion.article
              key={card.title}
              variants={itemVariants}
              className={cn(
                "glass rounded-2xl p-6",
                "border-t-2 border-l-2",
                "transition-all duration-300",
                "hover:bg-[var(--color-bg-card-hover)]",
                ACCENT_COLORS[card.accent as keyof typeof ACCENT_COLORS],
                card.span
              )}
              aria-label={card.title}
            >
              <div className="text-3xl mb-4">{card.icon}</div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">{card.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{card.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
