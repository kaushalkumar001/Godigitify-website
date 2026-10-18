# Godigitify™ — Project Memory & Knowledge Base (MEMORY.md)

## 1. Project Context & Purpose
**Godigitify** is a high-end luxury digital presence and web builder platform. The codebase consists of a Next.js 16 (React 19) frontend application running in `frontend/` and a planned backend in `backend/`.

---

## 2. Key User Directives & Preferences

| Category | Directive | Implementation Details |
| :--- | :--- | :--- |
| **Typography** | **Only use Clarkson font in full website** | Real `.woff2` files stored in `public/fonts/`, loaded in `layout.tsx` via `next/font/local` and declared in `globals.css`. |
| **Brand Color** | **`#47216B`** | Official brand purple accent used in PageLoader, Contact page elements, Footer theme, active category buttons, and headings. |
| **Navbar on `/contact`** | **Black Background** | `Navbar.tsx` dynamically sets `bg-black` when `pathname === '/contact'`. |
| **Page Loader** | **White background, single outer circle in `#47216B`** | Centered `/logo/favicon.png` with a single, small rotating outer circle in `#47216B` on a clean `bg-white` canvas on all pages. |
| **Footer** | **`#47216B` theme on white background with centered logo** | Clean 4-column structured links with `#47216B` text, subtle borders, social icons, and `/logo/GodigitifyColoredLogo.png` at the bottom. |
| **Accordions** | **Letter blur on specific text only** | Letter-by-letter blur animations applied selectively to dynamic text without blurring structural headers or container frames. |

---

## 3. Important Asset Inventory

- **Fonts**:
  - `public/fonts/clarkson-300.woff2`: Clarkson Light
  - `public/fonts/clarkson-400.woff2`: Clarkson Regular
  - `public/fonts/clarkson-500.woff2`: Clarkson Medium/Bold
- **Logos & Vectors**:
  - `public/logo/GodigitifyColoredLogo.png`: Primary colored brand wordmark
  - `public/logo/GodigitifyCropWhite-logo.png`: White monochrome logo variant
  - `public/logo/favicon.png`: Core brand emblem / circular mark
- **Media**:
  - `public/heroVideos/video1.mp4` & `public/heroVideos/video2.mp4`: Alternating hero video streams
  - `public/images/contact_support_man.jpg`: Luxury customer support portrait for `/contact`

---

## 4. Solved Gotchas & Technical Insights

1. **Tailwind CSS v4 `@theme` Configuration**:
   - Tailwind v4 does not use `tailwind.config.js`. Font variables and colors must be defined in `src/app/globals.css` using `@theme { --font-clarkson: ...; }`.
2. **Next.js Local Font Resolution**:
   - When loading local fonts in `src/app/layout.tsx`, use relative paths to the public directory: `../../public/fonts/clarkson-*.woff2`.
3. **Canvas Animation Cleanup**:
   - Canvas components (like `RotatingGlobe`) must cancel animation frames on unmount to prevent CPU spikes in Next.js Fast Refresh cycles.
4. **Hydration Mismatch Mitigation**:
   - Any client-side dynamic values (e.g. `window.innerWidth` or random numbers) must be initialized inside `useEffect` to ensure deterministic SSR markup.

---

## 5. Development & Build Commands

```bash
# Start frontend development server (from frontend/)
npm run dev

# Run TypeScript compilation check
npx tsc --noEmit

# Production Build
npm run build
```
