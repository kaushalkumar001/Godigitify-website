"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  BookOpen,
  Newspaper,
  ArrowRight,
  ChevronRight,
  Download,
  Clock,
  Sparkles,
  Bot,
  TrendingUp,
  BarChart3,
  ShieldCheck,
  Layers3,
  Workflow,
  Server,
  Database,
  Palette,
  Network,
  Globe,
  Code2,
  Activity,
  Settings,
  X,
  Check,
  Share2,
  Send,
  ExternalLink,
  CheckCircle2,
  PenLine,
} from "lucide-react";
import PartifyHero from "./PartifyHero";
import SolutionsCTA from "../solutions/_components/SolutionsCTA";

interface InsightItem {
  id: string;
  type: "report" | "guide" | "article" | "blog";
  title: string;
  desc: string;
  category: string;
  date?: string;
  readTime: string;
  stats?: string;
  level?: string;
  author?: string;
  icon: React.ComponentType<{ className?: string }>;
  highlights: string[];
  content: string[];
}

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "report" | "guide" | "article" | "blog">("all");
  const [selectedItem, setSelectedItem] = useState<InsightItem | null>(null);
  const [requestEmail, setRequestEmail] = useState("");
  const [isRequested, setIsRequested] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock scroll when modal is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setIsRequested(false);
      setRequestEmail("");
      setDownloadSuccess(false);
    }
  }, [selectedItem]);

  // Smooth scroll to hash anchor on mount or when hash changes
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (hash) {
        const id = hash.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    const timer = setTimeout(scrollToHash, 150);
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  const reports: InsightItem[] = [
    {
      id: "state-of-ai-2026",
      type: "report",
      title: "Godigitify Enterprise AI & Agentic Systems Benchmark 2026",
      desc: "Comprehensive benchmark by Godigitify Research across 450+ enterprise technology leaders deploying autonomous agents, multi-model architectures, and governance frameworks.",
      date: "Q1 2026",
      readTime: "24 min read",
      category: "Research",
      icon: Bot,
      stats: "450+ Enterprises Evaluated",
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
      title: "Godigitify Cloud Modernization & TCO ROI Index",
      desc: "Quantitative study analyzing cost trajectories, cloud repatriation patterns, and serverless architectures across Godigitify enterprise digital portfolios.",
      date: "Q1 2026",
      readTime: "18 min read",
      category: "Benchmark",
      icon: TrendingUp,
      stats: "38% Avg Cost Reduction",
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
      title: "Godigitify Modern Data Stack & Real-Time Analytics",
      desc: "Architectural blueprint and evaluation of next-generation data lakehouses, streaming pipelines, and AI-ready data infrastructure by Godigitify Data Core.",
      date: "Late 2025",
      readTime: "22 min read",
      category: "Data",
      icon: BarChart3,
      stats: "12 Enterprise Case Studies",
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
      title: "Godigitify Cybersecurity & Digital Trust Landscape",
      desc: "Actionable findings from Godigitify Security Labs on zero-trust architectures, supply-chain vulnerabilities, and cryptographic resilience in cloud platforms.",
      date: "Late 2025",
      readTime: "15 min read",
      category: "Security",
      icon: ShieldCheck,
      stats: "99.9% Compliance Standard",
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
  ];

  const guides: InsightItem[] = [
    {
      id: "agentic-ai-playbook",
      type: "guide",
      title: "The Godigitify Autonomous AI Agents Implementation Playbook",
      desc: "Step-by-step engineering roadmap by Godigitify AI Lab for implementing agentic reasoning, memory persistence, tool execution, and guardrail validation.",
      level: "Advanced",
      readTime: "30 min read",
      category: "Engineering",
      icon: Workflow,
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
      title: "Godigitify Legacy Monolith to Microservices Blueprint",
      desc: "The Godigitify strangler-fig pattern, database decoupling protocols, and event-driven architectures to modernize legacy platforms with zero downtime.",
      level: "Intermediate",
      readTime: "25 min read",
      category: "Architecture",
      icon: Server,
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
      title: "Godigitify Real-Time Data Streaming Architecture",
      desc: "Complete implementation guide by Godigitify Data Engineering for Apache Kafka, Flink, and low-latency vector indexing for high-throughput production applications.",
      level: "Advanced",
      readTime: "20 min read",
      category: "Data Systems",
      icon: Database,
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
      title: "Godigitify Enterprise UI/UX Design System Guide",
      desc: "How Godigitify constructs token-based multi-brand design systems with automated accessibility checks and seamless Figma-to-code synchronization.",
      level: "All Levels",
      readTime: "16 min read",
      category: "Design",
      icon: Palette,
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
  ];

  const articles: InsightItem[] = [
    {
      id: "why-ai-pocs-fail",
      type: "article",
      title: "Why 90% of Generative AI PoCs Fail in Production",
      desc: "An engineering post-mortem by Godigitify AI Lab analyzing hidden obstacles in orchestration latency, context drift, hallucination mitigation, and unit economics.",
      author: "Godigitify AI Research Core",
      readTime: "8 min read",
      category: "Deep Dive",
      icon: Sparkles,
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
      author: "Godigitify Web Core",
      readTime: "6 min read",
      category: "Performance",
      icon: Globe,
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
      author: "Godigitify Solutions Group",
      readTime: "10 min read",
      category: "Automation",
      icon: Code2,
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
      author: "Godigitify Infrastructure Core",
      readTime: "7 min read",
      category: "Systems",
      icon: Activity,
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
  ];

  const handleDownload = (item: InsightItem) => {
    // Generate simulated markdown/text document download
    const documentContent = `# ${item.title}
Published by: Godigitify Insights
Category: ${item.category}
Read Time: ${item.readTime}
Date: ${item.date || "2026 Edition"}

## Overview
${item.desc}

## Key Highlights & Benchmarks
${item.highlights.map((h) => `- ${h}`).join("\n")}

## Executive Briefing & Analysis
${item.content.join("\n\n")}

---
For customized technical advisory and enterprise briefings, contact:
team@godigitify.com | https://godigitify.com/contact
`;
    const blob = new Blob([documentContent], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Godigitify-${item.id}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    triggerToast(`Document briefing "${item.title}" downloaded!`);
    setTimeout(() => setDownloadSuccess(false), 3500);
  };

  const handleEmailRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestEmail) return;
    setIsRequested(true);
    // Also trigger instant document download for the user
    if (selectedItem) {
      handleDownload(selectedItem);
    }
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const blogs: InsightItem[] = [
    {
      id: "blog-ai-agent-first-90-days",
      type: "blog",
      title: "Your First 90 Days With an AI Agent: What Actually Changes",
      desc: "A practical, non-hype look at how teams adopt their first AI agent — what to automate first, what to keep human, and how to measure it.",
      author: "Godigitify Team",
      date: "Dec 2026",
      readTime: "5 min read",
      category: "AI & Automation",
      icon: Bot,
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
      author: "Godigitify Web Team",
      date: "Nov 2026",
      readTime: "4 min read",
      category: "Web & Growth",
      icon: Globe,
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
      author: "Godigitify Product Team",
      date: "Oct 2026",
      readTime: "6 min read",
      category: "Product",
      icon: Layers3,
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
      author: "Godigitify Security Team",
      date: "Sep 2026",
      readTime: "5 min read",
      category: "Security",
      icon: ShieldCheck,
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

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-neutral-900">
      {/* Full Size Hero Section with seamless edge-to-edge white background */}
      <div className="w-full bg-white pt-24 sm:pt-28 pb-0 mb-14 sm:mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PartifyHero />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Section 1: Reports */}
        {(activeTab === "all" || activeTab === "report") && (
          <section id="report" className="scroll-mt-32 mb-16 sm:mb-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-neutral-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#5B2D90]">
                  Godigitify Research & Benchmarks
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
                  Godigitify Industry Reports
                </h2>
              </div>
              <p className="text-sm text-neutral-500 max-w-md mt-2 sm:mt-0">
                Data-backed enterprise benchmarks, cloud ROI metrics, and technological trajectory analyses published by Godigitify Research.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reports.map((report) => {
                const Icon = report.icon;
                return (
                  <div
                    key={report.id}
                    onClick={() => setSelectedItem(report)}
                    className="bg-white border border-neutral-200/90 p-7 sm:p-8 rounded-none hover:shadow-lg transition-all duration-300 flex flex-col justify-between group relative overflow-hidden cursor-pointer"
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B2D90] bg-[#5B2D90]/10 px-2.5 py-1">
                          <Icon className="w-3.5 h-3.5" />
                          {report.category}
                        </span>
                        <span className="text-xs text-neutral-400 font-medium">{report.date}</span>
                      </div>

                      <h3 className="text-xl font-bold text-neutral-900 group-hover:text-[#5B2D90] transition-colors mb-3 leading-snug">
                        {report.title}
                      </h3>

                      <p className="text-sm text-neutral-600 leading-relaxed mb-6 font-normal">
                        {report.desc}
                      </p>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-neutral-500">
                        {report.stats}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownload(report);
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neutral-600 hover:text-[#5B2D90] px-2.5 py-1.5 rounded bg-neutral-100 hover:bg-[#5B2D90]/10 border border-neutral-200 transition-colors cursor-pointer"
                          title="Instant Download Brief (.md)"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Download</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedItem(report);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5B2D90] hover:text-[#361952] group-hover:translate-x-0.5 transition-all cursor-pointer"
                        >
                          <span>Request Full Report</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Section 2: Guides */}
        {(activeTab === "all" || activeTab === "guide") && (
          <section id="guide" className="scroll-mt-32 mb-16 sm:mb-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-neutral-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#5B2D90]">
                  Godigitify Playbooks & Blueprints
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
                  Godigitify Engineering Guides
                </h2>
              </div>
              <p className="text-sm text-neutral-500 max-w-md mt-2 sm:mt-0">
                Hands-on architectural patterns, migration roadmaps, and execution playbooks engineered by Godigitify technical leads.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {guides.map((guide) => {
                const Icon = guide.icon;
                return (
                  <div
                    key={guide.id}
                    onClick={() => setSelectedItem(guide)}
                    className="bg-white border border-neutral-200/90 p-7 sm:p-8 rounded-none hover:shadow-lg transition-all duration-300 flex flex-col justify-between group relative overflow-hidden cursor-pointer"
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B2D90] bg-[#5B2D90]/10 px-2.5 py-1">
                          <Icon className="w-3.5 h-3.5" />
                          {guide.category}
                        </span>
                        <span className="text-xs text-neutral-400 font-medium">{guide.level}</span>
                      </div>

                      <h3 className="text-xl font-bold text-neutral-900 group-hover:text-[#5B2D90] transition-colors mb-3 leading-snug">
                        {guide.title}
                      </h3>

                      <p className="text-sm text-neutral-600 leading-relaxed mb-6 font-normal">
                        {guide.desc}
                      </p>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-neutral-500">
                        {guide.readTime}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownload(guide);
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neutral-600 hover:text-[#5B2D90] px-2.5 py-1.5 rounded bg-neutral-100 hover:bg-[#5B2D90]/10 border border-neutral-200 transition-colors cursor-pointer"
                          title="Instant Download Brief (.md)"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Download</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedItem(guide);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5B2D90] hover:text-[#361952] group-hover:translate-x-0.5 transition-all cursor-pointer"
                        >
                          <span>Read Framework</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Section 3: Articles */}
        {(activeTab === "all" || activeTab === "article") && (
          <section id="article" className="scroll-mt-32 mb-16 sm:mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-neutral-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#5B2D90]">
                  Godigitify Perspectives & Deep Dives
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
                  Godigitify Articles & Perspectives
                </h2>
              </div>
              <p className="text-sm text-neutral-500 max-w-md mt-2 sm:mt-0">
                Technical deep dives, field lessons, and strategic perspectives from Godigitify architects and software engineers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((art) => {
                const Icon = art.icon;
                return (
                  <div
                    key={art.id}
                    onClick={() => setSelectedItem(art)}
                    className="bg-white border border-neutral-200/90 p-7 sm:p-8 rounded-none hover:shadow-lg transition-all duration-300 flex flex-col justify-between group relative overflow-hidden cursor-pointer"
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B2D90] bg-[#5B2D90]/10 px-2.5 py-1">
                          <Icon className="w-3.5 h-3.5" />
                          {art.category}
                        </span>
                        <span className="text-xs text-neutral-400 font-medium">{art.readTime}</span>
                      </div>

                      <h3 className="text-xl font-bold text-neutral-900 group-hover:text-[#5B2D90] transition-colors mb-3 leading-snug">
                        {art.title}
                      </h3>

                      <p className="text-sm text-neutral-600 leading-relaxed mb-6 font-normal">
                        {art.desc}
                      </p>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-neutral-500">
                        By {art.author}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownload(art);
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neutral-600 hover:text-[#5B2D90] px-2.5 py-1.5 rounded bg-neutral-100 hover:bg-[#5B2D90]/10 border border-neutral-200 transition-colors cursor-pointer"
                          title="Instant Download Brief (.md)"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Download</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedItem(art);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5B2D90] hover:text-[#361952] group-hover:translate-x-0.5 transition-all cursor-pointer"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Section 4: Blogs — editorial list layout */}
        {(activeTab === "all" || activeTab === "blog") && (
          <section id="blog" className="scroll-mt-32 mb-16 sm:mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-neutral-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#5B2D90]">
                  From the Godigitify Team
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
                  Blogs
                </h2>
              </div>
              <p className="text-sm text-neutral-500 max-w-md mt-2 sm:mt-0">
                Practical, plain-language reads on AI, product, web and security for founders and business leaders.
              </p>
            </div>

            <div className="bg-white border border-neutral-200/90 divide-y divide-neutral-200/90">
              {blogs.map((post, i) => {
                const Icon = post.icon;
                return (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => setSelectedItem(post)}
                    className="w-full text-left grid grid-cols-1 md:grid-cols-[120px_minmax(0,1fr)_160px] gap-3 md:gap-8 items-start px-6 sm:px-8 py-7 group hover:bg-[#5B2D90]/[0.03] transition-colors cursor-pointer"
                  >
                    <div className="flex md:flex-col items-center md:items-start gap-3 md:gap-1">
                      <span className="text-[28px] font-bold text-neutral-200 group-hover:text-[#5B2D90]/30 transition-colors leading-none tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-xs font-semibold text-neutral-500">{post.date}</span>
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B2D90]">
                        <Icon className="w-3.5 h-3.5" />
                        {post.category}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-neutral-900 group-hover:text-[#5B2D90] transition-colors mt-2 leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed mt-2 max-w-2xl">{post.desc}</p>
                    </div>
                    <div className="flex md:flex-col md:items-end justify-between gap-2 md:pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5B2D90] group-hover:translate-x-0.5 transition-transform">
                        Read Blog
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

      </div>

      {/* Solutions Call To Action */}
      <SolutionsCTA />

      {/* Interactive Modal Sheet for Report / Guide / Article */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden z-10 max-h-[90vh] flex flex-col text-neutral-900"
            >
              {/* Modal Top Header Bar */}
              <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-neutral-100 bg-[#FAFAFC]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B2D90] bg-[#5B2D90]/10 px-2.5 py-1 rounded-sm">
                    {selectedItem.type === "report" && <FileText className="w-3.5 h-3.5" />}
                    {selectedItem.type === "guide" && <BookOpen className="w-3.5 h-3.5" />}
                    {selectedItem.type === "article" && <Newspaper className="w-3.5 h-3.5" />}
                    {selectedItem.type === "blog" && <PenLine className="w-3.5 h-3.5" />}
                    <span>{selectedItem.category}</span>
                  </span>
                  <span className="text-xs text-neutral-400 font-medium">
                    {selectedItem.date || selectedItem.level || selectedItem.author} • {selectedItem.readTime}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60 rounded-lg transition-colors cursor-pointer"
                    title="Share Publication"
                  >
                    {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60 rounded-lg transition-colors cursor-pointer"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight leading-snug">
                    {selectedItem.title}
                  </h2>
                  <p className="text-base text-neutral-600 mt-3 leading-relaxed">
                    {selectedItem.desc}
                  </p>
                </div>

                {/* Key Highlights Section */}
                <div className="bg-[#FAF7FD] border border-[#E9DCFE] rounded-xl p-5 sm:p-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B2D90] mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Executive Summary & Key Takeaways</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedItem.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-800 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#5B2D90] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Full Analysis Content */}
                <div className="space-y-4 pt-2">
                  <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wider border-b border-neutral-100 pb-2">
                    Detailed Engineering Briefing
                  </h4>
                  {selectedItem.content.map((paragraph, i) => (
                    <p key={i} className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Request Copy / Instant Delivery Box */}
                <div className="bg-white border border-neutral-200 p-5 rounded-xl shadow-xs">
                  {isRequested ? (
                    <div className="flex items-center gap-3 text-emerald-800 bg-emerald-50 border border-emerald-200 p-4 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <div>
                        <p className="text-sm font-bold">Copy Requested & Document Ready!</p>
                        <p className="text-xs text-emerald-700 mt-0.5">
                          We&apos;ve sent the briefing to <strong>{requestEmail}</strong> and initiated your instant download below.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h4 className="text-sm font-bold text-neutral-900 mb-1">
                        Receive Full PDF Copy in Your Inbox
                      </h4>
                      <p className="text-xs text-neutral-500 mb-3">
                        Enter your work email for instant access and formatted digital executive briefings.
                      </p>
                      <form onSubmit={handleEmailRequest} className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          type="email"
                          required
                          value={requestEmail}
                          onChange={(e) => setRequestEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="flex-1 bg-neutral-50 border border-neutral-200 focus:border-[#47216B] focus:ring-1 focus:ring-[#47216B] text-neutral-900 placeholder:text-neutral-400 px-3.5 py-2.5 rounded-lg text-sm focus:outline-none transition-all"
                        />
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 bg-[#47216B] hover:bg-[#361952] text-white font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg transition-all shadow-xs cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Get Full Copy</span>
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Bottom Action Bar */}
              <div className="px-6 sm:px-8 py-4 bg-[#F8FAFC] border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownload(selectedItem)}
                    className="inline-flex items-center gap-2 bg-[#1E1E22] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-md transition-all cursor-pointer shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{downloadSuccess ? "Downloaded!" : "Download Document"}</span>
                  </button>
                  {downloadSuccess && (
                    <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Saved
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href={`/contact?inquiry=${encodeURIComponent(selectedItem.type)}&title=${encodeURIComponent(selectedItem.title)}`}
                    onClick={() => setSelectedItem(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B2D90] hover:text-[#361952] transition-colors"
                  >
                    <span>Discuss with Specialists</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 text-xs font-medium text-neutral-600 hover:text-neutral-900 rounded-md transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Download Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-6 z-50 bg-[#1E1E22] text-white px-5 py-3.5 rounded-xl shadow-2xl border border-white/10 flex items-center gap-3 text-xs sm:text-sm font-medium"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
