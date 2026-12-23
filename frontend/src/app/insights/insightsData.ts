/** Everything on /insights. Add a piece here and it appears in its section, in search and in the reader. */
export type InsightType = "report" | "guide" | "article" | "blog";

export interface Insight {
  id: string;
  type: InsightType;
  title: string;
  desc: string;
  /** shorter text for the opening */
  intro?: string;
  category: string;
  date?: string;
  level?: string;
  highlights: string[];
  content: string[];
}

export const INSIGHT_TYPES: { key: InsightType; one: string; many: string }[] = [
  { key: "report", one: "Report", many: "Reports" },
  { key: "guide", one: "Guide", many: "Guides" },
  { key: "article", one: "Article", many: "Articles" },
  { key: "blog", one: "Blog", many: "Blogs" },
];

export const INSIGHTS: Insight[] = [
  {
    id: "state-of-ai-2026",
    type: "report",
    title: "Enterprise AI & Agentic Systems Benchmark 2026",
    desc: "Comprehensive benchmark by Godigitify Research across 450+ enterprise technology leaders deploying autonomous agents, multi-model architectures, and governance frameworks.",
    intro: "How enterprise teams put autonomous agents, multi-model systems and governance to work.",
    date: "Q1 2026",
    category: "Research",
    highlights: [
      "68.4% of enterprises surveyed by Godigitify have deployed at least one autonomous agent in staging or production environments.",
      "3.8x measured acceleration in engineering workflow throughput when utilizing Godigitify G360™ human-in-the-loop guardrails.",
      "82% reduction in hallucination errors achieved by deploying deterministic evaluation suites and prompt firewalls.",
    ],
    content: [
      "As generative AI transitions from experimental prototypes to mission-critical infrastructure, enterprise engineering teams face unprecedented challenges in orchestration latency, context drift, and unit economics.",
      "Godigitify's benchmark of 450+ global technology executives reveals that single-model monoliths are being rapidly phased out in favor of hybrid model topologies—pairing specialized lightweight SLMs with frontier reasoning models to reduce token costs by up to 65%.",
      "Furthermore, zero-trust deterministic guardrails have emerged as the foundational requirement for compliance-sensitive industries such as financial technology, healthcare, and automated enterprise logistics.",
    ],
  },
  {
    id: "cloud-roi-index",
    type: "report",
    title: "Cloud Modernization & TCO ROI Index",
    desc: "Quantitative study analyzing cost trajectories, cloud repatriation patterns, and serverless architectures across Godigitify enterprise digital portfolios.",
    date: "Q1 2026",
    category: "Benchmark",
    highlights: [
      "38.2% average infrastructure cost reduction achieved after container-native refactoring and serverless caching.",
      "99.99% system availability sustained across multi-region hybrid Kubernetes deployments.",
      "120+ cloud migration case studies across Fortune 500 digital portfolios evaluated.",
    ],
    content: [
      "Traditional 'lift-and-shift' cloud migrations have historically failed to deliver expected cost efficiencies, with 74% of organizations experiencing a 2.4x budget overrun in compute and egress fees within the first 18 months.",
      "This Godigitify benchmark report analyzes the architectural shift toward container-native modernizations, event-driven compute scaling, and localized edge caching that yield sustainable cost optimization.",
      "We outline quantitative benchmarks for compute right-sizing, database decoupling, and serverless architectures that allow modern engineering organizations to scale traffic without linear cost inflation.",
    ],
  },
  {
    id: "data-stack-analytics",
    type: "report",
    title: "Modern Data Stack & Real-Time Analytics",
    desc: "Architectural blueprint and evaluation of next-generation data lakehouses, streaming pipelines, and AI-ready data infrastructure by Godigitify Data Core.",
    date: "Late 2025",
    category: "Data",
    highlights: [
      "< 250ms end-to-end data lakehouse pipeline ingestion latency maintained at enterprise petabyte scale.",
      "5.1x query performance speedup utilizing columnar vector formats and distributed metadata caching.",
      "94% reduction in downstream dashboard outages achieved through automated schema drift detection.",
    ],
    content: [
      "The historical separation between batch data lakes and transactional analytical data warehouses is dissolving into unified, open-table lakehouse architectures powered by Apache Iceberg and Delta Lake.",
      "This report explores production blueprints for high-throughput stream ingestion with Apache Kafka and Flink, enabling real-time decisioning across mission-critical analytics dashboards.",
      "Godigitify evaluates 12 real-world enterprise implementations across retail, fintech, and supply chain logistics to provide definitive guidelines on storage tiering, vector search integration, and data catalog governance.",
    ],
  },
  {
    id: "cybersecurity-digital-trust",
    type: "report",
    title: "Cybersecurity & Digital Trust Landscape",
    desc: "Actionable findings from Godigitify Security Labs on zero-trust architectures, supply-chain vulnerabilities, and cryptographic resilience in cloud platforms.",
    date: "Late 2025",
    category: "Security",
    highlights: [
      "99.9% automated compliance audit pass rate sustained with continuous policy-as-code validation.",
      "Zero security breach incidents reported across zero-trust cryptographic micro-segmentation architectures.",
      "Mean Time to Recovery (MTTR) reduced from 18 hours to 24 minutes via automated disaster recovery runbooks.",
    ],
    content: [
      "With perimeter-based network security no longer viable in distributed cloud environments, digital trust has become a core engineering discipline centered on continuous zero-trust identity verification.",
      "Godigitify's security analysis shows that organizations deploying dynamic ephemeral access tokens reduce their compromised credential exposure window from weeks down to under 15 minutes.",
      "This report details proven architectural blueprints for automated software bill of materials (SBOM) validation, hermetic build pipelines, and cryptographic resilience against supply-chain vectors.",
    ],
  },
  {
    id: "agentic-ai-playbook",
    type: "guide",
    title: "The Autonomous AI Agents Implementation Playbook",
    desc: "Step-by-step engineering roadmap by Godigitify AI Lab for implementing agentic reasoning, memory persistence, tool execution, and guardrail validation.",
    level: "Advanced",
    category: "Engineering",
    highlights: [
      "Architectural diagrams for state persistence, multi-agent delegation, and tool sandboxing.",
      "Complete step-by-step checklist from PoC validation to high-concurrency production rollout.",
      "Production-tested guardrail patterns for intercepting hallucinated actions before execution.",
    ],
    content: [
      "Phase 1: Establishing deterministic context boundaries, vector retrieval strategies, and memory store hydration protocols.",
      "Phase 2: Tool registration utilizing strictly typed JSON schemas, automated parameter validation, and secure sandbox execution runtimes.",
      "Phase 3: Resilient evaluation benchmarks, multi-agent arbitration patterns, and latency SLA guarantees under heavy concurrent traffic loads.",
    ],
  },
  {
    id: "monolith-to-microservices",
    type: "guide",
    title: "Legacy Monolith to Microservices Blueprint",
    desc: "The Godigitify strangler-fig pattern, database decoupling protocols, and event-driven architectures to modernize legacy platforms with zero downtime.",
    level: "Intermediate",
    category: "Architecture",
    highlights: [
      "Zero-downtime strangler-fig migration roadmap for mission-critical core monoliths.",
      "Distributed transaction handling using Saga and Transactional Outbox patterns.",
      "Standardized API Gateway routing, rate limiting, and circuit breaking topologies.",
    ],
    content: [
      "Step 1: Domain-driven design (DDD) decomposition to map bounded contexts without premature microservice fragmentation.",
      "Step 2: Event-driven decoupling using distributed message brokers to enable bidirectional data synchronization during the transition.",
      "Step 3: Implementing distributed tracing and observability via OpenTelemetry to diagnose multi-hop latency across microservices.",
    ],
  },
  {
    id: "realtime-data-streaming",
    type: "guide",
    title: "Real-Time Data Streaming Architecture",
    desc: "Complete implementation guide by Godigitify Data Engineering for Apache Kafka, Flink, and low-latency vector indexing for high-throughput production applications.",
    level: "Advanced",
    category: "Data Systems",
    highlights: [
      "High-throughput event ingestion pipelines handling 500,000+ events per second with sub-second latency.",
      "Stateful stream processing with Apache Flink, RocksDB state backends, and exactly-once processing guarantees.",
      "Dead-letter queuing and automated backpressure management protocols.",
    ],
    content: [
      "Step 1: Event producer serialization with Protobuf and Avro schema registries to enforce contract compatibility.",
      "Step 2: Stream partitioning strategies to prevent partition skew, hot keys, and downstream consumer lag.",
      "Step 3: Synchronous and asynchronous indexing pipelines feeding real-time vector search and live analytics dashboards.",
    ],
  },
  {
    id: "design-system-guide",
    type: "guide",
    title: "Enterprise UI/UX Design System Guide",
    desc: "How Godigitify constructs token-based multi-brand design systems with automated accessibility checks and seamless Figma-to-code synchronization.",
    level: "All Levels",
    category: "Design",
    highlights: [
      "Scalable design token architecture supporting light, dark, and multi-brand corporate themes.",
      "Automated WCAG 2.2 AAA accessibility compliance testing integrated into CI/CD pipelines.",
      "Bidirectional synchronization between Figma variables and production Tailwind/CSS tokens.",
    ],
    content: [
      "Step 1: Defining primitive tokens for colors, typography scales, elevation layers, and responsive spacing grids.",
      "Step 2: Constructing semantic alias tokens that decouple design intent from hardcoded color codes and values.",
      "Step 3: Component encapsulation with zero style bleed, micro-animations, and full keyboard-first accessibility navigation.",
    ],
  },
  {
    id: "why-ai-pocs-fail",
    type: "article",
    title: "Why 90% of Generative AI PoCs Fail in Production",
    desc: "An engineering post-mortem by Godigitify AI Lab analyzing hidden obstacles in orchestration latency, context drift, hallucination mitigation, and unit economics.",
    category: "Deep Dive",
    highlights: [
      "Analysis of the top 5 engineering traps that cause promising AI demos to fail in enterprise production.",
      "Overcoming non-deterministic latency spikes and context exhaustion under real user traffic.",
      "Production battle-tested patterns for prompt caching, semantic routing, and deterministic output verification.",
    ],
    content: [
      "The gap between an impressive weekend demo and a resilient enterprise production AI system is wider than most product leaders anticipate. While building a prototype requires only an API key, taking it to production requires solving non-deterministic latency, context degradation, and runaway inference costs.",
      "In this engineering deep dive, Godigitify breaks down why naive prompt chaining fails at scale and why leading engineering teams are replacing monolithic agent frameworks with modular, type-safe execution graphs with explicit human checkpoints.",
      "We share our internal benchmark metrics on prompt caching strategies, semantic routing, and how deterministic output verification eliminates 95% of hallucination-related user escalations.",
    ],
  },
  {
    id: "frontend-performance-60fps",
    type: "article",
    title: "Modern Frontend Performance: 60 FPS at Scale",
    desc: "Mastering layout shifts, SSR streaming hydration, bundle chunking, and memory leak elimination in complex enterprise web applications.",
    category: "Performance",
    highlights: [
      "Techniques for keeping initial client JavaScript bundles under 150KB for complex enterprise web applications.",
      "Eliminating Cumulative Layout Shifts (CLS) and optimizing Interaction to Next Paint (INP) to sub-50ms.",
      "Implementing streaming server-side rendering (SSR) and selective progressive hydration.",
    ],
    content: [
      "Modern enterprise web applications have grown increasingly complex, often carrying mega-byte payloads that cause noticeable micro-stutters and input lag on lower-powered devices.",
      "By enforcing strict code-splitting boundaries, adopting streaming SSR, and migrating static interactive islands to pure CSS animations, Godigitify achieves consistent 60 FPS rendering across all viewport breakpoints.",
      "This article covers our exact build optimization configs, memory leak profiling techniques, and real-time Core Web Vitals monitoring setups.",
    ],
  },
  {
    id: "shift-to-intelligent-automation",
    type: "article",
    title: "The Shift to Intelligent Process Automation",
    desc: "How Godigitify autonomous agents are replacing brittle RPA scripts with self-healing, context-aware workflow execution across enterprise systems.",
    category: "Automation",
    highlights: [
      "Why traditional RPA scripts break when underlying web DOM or document structures change.",
      "Autonomous agent architectures that dynamically reason over multi-modal enterprise inputs.",
      "70% measured decrease in manual exception handling across back-office operations.",
    ],
    content: [
      "Traditional Robotic Process Automation (RPA) was built on brittle DOM selectors and static coordinate clicking. Whenever an enterprise application updated its UI or a vendor changed an invoice format, the bot failed.",
      "Intelligent Process Automation pairs vision-capable reasoning models with typed tool execution, allowing bots to adapt in real time to UI layout shifts and ambiguous document formats.",
      "Godigitify examines how forward-looking enterprises are achieving 70% lower exception handling rates by deploying self-healing agents across their ERP, CRM, and supply chain management platforms.",
    ],
  },
  {
    id: "distributed-systems-reliability",
    type: "article",
    title: "Distributed Systems: Reliability vs Velocity",
    desc: "Balancing strict consensus, eventual consistency, and developer speed in distributed multi-region cloud infrastructures.",
    category: "Systems",
    highlights: [
      "Practical navigation of CAP theorem trade-offs in multi-region active-active deployments.",
      "Preventing distributed database locking bottlenecks through conflict-free replicated data types (CRDTs).",
      "Automated chaos engineering frameworks to test resilience against network partitions.",
    ],
    content: [
      "In distributed systems engineering, there is an inherent tension between absolute data consistency and operational velocity. Engineering organizations that attempt to enforce strict global locking often experience cascading network partitions.",
      "This post outlines Godigitify's architectural approach to embracing eventual consistency, leveraging CRDTs, and designing idempotent APIs that allow independent service nodes to operate with zero cross-region blocking.",
      "We provide architectural blueprints for resilient retries, exponential backoff with jitter, and synthetic chaos testing in staging clusters.",
    ],
  },
  {
    id: "blog-ai-agent-first-90-days",
    type: "blog",
    title: "Your First 90 Days With an AI Agent: What Actually Changes",
    desc: "A practical, non-hype look at how teams adopt their first AI agent — what to automate first, what to keep human, and how to measure it.",
    date: "Dec 2026",
    category: "AI & Automation",
    highlights: [
      "Start with one repetitive, rules-heavy workflow — not a moonshot.",
      "Keep a human approval step until the agent's accuracy is proven on your data.",
      "Measure time saved and error rates weekly, not just at launch.",
    ],
    content: [
      "Most teams expect an AI agent to change everything on day one. In practice, the first 90 days are about picking the right workflow, wiring it into the systems people already use, and building trust in its output.",
      "We usually start with a single process that is repetitive and well-documented — invoice triage, lead routing or ticket classification — and keep a person in the loop until results are consistently right.",
      "By the end of the first quarter, the goal is simple: one workflow running reliably, a clear picture of time saved, and a shortlist of what to automate next.",
    ],
  },
  {
    id: "blog-website-speed-revenue",
    type: "blog",
    title: "Why Your Website's Speed Is a Revenue Problem, Not a Tech Problem",
    desc: "Slow pages quietly lose leads and sales. Here's how to explain performance to leadership — and the fixes that matter most.",
    date: "Nov 2026",
    category: "Web & Growth",
    highlights: [
      "Frame page speed in terms of leads, conversions and ad spend — not milliseconds.",
      "Images, third-party scripts and unoptimised fonts are the usual culprits.",
      "Track Core Web Vitals continuously so regressions are caught before launch.",
    ],
    content: [
      "Every extra second a page takes to load is a moment a visitor can leave. For marketing sites and online stores, that makes performance a growth topic, not just an engineering one.",
      "The biggest wins are rarely exotic: compress and lazy-load images, audit third-party scripts, and load fonts efficiently. Then monitor Core Web Vitals so new features don't quietly slow things down.",
    ],
  },
  {
    id: "blog-mvp-to-scale",
    type: "blog",
    title: "From MVP to Scale: 5 Decisions You'll Thank Yourself For",
    desc: "Early product choices shape how fast you can grow later. Five calls we recommend every founder makes deliberately.",
    date: "Oct 2026",
    category: "Product",
    highlights: [
      "Choose boring, well-supported technology for the core.",
      "Design your data model for the product you'll have in a year.",
      "Automate testing and deployment from the first sprint.",
    ],
    content: [
      "An MVP should be fast to build — but a few early decisions determine whether it can grow without a rewrite.",
      "We look at five of them: the core stack, the data model, authentication and roles, automated testing and deployment, and observability. Getting these right early costs little and saves months later.",
    ],
  },
  {
    id: "blog-security-small-teams",
    type: "blog",
    title: "Security for Growing Teams: A Checklist That Fits on One Page",
    desc: "You don't need an enterprise budget to be secure. The essentials every growing software team should have in place.",
    date: "Sep 2026",
    category: "Security",
    highlights: [
      "Turn on multi-factor authentication everywhere — today.",
      "Give people only the access they need, and review it quarterly.",
      "Back up, encrypt and test restores before you need them.",
    ],
    content: [
      "Security often feels like something to worry about later. But most incidents in growing companies come from a handful of preventable gaps.",
      "This one-page checklist covers the essentials: strong authentication, least-privilege access, dependency updates, encrypted backups with tested restores, and a simple incident plan everyone knows.",
    ],
  },
];

/** One of each type, in the order they turn over in the opening. */
export const FEATURED = ["state-of-ai-2026", "agentic-ai-playbook", "why-ai-pocs-fail", "blog-ai-agent-first-90-days"].map(
  (id) => INSIGHTS.find((i) => i.id === id)!,
);
