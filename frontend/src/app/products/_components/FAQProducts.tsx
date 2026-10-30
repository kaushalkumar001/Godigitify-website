"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const SERVICE_FAQS: Record<string, FAQItem[]> = {
  // 1. AI & Intelligent Automation
  "ai-automation": [
    {
      id: "ai-1",
      question: "What is AI & Intelligent Automation for enterprise?",
      answer:
        "AI & Intelligent Automation is the integration of autonomous LLM agents, machine learning pipelines, and robotic process automation (RPA) into core business workflows to eliminate repetitive manual tasks and accelerate operations 24/7.",
    },
    {
      id: "ai-2",
      question: "How does Godigitify build autonomous AI agents?",
      answer:
        "We develop custom multi-agent swarms using frameworks like LangChain, CrewAI, and AutoGen. Agents autonomously parse data, trigger backend APIs, interact with internal tools, and resolve complex workflows with human-in-the-loop oversight.",
    },
    {
      id: "ai-3",
      question: "What is Retrieval-Augmented Generation (RAG)?",
      answer:
        "RAG combines vector databases (Pinecone, Chroma, pgvector) with generative AI models. It retrieves real-time proprietary company data to give accurate, grounded answers without hallucinations or model retraining.",
    },
    {
      id: "ai-4",
      question: "How are our proprietary models and private data secured?",
      answer:
        "We implement zero-trust architecture, VPC deployment, strict access controls, and private model instances on AWS/Azure, ensuring your proprietary enterprise data is never used for public model training.",
    },
    {
      id: "ai-5",
      question: "Which LLMs and foundational models do you support?",
      answer:
        "We work with OpenAI (GPT-4o), Anthropic Claude 3.5, Google Gemini, and private open-source models like Llama 3 and Mistral fine-tuned for specialized domain tasks.",
    },
    {
      id: "ai-6",
      question: "How fast can an enterprise AI automation solution be deployed?",
      answer:
        "Our modular engineering architecture allows us to deliver functional AI proof-of-concepts (PoCs) in 2 to 3 weeks, scaling to enterprise production deployment within 6 to 8 weeks.",
    },
  ],

  // 2. Custom Software Engineering
  "custom-software": [
    {
      id: "cs-1",
      question: "What is custom software engineering?",
      answer:
        "Custom software engineering is the end-to-end design, architecture, and programming of bespoke digital systems crafted specifically for your organization's unique business logic, workflows, and scaling needs.",
    },
    {
      id: "cs-2",
      question: "What tech stacks does Godigitify specialize in?",
      answer:
        "We build with modern enterprise stacks including Next.js, React, Node.js, Python (FastAPI/Django), Go, Java Spring Boot, PostgreSQL, MongoDB, Docker, and Kubernetes.",
    },
    {
      id: "cs-3",
      question: "Can you modernize our legacy systems without downtime?",
      answer:
        "Yes. We specialize in strangler fig pattern migrations, containerization, and phased microservice refactoring, enabling seamless modernization without interrupting live business operations.",
    },
    {
      id: "cs-4",
      question: "How do you ensure enterprise code quality and scalability?",
      answer:
        "We enforce automated testing (unit, integration, and E2E), strict TypeScript typings, comprehensive PR reviews, and modular microservices architectures built for horizontal auto-scaling.",
    },
    {
      id: "cs-5",
      question: "Do we own 100% of the intellectual property (IP) and source code?",
      answer:
        "Yes, absolutely. You retain complete ownership of all source code, architecture diagrams, infrastructure scripts, and intellectual property from day one.",
    },
    {
      id: "cs-6",
      question: "What is your post-launch support and SLA commitment?",
      answer:
        "We provide 24/7 proactive monitoring, dedicated maintenance sprints, security patch management, and enterprise-grade uptime SLAs to ensure continuous peak performance.",
    },
  ],

  // 3. Product & SaaS Engineering
  "product-saas": [
    {
      id: "saas-1",
      question: "What is Product & SaaS Engineering?",
      answer:
        "Product & SaaS Engineering covers the entire lifecycle of multi-tenant cloud software—from MVP conceptualization and multi-tenant database design to automated billing, tier access, and global scaling.",
    },
    {
      id: "saas-2",
      question: "How do you architect multi-tenant SaaS platforms?",
      answer:
        "We implement secure tenant isolation models (database-per-tenant, schema-per-tenant, or partitioned shared schemas) paired with robust role-based access control (RBAC) and enterprise SSO.",
    },
    {
      id: "saas-3",
      question: "How are billing and subscription lifecycles integrated?",
      answer:
        "We integrate global subscription billing systems including Stripe, Paddle, and Razorpay with automated invoicing, recurring billing, tier upgrades, and webhook-driven account provisioning.",
    },
    {
      id: "saas-4",
      question: "What is the typical timeline to launch an enterprise MVP?",
      answer:
        "With our rapid SaaS prototyping accelerators and pre-tested component libraries, we typically launch a high-velocity, market-ready MVP within 6 to 10 weeks.",
    },
    {
      id: "saas-5",
      question: "How does the platform handle millions of concurrent users?",
      answer:
        "We build on distributed serverless/microservices architectures with edge caching (Cloudflare/CDN), Redis session caching, connection pooling, and autoscaling Kubernetes clusters.",
    },
    {
      id: "saas-6",
      question: "Can you help prepare our SaaS platform for enterprise security audits?",
      answer:
        "Yes, our platforms are engineered to meet SOC 2, HIPAA, and GDPR standards with audit logging, data encryption in transit and at rest, and zero-trust authentication.",
    },
  ],

  // 4. Web & Digital Experience Engineering
  "web-digital": [
    {
      id: "wd-1",
      question: "What is Web & Digital Experience Engineering?",
      answer:
        "It is the art and engineering of high-performance, conversion-optimized web applications and digital interfaces that combine sub-second page loads, stunning motion UI, and seamless responsive design.",
    },
    {
      id: "wd-2",
      question: "Why do you specialize in Next.js and modern React frameworks?",
      answer:
        "Next.js provides hybrid static and server-rendered generation, automatic image optimization, edge routing, and superior SEO performance, guaranteeing 95+ Google Lighthouse scores.",
    },
    {
      id: "wd-3",
      question: "How do you ensure high Google Lighthouse and Core Web Vitals scores?",
      answer:
        "We enforce critical CSS inlining, font subsetting, asset compression, lazy loading, and code splitting to ensure First Contentful Paint (FCP) and Largest Contentful Paint (LCP) stay under 1.2 seconds.",
    },
    {
      id: "wd-4",
      question: "Can you integrate headless CMS and custom design systems?",
      answer:
        "Yes, we build custom Tailwind design tokens and integrate headless CMS platforms like Sanity, Strapi, Contentful, or custom administrative dashboards for effortless content management.",
    },
    {
      id: "wd-5",
      question: "How are animations and motion designed without slowing down the site?",
      answer:
        "We use GPU-accelerated motion engines like Framer Motion and Lenis smooth scroll, ensuring 60fps animations that never block the main thread or degrade mobile performance.",
    },
    {
      id: "wd-6",
      question: "Is the web experience optimized for internationalization (i18n)?",
      answer:
        "Yes, we configure multi-language routing, dynamic currency localization, localized SEO metadata, and CDN edge delivery for global audiences.",
    },
  ],

  // 5. Mobile App Development
  "mobile-apps": [
    {
      id: "ma-1",
      question: "Do you build native or cross-platform mobile apps?",
      answer:
        "We specialize in high-performance cross-platform development with React Native and Flutter, as well as native Swift (iOS) and Kotlin (Android) when deep hardware access is required.",
    },
    {
      id: "ma-2",
      question: "How do you guarantee a native feel on iOS and Android?",
      answer:
        "We adhere strictly to Apple Human Interface Guidelines and Google Material Design, leveraging native UI threads, haptic feedback, and fluid 120Hz gesture animations.",
    },
    {
      id: "ma-3",
      question: "How do you handle offline mode and data synchronization?",
      answer:
        "We implement offline-first database architectures with SQLite/WatermelonDB, background queue sync, and conflict-resolution algorithms so users never experience disruption.",
    },
    {
      id: "ma-4",
      question: "Do you assist with Apple App Store and Google Play Store submissions?",
      answer:
        "Yes. We handle the entire submission, app review compliance, certificate signing, testflight beta distribution, and guidelines approvals from start to finish.",
    },
    {
      id: "ma-5",
      question: "How are push notifications and in-app messaging handled?",
      answer:
        "We integrate Firebase Cloud Messaging (FCM), Apple Push Notification service (APNs), and platforms like OneSignal for targeted, segmented, and transactional push notifications.",
    },
    {
      id: "ma-6",
      question: "What security measures are implemented on mobile devices?",
      answer:
        "We use hardware keychain/keystore encryption, biometric authentication (Face ID/Touch ID), SSL pinning, and root/jailbreak detection to ensure absolute device security.",
    },
  ],

  // 6. Cloud & Application Modernization
  "cloud-modernization": [
    {
      id: "cm-1",
      question: "What is cloud modernization and migration?",
      answer:
        "Cloud modernization is the process of transitioning monolithic legacy applications into agile, cloud-native architectures powered by microservices, serverless computing, and automated DevOps.",
    },
    {
      id: "cm-2",
      question: "Which cloud platforms do you support?",
      answer:
        "We are cloud-agnostic and hold expertise in Amazon Web Services (AWS), Google Cloud Platform (GCP), and Microsoft Azure, architecting resilient multi-cloud and hybrid environments.",
    },
    {
      id: "cm-3",
      question: "How do you implement Infrastructure as Code (IaC)?",
      answer:
        "We use Terraform, AWS CDK, and Pulumi to define your entire infrastructure in code, ensuring reproducible, version-controlled, and self-healing environments.",
    },
    {
      id: "cm-4",
      question: "How does Godigitify optimize monthly cloud costs (FinOps)?",
      answer:
        "Through automated rightsizing, spot instances, auto-scaling policies, and serverless architectures, we typically reduce client monthly cloud bills by 30% to 50%.",
    },
    {
      id: "cm-5",
      question: "What is your approach to Disaster Recovery (DR) and High Availability?",
      answer:
        "We engineer multi-region active-active or active-passive setups with automated failover, regular RPO/RTO testing, and immutable backup snapshots.",
    },
    {
      id: "cm-6",
      question: "How do CI/CD pipelines automate deployment?",
      answer:
        "We build zero-downtime blue-green and canary deployment pipelines with GitHub Actions, GitLab CI, and ArgoCD for continuous, risk-free shipping.",
    },
  ],

  // 7. Data Engineering & Analytics
  "data-analytics": [
    {
      id: "da-1",
      question: "What is modern data engineering?",
      answer:
        "Data engineering involves designing high-throughput data pipelines, data warehouses, and analytics infrastructure that convert raw company data into clean, real-time business intelligence.",
    },
    {
      id: "da-2",
      question: "What data warehousing platforms do you work with?",
      answer:
        "We architect modern data stacks on Snowflake, Google BigQuery, Amazon Redshift, and Databricks with dbt (data build tool) for robust modeling and transformation.",
    },
    {
      id: "da-3",
      question: "Can you handle real-time streaming data?",
      answer:
        "Yes. We implement real-time streaming architectures using Apache Kafka, Apache Flink, and AWS Kinesis for sub-second event ingestion and streaming analytics.",
    },
    {
      id: "da-4",
      question: "How do you ensure data governance and GDPR/CCPA compliance?",
      answer:
        "We enforce role-based access, data masking, column-level encryption, lineage tracking, and automated compliance auditing across the entire data lifecycle.",
    },
    {
      id: "da-5",
      question: "Can you build custom executive BI dashboards?",
      answer:
        "Yes, we build real-time interactive dashboards embedded directly into your software using Apache Superset, Tableau, Power BI, or custom D3.js/Tremor web dashboards.",
    },
    {
      id: "da-6",
      question: "How does clean data engineering feed into predictive AI?",
      answer:
        "Our data pipelines clean, standardize, and vectorize historical enterprise records, creating feature stores that directly train and fine-tune predictive and generative AI models.",
    },
  ],

  // 8. Cybersecurity & Digital Trust
  "cybersecurity": [
    {
      id: "sec-1",
      question: "What is Godigitify's approach to cybersecurity and digital trust?",
      answer:
        "We engineer security into the core of your software from the very first line of code (DevSecOps), following zero-trust principles, continuous vulnerability scanning, and defense-in-depth.",
    },
    {
      id: "sec-2",
      question: "Do you conduct penetration testing and vulnerability assessments?",
      answer:
        "Yes. We perform thorough static application security testing (SAST), dynamic testing (DAST), and penetration testing covering OWASP Top 10 vulnerabilities.",
    },
    {
      id: "sec-3",
      question: "How do you protect APIs from unauthorized access and attacks?",
      answer:
        "We implement OAuth2/OIDC, JWT validation, rate limiting, Web Application Firewalls (Cloudflare/AWS WAF), and mutual TLS (mTLS) to secure all external and internal API endpoints.",
    },
    {
      id: "sec-4",
      question: "Can you help our software achieve SOC 2 or ISO 27001 compliance?",
      answer:
        "Yes. We assist in auditing, gap remediation, policy definition, and infrastructure hardening to help you achieve and maintain SOC 2 Type II, ISO 27001, and HIPAA compliance.",
    },
    {
      id: "sec-5",
      question: "How is customer data encrypted in transit and at rest?",
      answer:
        "All data in transit is protected with TLS 1.3 encryption, and data at rest is encrypted with AES-256 via hardware security modules (HSM) and managed KMS keys.",
    },
    {
      id: "sec-6",
      question: "What incident response and disaster protocols are included?",
      answer:
        "We establish 24/7 SIEM monitoring, automated intrusion detection alerts, incident runbooks, and rapid-isolation procedures to neutralize threats instantly.",
    },
  ],

  // 9. UI/UX & Experience Design
  "ui-ux-design": [
    {
      id: "ux-1",
      question: "What is Godigitify's approach to UI/UX and Experience Design?",
      answer:
        "We combine behavioral psychology, conversion rate optimization (CRO), and enterprise Figma design systems to craft interfaces that are intuitive, accessible, and engineered to drive measurable user actions.",
    },
    {
      id: "ux-2",
      question: "Do you deliver complete scalable design systems?",
      answer:
        "Yes. We deliver tokenized design systems with atomic components, WCAG AAA accessible color palettes, responsive typography scales, and interactive micro-animation states ready for frontend engineering handoff.",
    },
    {
      id: "ux-3",
      question: "How do you validate design decisions before coding?",
      answer:
        "We build clickable high-fidelity prototypes in Figma, conduct moderated user testing sessions, perform heat-map eye-tracking simulations, and gather qualitative feedback before a single line of production code is written.",
    },
    {
      id: "ux-4",
      question: "Can you redesign our existing platform without confusing active users?",
      answer:
        "Yes. We specialize in phased evolutionary redesigns. We audit customer journey bottlenecks, preserve familiar navigation patterns, and roll out UI enhancements iteratively with A/B testing and telemetry.",
    },
    {
      id: "ux-5",
      question: "How do designers collaborate with our frontend engineering team?",
      answer:
        "Our designers work directly inside Storybook and Figma Dev Mode, providing tokenized CSS variables, responsive layout specs, and asset exports that map 1:1 with Tailwind CSS, React, and Next.js components.",
    },
    {
      id: "ux-6",
      question: "What is the typical timeline for an end-to-end product redesign?",
      answer:
        "Discovery and wireframing typically take 2 weeks, followed by complete high-fidelity component designs and interactive prototypes within 3 to 4 weeks depending on screen count.",
    },
  ],

  // 10. Quality Engineering & Testing
  "quality-engineering": [
    {
      id: "qe-1",
      question: "What is Quality Engineering & Automated Testing?",
      answer:
        "Quality Engineering embeds automated verification into every stage of development—from unit and API regression testing to end-to-end Playwright tests, load benchmarking, and automated security vulnerability checks in CI/CD pipelines.",
    },
    {
      id: "qe-2",
      question: "What testing tools and frameworks does Godigitify implement?",
      answer:
        "We use Playwright, Cypress, Jest, Vitest, k6 for load testing, Postman/Newman for API contracts, and SonarQube for static code analysis, ensuring complete multi-browser and multi-device coverage.",
    },
    {
      id: "qe-3",
      question: "How do you achieve zero regressions during continuous deployments?",
      answer:
        "Every Pull Request automatically triggers parallelized test suites in GitHub Actions or GitLab CI. Code cannot merge unless all integration and visual regression tests pass with 100% green status.",
    },
    {
      id: "qe-4",
      question: "Do you perform performance, stress, and spike load testing?",
      answer:
        "Yes. We simulate thousands of concurrent virtual users using k6 and Locust to identify database query deadlocks, server CPU throttles, and memory leaks before major marketing launches.",
    },
    {
      id: "qe-5",
      question: "Can you handle manual exploratory and edge-case testing?",
      answer:
        "Our QA engineers conduct structured exploratory testing sessions on real physical iOS, Android, macOS, and Windows hardware to uncover complex UX glitches that automated tests cannot catch.",
    },
    {
      id: "qe-6",
      question: "How do you prevent test suites from becoming flaky or slow?",
      answer:
        "We build deterministic test fixtures, isolate backend database states between runs, and parallelize tests across containerized CI runners, keeping test runs under 5 minutes.",
    },
  ],

  // 11. Digital Brand Engineering™
  "digital-brand-engineering": [
    {
      id: "brand-1",
      question: "What is Digital Brand Engineering™?",
      answer:
        "Digital Brand Engineering™ is the rigorous convergence of strategic brand identity, digital design tokens, and technical implementation. We engineer brand assets that live seamlessly across web apps, marketing sites, and enterprise software.",
    },
    {
      id: "brand-2",
      question: "What is included in a Digital Brand Engineering™ package?",
      answer:
        "You receive comprehensive brand positioning, custom vector typography, cohesive color token architectures, iconography libraries, responsive logo lockups, digital brand guidelines, and ready-to-use CSS token files.",
    },
    {
      id: "brand-3",
      question: "How does brand engineering differ from ordinary graphic design?",
      answer:
        "Traditional branding focuses on static print guidelines. Digital Brand Engineering™ formats every design decision for the web—ensuring WCAG contrast compliance, vector performance optimization, and seamless integration with web frameworks.",
    },
    {
      id: "brand-4",
      question: "Can you help reposition our legacy brand for modern enterprise clients?",
      answer:
        "Yes. We conduct competitive audits and stakeholder interviews to modernize your market positioning, elevating your visual identity and messaging to attract higher-tier B2B enterprise contracts.",
    },
    {
      id: "brand-5",
      question: "Do you supply design tokens that developers can import directly?",
      answer:
        "Yes. We output JSON design tokens and Tailwind theme configurations for colors, typography, border radiuses, and spacing so your developers can implement the brand with zero guesswork.",
    },
    {
      id: "brand-6",
      question: "How long does a full brand identity overhaul take?",
      answer:
        "A complete brand engineering sprint typically spans 3 to 5 weeks from initial market positioning and visual concept exploration to final digital design system delivery.",
    },
  ],

  // 12. Managed Technology Services
  "managed-tech-services": [
    {
      id: "mts-1",
      question: "What do Godigitify Managed Technology Services include?",
      answer:
        "We provide dedicated 24/7 site reliability engineering (SRE), real-time infrastructure telemetry, security patch management, database query optimization, and continuous bi-weekly agile feature development sprints.",
    },
    {
      id: "mts-2",
      question: "What are your incident response SLAs?",
      answer:
        "We guarantee a sub-15 minute response time for critical tier-1 production outages with 24/7/365 active monitoring, immediate escalation runbooks, and transparent root-cause analysis (RCA) reporting.",
    },
    {
      id: "mts-3",
      question: "Can we use managed hours for building new features?",
      answer:
        "Yes! Our managed agreements feature flexible sprint allocation. Any hours not consumed by maintenance are directly deployed toward building new user stories, UI enhancements, and API integrations.",
    },
    {
      id: "mts-4",
      question: "How does Godigitify collaborate with our internal team?",
      answer:
        "We integrate directly into your communication workflow: joining your Slack/Teams channels, participating in agile sprint planning, and managing tickets via Jira, Linear, or GitHub Projects.",
    },
    {
      id: "mts-5",
      question: "Which cloud platforms and hosting providers do you support?",
      answer:
        "We support AWS, Google Cloud Platform (GCP), Microsoft Azure, Vercel, Supabase, Cloudflare, and Kubernetes clusters, ensuring resilient multi-region architectures.",
    },
    {
      id: "mts-6",
      question: "How do you handle framework upgrades and dependency patches?",
      answer:
        "We run weekly automated vulnerability scans, test updates in dedicated staging environments with automated E2E tests, and deploy zero-downtime upgrades during scheduled maintenance windows.",
    },
  ],

  // 13. AI & Agentic Solutions
  "ai-agentic-solutions": [
    {
      id: "agentic-1",
      question: "What are AI & Agentic Solutions?",
      answer:
        "Agentic Solutions are autonomous AI systems that don't just generate text, but act as virtual team members—executing multi-step goals, making API calls, searching internal vector databases, and self-correcting errors.",
    },
    {
      id: "agentic-2",
      question: "How do agent swarms collaborate on complex tasks?",
      answer:
        "Using frameworks like CrewAI and AutoGen, we assign specialized roles (e.g., Researcher, Coder, Auditor, Reviewer). Agents communicate asynchronously, pass structured JSON payloads, and cross-validate each other's outputs.",
    },
    {
      id: "agentic-3",
      question: "How do you guarantee agents won't take unauthorized actions?",
      answer:
        "We implement deterministic tool execution boundaries, strict RBAC credentials, sandbox environments, and customizable human-in-the-loop approval gates for critical actions like financial payouts or database deletions.",
    },
    {
      id: "agentic-4",
      question: "What LLMs and embedding models do you support?",
      answer:
        "We support OpenAI GPT-4o, Anthropic Claude 3.5 Sonnet, Google Gemini 1.5 Pro, and private open-source models like Llama 3.1 and Mistral deployed inside your own AWS/Azure VPC.",
    },
    {
      id: "agentic-5",
      question: "How do you mitigate hallucinations in mission-critical workflows?",
      answer:
        "Through strict RAG grounding, multi-source citation verification, schema-enforced output validation (Pydantic), and automated regression evaluation suites via LangSmith.",
    },
    {
      id: "agentic-6",
      question: "What is the typical timeline to deploy an agentic workflow?",
      answer:
        "We can deliver a working proof-of-concept (PoC) connected to your data within 2 weeks, with production rollout, security hardening, and telemetry scaling within 4 to 6 weeks.",
    },
  ],

  // 14. Intelligent Process Automation
  "intelligent-process-automation": [
    {
      id: "ipa-1",
      question: "How does Intelligent Process Automation differ from basic RPA?",
      answer:
        "Traditional RPA relies on rigid rules and breaks when UI layouts change. IPA integrates Computer Vision OCR, Natural Language Processing, and Machine Learning to process unstructured documents and adapt to UI variations autonomously.",
    },
    {
      id: "ipa-2",
      question: "Can your automation bots integrate with legacy desktop ERPs?",
      answer:
        "Yes. We engineer resilient headless bots and API connectors capable of interacting with legacy AS/400 mainframes, SAP on-prem, Windows desktop software, and modern cloud applications simultaneously.",
    },
    {
      id: "ipa-3",
      question: "What is your document extraction accuracy rate?",
      answer:
        "Our specialized OCR and LLM extraction pipelines achieve 99.8%+ accuracy on standard invoices, purchase orders, medical bills, and customs manifests, complete with confidence scoring.",
    },
    {
      id: "ipa-4",
      question: "How are automation exceptions handled?",
      answer:
        "When an extraction or validation step falls below the configured confidence threshold (e.g. 95%), it is automatically routed to a human reviewer dashboard with highlighted discrepancies for one-click approval.",
    },
    {
      id: "ipa-5",
      question: "Does IPA maintain an immutable audit trail?",
      answer:
        "Yes. Every single action, screen state, timestamp, and API request is cryptographically logged for SOX, HIPAA, and ISO audit readiness.",
    },
    {
      id: "ipa-6",
      question: "What ROI can we expect from process automation?",
      answer:
        "Our clients typically experience an 80% to 95% reduction in manual document processing time and recoup their implementation investment within 90 days.",
    },
  ],

  // 15. Enterprise Integrations
  "enterprise-integrations": [
    {
      id: "int-1",
      question: "What enterprise software and ERP platforms do you integrate?",
      answer:
        "We build bi-directional, real-time integrations across Salesforce, SAP, Oracle NetSuite, Workday, HubSpot, Microsoft Dynamics, Stripe, Shopify Plus, and custom legacy databases.",
    },
    {
      id: "int-2",
      question: "How do you handle rate limits and downtime in third-party APIs?",
      answer:
        "We implement distributed message queues (Kafka, RabbitMQ, SQS) with exponential backoff, circuit breakers, dead-letter queues, and idempotency keys to guarantee zero data loss during vendor outages.",
    },
    {
      id: "int-3",
      question: "What integration architectural patterns do you specialize in?",
      answer:
        "We build Event-Driven Architectures (EDA), Enterprise Service Buses (ESB), hybrid cloud iPaaS solutions, GraphQL unified gateways, and high-speed gRPC microservice meshes.",
    },
    {
      id: "int-4",
      question: "How is security and data confidentiality enforced across integrations?",
      answer:
        "We enforce mutual TLS (mTLS), end-to-end payload encryption (AES-256), IP allowlisting, OAuth2 token rotation, and secret vaulting with HashiCorp Vault or AWS Secrets Manager.",
    },
    {
      id: "int-5",
      question: "Can you synchronize data bi-directionally without race conditions?",
      answer:
        "Yes. We implement event timestamping, vector clocks, and conflict-resolution algorithms to ensure eventual consistency and zero overwrites across distributed systems.",
    },
    {
      id: "int-6",
      question: "Do you provide real-time monitoring and alerting for integration health?",
      answer:
        "We build live telemetry dashboards tracking transaction throughput, sync latencies, queue depths, and error rates with automated PagerDuty/Slack incident alerts.",
    },
  ],
};

