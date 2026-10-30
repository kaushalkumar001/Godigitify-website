export interface SolutionPillar {
  id: string;
  title: string;
  subtext: string;
  iconName:
    | "brain"
    | "code"
    | "globe"
    | "smartphone"
    | "cloud"
    | "shield"
    | "database"
    | "palette"
    | "checkCircle"
    | "sparkles"
    | "layers"
    | "cpu";
  details: {
    title: string;
    description: string;
    bullets: string[];
    image: string;
  };
}

export interface SolutionContent {
  id: string;
  navKey: string;
  title: string;
  tagline: string;
  heroHeadline: string;
  heroHighlight: string;
  heroDescription: string;
  faqKey: string;
  stats: { value: string; label: string }[];
  pillars: SolutionPillar[];
}

export const SOLUTIONS_MAP: Record<string, SolutionContent> = {
  // 1. Data Engineering & Pipelines
  "data-engineering": {
    id: "data-engineering-pipelines",
    navKey: "data-engineering-pipelines",
    title: "Data Engineering & Pipelines",
    tagline: "Scalable Distributed Data Architecture & High-Throughput Processing",
    heroHeadline: "Data Engineering & Pipelines that transform",
    heroHighlight: "raw complexity into enterprise value.",
    heroDescription:
      "We architect robust distributed data infrastructures, unified data lakehouses, and high-performance ingestion engines that process billions of events with zero loss and sub-second latency.",
    faqKey: "data-analytics",
    stats: [
      { value: "10B+", label: "Daily Events" },
      { value: "99.99%", label: "Pipeline Uptime" },
      { value: "<25ms", label: "Stream Processing" },
    ],
    pillars: [
      {
        id: "lakehouse-architecture",
        title: "Modern Lakehouse Architecture",
        subtext: "Unified storage combining data lake elasticity with data warehouse ACID transactions",
        iconName: "database",
        details: {
          title: "Delta Lake, Iceberg & Databricks",
          description:
            "Break down structured and unstructured silos with open-table format lakehouses that allow instant SQL queries, machine learning ingestion, and streaming analytics simultaneously.",
          bullets: [
            "ACID transactional guarantees preventing dirty reads and corrupted writes.",
            "Schema enforcement and evolution preventing downstream pipeline breakage.",
            "Time-travel data versioning enabling deterministic rollbacks and audits.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "distributed-computing",
        title: "Distributed Compute & Spark",
        subtext: "Cluster-based parallel compute engines processing terabytes in minutes",
        iconName: "cpu",
        details: {
          title: "Apache Spark & PySpark Acceleration",
          description:
            "Design highly tuned Apache Spark jobs capable of complex joins, aggregations, and window operations across hundreds of compute nodes without memory bottlenecks.",
          bullets: [
            "Dynamic partition pruning and broadcast joins for sub-second aggregations.",
            "PySpark, Scala, and SQL engine support with automated cluster autoscaling.",
            "Spot instance orchestration slashing cloud compute costs by up to 60%.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "data-modeling",
        title: "Automated Data Modeling & dbt",
        subtext: "Modular, version-controlled SQL transformations tested on every git commit",
        iconName: "layers",
        details: {
          title: "Analytics Engineering with dbt",
          description:
            "Elevate data analysts and engineers with software engineering best practices: modular SQL queries, automated documentation, and CI/CD testing gates.",
          bullets: [
            "DAG dependency graphs ensuring models rebuild only when upstream data changes.",
            "Comprehensive schema and uniqueness testing running in continuous integration.",
            "Auto-generated interactive data lineage documentation for governance.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "data-governance",
        title: "Data Observability & Lineage",
        subtext: "End-to-end data tracing, automated freshness checks, and anomaly detection",
        iconName: "shield",
        details: {
          title: "Monte Carlo & Great Expectations",
          description:
            "Prevent silent data corruption from reaching executive dashboards. Automated monitors detect volume drops, distribution anomalies, and broken pipeline DAGs instantly.",
          bullets: [
            "Proactive Slack and PagerDuty alerts before business stakeholders notice anomalies.",
            "Field-level column lineage tracing upstream root causes across pipelines.",
            "GDPR and CCPA automated compliance policies with fine-grained access control.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 2. Data Warehousing & Architecture
  "data-warehousing": {
    id: "data-warehousing-architecture",
    navKey: "data-warehousing-architecture",
    title: "Data Warehousing & Architecture",
    tagline: "High-Performance Columnar Analytical Stores on Snowflake, BigQuery & Redshift",
    heroHeadline: "Data Warehousing & Architecture built for",
    heroHighlight: "sub-second query execution.",
    heroDescription:
      "Consolidate transactional ERPs, CRMs, and application databases into high-performance analytical stores. We optimize clustering keys, partition strategies, and automated warehouse compute scaling.",
    faqKey: "data-analytics",
    stats: [
      { value: "<1.0s", label: "Query Execution" },
      { value: "50-70%", label: "Cloud Cost Saved" },
      { value: "100%", label: "ACID Guaranteed" },
    ],
    pillars: [
      {
        id: "snowflake-bigquery",
        title: "Snowflake & BigQuery Architecture",
        subtext: "Multi-cluster shared data architecture with decoupled storage and compute",
        iconName: "cloud",
        details: {
          title: "Enterprise Analytical Storage",
          description:
            "Construct scalable data warehouses where sales, marketing, and finance run concurrent heavy analytical queries without contending for resources or slowing down production.",
          bullets: [
            "Virtual warehouse autoscaling spinning up compute clusters during peak loads.",
            "Zero-copy cloning allowing instant test environments without copying raw storage.",
            "Auto-suspend warehouse policies preventing unnecessary idle cloud charges.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "star-schema",
        title: "Dimensional Star Schema Modeling",
        subtext: "Kimball-methodology fact and dimension tables optimized for BI tools",
        iconName: "database",
        details: {
          title: "Clean Dimensional Data Marts",
          description:
            "Transform tangled transactional entity-relationship diagrams into clean, standardized dimension and fact tables that Tableau, PowerBI, and Looker can query intuitively.",
          bullets: [
            "Slowly Changing Dimensions (SCD Type 2) tracking historical record changes.",
            "Pre-aggregated materialized views for instant historical metric lookups.",
            "Surrogate keys and conformed dimensions standardizing enterprise metrics.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "partition-tuning",
        title: "Clustering & Performance Tuning",
        subtext: "Micro-partitioning and clustering keys slashing scan volume and costs",
        iconName: "cpu",
        details: {
          title: "Sub-Second Query Optimization",
          description:
            "Tuned indexing and partition pruning eliminate full-table scans. Queries only touch the exact columnar micro-partitions required, dropping query runtimes from minutes to seconds.",
          bullets: [
            "Strategic clustering keys tailored for date ranges, tenant IDs, and customer cohorts.",
            "Search optimization services for ultra-fast point lookup queries.",
            "Query profile analysis detecting expensive cartesian joins and spilling to disk.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "data-isolation",
        title: "Row & Column Level Security",
        subtext: "Granular access control policies enforcing strict data governance",
        iconName: "shield",
        details: {
          title: "Zero-Trust Data Protection",
          description:
            "Protect sensitive customer PII, HIPAA medical records, and financial secrets with dynamic data masking and row-access policies enforced directly at the warehouse layer.",
          bullets: [
            "Dynamic masking displaying redacted data unless authorized by user role.",
            "Tenant-isolated views for B2B SaaS analytics without database separation overhead.",
            "Comprehensive query audit trails recording every SELECT access for SOC 2.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 3. Data Integration & Connectivity
  "data-integration": {
    id: "data-integration-connectivity",
    navKey: "data-integration-connectivity",
    title: "Data Integration & Connectivity",
    tagline: "Resilient Bi-Directional Synchronization Across ERP, CRM & Cloud Systems",
    heroHeadline: "Data Integration & Connectivity delivering",
    heroHighlight: "real-time data integration.",
    heroDescription:
      "Connect disparate legacy databases, enterprise platforms (SAP, Salesforce, Oracle, NetSuite), and modern SaaS tools using resilient event brokers, webhooks, and guaranteed message delivery.",
    faqKey: "enterprise-integrations",
    stats: [
      { value: "150+", label: "SaaS Connectors" },
      { value: "Zero", label: "Data Desync" },
      { value: "Real-Time", label: "Sync Latency" },
    ],
    pillars: [
      {
        id: "api-middleware",
        title: "Enterprise Service Bus (ESB)",
        subtext: "Decoupled integration middleware orchestrating high-volume transactional sync",
        iconName: "globe",
        details: {
          title: "Event-Driven Integration Architecture",
          description:
            "Replace fragile point-to-point cron jobs with a unified integration middleware that transforms schemas, manages backpressure, and guarantees message arrival.",
          bullets: [
            "Dead-letter queues and automated exponential backoff retry mechanisms.",
            "Idempotency tokens preventing duplicate transactions across financial systems.",
            "Sub-second event propagation updating all downstream databases simultaneously.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "crm-erp-sync",
        title: "ERP & CRM Bi-Directional Connectors",
        subtext: "Flawless sync between Salesforce, HubSpot, SAP, NetSuite, and custom backends",
        iconName: "database",
        details: {
          title: "Automated Enterprise Sync",
          description:
            "Keep customer records, inventory levels, invoice statuses, and product catalog data perfectly aligned across all departments with zero manual double-entry.",
          bullets: [
            "Conflict resolution algorithms handling simultaneous edits gracefully.",
            "Webhooks and Change Data Capture (CDC) streaming database updates live.",
            "Field-level mapping rules transforming custom ERP objects to CRM schemas.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "schema-validation",
        title: "Schema Evolution & Protobufs",
        subtext: "Strict contract validation preventing third-party breaking changes",
        iconName: "layers",
        details: {
          title: "Contract-First Data Pipelines",
          description:
            "Enforce strict API contracts using JSON Schema, Apache Avro, or Protocol Buffers. Incompatible schema updates are quarantined before breaking production pipelines.",
          bullets: [
            "Central schema registry validating backward and forward compatibility.",
            "Automated quarantine alerts when external vendors push unexpected payloads.",
            "Zero downtime migrations when adding new fields or changing types.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "reverse-etl",
        title: "Reverse ETL & Operational Analytics",
        subtext: "Sync clean warehouse intelligence directly into Zendesk, Salesforce & Marketo",
        iconName: "cpu",
        details: {
          title: "Actionable Insights in Front-Line Tools",
          description:
            "Don't leave valuable customer health scores and predictive churn metrics trapped in the warehouse. Reverse ETL pushes metrics directly into sales and support dashboards.",
          bullets: [
            "Enrich Salesforce contacts with product usage frequency and churn probability.",
            "Trigger automated Zendesk tickets when high-value accounts encounter bugs.",
            "Sync marketing cohorts to Meta and Google Ads for lookalike targeting.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 4. Data Pipelines
  "data-pipelines": {
    id: "data-pipelines",
    navKey: "data-pipelines",
    title: "Data Pipelines",
    tagline: "Automated, Self-Healing ETL/ELT Ingestion & Processing Workflows",
    heroHeadline: "Resilient ETL/ELT pipelines with",
    heroHighlight: "automated self-healing & recovery.",
    heroDescription:
      "Orchestrate complex dependency graphs with Apache Airflow, Dagster, and Prefect. We implement automated schema drift detection, checkpointing, and instant alerting for zero downtime.",
    faqKey: "data-analytics",
    stats: [
      { value: "99.9%", label: "Pipeline Reliability" },
      { value: "Automated", label: "Self-Healing DAGs" },
      { value: "Zero", label: "Silent Failures" },
    ],
    pillars: [
      {
        id: "dag-orchestration",
        title: "Airflow & Dagster DAG Orchestration",
        subtext: "Code-as-configuration pipelines with automated dependency resolution",
        iconName: "layers",
        details: {
          title: "Enterprise Pipeline Orchestration",
          description:
            "Design Python-based DAGs that handle complex multi-step data extractions, dependency chains, cross-DAG triggers, and parameterized execution runs.",
          bullets: [
            "Dynamic task generation adapting to variable daily data source counts.",
            "Isolated containerized task execution preventing dependency conflicts.",
            "Historical backfilling tools ensuring newly added metrics compute retroactively.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "cdc-streaming",
        title: "Change Data Capture (CDC)",
        subtext: "Streaming database changes from PostgreSQL, MySQL & MongoDB with Debezium",
        iconName: "database",
        details: {
          title: "Zero-Impact Database Ingestion",
          description:
            "Read directly from database write-ahead logs (WAL) rather than querying production tables. Capture row-level inserts, updates, and deletes with sub-second latency.",
          bullets: [
            "Zero impact on production database CPU and memory throughput.",
            "Instant event streaming into Kafka topics for real-time processing.",
            "Guaranteed exactly-once delivery semantics for financial records.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "data-testing",
        title: "Automated Quality Gates",
        subtext: "Validating row counts, null values, and distribution anomalies on every run",
        iconName: "checkCircle",
        details: {
          title: "Great Expectations & dbt Tests",
          description:
            "Embed automated regression tests within your data pipeline. Bad data is quarantined automatically before downstream executive dashboards ever see it.",
          bullets: [
            "Automated null checks, range validations, and referential integrity tests.",
            "Statistical anomaly detection flagging unexpected sudden metric spikes or drops.",
            "Detailed failure logs with exact row IDs enabling rapid bug isolation.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "pipeline-observability",
        title: "Pipeline Observability & Alerting",
        subtext: "Real-time task run telemetry, SLA tracking, and Slack incident notifications",
        iconName: "shield",
        details: {
          title: "Full-Stack Pipeline Monitoring",
          description:
            "Gain 360-degree visibility into every pipeline execution. Track task duration trends, identify bottleneck stages, and receive actionable incident notifications.",
          bullets: [
            "SLA breach warnings alerting engineers before pipeline runs exceed delivery deadlines.",
            "Actionable Slack alerts with one-click retry triggers directly in the notification.",
            "Detailed execution metrics feeding into Grafana and Datadog dashboards.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 5. Business Intelligence & Reporting
  "business-intelligence": {
    id: "business-intelligence-reporting",
    navKey: "business-intelligence-reporting",
    title: "Business Intelligence & Reporting",
    tagline: "Unified Semantic Layers, Governed Metric Stores & Executive Strategy",
    heroHeadline: "Business Intelligence & Reporting driving",
    heroHighlight: "actionable business intelligence.",
    heroDescription:
      "Empower leadership and departmental teams with reliable, standardized metrics. We build governed semantic layers (Cube.js, dbt) and centralized dashboards that eliminate conflicting Excel reports.",
    faqKey: "data-analytics",
    stats: [
      { value: "100%", label: "Single Source of Truth" },
      { value: "10x", label: "Faster Insights" },
      { value: "Zero", label: "Conflicting Metrics" },
    ],
    pillars: [
      {
        id: "semantic-layer",
        title: "Governed Semantic Layer",
        subtext: "Centralized metric definitions ensuring every department uses identical formulas",
        iconName: "database",
        details: {
          title: "Unified Metric Store (Cube / dbt)",
          description:
            "Define business formulas (such as ARR, Gross Margin, and Churn Rate) once in code. Any BI tool, spreadsheet, or AI agent querying the semantic layer receives consistent data.",
          bullets: [
            "Eliminate 'spreadsheet wars' where different departments report conflicting numbers.",
            "High-speed pre-aggregations caching frequent queries for sub-second responses.",
            "Universal SQL, REST, and GraphQL APIs connecting to any front-end tool.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "bi-platforms",
        title: "Tableau, PowerBI & Looker",
        subtext: "Tailored executive portals with drill-down exploration and intuitive UX",
        iconName: "palette",
        details: {
          title: "Modern Enterprise BI Implementations",
          description:
            "We design visually compelling, high-utility dashboards in Tableau, PowerBI, and Looker that make complex enterprise performance metrics understandable at a glance.",
          bullets: [
            "Custom color palettes and intuitive visual hierarchies guiding executive focus.",
            "Dynamic drill-down paths from high-level company totals down to line-item transactions.",
            "Mobile-optimized dashboard layouts for on-the-go iPad and smartphone review.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "self-service-bi",
        title: "Self-Service Analytics",
        subtext: "Empowering non-technical stakeholders to build custom reports safely",
        iconName: "brain",
        details: {
          title: "Democratized Enterprise Analytics",
          description:
            "Free data engineering teams from answering endless ad-hoc data requests. We construct safe, intuitive self-service query builders that non-technical managers love.",
          bullets: [
            "Curated drag-and-drop datasets preventing dangerous unconstrained queries.",
            "Pre-built query templates for common cohort, retention, and funnel questions.",
            "Comprehensive stakeholder training and documentation driving 90%+ company adoption.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "scheduled-digests",
        title: "Automated Executive Briefings",
        subtext: "Daily and weekly performance summaries delivered to Slack, Teams & email",
        iconName: "globe",
        details: {
          title: "Push-First Business Intelligence",
          description:
            "Don't wait for executives to log into complex BI software. Automated morning digests deliver concise KPI updates, critical threshold alerts, and PDF board summaries directly.",
          bullets: [
            "Scheduled 8:00 AM executive Slack and email digests summarizing previous day performance.",
            "Conditional notifications firing only when KPIs drop below pre-set targets.",
            "High-resolution PDF attachments formatted perfectly for board meetings.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 6. Real-Time Data Dashboards
  "real-time-dashboards": {
    id: "real-time-data-dashboards",
    navKey: "real-time-data-dashboards",
    title: "Real-Time Data Dashboards",
    tagline: "Live Streaming Telemetry, Sub-Second Latency & Instant Anomaly Triggers",
    heroHeadline: "Real-Time Data Dashboards providing",
    heroHighlight: "sub-second live streaming updates.",
    heroDescription:
      "Monitor financial throughput, user registrations, server metrics, and mission-critical workflows with zero-polling WebSocket dashboards backed by ClickHouse, Kafka, and Redis.",
    faqKey: "data-analytics",
    stats: [
      { value: "<150ms", label: "WebSocket Refresh" },
      { value: "Live", label: "Event Telemetry" },
      { value: "24/7", label: "Active Monitoring" },
    ],
    pillars: [
      {
        id: "websocket-streaming",
        title: "WebSocket & Server-Sent Events",
        subtext: "Zero-refresh live telemetry pushing updates directly to client browsers",
        iconName: "globe",
        details: {
          title: "Instant Push Architecture",
          description:
            "Eliminate costly database polling. Our event-driven streaming backend pushes live metric updates across thousands of concurrent client connections in sub-150 milliseconds.",
          bullets: [
            "Bi-directional WebSockets with automatic reconnection and state recovery.",
            "Server-Sent Events (SSE) optimized for low-bandwidth mobile environments.",
            "Throttled micro-batching preventing browser rendering freezes during traffic spikes.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "clickhouse-redis",
        title: "ClickHouse & Redis Aggregations",
        subtext: "Ultra-fast columnar time-series queries across billions of live events",
        iconName: "cpu",
        details: {
          title: "Sub-Second In-Memory Analytical Compute",
          description:
            "Harness ClickHouse and Redis to run real-time window calculations, percentiles, and moving averages across millions of streaming events without database latency.",
          bullets: [
            "Sub-second aggregations across 100M+ real-time log records.",
            "Materialized views computing rolling 5-minute and 1-hour statistics in memory.",
            "Tiered storage moving warm telemetry to S3 while keeping hot metrics in RAM.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "anomaly-triggers",
        title: "Visual Threshold Triggers",
        subtext: "Flashing visual warnings, audio pings, and automated escalation triggers",
        iconName: "shield",
        details: {
          title: "Instant Incident Detection",
          description:
            "Turn your dashboard into an active operations nerve center. When transaction failure rates surge or inventory drops below safety margins, visual alerts highlight the problem instantly.",
          bullets: [
            "Configurable dynamic thresholds adapting to time of day and seasonal baselines.",
            "Visual pulse and color-shift animations drawing operator eyes to critical events.",
            "Direct webhook triggers dispatching PagerDuty and OpsGenie incidents automatically.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "wall-displays",
        title: "Wall Displays & NOC Dashboards",
        subtext: "High-contrast dark mode interfaces optimized for 24/7 operations rooms",
        iconName: "palette",
        details: {
          title: "Network Operations Center (NOC) Layouts",
          description:
            "Engineered specifically for large wall-mounted 4K displays in operations centers and executive boardrooms. Clean typography, high contrast, and auto-cycling views.",
          bullets: [
            "Auto-rotating metric carousels cycling through different operational regions.",
            "OLED-friendly true-black themes minimizing glare and power consumption.",
            "Kiosk mode with automated error recovery and zero maintenance requirements.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 7. MIS Dashboards
  "mis-dashboards": {
    id: "mis-dashboards",
    navKey: "mis-dashboards",
    title: "MIS Dashboards",
    tagline: "Management Information Systems for Cross-Departmental Operational Visibility",
    heroHeadline: "Unify company operations with",
    heroHighlight: "automated MIS dashboards.",
    heroDescription:
      "Consolidate operational data across Finance, Human Resources, Supply Chain, and Sales. We replace manual compiling with automated morning executive briefings and department portals.",
    faqKey: "data-analytics",
    stats: [
      { value: "-80%", label: "Manual Reporting Hours" },
      { value: "100%", label: "Department Alignment" },
      { value: "Daily", label: "Automated Briefings" },
    ],
    pillars: [
      {
        id: "cross-department",
        title: "Cross-Department Data Integration",
        subtext: "Aggregating HR, Finance, Inventory, and Sales into unified operational views",
        iconName: "database",
        details: {
          title: "Complete Enterprise Transparency",
          description:
            "Eliminate operational blind spots by centralizing diverse departmental records. Management gains an instant, unified view of revenue, expenses, staffing, and project delivery.",
          bullets: [
            "Automated ETL connectors consolidating records from multiple legacy ERPs.",
            "Standardized fiscal calendars and department cost-center taxonomies.",
            "Cross-functional metrics correlating employee headcount with output and revenue.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "hierarchical-views",
        title: "Branch & Regional Hierarchies",
        subtext: "Role-filtered views spanning national, regional, and store-level operations",
        iconName: "layers",
        details: {
          title: "Multi-Tiered Management Visibility",
          description:
            "Provide national executives with top-line regional comparisons while giving branch managers granular visibility into their specific facility's daily throughput.",
          bullets: [
            "Dynamic organizational hierarchy filtering ensuring managers only see relevant teams.",
            "Benchmarking scorecards ranking branches by efficiency and profitability.",
            "One-click drill-down from country-level KPIs to store-level transactions.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "variance-analysis",
        title: "Budget Variance & Spend Tracking",
        subtext: "Real-time tracking of planned budgets versus actual departmental expenditures",
        iconName: "checkCircle",
        details: {
          title: "Financial Governance & Control",
          description:
            "Stop waiting for end-of-month accounting closes. Real-time budget tracking flags over-expenditures and project margin leaks before they impact quarterly profits.",
          bullets: [
            "Automated comparison of actual purchase orders against approved annual budgets.",
            "Predictive end-of-quarter spend forecasting based on current burn trajectories.",
            "Automated approval workflows for expenditures exceeding pre-set thresholds.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "automated-pdf",
        title: "Automated Daily Briefing PDFs",
        subtext: "Scheduled morning executive briefings generated and emailed automatically",
        iconName: "globe",
        details: {
          title: "Hands-Free Management Reporting",
          description:
            "Replace tedious manual slide deck compilation. Our headless PDF generation engine compiles formatted, branded daily management briefings and emails them by 7:30 AM.",
          bullets: [
            "Pixel-perfect PDF report generation with vectorized charts and executive summaries.",
            "Personalized briefing content tailored to each recipient's operational domain.",
            "Audit trails tracking who received and viewed confidential management reports.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 8. Executive & MIS Dashboards
  "executive-dashboards": {
    id: "executive-mis-dashboards",
    navKey: "executive-mis-dashboards",
    title: "Executive & MIS Dashboards",
    tagline: "C-Suite Strategic Portals, Board-Ready Analytics & Real-Time Financial Health",
    heroHeadline: "Executive & MIS Dashboards unifying",
    heroHighlight: "decisive leadership & board meetings.",
    heroDescription:
      "Distraction-free executive command centers tailored for CEOs, CFOs, and Board Directors. Instant visibility into enterprise ARR, CAC/LTV ratios, EBITDA margins, and cash runway.",
    faqKey: "data-analytics",
    stats: [
      { value: "C-Suite", label: "Curated Signals" },
      { value: "Live", label: "Runway & ARR Tracking" },
      { value: "1-Click", label: "Board Deck Exports" },
    ],
    pillars: [
      {
        id: "financial-runway",
        title: "Financial Health & Runway Cockpit",
        subtext: "Live monitoring of net burn rate, cash reserves, ARR, and gross margins",
        iconName: "database",
        details: {
          title: "Real-Time C-Suite Financial Visibility",
          description:
            "Consolidate bank accounts, Stripe billing, and ERP ledgers into a single strategic cockpit. CEOs and CFOs can evaluate exact cash runway and financial trajectories instantly.",
          bullets: [
            "Live ARR, MRR, expansion revenue, and churn decomposition metrics.",
            "Scenario simulation modeling the runway impact of new hiring or budget cuts.",
            "Gross margin and EBITDA calculations updated daily with zero manual spreadsheet work.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "cohort-retention",
        title: "Cohort Retention & Unit Economics",
        subtext: "Net Revenue Retention (NRR), CAC payback periods, and customer health",
        iconName: "layers",
        details: {
          title: "Deep Unit Economic Analysis",
          description:
            "Uncover the true underlying health of your business model. Interactive cohort heatmaps display net retention, customer lifetime value, and marketing payback velocity.",
          bullets: [
            "Dynamic NRR and Gross Revenue Retention (GRR) heatmaps by customer segment.",
            "Customer Acquisition Cost (CAC) payback periods calculated across every ad channel.",
            "Early churn warning indicators highlighting accounts exhibiting declining usage.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "board-exports",
        title: "Board-Ready 1-Click Exports",
        subtext: "Publication-grade PowerPoint and PDF decks compiled with a single click",
        iconName: "palette",
        details: {
          title: "Effortless Board Preparation",
          description:
            "Never spend weeks preparing quarterly board presentations again. Generate beautifully branded, publication-ready PowerPoint and PDF decks populated with live enterprise data.",
          bullets: [
            "One-click export generating fully editable PowerPoint (.pptx) board slides.",
            "Vectorized charts that scale cleanly for high-resolution projection and printing.",
            "Executive commentary fields allowing leadership to annotate numbers with strategic context.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "ipad-companion",
        title: "iPad & Mobile Companion UI",
        subtext: "Touch-optimized executive portal designed for travel and board meetings",
        iconName: "smartphone",
        details: {
          title: "Executive Mobility",
          description:
            "Whether reviewing metrics between meetings or answering director questions during a flight, our responsive mobile interface ensures key metrics are always at hand.",
          bullets: [
            "Biometric FaceID authentication securing confidential executive data.",
            "Offline caching allowing metric reviews even without internet connectivity.",
            "Haptic touch interactions making data exploration intuitive and fluid.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 9. Predictive & Advanced Analytics
  "predictive-analytics": {
    id: "predictive-advanced-analytics",
    navKey: "predictive-advanced-analytics",
    title: "Predictive & Advanced Analytics",
    tagline: "Machine Learning Forecasting, Churn Preemption & Demand Modeling",
    heroHeadline: "Predictive & Advanced Analytics turning",
    heroHighlight: "predictive machine learning models.",
    heroDescription:
      "Move beyond historical reporting to forecasting what happens next. We deploy statistical ML pipelines that predict customer churn, demand surges, inventory shortages, and pricing elasticity.",
    faqKey: "ai-agentic-solutions",
    stats: [
      { value: "94.6%", label: "Forecast Accuracy" },
      { value: "3x", label: "Churn Preemption Lead" },
      { value: "Automated", label: "ML Drift Detection" },
    ],
    pillars: [
      {
        id: "churn-preemption",
        title: "Customer Churn Preemption",
        subtext: "Predicting account attrition weeks before cancellation occurs",
        iconName: "brain",
        details: {
          title: "Proactive Retention Intelligence",
          description:
            "Train XGBoost and neural network classifiers on historical user behavioral signals, support ticket sentiment, and login drop-offs to assign dynamic churn risk scores.",
          bullets: [
            "Automated alert dispatches to Customer Success managers when high-value accounts show risk.",
            "Interpretable SHAP values showing exactly which factors contributed to churn probability.",
            "Automated retention workflows triggering targeted offers before cancellation.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "demand-forecasting",
        title: "Time-Series Demand Forecasting",
        subtext: "Prophet, ARIMA, and LSTM neural nets modeling future sales and traffic surges",
        iconName: "database",
        details: {
          title: "High-Accuracy Supply & Demand Models",
          description:
            "Forecast customer demand across product lines, regional markets, and seasonal cycles with high-precision time-series models that factor in macroeconomic trends.",
          bullets: [
            "Multi-horizon forecasting predicting daily, weekly, and quarterly sales volumes.",
            "Automated holiday and seasonal promotional event adjustment factors.",
            "Confidence interval bands providing risk ranges for financial and inventory planning.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "dynamic-pricing",
        title: "Dynamic Pricing & Margin Optimization",
        subtext: "Algorithmic pricing engines maximizing revenue based on market elasticity",
        iconName: "cpu",
        details: {
          title: "Real-Time Price Elasticity",
          description:
            "Automatically calculate price elasticity curves across SKUs. Algorithmic pricing engines dynamically adjust rates to maximize revenue and margin based on live demand.",
          bullets: [
            "Competitor price tracking and automated reaction guardrails.",
            "Inventory-aware pricing discounting slow-moving goods and preserving high-demand margins.",
            "A/B test pricing sandboxes measuring customer conversion impact safely.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "mlops-monitoring",
        title: "MLOps & Model Drift Governance",
        subtext: "Continuous monitoring of feature drift, accuracy decay, and automated retraining",
        iconName: "shield",
        details: {
          title: "Production ML Lifecycle Management",
          description:
            "Ensure models never become stale. Our MLOps infrastructure monitors data distribution drift in production and automatically triggers retraining pipelines when accuracy decays.",
          bullets: [
            "Continuous Kolmogorov-Smirnov and population stability index (PSI) drift tests.",
            "Automated champion/challenger shadow deployments comparing new models before cutover.",
            "Full model registry versioning tracking every training dataset, hyperparameter, and artifact.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 10. Customer Analytics
  "customer-analytics": {
    id: "customer-analytics",
    navKey: "customer-analytics",
    title: "Customer Analytics",
    tagline: "Full-Funnel Behavioral Telemetry, LTV Expansion & Cohort Intelligence",
    heroHeadline: "Deep customer insights that unlock",
    heroHighlight: "unprecedented retention & LTV.",
    heroDescription:
      "Track every step of the customer journey from first visit to long-term brand advocate. We build behavioral telemetry funnels, RFM segmentation, and predictive lifetime value models.",
    faqKey: "data-analytics",
    stats: [
      { value: "360°", label: "Customer Journey" },
      { value: "+38%", label: "LTV Expansion" },
      { value: "Dynamic", label: "Cohort Intelligence" },
    ],
    pillars: [
      {
        id: "behavioral-telemetry",
        title: "Full-Funnel Behavioral Telemetry",
        subtext: "Client and server-side tracking capturing every user micro-interaction",
        iconName: "globe",
        details: {
          title: "Granular Product Analytics",
          description:
            "Implement high-resolution event pipelines across web and mobile apps. Uncover where users experience friction, which features drive habit formation, and why conversions drop.",
          bullets: [
            "First-party server-side tracking bypassing ad-blockers and privacy restrictions.",
            "Sankey diagrams and funnel step analysis visualizing drop-off points.",
            "Automated session replay linkages connecting analytical drop-offs to user recordings.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "rfm-segmentation",
        title: "RFM & Persona Segmentation",
        subtext: "Algorithmic clustering dividing customer bases by Recency, Frequency & Monetary value",
        iconName: "database",
        details: {
          title: "Targeted Customer Clustering",
          description:
            "Differentiate your 'champions', 'potential loyalists', and 'at-risk' customers automatically using k-means clustering and RFM matrices for personalized marketing campaigns.",
          bullets: [
            "Dynamic customer tiering updating segments automatically every 24 hours.",
            "Direct sync into marketing automation tools (Klaviyo, Braze, Iterable).",
            "Margin-adjusted customer profitability calculations accounting for discounts and support costs.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "ltv-modeling",
        title: "Predictive Customer Lifetime Value",
        subtext: "Machine learning models forecasting total future revenue per customer",
        iconName: "cpu",
        details: {
          title: "Strategic Customer Valuation",
          description:
            "Identify your future highest-value customers within their first week of signup. Predictive LTV models allow marketing teams to justify higher acquisition spend on premier accounts.",
          bullets: [
            "BG/NBD and Gamma-Gamma statistical models predicting purchase frequency and order sizes.",
            "Integration with Google Ads and Meta CAPI to bid higher on high-LTV prospects.",
            "Net margin forecasting identifying customers that cost more to support than they generate.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "sentiment-nps",
        title: "Voice of Customer & NPS Telemetry",
        subtext: "NLP sentiment analysis across support tickets, survey responses, and reviews",
        iconName: "brain",
        details: {
          title: "Qualitative Data at Scale",
          description:
            "Transform millions of open-ended customer feedback comments into quantified insights. LLMs categorize customer pain points, feature requests, and sentiment automatically.",
          bullets: [
            "Automated topic modeling grouping feedback into UX, pricing, performance, or bugs.",
            "Correlation analysis linking customer sentiment scores directly to renewal rates.",
            "Real-time executive alerts when negative sentiment spikes around a new product release.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 11. Marketing & Campaign Analytics
  "marketing-analytics": {
    id: "marketing-campaign-analytics",
    navKey: "marketing-campaign-analytics",
    title: "Marketing & Campaign Analytics",
    tagline: "Multi-Touch Attribution, Unified Ad Spend & ROAS Optimization",
    heroHeadline: "Marketing & Campaign Analytics maximizing",
    heroHighlight: "every marketing and ad dollar spent.",
    heroDescription:
      "Connect omnichannel ad campaigns directly to closed-won revenue and pipeline velocity. We build algorithmic attribution models across Google, Meta, LinkedIn, and partner channels.",
    faqKey: "data-analytics",
    stats: [
      { value: "Algorithmic", label: "Multi-Touch Attribution" },
      { value: "+45%", label: "ROAS Efficiency" },
      { value: "100%", label: "Unified Ad Spend" },
    ],
    pillars: [
      {
        id: "mta-modeling",
        title: "Multi-Touch Attribution (MTA)",
        subtext: "Algorithmic attribution moving beyond misleading first-touch and last-click models",
        iconName: "layers",
        details: {
          title: "True Revenue Attribution",
          description:
            "Understand the true journey of enterprise buyers who interact with blogs, webinars, LinkedIn ads, and sales emails before converting. Reward channels that assist deals.",
          bullets: [
            "Shapley value and Markov chain attribution measuring the incremental value of touchpoints.",
            "Custom W-shaped and time-decay attribution models tailored to your sales cycle.",
            "Offline conversion tracking syncing phone calls and in-person meetings back to ad spend.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "ad-consolidation",
        title: "Omnichannel Ad Spend Consolidation",
        subtext: "Automated API ingestion from Google, Meta, TikTok, LinkedIn & programmatic ads",
        iconName: "database",
        details: {
          title: "Single Source of Ad Spend Truth",
          description:
            "Stop manually compiling marketing spreadsheets from ten different ad platforms. Automated pipelines ingest spend, impressions, clicks, and conversions every morning.",
          bullets: [
            "Currency normalization converting global ad spend to a single reporting currency.",
            "Automated UTM parameter validation flagging campaigns with broken tracking tags.",
            "Blended CAC and MER (Marketing Efficiency Ratio) calculations updated in real time.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "roas-dashboards",
        title: "Live ROAS & Payback Dashboards",
        subtext: "Real-time visibility into return on ad spend and customer payback periods",
        iconName: "palette",
        details: {
          title: "High-Precision Marketing Intelligence",
          description:
            "Give CMOs and growth leaders the confidence to scale ad budgets aggressively. Know exactly which ad creatives, audiences, and keywords produce profitable revenue.",
          bullets: [
            "Cohort-based ROAS curves tracking revenue maturation 30, 60, and 90 days after ad click.",
            "Creative fatigue tracking alerting media buyers before ad performance degrades.",
            "Automated budget reallocation recommendations shifting capital to top-performing channels.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "ab-test-analytics",
        title: "A/B Testing & Conversion Statistics",
        subtext: "Bayesian and frequentist testing frameworks guaranteeing statistical significance",
        iconName: "checkCircle",
        details: {
          title: "Rigorous Experimentation Infrastructure",
          description:
            "Stop making marketing decisions based on noisy short-term data. Our experimentation framework calculates statistical power, sample sizes, and false-positive risk.",
          bullets: [
            "Bayesian probability distributions showing exact confidence in winning landing pages.",
            "Sample-ratio mismatch (SRM) checks detecting broken traffic allocation algorithms.",
            "Long-term holdout testing measuring the true incremental impact of marketing programs.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 12. Operational Performance Analytics
  "operational-analytics": {
    id: "operational-performance-analytics",
    navKey: "operational-performance-analytics",
    title: "Operational Performance Analytics",
    tagline: "Process Bottleneck Detection, SLA Monitoring & Supply Chain Efficiency",
    heroHeadline: "Operational Performance Analytics streamlining",
    heroHighlight: "data-driven process analytics.",
    heroDescription:
      "Optimize supply chains, warehouse fulfillment, SLA adherence, and team utilization. We construct process mining tools that automatically pinpoint operational bottlenecks and margin leaks.",
    faqKey: "intelligent-process-automation",
    stats: [
      { value: "99.9%", label: "Fulfillment SLA" },
      { value: "-30%", label: "Operational Bottlenecks" },
      { value: "Real-Time", label: "Supply Chain Tracking" },
    ],
    pillars: [
      {
        id: "process-mining",
        title: "Process Mining & Bottleneck Detection",
        subtext: "Visualizing actual event workflows and identifying hidden operational delay points",
        iconName: "cpu",
        details: {
          title: "Digital Process Twin",
          description:
            "Extract digital footprints from ERPs, tickeing tools, and warehouse scanners to map your actual end-to-end operational processes. Discover where orders stall and why.",
          bullets: [
            "Interactive process flow diagrams showing the true paths taken by orders and tickets.",
            "Cycle time decomposition highlighting stages with the highest variance and delay.",
            "Root-cause analysis correlating bottlenecks with specific products, suppliers, or teams.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "supply-chain",
        title: "Supply Chain & Inventory Optimization",
        subtext: "Predictive safety stock calculations, lead-time tracking, and reorder triggers",
        iconName: "database",
        details: {
          title: "Intelligent Inventory Management",
          description:
            "Avoid expensive stockouts and bloated warehouse storage fees. Automated inventory models balance lead-time fluctuations with customer demand to calculate exact reorder quantities.",
          bullets: [
            "Dynamic reorder points adjusting automatically to seasonal supplier delivery delays.",
            "Dead stock analytics identifying slow-moving inventory to liquidate.",
            "Multi-warehouse transfer optimization minimizing cross-country shipping expenses.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "sla-monitoring",
        title: "SLA Tracking & Workforce Utilization",
        subtext: "Real-time compliance monitoring for support tickets, deliveries, and fulfillment",
        iconName: "shield",
        details: {
          title: "Service Level Agreement Assurance",
          description:
            "Guarantee 99.9%+ customer SLA compliance. Live monitoring dashboards track queue depths, response times, and staff capacity, escalating tasks before breaches happen.",
          bullets: [
            "Real-time countdown timers on active tickets prioritizing high-priority contracts.",
            "Staff capacity and workload heatmaps preventing employee burnout and bottlenecks.",
            "Historical compliance scorecards ready for enterprise customer quarterly reviews.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "automated-routing",
        title: "Automated Incident Escalation",
        subtext: "Self-healing rule engines routing stalled tasks and alerting operations leads",
        iconName: "checkCircle",
        details: {
          title: "Zero-Touch Operations Recovery",
          description:
            "When orders or workflows get stuck in pending states, automated rule engines trigger instant remediation: re-assigning technicians, notifying managers, or re-trying integrations.",
          bullets: [
            "Configurable timeout triggers re-routing unassigned tickets after pre-set thresholds.",
            "Automated fallback suppliers triggered when primary fulfillment centers go offline.",
            "Audit trails documenting every automated operational intervention.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 13. AI-Ready Data Architecture
  "ai-ready-data-architecture": {
    id: "ai-ready-data-architecture",
    navKey: "ai-ready-data-architecture",
    title: "AI-Ready Data Architecture",
    tagline: "Vector Stores, Semantic Pipelines & Clean Foundations for Enterprise LLMs",
    heroHeadline: "Prepare enterprise datasets for",
    heroHighlight: "zero-hallucination agentic AI.",
    heroDescription:
      "Enterprise AI models require pristine data foundations. We clean, chunk, vectorize, and govern your unstructured documents and structured databases for high-accuracy RAG and LLMs.",
    faqKey: "ai-agentic-solutions",
    stats: [
      { value: "Zero", label: "Hallucination Risk" },
      { value: "Sub-50ms", label: "Vector Search" },
      { value: "SOC2", label: "Enterprise Grounding" },
    ],
    pillars: [
      {
        id: "vector-storage",
        title: "Semantic Chunking & Vector Databases",
        subtext: "High-dimensional embeddings indexed in Pinecone, Qdrant, and pgvector",
        iconName: "brain",
        details: {
          title: "Enterprise Vector Foundations",
          description:
            "Turn complex PDF contracts, technical manuals, and wiki knowledge bases into semantically searchable vector embeddings that autonomous LLMs can query in milliseconds.",
          bullets: [
            "Context-aware semantic chunking keeping related paragraphs and tables intact.",
            "Hybrid search combining BM25 keyword matching with dense vector cosine similarity.",
            "Sub-50ms query latency across millions of indexed documents.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "feature-stores",
        title: "MLOps Feature Store Architecture",
        subtext: "Feast and Hopsworks pipelines serving consistent features for training and inference",
        iconName: "database",
        details: {
          title: "Standardized AI Feature Foundations",
          description:
            "Prevent training/serving skew in machine learning models. Feature stores calculate historical features for training while serving low-latency online features via Redis.",
          bullets: [
            "Point-in-time correct joins preventing data leakage in ML training sets.",
            "Sub-10ms feature retrieval during live production model inference.",
            "Central catalog documenting feature definitions, statistics, and lineage.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "rag-pipelines",
        title: "Real-Time RAG Grounding Pipelines",
        subtext: "Verifiable citation engines grounding generative AI responses in enterprise facts",
        iconName: "shield",
        details: {
          title: "Zero-Hallucination Retrieval",
          description:
            "Eliminate hallucinations in customer-facing and employee-facing AI applications. Our RAG pipelines retrieve exact corporate sources and provide verifiable footnote citations.",
          bullets: [
            "Re-ranking algorithms (Cohere Rerank) ensuring the top relevant passages feed into LLMs.",
            "Strict source validation rejecting answers when factual evidence is absent.",
            "Dynamic metadata filtering isolating vector search to authorized tenant departments.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "pii-masking",
        title: "PII Masking & Data Redaction",
        subtext: "Automated redaction of sensitive customer data before reaching LLM endpoints",
        iconName: "checkCircle",
        details: {
          title: "Compliant Enterprise AI Security",
          description:
            "Ensure corporate secrets, credit card numbers, and patient PII never leak into third-party AI models. Automated redaction proxies mask sensitive entities before prompt transmission.",
          bullets: [
            "Named Entity Recognition (NER) models detecting social security, email, and API keys.",
            "Reversible tokenization restoring original names when delivering answers back to users.",
            "Zero data retention policies guaranteeing compliance with HIPAA and GDPR.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },

  // 14. Data Visualization & Insights
  "data-visualization": {
    id: "data-visualization-insights",
    navKey: "data-visualization-insights",
    title: "Data Visualization & Insights",
    tagline: "Bespoke D3.js Storytelling, Canvas Visuals & Embedded Customer Analytics",
    heroHeadline: "Data Visualization & Insights transforming",
    heroHighlight: "complex enterprise data intuitive.",
    heroDescription:
      "Transform dense spreadsheets into intuitive, interactive visual stories. We engineer responsive D3.js and WebGL chart components, geospatial heatmaps, and white-labeled SaaS portals.",
    faqKey: "ui-ux-design",
    stats: [
      { value: "60 FPS", label: "Hardware Accelerated" },
      { value: "D3.js / WebGL", label: "Render Engines" },
      { value: "100%", label: "Pixel-Perfect Design" },
    ],
    pillars: [
      {
        id: "bespoke-charts",
        title: "Bespoke D3.js & SVG Interactive Charts",
        subtext: "Custom-crafted visual components tailored specifically to your data schema",
        iconName: "palette",
        details: {
          title: "Custom Interactive Charting",
          description:
            "Go beyond generic off-the-shelf chart libraries. We build bespoke D3.js visual components with smooth zoom, lasso selection, animated transitions, and custom tooltip cards.",
          bullets: [
            "Sankey diagrams, chord charts, treemaps, and force-directed network graphs.",
            "Fluid 60 FPS transitions animating metric changes smoothly.",
            "Accessible color palettes meeting strict WCAG 2.1 AA contrast requirements.",
          ],
          image: "/images/solutions/process-development.jpg",
        },
      },
      {
        id: "geospatial-mapping",
        title: "Geospatial Heatmaps & Mapping",
        subtext: "Mapbox and Deck.gl visualizations rendering millions of spatial coordinates",
        iconName: "globe",
        details: {
          title: "High-Density Spatial Analytics",
          description:
            "Visualize global logistics, store performance, and fleet telemetry on 3D interactive maps capable of rendering millions of coordinates using WebGL GPU acceleration.",
          bullets: [
            "Hexagonal binning and dynamic heatmaps aggregating dense city-level data.",
            "Interactive 3D building extrusions visualizing urban delivery density.",
            "GPS route animation tracking fleet vehicles in real time.",
          ],
          image: "/images/solutions/card-custom-software.jpg",
        },
      },
      {
        id: "embedded-analytics",
        title: "White-Labeled Embedded SaaS Portals",
        subtext: "Customer-facing analytics components embedded directly into your software product",
        iconName: "layers",
        details: {
          title: "Monetize Product Data",
          description:
            "Empower your SaaS customers with rich, interactive analytics inside your own web app. We build white-labeled, theme-aware dashboard widgets with row-level tenant security.",
          bullets: [
            "Seamless iframe and Web Component embedding with zero CSS collision.",
            "Automated theme synchronization adapting to your customer's dark/light modes.",
            "Self-serve report builders allowing customers to save custom filtered views.",
          ],
          image: "/images/solutions/landing-page.jpg",
        },
      },
      {
        id: "vector-exports",
        title: "Vector PDF & Presentation Exports",
        subtext: "Publication-grade chart exports for press releases, annual reports & board decks",
        iconName: "checkCircle",
        details: {
          title: "Publication-Grade Visual Assets",
          description:
            "Enable users to export any visual chart into crisp SVG, high-DPI PNG, or publication-ready PDF formats suitable for annual reports, investor updates, and press releases.",
          bullets: [
            "Lossless vector SVG exports retaining infinite clarity at any print resolution.",
            "Automated brand watermark and disclaimer inclusion for external compliance.",
            "Server-side headless Chrome rendering ensuring consistent layout generation.",
          ],
          image: "/images/solutions/process-discovery.jpg",
        },
      },
    ],
  },
};

// Aliases for URL hash variations
const ALIAS_MAP: Record<string, string> = {
  // New 12 updated slugs mapped to both hyphenated variations
  "data-engineering-pipelines": "data-engineering",
  "data-warehousing-architecture": "data-warehousing",
  "data-integration-connectivity": "data-integration",
  "business-intelligence-reporting": "business-intelligence",
  "real-time-data-dashboards": "real-time-dashboards",
  "executive-mis-dashboards": "executive-dashboards",
  "mis-dashboards": "executive-dashboards",
  "predictive-advanced-analytics": "predictive-analytics",
  "marketing-campaign-analytics": "marketing-analytics",
  "operational-performance-analytics": "operational-analytics",
  "data-visualization-insights": "data-visualization",
  // HeroSection & SolutionsSection aliases
  "software-engineering": "data-engineering",
  "ai-automation": "ai-ready-data-architecture",
  "cloud-infrastructure": "data-warehousing",
  "data-solutions": "data-engineering",
  "security-consulting": "data-integration",
  "website-design-and-development": "data-visualization",
  "website-design-development": "data-visualization",
  "custom-web-application-development": "data-engineering",
  "custom-web-applications": "data-engineering",
  "ai-automation-architecture": "ai-ready-data-architecture",
  "ai-and-automation-architecture": "ai-ready-data-architecture",
  "ecommerce-revenue-infrastructure": "business-intelligence",
  "e-commerce-revenue-infrastructure": "business-intelligence",
  "e-commerce-and-revenue-infrastructure": "business-intelligence",
  "cloud-architecture-devops-sre": "data-warehousing",
  "cloud-architecture-and-devops-sre": "data-warehousing",
  "cloud-architecture-devops": "data-warehousing",
  // Legacy aliases
  "data-pipelines": "data-engineering",
  "data-analytics": "data-engineering",
  "custom-software": "data-engineering",
  "web-digital": "data-visualization",
  "web-digital-experiences": "data-visualization",
  "saas-digital-products": "executive-dashboards",
  "product-saas": "executive-dashboards",
  "cloud-modernization": "data-warehousing",
  "cybersecurity": "data-integration",
  "ui-ux-design": "data-visualization",
  "quality-engineering": "data-engineering",
  "digital-brand-engineering": "data-visualization",
  "managed-tech-services": "operational-analytics",
};

export const DEFAULT_SOLUTION_KEY = "data-engineering";

export const SOLUTIONS_LIST: SolutionContent[] = Object.values(SOLUTIONS_MAP);

export function getSolutionContent(key?: string): SolutionContent {
  if (!key) return SOLUTIONS_MAP[DEFAULT_SOLUTION_KEY];
  const normalized = key.replace("#", "").toLowerCase().trim();
  const resolved = ALIAS_MAP[normalized] || normalized;
  return SOLUTIONS_MAP[resolved] || SOLUTIONS_MAP[DEFAULT_SOLUTION_KEY];
}
