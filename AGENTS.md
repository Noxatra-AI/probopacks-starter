# PROBOPACKS STARTER — Agent Instructions

## First Time Setup (New Project)

1. Copy `~/probopacks-starter/` to your new project folder
2. Run `npm install` in the new project directory
3. Edit these files with your brand:
   - `src/app/layout.tsx` — SITE_NAME, SITE_TITLE, SITE_DESC, SITE_URL
   - `src/components/layout/Navbar.tsx` — BRAND_NAME, NAV_LINKS
   - `src/components/layout/Footer.tsx` — BRAND_NAME, FOOTER_LINKS, SOCIAL_LINKS
   - `src/app/globals.css` — @theme block: --color-brand, --color-brand-2, --color-bg-base
   - `src/components/sections/HeroSection.tsx` — HEADLINE, CTA content
4. `npm run dev` to preview locally
5. `npm run build` to verify before pushing

## Model Strategy

| Task | Model |
|------|-------|
| UI / Frontend / Landing pages | Kimi K2.5 (`moonshot/kimi-k2.5`) |
| Backend / Go / APIs | Qwen 3 Coder Plus (`qwen/qwen3-coder-plus`) |
| General conversation | MiniMax M2.7 (default) |

## Kimi K2.5 Prompting

1. Read `PROJSTARTER.md` first
2. Copy the prompt template section
3. Fill in your project context
4. Include the Framer Motion TypeScript fix
5. Give Kimi K2.5 one section at a time
6. After it writes the file → run `npm run build` → fix any TypeScript errors
7. Commit → PR

## Workflow

1. Design system first (globals.css + layout.tsx) — ALREADY DONE in this template
2. One section = one file = one commit = one PR
3. Run `npm run build` after every section — MUST pass
4. Update `page.tsx` to include new section
5. Commit and push after each section

## CSS Variables (use these in ALL components)

```
--color-brand         Primary accent color (buttons, glows)
--color-brand-light   Hover state
--color-brand-dark    Active/pressed state
--color-brand-2       Secondary accent (tags, highlights)
--color-bg-base       Page background
--color-text-primary  Headings
--color-text-secondary Body text
--color-text-muted    Captions, labels
```

## Utility Classes Available

- `.glass` — glassmorphism panel
- `.glass-hover` — glass hover state
- `.glow-brand` — brand-colored glow
- `.gradient-text` — brand gradient on text
- `.bg-mesh` — radial gradient mesh background
- `.text-glow` — glowing text
- `.animate-float` — floating animation
- `.animate-pulse-glow` — pulsing glow
- `.animate-marquee` — infinite scroll

## Framer Motion TypeScript

Every subagent hits this. Fix immediately:
```typescript
import { motion, type Variants } from "framer-motion";
const variants: Variants = { ... };
ease: [0.22, 1, 0.36, 1] as [number, number, number, number];
type: "spring" as const;
```
