# PROJSTARTER.md — Kimi K2.5 Boilerplate for New Projects

_Copy this into every new project as `PROJECT.md` and fill in the context._

---

## ⚠️ IMPORTANT: Read First

When using this template for a new project:

1. **Read this file** → `~/probopacks-starter/PROJSTARTER.md`
2. **Copy the folder** → rename it to your new project
3. **Edit these files** with your brand:
   - `src/app/layout.tsx` — site name, meta, URL
   - `src/components/layout/Navbar.tsx` — brand name, nav links
   - `src/components/layout/Footer.tsx` — brand name, tagline, links, social
   - `src/app/globals.css` — brand colors (just the hex values in `@theme`)
   - `src/components/sections/HeroSection.tsx` — headline, CTA, badges
4. **Spawn Kimi K2.5** for each new section with this boilerplate

---

## Kimi K2.5 Section Prompt Template

```
Act as an elite Principal Frontend Architect and UI/UX Designer specializing
in high-converting web applications. Generate production-ready, visually stunning code.

## Project Context
- Company: [NAME] — [one sentence description]
- Industry: [industry]
- Target audience: [who you're talking to]
- Website: [url]
- Vibe: [industrial/modern/playful/premium/etc.]

## Visual Direction
- Aesthetic: [e.g. dark glassmorphism, clean white minimal, warm earthy, etc.]
- Primary color (brand): [hex — e.g. #7C3AED]
- Secondary color: [hex — e.g. #06B6D4]
- Inspiration: [link or reference]
- Typography feel: [bold/elegant/minimal/etc.]

## Tech Stack
- Framework: React 18 + Next.js 16 (App Router), TypeScript
- Styling: Tailwind CSS v4 (CSS-based @theme in globals.css — NO tailwind.config.ts)
  - CSS variables available:
    --color-brand, --color-brand-light, --color-brand-dark, --color-brand-glow
    --color-brand-2, --color-brand-2-glow
    --color-bg-base, --color-bg-elevated, --color-bg-card, --color-bg-card-hover
    --color-border-subtle, --color-border, --color-border-bright
    --color-glass-bg, --color-glass-border
    --color-text-primary, --color-text-secondary, --color-text-muted
  - Utility classes: glass, glass-hover, glow-brand, glow-brand-strong, gradient-text, bg-mesh, text-glow
  - Animations: animate-float, animate-pulse-glow, animate-shimmer, animate-marquee, animate-marquee-fast, animate-spin-slow
- Animations: Framer Motion v12 (whileInView, stagger, spring easing)
- Utilities: src/lib/utils.ts has cn() function for class merging
- Fonts: Inter via next/font — variable: --font-inter

## Section to Build: [SECTION NAME]

[Detailed section requirements — layout, content, animations, design]

## Code Requirements
- Create file: src/components/sections/[SectionName].tsx
- Use "use client" directive
- Export as default function [SectionName]()
- TypeScript strict typing
- Use cn() from lib/utils.ts
- Semantic HTML
- No TODOs or placeholders — fully implemented
- Use CSS variables NOT hardcoded colors

## ⚠️ Framer Motion TypeScript Fix
Every variant MUST be annotated with the Variants type:
1. Import: import { motion, type Variants } from "framer-motion"
2. Annotate: const variants: Variants = { ... }
3. Cast ease arrays: ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
4. Cast spring: type: "spring" as const
OR use inline transitions instead of variants to avoid typing issues entirely.

Output: Write the complete file directly to disk at ~/your-project/src/components/sections/[SectionName].tsx
```

---

## Changing Brand Colors — How It Works

The entire design system lives in ONE file: `globals.css`

```css
@theme {
  --color-brand:        #7C3AED;  /* ← CHANGE THIS */
  --color-brand-light:  #A78BFA;
  --color-brand-dark:    #5B21B6;
  --color-brand-glow:    rgba(124, 58, 237, 0.35);
  --color-brand-2:       #06B6D4;  /* ← CHANGE THIS (secondary color) */
  --color-bg-base:       #0A0A0F; /* ← CHANGE THIS (background) */
  /* ... all other tokens ... */
}
```

Every component uses `var(--color-brand)`, `text-text-primary`, `glass`, etc.
Change the variables → the whole site transforms.

---

## Recommended Section Order

1. **Hero** — hook + CTA (use HeroSection.tsx as base)
2. **Social Proof** — logos, testimonials, trust signals
3. **Features / Bento** — what you offer (use BentoSection.tsx as base)
4. **How It Works** — process, steps
5. **Pricing** — plans + tiers
6. **FAQ** — common questions
7. **CTA** — final conversion push
8. **Footer** — links + contact

---

## Design Inspiration Links

- **Grabcad.com** — dark industrial engineering aesthetic
- **Linear.app** — clean, minimal dark UI
- **Vercel.com** — premium SaaS feel
- **Stripe.com** — trustworthy, professional
- **Loads of cool sites at:** https://dribbble.com