// Aliases for URL hash variations
SERVICE_FAQS["ai-automation"] = SERVICE_FAQS["ai-agentic-solutions"];
SERVICE_FAQS["web-digital-experiences"] = SERVICE_FAQS["web-digital"];
SERVICE_FAQS["saas-digital-products"] = SERVICE_FAQS["product-saas"];
SERVICE_FAQS["cyber-security"] = SERVICE_FAQS["cybersecurity"];


interface FAQProductsProps {
  serviceId?: string;
  serviceTitle?: string;
  title?: string;
  items?: FAQItem[];
}

export default function FAQProducts({
  serviceId = "ai-automation",
  serviceTitle,
  title = "Frequently asked questions",
  items,
}: FAQProductsProps) {
  // Resolve items based on active serviceId if custom items not directly passed
  const currentItems = items || SERVICE_FAQS[serviceId] || SERVICE_FAQS["ai-automation"];

  // Open first item by default and reset when service changes
  const [openId, setOpenId] = useState<string | null>(currentItems[0]?.id || null);

  useEffect(() => {
    if (currentItems.length > 0) {
      setOpenId(currentItems[0].id);
    } else {
      setOpenId(null);
    }
  }, [serviceId]);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-white text-neutral-900 py-20 sm:py-28 px-6 sm:px-12 lg:px-20 xl:px-28 font-sans select-text antialiased border-t border-neutral-100">
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Heading */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-medium tracking-tight text-neutral-950 leading-[1.12] max-w-[380px]">
              {title}
            </h2>
            {serviceTitle && (
              <p className="text-sm font-medium text-[#47216B] mt-3 tracking-wide uppercase">
                {serviceTitle}
              </p>
            )}
          </div>

          {/* Right Column: Accordion List */}
          <div className="lg:col-span-7">
            {/* Top Thick Rule as per uploaded image */}
            <div className="w-full border-t-2 border-neutral-950" />

            <div className="divide-y divide-neutral-200">
              {currentItems.map((item) => {
                const isOpen = openId === item.id;

                return (
                  <div key={item.id} className="border-b border-neutral-200">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between text-left cursor-pointer group focus:outline-hidden"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[16px] sm:text-[17.5px] font-medium text-neutral-950 group-hover:text-[#47216B] transition-colors pr-6">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-neutral-900 shrink-0 transition-transform duration-300 transform-gpu ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="text-sm sm:text-[15px] text-gray-700 leading-relaxed max-w-[620px] pb-6 sm:pb-7">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
