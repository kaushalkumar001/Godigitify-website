# Godigitify™ — Design System & Visual Guidelines (DESIGN.md)

## 1. Visual Identity & Brand Philosophy
The **Godigitify™** aesthetic merges minimalist Swiss precision with deep, cinematic high-tech luxury. It balances dramatic negative space, dark glassmorphism, crisp white micro-copy, and rich royal purple (`#47216B`) accents.

---

## 2. Color Palette Specification

### 2.1. Primary Brand Accent
- **Godigitify Purple**: `#47216B`
  - RGB: `rgb(71, 33, 107)`
  - HSL: `hsl(271, 53%, 27%)`
  - Usage: Primary CTAs, brand emblems, interactive highlights, active tabs, loader rings, and footer accents.

### 2.2. Neutrals & Surface Tones

| Swatch | Hex Code | Purpose |
| :--- | :--- | :--- |
| **Pitch Black** | `#000000` | Global background canvas, Navbar dark state |
| **Deep Onyx** | `#0A0A0A` | Card backgrounds, drawer modals |
| **Dark Charcoal** | `#141414` | Secondary card fills, dropdown menus |
| **Border Neutral** | `rgba(255, 255, 255, 0.10)` | Card outlines, section dividing lines |
| **Muted Text** | `#9CA3AF` / `text-neutral-400` | Subheadings, descriptions, secondary copy |
| **Pure White** | `#FFFFFF` | Primary headings, button inverted text, Footer background |

---

## 3. Typography: The Clarkson Type System

All text rendered across the Godigitify ecosystem is powered by the **Clarkson** font.

### 3.1. Font Weights & Files
- `clarkson-300.woff2`: Light (Editorial quotes, delicate subtext)
- `clarkson-400.woff2`: Regular (Body copy, descriptions, standard links)
- `clarkson-500.woff2`: Medium / Semi-Bold / Bold (Headings, buttons, labels, key metrics)

### 3.2. Type Scale & Hierarchy

| Role | Class Scale | Line Height | Tracking | Weight |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `text-4xl` to `text-6xl` (`lg:text-7xl`) | `leading-[1.08]` | `-0.03em` | Regular / Medium |
| **Section Heading (H2)** | `text-3xl` to `text-5xl` | `leading-tight` | `-0.03em` | Medium |
| **Card Title (H3)** | `text-xl` to `text-2xl` | `leading-snug` | `-0.02em` | Medium |
| **Body Large** | `text-lg` to `text-xl` | `leading-relaxed` | `-0.015em` | Regular |
| **Body Standard** | `text-sm` to `text-base` | `leading-normal` | `-0.018em` | Regular |
| **Micro Labels / Badges** | `text-[10px]` to `text-xs` | `leading-none` | `+0.1em` (widest) | Medium / Bold |

---

## 4. Component Patterns

### 4.1. Buttons
- **Primary Inverted Button**:
  - Class: `bg-white text-black hover:bg-neutral-100 uppercase tracking-widest text-xs sm:text-sm px-8 py-4 rounded-sm transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl`
- **Branded Accent Button**:
  - Class: `bg-[#47216B] text-white hover:bg-[#5a2a88] px-7 py-3.5 rounded-sm transition-all duration-300 hover:scale-[1.03]`
- **Glass / Outline Button**:
  - Class: `border border-white/20 text-white hover:bg-white/10 px-6 py-3 rounded-sm backdrop-blur-md transition-all`

### 4.2. Cards & Containers
- **Glassmorphic Card**:
  - Fills: `bg-white/[0.03]` to `bg-neutral-900/60`
  - Borders: `border border-white/10 hover:border-white/25`
  - Backdrop Blur: `backdrop-blur-xl`
  - Border Radius: `rounded-2xl` or `rounded-3xl`
  - Light Accent: Subtle linear gradient overlay `linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)`

### 4.3. Interactive Accordions (Products / Solutions)
- Letter-by-letter blur reveal on expansion (`letter-spacing` transition with `opacity` & `filter: blur()`).
- High-contrast active title highlighting with `#47216B` accenting.

---

## 5. Motion & Physics (Framer Motion)
- **Easing Standard**: `[0.16, 1, 0.3, 1]` (Custom snappy Apple-style cubic bezier).
- **Fade In Up**: `initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}`.
- **Marquee Ticker**: Smooth infinite linear scroll with pause-on-hover capability.
- **Orbital Page Loader**: 360° infinite rotation of single `#47216B` perimeter ring around stationary favicon center.
