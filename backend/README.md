# Godigitify™ Enterprise Backend API

Modern, high-performance, modular **NestJS** backend powering the Godigitify platform, website builder engine, CRM inquiry pipeline, bookings, client workspaces, and recruitment system.

---

## 1. Architecture & Tech Stack

- **Framework**: [NestJS](https://nestjs.com/) (TypeScript)
- **Database ORM**: [Prisma ORM](https://www.prisma.io/)
- **Default Database**: SQLite (`file:./dev.db`) for instant zero-dependency local development, switchable to PostgreSQL by updating `provider` in `schema.prisma` and `DATABASE_URL`
- **API Documentation**: OpenAPI / Swagger UI at `/api/docs`
- **Authentication**: JWT Strategy, Refresh Tokens, Magic Link passwordless authentication, bcrypt password hashing
- **Security**:
  - `helmet` security headers
  - CORS with configurable origins
  - Rate limiting via `@nestjs/throttler`
  - Global Input Validation via `class-validator` and `class-transformer` (Strict Whitelist mode)
- **Architecture**: Modular Domain-Driven Design (Auth, Users, Contact, Newsletter, Projects, Bookings, Careers, Catalog, Health)

---

## 2. Directory Layout

```
backend/
├── prisma/
│   ├── dev.db                 # SQLite database file
│   ├── schema.prisma          # Database schema models & enums
│   └── seed.ts                # Database seeder (Admin, Client, Jobs, Catalog)
├── src/
│   ├── common/                # Shared Cross-Cutting Concerns
│   │   ├── decorators/        # @CurrentUser, @Roles, @Public
│   │   ├── filters/           # AllExceptionsFilter
│   │   ├── guards/            # JwtAuthGuard, RolesGuard
│   │   └── interceptors/      # TransformInterceptor, LoggingInterceptor
│   ├── config/                # Environment configuration & interface
│   ├── prisma/                # PrismaClient lifecycle service & module
│   ├── modules/
│   │   ├── auth/              # JWT, Magic Links, Register, Login, Refresh
│   │   ├── users/             # User listing, profile update, role control
│   │   ├── contact/           # Contact form submissions, whitepapers, CRM
│   │   ├── newsletter/        # Newsletter subscriptions & lead capture
│   │   ├── projects/          # Onboarding /get-started workspace builder
│   │   ├── bookings/          # Appointment consultation scheduling
│   │   ├── careers/           # Job openings & direct job applications
│   │   ├── catalog/           # Products, design tokens, solution catalog
│   │   └── health/            # Health check & business metrics
│   ├── app.module.ts          # Root NestJS module
│   └── main.ts                # Application bootstrap & Swagger setup
├── test/
│   ├── app.e2e-spec.ts        # Comprehensive end-to-end test suite
│   └── jest-e2e.json
├── .env                       # Local environment variables
├── .env.example               # Environment variables template
├── nest-cli.json
├── package.json
└── tsconfig.json
```

---

## 3. Quick Start

### 3.1. Install Dependencies
```bash
cd backend
npm install
```

### 3.2. Synchronize Database & Seed Initial Data
```bash
npm run prisma:push
npm run prisma:seed
```

### 3.3. Run Development Server
```bash
npm run start:dev
```
The server will start at:
- **API Base URL**: [http://localhost:4000/api/v1](http://localhost:4000/api/v1)
- **Interactive Swagger Docs**: [http://localhost:4000/api/docs](http://localhost:4000/api/docs)

### 3.4. Run from Project Root
From the top-level repository root directory:
```bash
npm run dev:backend       # Starts NestJS in watch mode
npm run build:backend     # Compiles TypeScript to dist/
npm run test:backend      # Runs e2e test suite
npm run prisma:studio     # Opens Prisma Studio UI
```

---

## 4. Default Seeded Credentials

When you run `npm run prisma:seed`, the following accounts are provisioned:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@godigitify.com` | `G0d!g!t!fy#Pr0d_9842$KxM@2026` |
| **Client** | `client@godigitify.com` | `G0d!g!t!fy#Client_5129$NxP@2026` |

---

## 5. API Endpoints Reference

### 5.1. Authentication (`/api/v1/auth`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register client account |
| `POST` | `/auth/login` | Public | Login with email/password -> returns JWT tokens |
| `POST` | `/auth/magic-link` | Public | Request passwordless login link |
| `POST` | `/auth/magic-link/verify` | Public | Verify magic link token |
| `POST` | `/auth/refresh` | Public | Refresh expired access token |
| `GET` | `/auth/me` | Bearer | Get current user profile and activity counts |

### 5.2. Contact & Inquiries (`/api/v1/contact`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/contact` | Public | Submit contact inquiry or whitepaper request |
| `GET` | `/contact` | Admin | List all inquiries with pagination, status & search |
| `GET` | `/contact/:id` | Admin | Get single inquiry by ID |
| `PATCH`| `/contact/:id/status` | Admin | Update inquiry status & internal CRM notes |
| `DELETE`| `/contact/:id` | Admin | Delete inquiry |

### 5.3. Newsletter & Lead Capture (`/api/v1/newsletter`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/newsletter/subscribe` | Public | Subscribe email to newsletter |
| `POST` | `/newsletter/unsubscribe` | Public | Unsubscribe email from newsletter |
| `GET` | `/newsletter/subscribers` | Admin | List all subscribers |

### 5.4. Projects & Workspaces (`/api/v1/projects`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/projects` | Public/Bearer | Create project from `/get-started` flow |
| `GET` | `/projects/check-subdomain` | Public | Check if `*.godigitify.app` subdomain is available |
| `GET` | `/projects` | Bearer | List user's projects (or all for Admin) |
| `GET` | `/projects/:id` | Bearer | Get project details |
| `PATCH`| `/projects/:id` | Bearer | Update project configuration or domain |
| `DELETE`| `/projects/:id` | Bearer | Delete project |

### 5.5. Bookings & Consultations (`/api/v1/bookings`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/bookings` | Public | Book consultation or architecture advisory |
| `GET` | `/bookings/slots?date=YYYY-MM-DD` | Public | Get available time slots for date |
| `GET` | `/bookings` | Bearer | List bookings |
| `PATCH`| `/bookings/:id/status` | Admin | Update booking status (`CONFIRMED`, `CANCELLED`, etc.) |

### 5.6. Careers & Opportunities (`/api/v1/careers`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/careers/jobs` | Public | List open job positions with category filter |
| `GET` | `/careers/jobs/:id` | Public | Get job details |
| `POST` | `/careers/jobs` | Admin | Publish new job opening |
| `POST` | `/careers/apply` | Public | Submit candidate application form |
| `GET` | `/careers/applications` | Admin | List received applications |

### 5.7. Catalog (`/api/v1/catalog`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/catalog` | Public | List products, design tokens, and solutions |
| `GET` | `/catalog/:slug` | Public | Get single service detail |

### 5.8. Health & Metrics (`/api/v1/health`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | Database status, memory usage, uptime |
| `GET` | `/health/metrics` | Admin | Summary dashboard counts (users, inquiries, projects, etc.) |

---

## 6. Testing

Run the full end-to-end integration test suite:
```bash
npm run test:e2e
```

