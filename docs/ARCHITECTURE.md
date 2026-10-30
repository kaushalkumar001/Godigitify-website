# Godigitify™ — System Architecture (ARCHITECTURE.md)

## 1. System High-Level Topology

```mermaid
graph TD
    Client[Web Browser / Mobile Client] --> Edge[Next.js App Router 16.3.6 Engine]
    Edge --> RootLayout[RootLayout (/app/layout.tsx)]
    
    subgraph "Frontend Layer (React 19 + Tailwind CSS v4)"
        RootLayout --> PageLoader[PageLoader (Global Route Transition Animation)]
        RootLayout --> Navbar[Global Navbar (Dynamic / Route-Aware)]
        RootLayout --> RouterPages[Page Views (/ , /about, /products, /solutions, /contact, /get-started, /login)]
        RootLayout --> Footer[Global Footer (#47216B Themed)]
        
        RouterPages --> Hero[HeroSection + Dual Video Stream]
        RouterPages --> Globe[RotatingGlobe Canvas Engine (Three.js/Canvas/JSON)]
        RouterPages --> Catalog[ProductsCatalog (3D Interactive Cards)]
        RouterPages --> Industries[ProductsIndustries (Letter Blur Accordions)]
        RouterPages --> Tech[TechSection (Categorized Interactive Grid)]
    end

    subgraph "Static & Asset Pipeline"
        Fonts[Local Clarkson Fonts (/public/fonts/)]
        Media[Media Videos & Vectors (/public/heroVideos/, /public/logo/)]
        DataStore[worldDots.json Geographic Point Cloud]
    end

    subgraph "Backend Layer (NestJS 10 + Prisma ORM)"
        APIGateway[API Gateway & Router /api/v1]
        AuthModule[Auth & JWT Session Service]
        ContactModule[Inquiry & CRM Pipeline]
        NewsletterModule[Lead Capture & Subscriptions]
        ProjectsModule[Multi-Tenant Onboarding Engine]
        BookingsModule[Appointments & Scheduling Engine]
        CareersModule[Openings & Candidate Pipeline]
        CatalogModule[Products & Solutions Engine]
        HealthModule[Uptime & Telemetry Service]
        PrismaORM[Prisma ORM SQLite / PostgreSQL]
        
        APIGateway --> AuthModule
        APIGateway --> ContactModule
        APIGateway --> NewsletterModule
        APIGateway --> ProjectsModule
        APIGateway --> BookingsModule
        APIGateway --> CareersModule
        APIGateway --> CatalogModule
        APIGateway --> HealthModule
        
        AuthModule --> PrismaORM
        ContactModule --> PrismaORM
        NewsletterModule --> PrismaORM
        ProjectsModule --> PrismaORM
        BookingsModule --> PrismaORM
        CareersModule --> PrismaORM
        CatalogModule --> PrismaORM
        HealthModule --> PrismaORM
    end

    Edge -.-> APIGateway
```

---

## 2. Technology Stack

| Domain | Technology / Library | Version | Role |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js App Router | `16.3.6` | Hybrid SSR, RSC (React Server Components), Client Components, Routing |
| **Runtime / Library** | React & React-DOM | `19.2.8` | Component lifecycle, modern hooks, Concurrent rendering |
| **Styling** | Tailwind CSS & `@tailwindcss/postcss` | `^4.0.0` | CSS-first configuration via `@theme`, zero-runtime utilities |
| **Animation Engine** | Framer Motion | `^13.4.4` | Complex springs, layout transitions, keyframes, scroll animations |
| **Icons** | Lucide React & React Icons | `^1.48.0` / `^5.7.0` | High-fidelity vectors (Feather, FontAwesome 6, etc.) |
| **Typography** | `next/font/local` + `@font-face` | Local `.woff2` | Clarkson font weights (300, 400, 500) |
| **Language** | TypeScript | `^5.0.0` | Strict static typing across components and data schemas |

---

## 3. Directory Layout & Module Structure

```
godigitify/
├── backend/                  # Future Node.js/Go/Python microservices & APIs
├── docs/                     # Central engineering and design documentation
│   ├── PRO.md
│   ├── ARCHITECTURE.md
│   ├── RULES.md
│   ├── DESIGN.md
│   ├── TASKS.md
│   └── MEMORY.md
└── frontend/                 # Next.js 16 Web Application
    ├── public/
    │   ├── fonts/            # Clarkson .woff2 font files
    │   ├── heroVideos/       # Background video assets (e.g. video1.mp4, video2.mp4)
    │   ├── images/           # Editorial & team photos
    │   └── logo/             # Brand logos (GodigitifyColoredLogo, favicon, etc.)
    └── src/
        └── app/
            ├── _components/  # Shared global UI blocks (Hero, Navbar, Footer, Globe, etc.)
            ├── about/        # /about route components & page
            ├── contact/      # /contact route components & page (#47216B branded)
            ├── get-started/  # /get-started onboarding
            ├── login/        # /login authentication
            ├── products/     # /products catalog, simulation cards, accordions
            ├── solutions/    # /solutions interactive pipeline nodes
            ├── globals.css   # Tailwind v4 theme tokens, font definitions & animations
            ├── layout.tsx    # Root layout with font injection & persistent chrome
            └── page.tsx      # Flagship home route composition
```

---

## 4. Architectural Patterns & Decisions

### 4.1. Universal Font Strategy (`next/font/local`)
- Clarkson font files are locally stored in `frontend/public/fonts/`.
- Loaded through `localFont` inside `src/app/layout.tsx` to automatically inject CSS variables with font preloading and zero layout shifts.
- Redundant `@font-face` rules in `globals.css` provide fallback for arbitrary canvas contexts and external stylesheets.

### 4.2. Route-Aware Chrome Behavior
- The `Navbar` component introspects `usePathname()`:
  - On `/contact`, it enforces a solid black backdrop.
  - On content-rich routes, it uses a blurred glassmorphic header with scroll-reactive opacity.
- The `PageLoader` displays a single `#47216B` rotating orbit ring around `/logo/favicon.png` with white backdrop on every initial mount and route transition.

### 4.3. Interactive 3D & Canvas Simulation
- **RotatingGlobe**: Utilizes `worldDots.json` coordinate vectors rendered onto an HTML5 canvas with real-time rotation matrix physics, interactive drag events, and auto-orbiting satellites.
- **ProductsCatalog Simulation**: Employs real-time DOM/CSS simulation cards featuring 360° light ray sweeps, cursor-following luminescence, and live metrics tickers.

### 4.4. State Management
- Local component states utilize standard React 19 hooks (`useState`, `useEffect`, `useRef`, `useCallback`).
- Animation orchestration uses Framer Motion's `AnimatePresence` and scroll hooks (`useScroll`, `useTransform`).
