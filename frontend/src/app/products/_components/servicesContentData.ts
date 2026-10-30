export interface ValueProp {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItemData {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ComparisonRowData {
  number: string;
  category: string;
  capability: string;
  godigitifyStandard: string;
  impactMetric: string;
}

export interface ServiceContent {
  id: string;
  category: string;
  title: string;
  breadcrumbCategory: string;
  heroHeadline: string;
  heroSubtext1: string;
  heroSubtext2: string;
  solutionsInclude?: string[];
  catalogQuestion: string;
  catalogSubtext: string;
  valuePropositions: ValueProp[];
  servicesTitle: string;
  servicesList: ServiceItemData[];
  whyUsSubtext: string;
  whyUsRows: ComparisonRowData[];
  whyUsCtaHeading: string;
}

export const SERVICES_CONTENT_MAP: Record<string, ServiceContent> = {
  // 1. AI & Intelligent Automation (Default & Highlighted)
  "ai-automation": {
    id: "ai-automation",
    category: "Services",
    title: "AI & Intelligent Automation",
    breadcrumbCategory: "Services",
    heroHeadline: "AI & Intelligent Automation Engineering Services",
    heroSubtext1:
      "Traditional business operations are burdened by repetitive manual workflows, slow document processing, and fragmented customer support queues.",
    heroSubtext2:
      "We engineer custom Large Language Model (LLM) agents, Retrieval-Augmented Generation (RAG) search engines, robotic process automation (RPA), and real-time decision systems tailored to your enterprise data.",
    catalogQuestion: "How Can AI & Intelligent Automation Scale Your Business",
    catalogSubtext:
      "Enterprise AI automation solves core operational bottlenecks: parsing unstructured documents, providing 24/7 autonomous support, predicting customer demand, and automating complex cross-software workflows.",
    valuePropositions: [
      {
        step: "1.",
        title: "Autonomous LLM AI Agents",
        description:
          "Custom conversational agents and task execution bots trained on your internal data to perform customer support, sales qualification, and workflow triggers.",
      },
      {
        step: "2.",
        title: "Intelligent Document Processing (IDP)",
        description:
          "Instant OCR and LLM parsing of invoices, legal contracts, receipts, and medical charts with 99.8% extraction accuracy.",
      },
      {
        step: "3.",
        title: "Predictive Analytics & Machine Learning",
        description:
          "PyTorch & TensorFlow models predicting customer churn, demand surges, supply chain bottlenecks, and equipment maintenance needs.",
      },
      {
        step: "4.",
        title: "Robotic Process Automation (RPA)",
        description:
          "Cross-application automation bots replacing repetitive copy-paste work between legacy ERPs, CRMs, and financial tools.",
      },
      {
        step: "5.",
        title: "Enterprise RAG Knowledge Search",
        description:
          "Secure vector database search allowing employees to query millions of internal PDFs, wikis, and databases in seconds.",
      },
      {
        step: "6.",
        title: "Real-Time Decision & Fraud Engines",
        description:
          "Algorithmic decision engines for instant credit scoring, automated transaction risk evaluation, and dynamic pricing.",
      },
    ],
    servicesTitle: "AI & Intelligent Automation",
    servicesList: [
      {
        id: "ai-agents",
        number: "01",
        title: "Custom LLM & AI Agent Development",
        description:
          "Fine-tuned Llama, OpenAI, and Claude models integrated with your internal APIs for autonomous task execution and customer interaction.",
      },
      {
        id: "ai-rag",
        number: "02",
        title: "Enterprise RAG & Vector Database Search Architecture",
        description:
          "Pinecone & Milvus vector database architecture connecting your company knowledge vault directly to secure AI models.",
      },
      {
        id: "ai-ocr",
        number: "03",
        title: "Intelligent OCR & Unstructured Data Extraction",
        description:
          "Automated pipelines extracting structured JSON from PDFs, scanned contracts, handwritten forms, and receipts.",
      },
      {
        id: "ai-ml",
        number: "04",
        title: "Predictive Machine Learning & Demand Forecasting",
        description:
          "Custom ML models predicting sales trends, inventory reorder points, customer churn, and equipment failures.",
      },
      {
        id: "ai-vision",
        number: "05",
        title: "Computer Vision & Video Analytics",
        description:
          "Real-time video analytics, automated quality control inspection, facial verification, and object detection systems.",
      },
      {
        id: "ai-voice",
        number: "06",
        title: "Voice AI & Conversational Telephony",
        description:
          "AI voice agents for automated phone appointment booking, outbound lead qualification, and customer desk support.",
      },
      {
        id: "ai-security",
        number: "07",
        title: "AI Security, Ethics & Model Governance",
        description:
          "Enterprise prompt injection defense, SOC2 data privacy controls, bias auditing, and model performance monitoring.",
      },
    ],
    whyUsSubtext:
      "A clear breakdown of how our bespoke AI engineering outperforms generic off-the-shelf bots and basic wrapper tools.",
    whyUsRows: [
      {
        number: "01",
        category: "Architecture",
        capability: "Custom RAG & Fine-Tuned LLMs",
        godigitifyStandard:
          "Trained on your actual company data with strict grounding techniques to eliminate hallucinations.",
        impactMetric: "99.8% Precision",
      },
      {
        number: "02",
        category: "Data Privacy",
        capability: "Zero-Data Retention Guarantee",
        godigitifyStandard:
          "Isolated private cloud vector stores ensuring your proprietary data is never used for public AI training.",
        impactMetric: "100% Data Privacy",
      },
      {
        number: "03",
        category: "Integration",
        capability: "Direct ERP & CRM Webhooks",
        godigitifyStandard:
          "AI agents execute real actions inside SAP, Salesforce, HubSpot, and custom databases in real time.",
        impactMetric: "Real-Time Action Sync",
      },
      {
        number: "04",
        category: "Performance",
        capability: "Sub-200ms Token Streaming",
        godigitifyStandard:
          "Edge-accelerated streaming infrastructure delivering instant AI conversational responses to users.",
        impactMetric: "<200ms Token Speed",
      },
      {
        number: "05",
        category: "Security",
        capability: "Anti-Prompt Injection Defense",
        godigitifyStandard:
          "Multi-layer guardrails preventing malicious user inputs from breaching system instructions or data access.",
        impactMetric: "99.9% Guardrail Safety",
      },
      {
        number: "06",
        category: "Maintenance",
        capability: "Dedicated Model Tuning SLA",
        godigitifyStandard:
          "Continuous post-deployment re-training, prompt refinement, latency monitoring, and model drift correction.",
        impactMetric: "99.99% Model Uptime",
      },
    ],
    whyUsCtaHeading: "Ready to deploy custom AI & intelligent automation?",
  },

  // 2. Custom Software Engineering
  "custom-software": {
    id: "custom-software",
    category: "Services",
    title: "Custom Software Engineering",
    breadcrumbCategory: "Services",
    heroHeadline: "Custom Software Engineering & Architecture Services",
    heroSubtext1:
      "Off-the-shelf software forces businesses to change their operations to fit rigid product constraints.",
    heroSubtext2:
      "We design and build bespoke software applications from scratch: scalable microservices, backend APIs, enterprise portals, and high-performance databases.",
    catalogQuestion: "How Can Custom Software Accelerate Your Business Growth",
    catalogSubtext:
      "Bespoke software gives you 100% IP ownership, eliminates per-user SaaS fees, streamlines internal processes, and scales seamlessly with your business expansion.",
    valuePropositions: [
      {
        step: "1.",
        title: "100% IP Ownership & Freedom",
        description:
          "Full code ownership with zero recurring per-user licensing fees or third-party vendor lock-in.",
      },
      {
        step: "2.",
        title: "Tailored to Your Operations",
        description:
          "Built precisely around your unique workflow, approval hierarchies, and business logic requirements.",
      },
      {
        step: "3.",
        title: "Scalable Cloud Architecture",
        description:
          "Microservices and serverless infrastructure designed to handle millions of transactions without bottlenecks.",
      },
      {
        step: "4.",
        title: "Legacy System Modernization",
        description:
          "Refactoring monolithic legacy systems into high-speed APIs and modern cloud microservices.",
      },
      {
        step: "5.",
        title: "Unified Database & API Integration",
        description:
          "Connecting all your internal tools, CRMs, ERPs, and payment gateways into a single cohesive data pipeline.",
      },
      {
        step: "6.",
        title: "Enterprise-Grade Security",
        description:
          "Bank-level encryption, role-based access controls (RBAC), and SOC2 compliant data storage.",
      },
    ],
    servicesTitle: "Custom Software Engineering",
    servicesList: [
      {
        id: "cs-arch",
        number: "01",
        title: "Bespoke Enterprise Software Architecture",
        description:
          "End-to-end system design, microservices planning, database schema design, and technical roadmapping.",
      },
      {
        id: "cs-api",
        number: "02",
        title: "High-Performance REST & GraphQL API Development",
        description:
          "Fast, secure backend APIs connecting frontend apps with databases and third-party integrations.",
      },
      {
        id: "cs-legacy",
        number: "03",
        title: "Legacy System Refactoring & Cloud Migration",
        description:
          "Modernizing outdated desktop or monolithic applications into scalable, cloud-native web apps.",
      },
      {
        id: "cs-database",
        number: "04",
        title: "High-Concurrency Database Engineering",
        description:
          "PostgreSQL, Redis, and MongoDB optimization for sub-millisecond query execution and zero data loss.",
      },
      {
        id: "cs-portal",
        number: "05",
        title: "Internal Operations & Administrative Portals",
        description:
          "Custom admin dashboards, employee portals, workflow automation tools, and reporting systems.",
      },
      {
        id: "cs-sec",
        number: "06",
        title: "Application Security & Vulnerability Hardening",
        description:
          "Penetration testing, static code analysis, OAuth2/SAML SSO setup, and data encryption.",
      },
      {
        id: "cs-devops",
        number: "07",
        title: "Continuous CI/CD Pipeline & Infrastructure Setup",
        description:
          "Automated testing, containerization with Docker/Kubernetes, and zero-downtime deployment pipelines.",
      },
    ],
    whyUsSubtext:
      "Our custom software engineering delivers clean, scalable codebases with total IP ownership and zero technical debt.",
    whyUsRows: [
      {
        number: "01",
        category: "IP Ownership",
        capability: "100% Code Ownership",
        godigitifyStandard:
          "Complete transfer of repository access and IP upon completion with zero licensing fees.",
        impactMetric: "100% IP Owned",
      },
      {
        number: "02",
        category: "Performance",
        capability: "Sub-50ms API Latency",
        godigitifyStandard:
          "Optimized backend queries and Redis caching delivering lightning-fast server responses.",
        impactMetric: "<50ms Latency",
      },
      {
        number: "03",
        category: "Code Quality",
        capability: "Strict TypeScript & Unit Test Coverage",
        godigitifyStandard:
          "Rigorous type checking, automated unit tests, and peer code reviews for maximum stability.",
        impactMetric: "90%+ Test Coverage",
      },
      {
        number: "04",
        category: "Scalability",
        capability: "Containerized Cloud Architecture",
        godigitifyStandard:
          "Kubernetes auto-scaling infrastructure capable of handling 10x traffic spikes effortlessly.",
        impactMetric: "Auto-Scale Ready",
      },
      {
        number: "05",
        category: "Security",
        capability: "SOC2 & ISO Compliant Builds",
        godigitifyStandard:
          "Security-first engineering practices preventing SQL injection, XSS, and unauthorized access.",
        impactMetric: "Bank-Grade Security",
      },
      {
        number: "06",
        category: "SLA",
        capability: "99.99% Uptime SLA",
        godigitifyStandard:
          "Continuous health monitoring and automated failover for mission-critical business software.",
        impactMetric: "99.99% Uptime",
      },
    ],
    whyUsCtaHeading: "Ready to engineer custom software tailored for your business?",
  },

  // 3. Product & SaaS Engineering
  "product-saas": {
    id: "product-saas",
    category: "Services",
    title: "SaaS & Product Engineering",
    breadcrumbCategory: "Services",
    heroHeadline: "SaaS & Product Engineering Services",
    heroSubtext1:
      "SaaS founders and product leaders need engineering partners who can take a product from concept to high-growth multi-tenant cloud application.",
    heroSubtext2:
      "We design and build multi-tenant SaaS products with recurring subscription billing, user role permissioning, feature flagging, analytics dashboards, and automated onboarding.",
    catalogQuestion: "How Can SaaS Engineering Scale Your Product Revenue",
    catalogSubtext:
      "Successful SaaS products require robust multi-tenant security, friction-free customer onboarding, automated tier billing, high availability, and rapid feature iteration.",
    valuePropositions: [
      {
        step: "1.",
        title: "Multi-Tenant Data Isolation",
        description:
          "Architectures guaranteeing strict customer data separation and compliance across enterprise accounts.",
      },
      {
        step: "2.",
        title: "Flexible Stripe & Usage Billing",
        description:
          "Recurring monthly/annual plans, per-seat charges, usage-based metering, and self-serve upgrade flows.",
      },
      {
        step: "3.",
        title: "Role-Based Access Control (RBAC)",
        description:
          "Granular admin, manager, and user permissions with team workspace management and SAML/SSO login.",
      },
      {
        step: "4.",
        title: "Fast Customer Self-Onboarding",
        description:
          "Guided setup wizards, sample workspace data, interactive tours, and automated email welcome series.",
      },
      {
        step: "5.",
        title: "Real-Time SaaS Analytics Dashboard",
        description:
          "Product usage tracking, active seat metrics, feature adoption charts, and automated MRR/ARR reporting.",
      },
      {
        step: "6.",
        title: "API Ecosystem & Webhook Engine",
        description:
          "Public developer APIs, Zapier integrations, and webhook triggers allowing customers to extend your SaaS platform.",
      },
    ],
    servicesTitle: "Product & SaaS Engineering",
    servicesList: [
      {
        id: "saas-arch",
        number: "01",
        title: "Multi-Tenant Cloud SaaS Architecture",
        description:
          "Scalable database partitioning, tenant routing, and microservice backends engineered for B2B SaaS platforms.",
      },
      {
        id: "saas-billing",
        number: "02",
        title: "Stripe & Metered Usage Billing Engine",
        description:
          "Subscription management, tiered feature access, trial period logic, and automated invoice generation.",
      },
      {
        id: "saas-auth",
        number: "03",
        title: "Enterprise Auth & SAML / Okta SSO",
        description:
          "Single Sign-On (SSO) integration, multi-factor authentication, team invites, and audit logs for enterprise buyers.",
      },
      {
        id: "saas-onboarding",
        number: "04",
        title: "Frictionless Product Onboarding UI",
        description:
          "Guided user journeys, interactive checklist widgets, and automated email triggers to boost activation rates.",
      },
      {
        id: "saas-analytics",
        number: "05",
        title: "In-App Product Analytics & Admin Controls",
        description:
          "Super-admin controls, tenant suspension tools, activity logs, and real-time subscription metric charts.",
      },
      {
        id: "saas-api",
        number: "06",
        title: "Public Developer API & Webhook Infrastructure",
        description:
          "RESTful developer APIs, API key generation dashboards, rate limiting, and webhook event delivery.",
      },
      {
        id: "saas-scale",
        number: "07",
        title: "Sub-Second SaaS Performance & Global CDN",
        description:
          "Optimized Next.js frontend, global edge caching, and serverless database connection pooling.",
      },
    ],
    whyUsSubtext:
      "Our SaaS engineering helps founders launch faster, win enterprise accounts, and scale recurring monthly revenue.",
    whyUsRows: [
      {
        number: "01",
        category: "Time to Market",
        capability: "Rapid MVP & Product Launch",
        godigitifyStandard:
          "Reusable SaaS boilerplate components allowing full product launches in 8 to 12 weeks.",
        impactMetric: "8-12 Wk Launch",
      },
      {
        number: "02",
        category: "Enterprise Readiness",
        capability: "SAML/Okta & SOC2 Ready",
        godigitifyStandard:
          "Pre-built enterprise security features enabling you to close 6-figure enterprise deals early.",
        impactMetric: "Enterprise Ready",
      },
      {
        number: "03",
        category: "Billing Engine",
        capability: "Stripe Usage & Metered Billing",
        godigitifyStandard:
          "Robust billing handler supporting recurring, per-seat, usage-based, and add-on pricing structures.",
        impactMetric: "Zero Billing Errors",
      },
      {
        number: "04",
        category: "Tenant Security",
        capability: "Strict Multi-Tenant Isolation",
        godigitifyStandard:
          "Database-level security preventing cross-tenant data leaks and compliance breaches.",
        impactMetric: "100% Isolated Data",
      },
      {
        number: "05",
        category: "Performance",
        capability: "Sub-Second App Load Times",
        godigitifyStandard:
          "Global CDN assets and optimistic UI updates for an instant desktop app feel.",
        impactMetric: "99+ Core Web Vitals",
      },
      {
        number: "06",
        category: "Reliability",
        capability: "99.99% Uptime SLA",
        godigitifyStandard:
          "Redundant database backups, automated failover, and continuous monitoring.",
        impactMetric: "99.99% Uptime",
      },
    ],
    whyUsCtaHeading: "Ready to build and scale your SaaS product?",
  },

  // 4. Web & Digital Experience Engineering
  "web-digital": {
    id: "web-digital",
    category: "Services",
    title: "Web & Digital Experience Engineering",
    breadcrumbCategory: "Services",
    heroHeadline: "Web & Digital Experience Engineering Services",
    heroSubtext1:
      "Modern digital brands require fast, beautiful, and interactive websites that wow visitors and convert them into customers.",
    heroSubtext2:
      "We design and build state-of-the-art web experiences featuring dynamic micro-animations, line-art vector graphics, scroll parallax, and sub-second page performance.",
    catalogQuestion: "How Can a Digital Experience Elevate Your Brand",
    catalogSubtext:
      "A world-class web experience builds instant brand authority, engages users with interactive visual storytelling, ranks top in search engines, and drives higher conversions.",
    valuePropositions: [
      {
        step: "1.",
        title: "Bespoke Modern UI/UX Design",
        description:
          "Custom visual design system, glassmorphism aesthetics, curated typography, and premium brand feel.",
      },
      {
        step: "2.",
        title: "Smooth Scroll & Line-Art Animations",
        description:
          "Fluid Framer Motion physics, entrance animations, line-art SVG effects, and micro-interactions.",
      },
      {
        step: "3.",
        title: "Sub-Second Page Load Speeds",
        description:
          "Next.js Turbopack SSR, WebP image pipelines, and global CDN edge delivery for instant loading.",
      },
      {
        step: "4.",
        title: "Search Engine (SEO, AEO & GEO) Reach",
        description:
          "Structured schema markup and performance optimization ranking top in Google and AI search engines.",
      },
      {
        step: "5.",
        title: "Mobile-First Responsive Layouts",
        description:
          "Pixel-perfect responsiveness tailored for smartphones, tablets, laptops, and ultra-wide displays.",
      },
      {
        step: "6.",
        title: "High-Converting Funnels & CTAs",
        description:
          "Strategically positioned call-to-action buttons, lead capture forms, and interactive contact calculators.",
      },
    ],
    servicesTitle: "Web & Digital Experience Engineering",
    servicesList: [
      {
        id: "wd-design",
        number: "01",
        title: "Bespoke Brand & Web Interface Design",
        description:
          "Custom design tokens, visual style guides, micro-interactions, and high-impact layouts built in Figma.",
      },
      {
        id: "wd-motion",
        number: "02",
        title: "Framer Motion & Spring Physics Animation",
        description:
          "Smooth scroll parallax, scroll-driven entrance effects, vector line-art animations, and hover transitions.",
      },
      {
        id: "wd-headless",
        number: "03",
        title: "Next.js & Headless CMS Architecture",
        description:
          "Decoupled web builds powered by Next.js and Headless CMS (Sanity, Strapi, Contentful) for easy client edits.",
      },
      {
        id: "wd-performance",
        number: "04",
        title: "Core Web Vitals & Speed Optimization",
        description:
          "Achieving 99+ scores on Google PageSpeed Insights through media optimization and serverless rendering.",
      },
      {
        id: "wd-seo",
        number: "05",
        title: "Search, AEO & AI Engine Optimization",
        description:
          "Rich JSON-LD schema markup, canonical URLs, instant sitemaps, and AI search engine visibility.",
      },
      {
        id: "wd-access",
        number: "06",
        title: "WCAG 2.1 AA Accessibility & Contrast",
        description:
          "Accessible typography, keyboard navigation, aria-label attributes, and screen-reader support.",
      },
      {
        id: "wd-support",
        number: "07",
        title: "Continuous Digital Brand Evolution & Support",
        description:
          "Ongoing design refreshes, monthly speed audits, security updates, and conversion rate optimization.",
      },
    ],
    whyUsSubtext:
      "Our web experience engineering creates websites that wow your visitors visually while outperforming competitors in speed and conversion.",
    whyUsRows: [
      {
        number: "01",
        category: "Visual Excellence",
        capability: "State-of-the-Art Premium Design",
        godigitifyStandard:
          "Tailored visual aesthetics featuring vibrant color palettes, modern typography, and glassmorphism.",
        impactMetric: "Award-Winning UI",
      },
      {
        number: "02",
        category: "Performance",
        capability: "99+ Core Web Vitals Score",
        godigitifyStandard:
          "Sub-1.0s loading speed across mobile and desktop without sacrificing rich animations or imagery.",
        impactMetric: "99+ PageSpeed",
      },
      {
        number: "03",
        category: "Animations",
        capability: "Ultra-Smooth Spring Physics",
        godigitifyStandard:
          "Lag-free Framer Motion animations running at 60FPS on mobile and 120FPS on high-refresh screens.",
        impactMetric: "60FPS Animations",
      },
      {
        number: "04",
        category: "Search Visibility",
        capability: "Local & AI Engine Optimization",
        godigitifyStandard:
          "Structured schema engineered to answer queries on ChatGPT, Google AI Overviews, and organic search.",
        impactMetric: "#1 Organic Reach",
      },
      {
        number: "05",
        category: "Conversion Rate",
        capability: "High-Yield Lead Routing",
        godigitifyStandard:
          "Frictionless forms and strategic CTAs designed to maximize visitor-to-lead conversion rates.",
        impactMetric: "+44% Conversions",
      },
      {
        number: "06",
        category: "Codebase",
        capability: "Clean Next.js & React Architecture",
        godigitifyStandard:
          "Bespoke codebase without third-party page builders or heavy WordPress plugin bloat.",
        impactMetric: "Zero Code Bloat",
      },
    ],
    whyUsCtaHeading: "Ready to build a stunning web & digital experience?",
  },

  // 5. Mobile App Development
  "mobile-apps": {
    id: "mobile-apps",
    category: "Services",
    title: "Mobile App Development",
    breadcrumbCategory: "Services",
    heroHeadline: "Mobile App Development Services (iOS & Android)",
    heroSubtext1:
      "Mobile users demand native performance, offline capabilities, instant push notifications, and intuitive gesture navigation.",
    heroSubtext2:
      "We design and build high-performance iOS and Android mobile applications using React Native and Flutter, connected to secure cloud backends.",
    catalogQuestion: "How Can a Mobile App Drive Customer Engagement",
    catalogSubtext:
      "A custom mobile app places your brand directly on your customers' home screens, enabling instant push notifications, offline access, biometric security, and higher retention.",
    valuePropositions: [
      {
        step: "1.",
        title: "Cross-Platform iOS & Android Codebase",
        description:
          "Single React Native / Flutter codebase reducing development costs by 40% while maintaining native 60FPS performance.",
      },
      {
        step: "2.",
        title: "Biometric Auth & Mobile Security",
        description:
          "Face ID, Touch ID, fingerprint authentication, and encrypted local storage for maximum security.",
      },
      {
        step: "3.",
        title: "Targeted Push Notifications",
        description:
          "Firebase and OneSignal push notification triggers driving high re-engagement and timely updates.",
      },
      {
        step: "4.",
        title: "Offline Data Synchronization",
        description:
          "Local SQLite/WatermelonDB storage allowing users to work offline and sync automatically when connected.",
      },
      {
        step: "5.",
        title: "In-App Payments & Subscriptions",
        description:
          "Apple In-App Purchase, Google Play Billing, and Stripe Mobile SDK integration for instant checkout.",
      },
      {
        step: "6.",
        title: "App Store (iOS & Android) Publishing",
        description:
          "Full management of Apple App Store and Google Play Store submission, compliance guidelines, and approvals.",
      },
    ],
    servicesTitle: "Mobile App Development (iOS & Android)",
    servicesList: [
      {
        id: "ma-native",
        number: "01",
        title: "Cross-Platform React Native & Flutter Apps",
        description:
          "High-performance mobile applications delivering native UI feel and 60FPS fluid animations across iOS & Android.",
      },
      {
        id: "ma-ux",
        number: "02",
        title: "Mobile-First UX/UI Design & Micro-Interactions",
        description:
          "Thumb-friendly navigation, haptic feedback, dark mode support, and gesture-driven user journeys.",
      },
      {
        id: "ma-push",
        number: "03",
        title: "Push Notification & Automated Marketing Hubs",
        description:
          "Segmented push messaging pipelines re-engaging users based on behavior, location, and past activity.",
      },
      {
        id: "ma-offline",
        number: "04",
        title: "Offline-First Data Storage & Auto-Sync Engine",
        description:
          "Robust local database caching ensuring seamless app operation even in remote or low-signal locations.",
      },
      {
        id: "ma-pay",
        number: "05",
        title: "In-App Purchases & Apple / Google Pay",
        description:
          "Seamless checkout flows supporting Apple Pay, Google Pay, credit cards, and recurring subscriptions.",
      },
      {
        id: "ma-camera",
        number: "06",
        title: "Camera, GPS & Device Sensor Integration",
        description:
          "Utilizing device hardware: QR code scanning, GPS location tracking, Bluetooth LE, and accelerometer data.",
      },
      {
        id: "ma-store",
        number: "07",
        title: "App Store Optimization (ASO) & Maintenance",
        description:
          "App Store keyword optimization, crash analytics monitoring, OS update compliance, and version releases.",
      },
    ],
    whyUsSubtext:
      "Our mobile app engineering delivers 60FPS native performance, rapid app store approvals, and high user retention.",
    whyUsRows: [
      {
        number: "01",
        category: "Development Efficiency",
        capability: "Single Cross-Platform Codebase",
        godigitifyStandard:
          "Shared React Native/Flutter codebase cutting build timelines in half without compromising native quality.",
        impactMetric: "-40% Dev Costs",
      },
      {
        number: "02",
        category: "Performance",
        capability: "Native 60FPS Fluid UI",
        godigitifyStandard:
          "Hardware-accelerated graphics and smooth gesture transitions providing a buttery-smooth user experience.",
        impactMetric: "60FPS Native UI",
      },
      {
        number: "03",
        category: "App Store Approval",
        capability: "100% Store Compliance Guarantee",
        godigitifyStandard:
          "Rigorous adherence to Apple Human Interface Guidelines and Google Material Design for instant store approval.",
        impactMetric: "100% Store Approval",
      },
      {
        number: "04",
        category: "Offline Utility",
        capability: "Offline-First Sync Architecture",
        godigitifyStandard:
          "Local storage engines ensuring users never lose input data during spotty cellular coverage.",
        impactMetric: "Full Offline Mode",
      },
      {
        number: "05",
        category: "Security",
        capability: "Biometric & Keychain Encryption",
        godigitifyStandard:
          "Hardware-backed secure enclave storage for user tokens, passwords, and biometric auth data.",
        impactMetric: "FaceID & TouchID",
      },
      {
        number: "06",
        category: "Analytics",
        capability: "Crashlytics & Event Telemetry",
        godigitifyStandard:
          "Real-time crash reporting and user interaction tracking to fix bugs before users leave negative reviews.",
        impactMetric: "<0.1% Crash Rate",
      },
    ],
    whyUsCtaHeading: "Ready to build a high-performance mobile app?",
  },

  // 6. Cloud & Application Modernization
  "cloud-modernization": {
    id: "cloud-modernization",
    category: "Technology & Engineering",
    title: "Cloud & Application Modernization",
    breadcrumbCategory: "Technology & Engineering",
    heroHeadline: "Cloud Infrastructure & Application Modernization Services",
    heroSubtext1:
      "Legacy servers, monolithic applications, and manual deployments create security vulnerabilities and slow business agility.",
    heroSubtext2:
      "We architect, migrate, and modernize enterprise infrastructure on AWS, Google Cloud, and Azure using Kubernetes, serverless backends, and Infrastructure as Code (IaC).",
    catalogQuestion: "How Can Cloud Modernization Reduce Costs & Improve Speed",
    catalogSubtext:
      "Cloud modernization eliminates server maintenance headaches, reduces cloud hosting bills through auto-scaling, improves application uptime to 99.99%, and hardens security.",
    valuePropositions: [
      {
        step: "1.",
        title: "AWS, GCP & Azure Cloud Migration",
        description:
          "Zero-downtime migration of databases, applications, and storage workloads to tier-1 cloud providers.",
      },
      {
        step: "2.",
        title: "Kubernetes & Docker Containerization",
        description:
          "Microservice containerization enabling elastic auto-scaling during traffic spikes and instant rollbacks.",
      },
      {
        step: "3.",
        title: "Infrastructure as Code (Terraform)",
        description:
          "Automated, repeatable cloud infrastructure deployment scripts preventing configuration drift.",
      },
      {
        step: "4.",
        title: "Cloud Cost Optimization (FinOps)",
        description:
          "Right-sizing instances, serverless architecture, and reserved instance strategies saving 30%-50% on cloud bills.",
      },
      {
        step: "5.",
        title: "Zero-Downtime CI/CD Pipelines",
        description:
          "Automated GitHub Actions and GitLab CI workflows deploying code updates smoothly with instant rollbacks.",
      },
      {
        step: "6.",
        title: "Disaster Recovery & Backup SLA",
        description:
          "Multi-region automated backups, point-in-time recovery, and high-availability failover clusters.",
      },
    ],
    servicesTitle: "Cloud & Application Modernization",
    servicesList: [
      {
        id: "cm-migration",
        number: "01",
        title: "Zero-Downtime Cloud Migration (AWS/GCP/Azure)",
        description:
          "Structured lift-and-shift or re-architecture migration strategy for legacy databases and applications.",
      },
      {
        id: "cm-k8s",
        number: "02",
        title: "Kubernetes Orchestration & Containerization",
        description:
          "EKS/GKE cluster setup, Docker containerization, ingress controllers, and auto-scaling rules.",
      },
      {
        id: "cm-iac",
        number: "03",
        title: "Terraform Infrastructure as Code (IaC)",
        description:
          "Declarative cloud infrastructure automation ensuring 100% version-controlled, reproducible environments.",
      },
      {
        id: "cm-finops",
        number: "04",
        title: "Cloud Cost Optimization & FinOps Audits",
        description:
          "Identifying idle resources, optimizing storage tiers, and restructuring cloud architecture to cut hosting costs.",
      },
      {
        id: "cm-cicd",
        number: "05",
        title: "Automated CI/CD Pipeline Engineering",
        description:
          "Automated testing, security scanning, and deployment pipelines for zero-downtime application releases.",
      },
      {
        id: "cm-dr",
        number: "06",
        title: "Multi-Region Disaster Recovery & Backup Systems",
        description:
          "Cross-region replication, automated failover DNS, and low RPO/RTO disaster recovery planning.",
      },
      {
        id: "cm-sec",
        number: "07",
        title: "Cloud Security & Compliance Hardening",
        description:
          "IAM role restriction, VPC network isolation, WAF configuration, and continuous compliance monitoring.",
      },
    ],
    whyUsSubtext:
      "Our cloud modernization engineering eliminates server downtime, cuts cloud hosting costs, and accelerates deployment frequency.",
    whyUsRows: [
      {
        number: "01",
        category: "Cloud Bill",
        capability: "30%-50% Cloud Cost Reduction",
        godigitifyStandard:
          "FinOps optimization replacing over-provisioned servers with elastic serverless and auto-scaling resources.",
        impactMetric: "-40% Cloud Spend",
      },
      {
        number: "02",
        category: "Uptime",
        capability: "99.99% High Availability SLA",
        godigitifyStandard:
          "Multi-zone Kubernetes clusters ensuring uninterrupted service even if a data center experiences an outage.",
        impactMetric: "99.99% Uptime",
      },
      {
        number: "03",
        category: "Deployments",
        capability: "Zero-Downtime CI/CD Releases",
        godigitifyStandard:
          "Blue-green and canary deployment strategies deploying updates with zero service interruption.",
        impactMetric: "Zero-Downtime Deploy",
      },
      {
        number: "04",
        category: "Automation",
        capability: "100% Infrastructure as Code",
        godigitifyStandard:
          "Terraform scripts managing all cloud infrastructure for complete auditability and instant staging setup.",
        impactMetric: "100% IaC Managed",
      },
      {
        number: "05",
        category: "Recovery",
        capability: "Sub-15 Minute RPO / RTO",
        godigitifyStandard:
          "Automated point-in-time database backups and instant DNS failover during emergencies.",
        impactMetric: "<15 Min Recovery",
      },
      {
        number: "06",
        category: "Security",
        capability: "SOC2 & ISO Cloud Compliance",
        godigitifyStandard:
          "WAF protection, KMS encryption at rest, and strict VPC network isolation protecting all assets.",
        impactMetric: "Bank-Grade Cloud",
      },
    ],
    whyUsCtaHeading: "Ready to modernize your cloud infrastructure?",
  },

  // 7. Data Engineering & Analytics
  "data-analytics": {
    id: "data-analytics",
    category: "Technology & Engineering",
    title: "Data Engineering & Analytics",
    breadcrumbCategory: "Technology & Engineering",
    heroHeadline: "Data Engineering & Analytics Services",
    heroSubtext1:
      "Organizations generate massive volumes of data across CRMs, ERPs, websites, and databases, but struggle to extract actionable insights.",
    heroSubtext2:
      "We architect cloud data warehouses (Snowflake, BigQuery), automated ETL/ELT pipelines, real-time analytics dashboards, and predictive reporting suites.",
    solutionsInclude: [
      "Data Engineering",
      "Data Warehousing",
      "Data Integration",
      "Data Pipelines",
      "Business Intelligence",
      "Real-Time Dashboards",
      "MIS Dashboards",
      "Executive Dashboards",
      "Predictive Analytics",
      "Customer Analytics",
      "Marketing Analytics",
      "Operational Analytics",
      "AI-Ready Data Architecture",
      "Data Visualization",
    ],
    catalogQuestion: "How Can Data Engineering Drive Smart Business Decisions",
    catalogSubtext:
      "A modern data stack consolidates siloed company data into a single source of truth, automates executive reporting, and uncovers hidden revenue opportunities.",
    valuePropositions: [
      {
        step: "1.",
        title: "Unified Cloud Data Warehouse",
        description:
          "Consolidating all business data into Snowflake, BigQuery, or Databricks for fast, centralized reporting.",
      },
      {
        step: "2.",
        title: "Automated ETL/ELT Pipelines",
        description:
          "dbt, Fivetran, and Airflow pipelines extracting data from raw sources and cleaning it for analysis.",
      },
      {
        step: "3.",
        title: "Real-Time BI Dashboards",
        description:
          "Interactive Tableau, PowerBI, and Looker dashboards providing real-time visibility into KPIs and revenue.",
      },
      {
        step: "4.",
        title: "Predictive Analytics & Customer Insights",
        description:
          "Customer lifetime value (LTV) models, cohort retention analysis, and automated churn risk alerts.",
      },
      {
        step: "5.",
        title: "Data Governance & Quality Controls",
        description:
          "Automated data testing, schema validation, and access control policies ensuring 100% data accuracy.",
      },
      {
        step: "6.",
        title: "Embedded Analytics for Software",
        description:
          "Embedding interactive analytics charts and exportable PDF reports directly into your customer-facing SaaS apps.",
      },
    ],
    servicesTitle: "Data Engineering & Analytics",
    servicesList: [
      {
        id: "da-warehouse",
        number: "01",
        title: "Snowflake & BigQuery Data Warehouse Architecture",
        description:
          "Designing high-performance, cost-effective data warehouses capable of querying terabytes in seconds.",
      },
      {
        id: "da-pipeline",
        number: "02",
        title: "Automated ETL/ELT Pipeline Engineering",
        description:
          "Building robust data pipelines with Apache Airflow, dbt, and Kafka for real-time streaming data ingestion.",
      },
      {
        id: "da-bi",
        number: "03",
        title: "Executive Business Intelligence (BI) Dashboards",
        description:
          "Custom interactive dashboards in Tableau, PowerBI, or Looker tailored for CEOs, CFOs, and operations managers.",
      },
      {
        id: "da-embedded",
        number: "04",
        title: "Embedded Analytics for SaaS & Portals",
        description:
          "Embedding white-labeled charts and exportable reporting tools into your customer web applications.",
      },
      {
        id: "da-predictive",
        number: "05",
        title: "Predictive Modeling & Cohort Analytics",
        description:
          "Statistical modeling analyzing customer behavior, sales conversion velocity, and financial forecasts.",
      },
      {
        id: "da-quality",
        number: "06",
        title: "Data Quality Audits & Governance Rules",
        description:
          "Implementing Great Expectations data testing to detect broken records before they affect reports.",
      },
      {
        id: "da-api",
        number: "07",
        title: "Real-Time Data Streaming & Event Hubs",
        description:
          "Kafka and AWS Kinesis pipelines streaming live event data for instant operational monitoring.",
      },
    ],
    whyUsSubtext:
      "Our data engineering transforms messy, disconnected data into automated BI dashboards and accurate financial insights.",
    whyUsRows: [
      {
        number: "01",
        category: "Query Speed",
        capability: "Sub-Second Data Warehouse Queries",
        godigitifyStandard:
          "Optimized clustering and column-store indexing allowing complex queries across millions of rows in seconds.",
        impactMetric: "<1.0s Query Speed",
      },
      {
        number: "02",
        category: "Data Accuracy",
        capability: "100% Automated Data Quality Testing",
        godigitifyStandard:
          "Automated dbt testing preventing null values, duplicates, or corrupted data from entering reporting tools.",
        impactMetric: "Zero Data Corruption",
      },
      {
        number: "03",
        category: "Automation",
        capability: "Automated Executive Reporting",
        godigitifyStandard:
          "Eliminating manual Excel compiling with scheduled daily email reports and live interactive dashboards.",
        impactMetric: "-100% Manual Work",
      },
      {
        number: "04",
        category: "Security",
        capability: "Role-Based Data Access Controls",
        godigitifyStandard:
          "Column and row-level security policy enforcement ensuring managers only see data authorized for their team.",
        impactMetric: "100% RBAC Secured",
      },
      {
        number: "05",
        category: "Real-Time Sync",
        capability: "Sub-Minute Streaming Pipelines",
        godigitifyStandard:
          "Low-latency streaming ingestion updating dashboard metrics almost instantly as sales happen.",
        impactMetric: "Real-Time Metrics",
      },
      {
        number: "06",
        category: "Cost Control",
        capability: "Snowflake & BigQuery Cost Optimization",
        godigitifyStandard:
          "Warehouse auto-suspend and query tuning preventing surprise cloud data warehouse bills.",
        impactMetric: "Controlled Data Spend",
      },
    ],
    whyUsCtaHeading: "Ready to build a unified cloud data warehouse?",
  },

  // 8. Cybersecurity & Digital Trust
  cybersecurity: {
    id: "cybersecurity",
    category: "Technology & Engineering",
    title: "Cybersecurity & Digital Trust",
    breadcrumbCategory: "Technology & Engineering",
    heroHeadline: "Cybersecurity & Digital Trust Engineering Services",
    heroSubtext1:
      "Cyber threats, data breaches, and strict compliance regulations require proactive security engineering across all web systems and APIs.",
    heroSubtext2:
      "We provide end-to-end cybersecurity services: penetration testing, vulnerability remediation, SOC2/ISO27001 readiness, Web Application Firewall (WAF) setup, and zero-trust auth.",
    catalogQuestion: "How Can Cybersecurity Protect Your Revenue & Reputation",
    catalogSubtext:
      "A single security breach can destroy customer trust and incur massive regulatory fines. Proactive security engineering protects your IP, safeguards customer data, and satisfies enterprise procurement.",
    valuePropositions: [
      {
        step: "1.",
        title: "Penetration Testing & Audits",
        description:
          "Rigorous ethical hacking audits uncovering vulnerabilities in web applications, APIs, and cloud infrastructure.",
      },
      {
        step: "2.",
        title: "SOC2 & ISO27001 Audit Readiness",
        description:
          "Implementing security controls, access policies, and audit logging required for enterprise SOC2 Type II compliance.",
      },
      {
        step: "3.",
        title: "Web Application Firewall (WAF)",
        description:
          "Cloudflare / AWS WAF setup blocking OWASP Top 10 threats, SQL injection, cross-site scripting (XSS), and DDOS attacks.",
      },
      {
        step: "4.",
        title: "Zero-Trust Identity & MFA",
        description:
          "Hardware-backed multi-factor authentication (FIDO2/WebAuthn), OAuth2/SAML SSO, and session security.",
      },
      {
        step: "5.",
        title: "End-to-End Data Encryption",
        description:
          "AES-256 encryption for stored database records and TLS 1.3 encryption for all data in transit.",
      },
      {
        step: "6.",
        title: "24/7 Security Event Monitoring",
        description:
          "Continuous log aggregation, intrusion detection alerts, and rapid incident response protocols.",
      },
    ],
    servicesTitle: "Cybersecurity & Digital Trust",
    servicesList: [
      {
        id: "cy-pentest",
        number: "01",
        title: "Web Application & API Penetration Testing",
        description:
          "Comprehensive security assessments probing for authentication bypasses, data exposure, and code flaws.",
      },
      {
        id: "cy-soc2",
        number: "02",
        title: "SOC2 Type II & ISO 27001 Compliance Setup",
        description:
          "Guiding tech companies through security policy creation, access reviews, and auditor evidence gathering.",
      },
      {
        id: "cy-waf",
        number: "03",
        title: "Cloud WAF & DDOS Protection Engineering",
        description:
          "Configuring Cloudflare Enterprise / AWS WAF rules to block malicious bot traffic and automated brute-force attacks.",
      },
      {
        id: "cy-iam",
        number: "04",
        title: "Zero-Trust Identity & Access Management (IAM)",
        description:
          "Enforcing least-privilege IAM policies, automated credential rotation, and multi-factor authentication.",
      },
      {
        id: "cy-encryption",
        number: "05",
        title: "Database Encryption & Key Management (KMS)",
        description:
          "Implementing field-level database encryption, hardware key management, and zero-knowledge data stores.",
      },
      {
        id: "cy-siem",
        number: "06",
        title: "SIEM Log Aggregation & Threat Monitoring",
        description:
          "Centralized security event logging (Datadog, Splunk) with real-time alert triggers for suspicious activity.",
      },
      {
        id: "cy-incident",
        number: "07",
        title: "Incident Response & Vulnerability Patching",
        description:
          "Rapid emergency response, vulnerability patch deployment, and post-incident root cause reporting.",
      },
    ],
    whyUsSubtext:
      "Our cybersecurity engineering protects your business against modern cyber threats and satisfies enterprise compliance requirements.",
    whyUsRows: [
      {
        number: "01",
        category: "Threat Defense",
        capability: "100% OWASP Top 10 Protection",
        godigitifyStandard:
          "WAF rules and code hardening preventing SQLi, XSS, CSRF, and broken authentication attacks.",
        impactMetric: "100% OWASP Protected",
      },
      {
        number: "02",
        category: "Compliance",
        capability: "Fast-Track SOC2 Type II Readiness",
        godigitifyStandard:
          "Turnkey security policies and automated evidence collection reducing SOC2 preparation time by 60%.",
        impactMetric: "-60% SOC2 Prep Time",
      },
      {
        number: "03",
        category: "Data Security",
        capability: "AES-256 & TLS 1.3 Encryption",
        godigitifyStandard:
          "Hardware KMS key management ensuring all customer data remains unreadable if stolen.",
        impactMetric: "Bank-Grade Encryption",
      },
      {
        number: "04",
        category: "Auth Security",
        capability: "Zero-Trust FIDO2 / WebAuthn MFA",
        godigitifyStandard:
          "Phishing-resistant multi-factor authentication protecting admin accounts against credential theft.",
        impactMetric: "Phishing-Proof MFA",
      },
      {
        number: "05",
        category: "DDOS Resilience",
        capability: "Unlimited Layer 7 DDOS Mitigation",
        godigitifyStandard:
          "Cloud edge scrubbing network absorbing multi-gigabit denial of service attacks without downtime.",
        impactMetric: "100% DDOS Scrubbed",
      },
      {
        number: "06",
        category: "Audit Assurance",
        capability: "Detailed Penetration Audit Reports",
        godigitifyStandard:
          "Comprehensive executive & technical vulnerability reports ready for enterprise customer reviews.",
        impactMetric: "Enterprise Approved",
      },
    ],
    whyUsCtaHeading: "Ready to harden your cybersecurity & achieve compliance?",
  },

  // 9. AI & Agentic Solutions
  "ai-agentic-solutions": {
    id: "ai-agentic-solutions",
    category: "Services",
    title: "AI & Agentic Solutions",
    breadcrumbCategory: "Services",
    heroHeadline: "Autonomous AI & Agentic Solutions for Enterprise",
    heroSubtext1:
      "Modern enterprises need intelligent software agents that don't just chat, but execute complex multi-step workflows, make decisions, and collaborate across departments.",
    heroSubtext2:
      "We design and deploy autonomous agent swarms, tool-using LLMs, reasoning workflows, and domain-adapted AI engines with zero hallucination and ironclad security.",
    solutionsInclude: [
      "Autonomous Agent Swarms",
      "Tool-Calling & API Execution",
      "Enterprise RAG & Grounding",
      "Multi-Agent Orchestration",
      "Domain Fine-Tuning",
      "Human-in-the-Loop Oversight",
      "Agent Observability & Tracing",
    ],
    catalogQuestion: "How Can AI & Agentic Solutions Scale Your Business",
    catalogSubtext:
      "Autonomous agents eliminate manual operational bottlenecks: parsing unstructured information, orchestrating APIs, automating customer workflows, and executing business operations 24/7.",
    valuePropositions: [
      {
        step: "1.",
        title: "Autonomous Agent Swarms",
        description:
          "Multi-agent systems using CrewAI, LangGraph, and AutoGen that collaborate to complete complex research, analysis, and operational tasks.",
      },
      {
        step: "2.",
        title: "Tool-Calling & API Execution",
        description:
          "Equipping LLMs with real-time tool access to execute database queries, send communications, and update enterprise CRMs/ERPs.",
      },
      {
        step: "3.",
        title: "Enterprise RAG & Grounding",
        description:
          "Vector database indexing across proprietary docs, codebases, and databases with verifiable citation and guardrails.",
      },
      {
        step: "4.",
        title: "Human-in-the-Loop Oversight",
        description:
          "Configurable approval gates for high-stakes decisions ensuring total compliance, auditing, and organizational control.",
      },
      {
        step: "5.",
        title: "Fine-Tuned Domain Models",
        description:
          "Task-specialized model fine-tuning with LoRA and QLoRA for domain-specific accuracy, lower latency, and reduced token costs.",
      },
      {
        step: "6.",
        title: "Agent Observability & Tracing",
        description:
          "Full tracing of prompt chains, latency, tokens, tool execution, and regression testing using LangSmith and custom telemetry.",
      },
    ],
    servicesTitle: "Engineering Process for Agentic AI",
    servicesList: [
      {
        id: "agent-eval",
        number: "01",
        title: "Workflow Analysis & Feasibility",
        description: "Auditing internal processes to pinpoint high-ROI agentic automation opportunities.",
      },
      {
        id: "agent-arch",
        number: "02",
        title: "Multi-Agent System Architecture",
        description: "Designing agent topologies, memory stores, tool interfaces, and security guardrails.",
      },
      {
        id: "agent-rag",
        number: "03",
        title: "Data Grounding & Vector Pipelines",
        description: "Building hybrid vector search and semantic chunking for factual accuracy.",
      },
      {
        id: "agent-tool",
        number: "04",
        title: "Tool & System Integration",
        description: "Connecting agents to internal APIs, legacy software, databases, and third-party tools.",
      },
      {
        id: "agent-evals",
        number: "05",
        title: "Safety Guardrails & Regression Evals",
        description: "Continuous red-teaming, prompt injection defense, and output deterministic verification.",
      },
      {
        id: "agent-scale",
        number: "06",
        title: "Production Deployment & Monitoring",
        description: "Deploying autoscaling containerized agent clusters with real-time observability.",
      },
    ],
    whyUsSubtext:
      "Compare our production-ready agentic architectures against traditional single-prompt chatbot wrappers.",
    whyUsRows: [
      {
        number: "01",
        category: "Agent Autonomy",
        capability: "Multi-step tool execution with self-correction",
        godigitifyStandard: "Fully autonomous with guardrailed error recovery",
        impactMetric: "10x Operational Speed",
      },
      {
        number: "02",
        category: "Data Privacy",
        capability: "Zero-data retention with VPC deployment",
        godigitifyStandard: "Private tenant VPC isolation with zero model training leakage",
        impactMetric: "100% Data Confidentiality",
      },
      {
        number: "03",
        category: "Accuracy",
        capability: "Hallucination mitigation & citation verification",
        godigitifyStandard: "Strict RAG grounding with factual verification checks",
        impactMetric: "99.4% Factual Grounding",
      },
      {
        number: "04",
        category: "Latency",
        capability: "Streaming & cached execution pipelines",
        godigitifyStandard: "Semantic response caching & optimized token routing",
        impactMetric: "<400ms TTFT",
      },
    ],
    whyUsCtaHeading: "Ready to deploy autonomous AI agents across your organization?",
  },

  // 10. Intelligent Process Automation
  "intelligent-process-automation": {
    id: "intelligent-process-automation",
    category: "Services",
    title: "Intelligent Process Automation",
    breadcrumbCategory: "Services",
    heroHeadline: "End-to-End Intelligent Process Automation (IPA)",
    heroSubtext1:
      "Repetitive manual paperwork, cross-system data entry, and slow approval cycles stall modern business growth.",
    heroSubtext2:
      "We combine Robotic Process Automation (RPA), Computer Vision OCR, and Machine Learning to orchestrate flawless zero-touch workflows across your enterprise stack.",
    catalogQuestion: "How Can Intelligent Process Automation Scale Your Operations",
    catalogSubtext:
      "IPA transforms back-office and customer-facing workflows from sluggish manual tasks into instant, self-healing automated pipelines operating 24/7/365.",
    valuePropositions: [
      {
        step: "1.",
        title: "Zero-Touch Document Processing",
        description:
          "Extracting, validating, and reconciling invoices, bills of lading, and contracts with high-accuracy cognitive OCR.",
      },
      {
        step: "2.",
        title: "Cross-System RPA Bots",
        description:
          "Automating data transfer between disparate ERPs, CRMs, legacy mainframes, and cloud accounting software without API limits.",
      },
      {
        step: "3.",
        title: "Intelligent Exception Handling",
        description:
          "Self-correcting automation with confidence scoring that routes only ambiguous edge-cases to human review queues.",
      },
      {
        step: "4.",
        title: "Automated Reconciliation",
        description:
          "Real-time bank feed reconciliation, ledger matching, and order fulfillment tracking with millisecond precision.",
      },
      {
        step: "5.",
        title: "Compliance & Audit Logs",
        description:
          "Comprehensive cryptographic execution logs documenting every action taken by automation bots for SOX and ISO audits.",
      },
      {
        step: "6.",
        title: "Workflow Performance Analytics",
        description:
          "Live dashboards measuring process cycle times, cost savings, error rates, and bottleneck identification.",
      },
    ],
    servicesTitle: "Process Automation Implementation Roadmap",
    servicesList: [
      {
        id: "ipa-discover",
        number: "01",
        title: "Process Mining & Discovery",
        description: "Mapping end-to-end task flows to quantify automation ROI and identify high-value targets.",
      },
      {
        id: "ipa-design",
        number: "02",
        title: "Bot Architecture & Flow Design",
        description: "Specifying RPA workflows, exception triggers, and data validation rules.",
      },
      {
        id: "ipa-ocr",
        number: "03",
        title: "Cognitive Extraction Training",
        description: "Training tailored extraction models on your specific internal document templates.",
      },
      {
        id: "ipa-build",
        number: "04",
        title: "Bot Development & Scripting",
        description: "Engineering resilient, headless automation bots capable of handling UI updates.",
      },
      {
        id: "ipa-pilot",
        number: "05",
        title: "Pilot Run & Exception Calibration",
        description: "Live parallel testing against human operators to verify 100% reconciliation accuracy.",
      },
      {
        id: "ipa-deploy",
        number: "06",
        title: "Enterprise Scaling & Governance",
        description: "Continuous central bot scheduling, credentials management, and auto-scaling orchestrators.",
      },
    ],
    whyUsSubtext:
      "Compare Godigitify's intelligent automation platform against fragile legacy desktop macros.",
    whyUsRows: [
      {
        number: "01",
        category: "Bot Reliability",
        capability: "Self-healing selectors & DOM change resilience",
        godigitifyStandard: "Intelligent cognitive selectors that never break on UI changes",
        impactMetric: "99.9% Task Completion",
      },
      {
        number: "02",
        category: "Processing Time",
        capability: "End-to-end document processing speed",
        godigitifyStandard: "Sub-second OCR extraction and reconciliation",
        impactMetric: "95% Cycle Time Reduction",
      },
      {
        number: "03",
        category: "Audit Trail",
        capability: "Immutable execution timestamps and screen captures",
        godigitifyStandard: "Cryptographically signed audit logs with zero tampering risk",
        impactMetric: "100% Audit Ready",
      },
    ],
    whyUsCtaHeading: "Ready to eliminate manual back-office tasks and automate your workflows?",
  },

  // 11. UI/UX & Experience Design
  "ui-ux-design": {
    id: "ui-ux-design",
    category: "Services",
    title: "UI/UX & Experience Design",
    breadcrumbCategory: "Services",
    heroHeadline: "UI/UX & Experience Design Engineering",
    heroSubtext1:
      "Clunky software and confusing interfaces increase customer churn, reduce adoption, and drain internal support bandwidth.",
    heroSubtext2:
      "We design human-centered, high-converting digital interfaces, scalable design systems, and delightful micro-interactions backed by deep user research and usability data.",
    catalogQuestion: "How Can UI/UX Design Accelerate User Adoption",
    catalogSubtext:
      "World-class design is a core business differentiator: intuitive workflows keep users engaged, reduce time-to-value, and dramatically improve retention.",
    valuePropositions: [
      {
        step: "1.",
        title: "User Journey & Usability Research",
        description: "Cognitive load mapping, clickstream telemetry, and customer interviews to eliminate UX friction.",
      },
      {
        step: "2.",
        title: "Design Systems & Token Architecture",
        description: "Comprehensive Figma component libraries integrated directly with Tailwind CSS and React code tokens.",
      },
      {
        step: "3.",
        title: "Interactive High-Fidelity Prototyping",
        description: "Pixel-perfect interactive prototypes allowing stakeholder testing before a single line of code is written.",
      },
      {
        step: "4.",
        title: "Conversion Rate Optimization (CRO)",
        description: "Data-driven onboarding and checkout flow redesigns engineered to maximize funnel conversions.",
      },
      {
        step: "5.",
        title: "Accessibility & WCAG Compliance",
        description: "AA/AAA accessibility compliance ensuring your software is fully usable for all audiences.",
      },
      {
        step: "6.",
        title: "Motion & Micro-Interaction Design",
        description: "Subtle physics-based animations that guide attention and make digital products feel premium and alive.",
      },
    ],
    servicesTitle: "Our Design & Prototyping Workflow",
    servicesList: [
      {
        id: "ux-disc",
        number: "01",
        title: "Stakeholder Discovery & Persona Mapping",
        description: "Aligning on core user goals, pain points, and technical constraints.",
      },
      {
        id: "ux-wire",
        number: "02",
        title: "Information Architecture & Wireframing",
        description: "Low-fidelity structural layouts organizing complex workflows effortlessly.",
      },
      {
        id: "ux-proto",
        number: "03",
        title: "High-Fidelity Visual Design & Tokens",
        description: "Crafting beautiful typography, color systems, and modern component states.",
      },
      {
        id: "ux-test",
        number: "04",
        title: "User Testing & Clickstream Validation",
        description: "Running moderated usability sessions to validate ease of use.",
      },
      {
        id: "ux-handoff",
        number: "05",
        title: "Developer Handoff & Storybook Setup",
        description: "Detailed component specs, responsive breakpoints, and animations ready for engineering.",
      },
      {
        id: "ux-audit",
        number: "06",
        title: "Post-Launch Usability Audits",
        description: "Continuous iteration and heat-map analysis to refine key conversion metrics.",
      },
    ],
    whyUsSubtext: "Compare our engineering-first design systems against generic graphic design agencies.",
    whyUsRows: [
      {
        number: "01",
        category: "Developer Alignment",
        capability: "Direct code-to-design token synchronization",
        godigitifyStandard: "1:1 parity between Figma components and React code",
        impactMetric: "50% Faster Dev Cycles",
      },
      {
        number: "02",
        category: "Accessibility",
        capability: "WCAG 2.1 AA/AAA compliance validation",
        godigitifyStandard: "Audited color contrast, keyboard navigation, and screen reader labels",
        impactMetric: "100% WCAG AA Certified",
      },
      {
        number: "03",
        category: "Conversion Impact",
        capability: "Funnel drop-off reduction through intuitive UX",
        godigitifyStandard: "Streamlined sign-up and onboarding journeys",
        impactMetric: "+42% Conversion Lift",
      },
    ],
    whyUsCtaHeading: "Ready to transform your software with an exceptional user experience?",
  },

  // 12. Digital Brand Engineering™
  "digital-brand-engineering": {
    id: "digital-brand-engineering",
    category: "Services",
    title: "Digital Brand Engineering™",
    breadcrumbCategory: "Services",
    heroHeadline: "Digital Brand Engineering™ & Identity Systems",
    heroSubtext1:
      "In crowded digital markets, weak visual branding and disjointed brand messaging cause prospective customers to overlook world-class technical capabilities.",
    heroSubtext2:
      "We architect modern brand ecosystems, distinctive digital visual identities, 3D product assets, and authoritative digital presences that position you as an industry leader.",
    catalogQuestion: "How Does Digital Brand Engineering Drive Enterprise Valuation",
    catalogSubtext:
      "Premium branding commands higher enterprise pricing, builds immediate credibility with Fortune 500 buyers, and differentiates your technology in competitive bids.",
    valuePropositions: [
      {
        step: "1.",
        title: "Core Brand Positioning & Narrative",
        description: "Defining category-defining value propositions, messaging pillars, and strategic brand positioning.",
      },
      {
        step: "2.",
        title: "Comprehensive Visual Identity Kits",
        description: "Logomarks, modern typography pairings, bespoke color palettes, and global brand guidelines.",
      },
      {
        step: "3.",
        title: "3D Product Modeling & Motion Graphics",
        description: "Photorealistic 3D hardware and digital asset rendering for compelling product presentations.",
      },
      {
        step: "4.",
        title: "Digital Brand Guidelines & Styleguides",
        description: "Interactive web-based brand guidelines ensuring brand consistency across all global touchpoints.",
      },
      {
        step: "5.",
        title: "Investor & Sales Presentation Decks",
        description: "Executive slide decks and collateral engineered to win enterprise bids and investor term sheets.",
      },
      {
        step: "6.",
        title: "Omnichannel Brand Consistency",
        description: "Uniform presentation across marketing sites, product dashboards, docs, and mobile applications.",
      },
    ],
    servicesTitle: "Brand Engineering Engagement Phases",
    servicesList: [
      {
        id: "dbe-audit",
        number: "01",
        title: "Competitive Landscape & Brand Audit",
        description: "Analyzing market positioning to identify whitespace and differentiation vectors.",
      },
      {
        id: "dbe-strat",
        number: "02",
        title: "Strategic Positioning & Storytelling",
        description: "Crafting the core value thesis that resonates with enterprise procurement teams.",
      },
      {
        id: "dbe-visual",
        number: "03",
        title: "Visual Identity & Design Tokens",
        description: "Iterative exploration of brand identity, symbols, typography, and color aesthetics.",
      },
      {
        id: "dbe-3d",
        number: "04",
        title: "3D Visualization & Brand Motion",
        description: "Designing dynamic brand motion, video bumpers, and interactive digital elements.",
      },
      {
        id: "dbe-kit",
        number: "05",
        title: "Collateral & Pitch Kit Production",
        description: "Creating print, digital, presentation, and marketing templates.",
      },
      {
        id: "dbe-launch",
        number: "06",
        title: "Global Brand Rollout & Governance",
        description: "Deploying updated brand assets across all digital surfaces with brand asset portals.",
      },
    ],
    whyUsSubtext: "Compare our engineering-backed digital branding against traditional creative design houses.",
    whyUsRows: [
      {
        number: "01",
        category: "Technical Integration",
        capability: "Direct CSS/Token exports for developers",
        godigitifyStandard: "Ready-to-import design tokens and SVG asset libraries",
        impactMetric: "Zero Asset Friction",
      },
      {
        number: "02",
        category: "Brand Consistency",
        capability: "Web-based global brand guidelines",
        godigitifyStandard: "Interactive living styleguide updated in real time",
        impactMetric: "100% Brand Cohesion",
      },
      {
        number: "03",
        category: "Market Authority",
        capability: "Executive-grade visual credibility",
        godigitifyStandard: "World-class aesthetic positioning for enterprise buyers",
        impactMetric: "3x Buyer Trust",
      },
    ],
    whyUsCtaHeading: "Ready to elevate your company with Digital Brand Engineering™?",
  },

  // 13. Managed Technology Services
  "managed-tech-services": {
    id: "managed-tech-services",
    category: "Services",
    title: "Managed Technology Services",
    breadcrumbCategory: "Services",
    heroHeadline: "24/7 Managed Technology & Infrastructure Services",
    heroSubtext1:
      "Managing complex cloud architecture, patching zero-day vulnerabilities, and scaling database clusters drains in-house engineering focus from core product features.",
    heroSubtext2:
      "We provide 24/7/365 Site Reliability Engineering (SRE), managed cloud operations, proactive security monitoring, and guaranteed 99.99% uptime SLAs.",
    catalogQuestion: "Why Partner With Godigitify for Managed Services",
    catalogSubtext:
      "Outsourcing infrastructure maintenance to our certified cloud architects ensures enterprise-grade reliability, SOC 2 compliance, and drastic cloud bill optimizations.",
    valuePropositions: [
      {
        step: "1.",
        title: "24/7/365 NOC & Incident Response",
        description: "Real-time monitoring with sub-15 minute response time SLAs for mission-critical production outages.",
      },
      {
        step: "2.",
        title: "Cloud FinOps & Cost Optimization",
        description: "Continuous cloud cost rightsizing, spot instance orchestration, and reserved capacity management.",
      },
      {
        step: "3.",
        title: "Continuous Security & Patch Management",
        description: "Automated vulnerability scanning, OS kernel patching, and compliance auditing without downtime.",
      },
      {
        step: "4.",
        title: "Automated Backup & Disaster Recovery",
        description: "Multi-region encrypted snapshots with automated failover testing ensuring zero data loss.",
      },
      {
        step: "5.",
        title: "Database Administration (DBA)",
        description: "Managed PostgreSQL, Redis, and MongoDB maintenance, query indexing, and connection pooling.",
      },
      {
        step: "6.",
        title: "Dedicated Fractional DevOps Team",
        description: "Experienced cloud engineers on demand to execute CI/CD upgrades and architecture refactors.",
      },
    ],
    servicesTitle: "Managed Services Operating Framework",
    servicesList: [
      {
        id: "mts-audit",
        number: "01",
        title: "Infrastructure Onboarding & Health Audit",
        description: "Comprehensive inspection of AWS/Azure/GCP environments and security baselines.",
      },
      {
        id: "mts-telemetry",
        number: "02",
        title: "Telemetry & APM Setup",
        description: "Deploying Datadog/Prometheus monitoring with proactive anomaly detection.",
      },
      {
        id: "mts-runbooks",
        number: "03",
        title: "Incident Runbook Codification",
        description: "Documenting automated triage playbooks and incident escalation matrix.",
      },
      {
        id: "mts-ops",
        number: "04",
        title: "24/7 Active Operations & Triage",
        description: "Round-the-clock eyes on glass monitoring and automated alert remediation.",
      },
      {
        id: "mts-reviews",
        number: "05",
        title: "Monthly FinOps & Health Reviews",
        description: "Detailed monthly executive reporting on uptime metrics, latency, and cost savings.",
      },
      {
        id: "mts-evolve",
        number: "06",
        title: "Architecture Modernization Sprints",
        description: "Continuous improvements to infrastructure as code, security hardening, and caching.",
      },
    ],
    whyUsSubtext: "Compare our dedicated SRE managed services against expensive in-house 24/7 NOC hiring.",
    whyUsRows: [
      {
        number: "01",
        category: "SLA Guarantee",
        capability: "Contractual uptime and response time SLA",
        godigitifyStandard: "99.99% uptime SLA with <15min critical incident response",
        impactMetric: "99.99% Production Uptime",
      },
      {
        number: "02",
        category: "Cost Efficiency",
        capability: "Cloud bill reduction and rightsizing",
        godigitifyStandard: "Automated idle resource teardown and spot allocation",
        impactMetric: "35% Cloud Cost Reduction",
      },
      {
        number: "03",
        category: "Coverage",
        capability: "Round-the-clock engineering coverage",
        godigitifyStandard: "True 24/7 follow-the-sun SRE team on duty",
        impactMetric: "24/7/365 Guaranteed",
      },
    ],
    whyUsCtaHeading: "Ready for stress-free cloud reliability with 24/7 Managed Technology Services?",
  },

  // 14. Enterprise Integrations
  "enterprise-integrations": {
    id: "enterprise-integrations",
    category: "Technology & Engineering",
    title: "Enterprise Integrations",
    breadcrumbCategory: "Technology & Engineering",
    heroHeadline: "Enterprise Integrations & API Architecture",
    heroSubtext1:
      "Siloed enterprise systems, incompatible data formats, and brittle point-to-point connections create operational blind spots and data desynchronization.",
    heroSubtext2:
      "We architect event-driven enterprise service buses, resilient API gateways, and automated sync engines connecting Salesforce, SAP, Oracle, Stripe, and proprietary platforms.",
    catalogQuestion: "How Enterprise Integrations Eliminate Data Silos",
    catalogSubtext:
      "Modern integration architecture connects every application in real-time with event streaming, guaranteed delivery, and automated schema validation.",
    valuePropositions: [
      {
        step: "1.",
        title: "Event-Driven Architecture (Kafka / RabbitMQ)",
        description: "High-throughput asynchronous messaging handling millions of events per second with zero drop.",
      },
      {
        step: "2.",
        title: "Enterprise Service Bus (ESB) & iPaaS",
        description: "Connecting legacy on-premises ERPs with modern cloud SaaS platforms through robust middleware.",
      },
      {
        step: "3.",
        title: "REST, GraphQL & gRPC API Gateways",
        description: "Unified API facades with rate limiting, token authentication, and centralized logging.",
      },
      {
        step: "4.",
        title: "Bidirectional Data Synchronization",
        description: "Real-time, conflict-free data replication between CRMs, billing systems, and inventory databases.",
      },
      {
        step: "5.",
        title: "Webhook & Event Orchestration",
        description: "Resilient webhook dispatchers with exponential backoff, dead-letter queues, and idempotency keys.",
      },
      {
        step: "6.",
        title: "Enterprise Security & mTLS",
        description: "Mutual TLS encryption, IP whitelisting, and OAuth2 token authorization for all cross-system calls.",
      },
    ],
    servicesTitle: "Integration Engineering Methodology",
    servicesList: [
      {
        id: "ei-audit",
        number: "01",
        title: "API Inventory & Data Flow Mapping",
        description: "Cataloging all existing endpoints, rate limits, data schemas, and synchronization needs.",
      },
      {
        id: "ei-arch",
        number: "02",
        title: "Event & Middleware Architecture",
        description: "Selecting the optimal integration pattern: event streaming, webhook queues, or ETL.",
      },
      {
        id: "ei-security",
        number: "03",
        title: "Security & Credential Vaulting",
        description: "Securing API keys and certificates with AWS Secrets Manager or HashiCorp Vault.",
      },
      {
        id: "ei-build",
        number: "04",
        title: "Connector Development & Testing",
        description: "Building robust, typed integration adapters with schema validation and error handling.",
      },
      {
        id: "ei-bench",
        number: "05",
        title: "Load Testing & Chaos Verification",
        description: "Simulating network partitions, endpoint downtime, and high traffic spikes to verify retry logic.",
      },
      {
        id: "ei-monitor",
        number: "06",
        title: "Live Telemetry & Production Handover",
        description: "Full dashboard monitoring for payload sizes, queue depths, and end-to-end sync latencies.",
      },
    ],
    whyUsSubtext:
      "Compare our robust event-driven integration architecture with fragile direct point-to-point webhooks.",
    whyUsRows: [
      {
        number: "01",
        category: "Fault Tolerance",
        capability: "Dead-letter queues and automated idempotent retries",
        godigitifyStandard: "Zero data loss even during third-party API outages",
        impactMetric: "100% Delivery Guarantee",
      },
      {
        number: "02",
        category: "Throughput",
        capability: "Event processing capacity under peak load",
        godigitifyStandard: "Scales to 100k+ events/sec with Kafka streaming",
        impactMetric: "<50ms End-to-End Sync",
      },
      {
        number: "03",
        category: "Schema Validation",
        capability: "Runtime JSON Schema & Protobuf verification",
        godigitifyStandard: "Strict schema contracts preventing corrupt data ingestion",
        impactMetric: "Zero Corrupt Records",
      },
    ],
    whyUsCtaHeading: "Ready to connect your enterprise software with unified integration architecture?",
  },

  // 15. Quality Engineering & Testing
  "quality-engineering": {
    id: "quality-engineering",
    category: "Technology & Engineering",
    title: "Quality Engineering & Testing",
    breadcrumbCategory: "Technology & Engineering",
    heroHeadline: "Quality Engineering & Automated Testing",
    heroSubtext1:
      "Production bugs, performance regressions, and broken releases cost millions in customer trust and emergency engineering hotfixes.",
    heroSubtext2:
      "We build end-to-end automated test suites, CI/CD regression gates, performance load testing, and security vulnerability scans to guarantee zero-defect releases.",
    catalogQuestion: "How Quality Engineering Accelerates Release Velocity",
    catalogSubtext:
      "Automated testing doesn't slow developers down—it gives teams the confidence to ship multiple times a day with zero fear of breaking production.",
    valuePropositions: [
      {
        step: "1.",
        title: "End-to-End Automation (Playwright / Cypress)",
        description: "Cross-browser regression suites running in parallel across desktop and mobile form factors.",
      },
      {
        step: "2.",
        title: "API & Contract Testing",
        description: "Automated verification of request/response contracts preventing breaking backend changes.",
      },
      {
        step: "3.",
        title: "Performance & Stress Load Testing (k6 / Locust)",
        description: "Benchmarking application throughput, memory leaks, and database bottlenecks under 100k+ concurrent users.",
      },
      {
        step: "4.",
        title: "CI/CD Deployment Gates",
        description: "Automated quality gates blocking pull requests that introduce test failures or test coverage regressions.",
      },
      {
        step: "5.",
        title: "Accessibility & Visual Regression Testing",
        description: "Automated screenshot diffing and axe-core accessibility compliance checks on every commit.",
      },
      {
        step: "6.",
        title: "Chaos Engineering & Resiliency Testing",
        description: "Simulating cloud provider outages and slow networks to ensure graceful frontend degradation.",
      },
    ],
    servicesTitle: "Quality Engineering Lifecycle",
    servicesList: [
      {
        id: "qe-audit",
        number: "01",
        title: "Test Gap & Risk Assessment",
        description: "Auditing current test coverage, flake rates, and identifying critical user path risks.",
      },
      {
        id: "qe-framework",
        number: "02",
        title: "Automation Framework Setup",
        description: "Configuring Playwright test runners with Dockerized parallel execution pipelines.",
      },
      {
        id: "qe-suite",
        number: "03",
        title: "Critical Path Test Authoring",
        description: "Writing deterministic test scenarios covering authentication, checkout, and data entry.",
      },
      {
        id: "qe-cicd",
        number: "04",
        title: "GitHub Actions / GitLab CI Integration",
        description: "Plugging automated tests directly into deployment workflows with artifact reporting.",
      },
      {
        id: "qe-perf",
        number: "05",
        title: "Performance & Soak Load Testing",
        description: "Executing simulated high-traffic spikes to determine breaking points and auto-scale limits.",
      },
      {
        id: "qe-maintain",
        number: "06",
        title: "Flake Elimination & Test Maintenance",
        description: "Continuous test suite tuning to keep execution times under 5 minutes with zero false positives.",
      },
    ],
    whyUsSubtext: "Compare our automated continuous quality engineering against slow, error-prone manual QA testing.",
    whyUsRows: [
      {
        number: "01",
        category: "Test Execution Time",
        capability: "Full regression suite run duration",
        godigitifyStandard: "Parallelized cloud test execution completed in under 4 minutes",
        impactMetric: "10x Faster Releases",
      },
      {
        number: "02",
        category: "Bug Prevention",
        capability: "Production defect escape rate",
        godigitifyStandard: "Automated gates catch 98%+ of regressions before merge",
        impactMetric: "<0.2% Bug Escape Rate",
      },
      {
        number: "03",
        category: "Test Flakiness",
        capability: "False-positive test failures",
        godigitifyStandard: "Deterministic wait conditions with auto-retry mechanisms",
        impactMetric: "Zero Flaky Tests",
      },
    ],
    whyUsCtaHeading: "Ready to eliminate production bugs with automated Quality Engineering?",
  },
};

export const DEFAULT_SERVICE_KEY = "ai-agentic-solutions";

const ALIAS_MAP: Record<string, string> = {
  "ai-automation": "ai-agentic-solutions",
  "ai": "ai-agentic-solutions",
  "agentic": "ai-agentic-solutions",
  "intelligent-automation": "intelligent-process-automation",
  "automation": "intelligent-process-automation",
  "rpa": "intelligent-process-automation",
  "software": "custom-software",
  "custom": "custom-software",
  "web": "web-digital",
  "digital": "web-digital",
  "mobile": "mobile-apps",
  "app": "mobile-apps",
  "apps": "mobile-apps",
  "saas": "product-saas",
  "product": "product-saas",
  "uiux": "ui-ux-design",
  "ui-ux": "ui-ux-design",
  "design": "ui-ux-design",
  "brand": "digital-brand-engineering",
  "branding": "digital-brand-engineering",
  "managed": "managed-tech-services",
  "managed-services": "managed-tech-services",
  "cloud": "cloud-modernization",
  "modernization": "cloud-modernization",
  "security": "cybersecurity",
  "data": "data-analytics",
  "analytics": "data-analytics",
  "integration": "enterprise-integrations",
  "integrations": "enterprise-integrations",
  "qa": "quality-engineering",
  "testing": "quality-engineering",
  "quality": "quality-engineering",
};

export function getServiceContent(key: string): ServiceContent {
  const normalizedKey = key.replace("#", "").toLowerCase().trim();
  const resolvedKey = ALIAS_MAP[normalizedKey] || normalizedKey;
  return SERVICES_CONTENT_MAP[resolvedKey] || SERVICES_CONTENT_MAP[DEFAULT_SERVICE_KEY];
}

