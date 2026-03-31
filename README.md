# PROBOPACKS STARTER

A pre-configured Next.js 16 + Tailwind CSS v4 + Framer Motion landing page starter. Glassmorphism dark-mode design system with CSS variables — change the colors in one file and the whole site transforms.

---

## 🚀 Quick Start

```bash
# Clone and install
git clone <your-repo-url> my-new-project
cd my-new-project
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

---

## 🎨 Brand Setup (5 Minutes)

Edit these 4 files to set your brand:

| File | What to change |
|------|----------------|
| `src/app/globals.css` | `--color-brand`, `--color-brand-2`, `--color-bg-base` (just hex values) |
| `src/app/layout.tsx` | `SITE_NAME`, `SITE_TITLE`, `SITE_DESC`, `SITE_URL` |
| `src/components/layout/Navbar.tsx` | `BRAND_NAME`, `NAV_LINKS` |
| `src/components/layout/Footer.tsx` | `BRAND_NAME`, `BRAND_TAGLINE`, `FOOTER_LINKS` |

Run `npm run build` — should pass clean.

---

## 🧱 Adding Sections

Each section lives in `src/components/sections/`.

**Built-in section templates:**
- `HeroSection.tsx` — Split-screen hero with CTAs. Copy and edit the CONFIG block.
- `BentoSection.tsx` — 5-card feature grid. Edit the CARDS array.
- `SectionPlaceholder.tsx` — Empty section with instructions.

**To add a new section:**
1. Run `npm run dev`
2. Edit `HeroSection.tsx` (copy the pattern) or `SectionPlaceholder.tsx`
3. Import it in `src/app/page.tsx`
4. `npm run build` → push → PR

---

## 🎨 Design System

The entire design system lives in `src/app/globals.css`.

**Brand colors** (change these to update the whole site):
```css
@theme {
  --color-brand:      #7C3AED;  /* primary accent */
  --color-brand-2:    #06B6D4;  /* secondary accent */
  --color-bg-base:    #0A0A0F;  /* background */
}
```

**Utility classes:**
- `.glass` — Glassmorphism panel
- `.glow-brand` — Brand-colored glow
- `.gradient-text` — Gradient on text
- `.bg-mesh` — Radial gradient background
- `.animate-float` — Floating animation
- `.animate-pulse-glow` — Pulsing glow
- `.animate-marquee` — Infinite horizontal scroll

---

## 🤖 Using Kimi K2.5 for New Sections

Read `PROJSTARTER.md` for the full prompt template.

Quick version:
1. Read `PROJSTARTER.md`
2. Fill in your project context
3. Give Kimi K2.5 the section spec
4. It writes the file → you build → fix any TypeScript errors → commit → PR

---

## 📁 File Structure

```
src/
├── app/
│   ├── layout.tsx      ← SEO metadata, font, Navbar + Footer
│   ├── page.tsx         ← Section composition
│   └── globals.css      ← Design tokens + animations
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx  ← Edit these 3 files with your brand
│   │   └── Footer.tsx
│   └── sections/
│       ├── HeroSection.tsx       ← Copy and customize
│       ├── BentoSection.tsx       ← Copy and customize
│       └── SectionPlaceholder.tsx ← Empty template
└── lib/
    └── utils.ts         ← cn() utility
```

---

## ⚠️ Notes

- **Framer Motion + TypeScript:** Variants must be annotated with `Variants` type and ease arrays cast as tuples. See `HeroSection.tsx` for the working pattern.
- **lucide-react:** Not all icons exist in every version. Check before using.
- **CSS `@import` for fonts:** Must come before `@import "tailwindcss"` in globals.css.

---

Built with Next.js 16 · Tailwind CSS v4 · Framer Motion · TypeScript
