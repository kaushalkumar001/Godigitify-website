# Godigitify™ — Engineering & Design Rules (RULES.md)

## 1. Typography Rules

1. **Strict Clarkson Usage**:
   - **MANDATORY**: Only use the **Clarkson** font family across the entire web application.
   - Do NOT introduce arbitrary fonts (e.g., Arial, Times New Roman, Comic Sans, or unconfigured Google Fonts).
   - Headings, body copy, navigation items, buttons, inputs, and badges must inherit `--font-clarkson` / `Clarkson`.
2. **Letter Spacing & Optical Kerning**:
   - Giant display headlines: `tracking-[-0.03em]` to `tracking-[-0.05em]`.
   - Body paragraphs: `tracking-[-0.018em]`.
   - Uppercase metadata & badges: `tracking-widest` or `tracking-[0.15em]`.

---

## 2. Color System & Theming Rules

1. **Primary Brand Accent (`#47216B`)**:
   - The official Godigitify purple accent is `#47216B`.
   - Use `#47216B` for primary interactive states, key highlighted phrases, active category tags, loaders, and branded footer borders/typography.
2. **Dark Mode Baseline**:
   - Dark surfaces should use true `#000000` (Pitch Black) or `#0a0a0a` with subtle neutral borders (`border-white/10` or `border-neutral-800`).
   - Avoid washed-out grays; maintain rich luxury contrast.
3. **Contrast & Opacity Hierarchies**:
   - Primary Text: `#ffffff` or `text-neutral-100`.
   - Secondary Text: `text-neutral-400` or `text-white/70`.
   - Muted/Metadata: `text-neutral-500` or `text-white/50`.
   - Dividers: `border-white/10` (Dark surfaces) or `border-[#47216B]/15` (Light/Footer surfaces).

---

## 3. UI/UX & Visual Aesthetics

1. **No Basic Placeholders**:
   - Never render blank gray boxes or placeholder lorem text.
   - Use high-resolution, contextually accurate visual assets, custom SVG icons, or generated graphic demonstrators.
2. **Micro-Interactions**:
   - All interactive elements (buttons, links, accordion headers, card triggers) must have active/hover states with smooth cubic-bezier transitions (`transition-all duration-300`).
   - Incorporate subtle hover elevation (`hover:scale-[1.02]`, `hover:border-white/30`, or glowing halos).
3. **Page Transitions & Route Loading**:
   - The global `PageLoader` must appear cleanly on route changes without obstructing fast navigation.

---

## 4. Code Standards & Architecture

1. **React 19 & Next.js 16 Best Practices**:
   - Mark interactive components with `"use client";` at the very top.
   - Separate server data fetching from client-side state manipulation.
   - Use Next.js `<Image>` component with explicit `width`/`height` or `fill` and descriptive `alt` tags.
2. **TypeScript Strictness**:
   - Never use `any` when a typed interface or generic can be defined.
   - Maintain clean prop interfaces for all components.
   - Ensure `npx tsc --noEmit` passes with 0 errors before committing changes.
3. **Tailwind CSS v4 Directives**:
   - Configure global design tokens in `globals.css` using `@theme` block.
   - Avoid legacy `tailwind.config.js` syntax conflicts with Tailwind v4 `@import "tailwindcss"`.

---

## 5. Performance & Asset Hygiene

1. **Local Assets**:
   - Store permanent vector logos in `public/logo/`.
   - Store font weights in `public/fonts/`.
   - Store high-efficiency MP4 video loops in `public/heroVideos/`.
2. **Video & Canvas Optimization**:
   - HTML5 video tags must include `muted`, `playsInline`, `autoPlay`, and `loop` attributes to ensure seamless cross-platform playback on iOS and Android.
   - Canvas animations (like `RotatingGlobe`) must cancel `requestAnimationFrame` loops on component unmount to prevent memory leaks.
