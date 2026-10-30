"use client";

import React from "react";
import Link from "next/link";
import {
  Bot,
  Workflow,
  Code2,
  Globe,
  Smartphone,
  Layers3,
  Palette,
  Sparkles,
  Server,
  Cloud,
  ShieldCheck,
  BarChart3,
  Network,
  CheckCircle2,
  ArrowRight,
  Layers,
} from "lucide-react";

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  category: "Services" | "Technology & Engineering";
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
}

export const ALL_CAPABILITIES: CapabilityItem[] = [
  // Services
  {
    id: "ai-agentic-solutions",
    title: "AI & Agentic Solutions",
    description: "Autonomous LLM swarms, tool-using agents, RAG search engines & zero-hallucination enterprise AI.",
    category: "Services",
    icon: Bot,
    tag: "Autonomous AI",
  },
  {
    id: "intelligent-process-automation",
    title: "Intelligent Process Automation",
    description: "Cognitive OCR document extraction, self-healing RPA bots & zero-touch back-office workflows.",
    category: "Services",
    icon: Workflow,
    tag: "IPA / RPA",
  },
  {
    id: "custom-software",
    title: "Custom Software Engineering",
    description: "Scalable backend microservices, enterprise portals & high-performance APIs with 100% IP ownership.",
    category: "Services",
    icon: Code2,
    tag: "Bespoke Code",
  },
  {
    id: "web-digital",
    title: "Web & Digital Experience Engineering",
    description: "Sub-second Next.js web applications, fluid motion UI, scroll parallax & search-optimized performance.",
    category: "Services",
    icon: Globe,
    tag: "Digital Experience",
  },
  {
    id: "mobile-apps",
    title: "Mobile App Development",
    description: "Native-speed iOS and Android applications with offline synchronization and biometric security.",
    category: "Services",
    icon: Smartphone,
    tag: "iOS & Android",
  },
  {
    id: "product-saas",
    title: "SaaS & Product Engineering",
    description: "Multi-tenant cloud architecture, automated Stripe subscription billing & frictionless user onboarding.",
    category: "Services",
    icon: Layers3,
    tag: "Multi-Tenant SaaS",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX & Experience Design",
    description: "Evidence-based usability research, tokenized Figma design systems & conversion rate optimization.",
    category: "Services",
    icon: Palette,
    tag: "Design Systems",
  },
  {
    id: "digital-brand-engineering",
    title: "Digital Brand Engineering™",
    description: "Strategic visual identities, 3D product asset modeling & interactive web-first brand systems.",
    category: "Services",
    icon: Sparkles,
    tag: "Brand Authority",
  },
  {
    id: "managed-tech-services",
    title: "Managed Technology Services",
    description: "24/7/365 Site Reliability Engineering (SRE), cloud FinOps cost reduction & 99.99% uptime SLAs.",
    category: "Services",
    icon: Server,
    tag: "24/7 SRE",
  },

  // Technology & Engineering
  {
    id: "cloud-modernization",
    title: "Cloud & Application Modernization",
    description: "AWS, GCP & Azure migrations, Kubernetes containerization & Infrastructure as Code (Terraform).",
    category: "Technology & Engineering",
    icon: Cloud,
    tag: "Cloud Native",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Digital Trust",
    description: "Zero-trust architecture, penetration testing, automated compliance audits & WAF threat mitigation.",
    category: "Technology & Engineering",
    icon: ShieldCheck,
    tag: "Zero Trust",
  },
  {
    id: "data-analytics",
    title: "Data Engineering & Analytics",
    description: "Snowflake/BigQuery cloud warehouses, real-time Kafka event streaming & executive BI dashboards.",
    category: "Technology & Engineering",
    icon: BarChart3,
    tag: "Real-Time BI",
  },
  {
    id: "enterprise-integrations",
    title: "Enterprise Integrations",
    description: "Event-driven API gateways, ESB middleware & bi-directional Salesforce, SAP & Oracle sync.",
    category: "Technology & Engineering",
    icon: Network,
    tag: "API Architecture",
  },
  {
    id: "quality-engineering",
    title: "Quality Engineering & Testing",
    description: "Automated Playwright/Cypress end-to-end regression suites, k6 load testing & CI/CD deployment gates.",
    category: "Technology & Engineering",
    icon: CheckCircle2,
    tag: "Zero Defect",
  },
];

interface CapabilitiesExplorerProps {
  activeId?: string;
  onSelectService?: (id: string) => void;
  isAllView?: boolean;
}

export default function CapabilitiesExplorer({
  activeId,
  onSelectService,
  isAllView = false,
}: CapabilitiesExplorerProps) {
  const servicesList = ALL_CAPABILITIES.filter((c) => c.category === "Services");
  const techList = ALL_CAPABILITIES.filter((c) => c.category === "Technology & Engineering");

  const handleLinkClick = (id: string) => {
    if (onSelectService) {
      onSelectService(id);
    }
  };

  return (
    <section className="w-full bg-[#FAFAFC] border-b border-neutral-200/80 pt-10 pb-14 font-sans select-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-neutral-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#47216B]/10 text-[#47216B] text-xs font-bold tracking-wider uppercase rounded-full mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Explore All Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 tracking-tight">
              Enterprise Engineering Services & Capabilities
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base mt-2 max-w-2xl font-normal">
              Select any capability below to explore in-depth architectural roadmaps, value propositions, technical matrices, and implementation workflows.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              14 Capabilities Active
            </span>
          </div>
        </div>

        {/* Two-Column Category Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Column 1: Services (9 items) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#47216B]" />
                <h3 className="text-lg font-bold text-neutral-900 tracking-tight">
                  Services
                </h3>
              </div>
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                9 Offerings
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {servicesList.map((item) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;

                return (
                  <Link
                    key={item.id}
                    href={`/products#${item.id}`}
                    onClick={() => handleLinkClick(item.id)}
                    className={`group relative p-4 rounded-lg border transition-all text-left flex flex-col justify-between ${
                      isActive
                        ? "bg-white border-[#47216B] shadow-md ring-2 ring-[#47216B]/20"
                        : "bg-white border-neutral-200/90 hover:border-[#47216B]/50 hover:shadow-sm"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div
                          className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors ${
                            isActive
                              ? "bg-[#47216B] text-white"
                              : "bg-[#47216B]/10 text-[#47216B] group-hover:bg-[#47216B] group-hover:text-white"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-neutral-100 text-neutral-600 rounded">
                          {item.tag}
                        </span>
                      </div>

                      <h4 className="text-[15px] font-bold text-neutral-900 group-hover:text-[#47216B] transition-colors leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs text-neutral-600 line-clamp-2 mt-1.5 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-2 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-[#47216B]">
                      <span>{isActive ? "Viewing Now" : "Learn More"}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Column 2: Technology & Engineering (5 items) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1E1E22]" />
                <h3 className="text-lg font-bold text-neutral-900 tracking-tight">
                  Technology & Engineering
                </h3>
              </div>
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                5 Practices
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {techList.map((item) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;

                return (
                  <Link
                    key={item.id}
                    href={`/products#${item.id}`}
                    onClick={() => handleLinkClick(item.id)}
                    className={`group relative p-4 rounded-lg border transition-all text-left flex flex-col justify-between ${
                      isActive
                        ? "bg-white border-[#47216B] shadow-md ring-2 ring-[#47216B]/20"
                        : "bg-white border-neutral-200/90 hover:border-[#47216B]/50 hover:shadow-sm"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div
                          className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors ${
                            isActive
                              ? "bg-[#1E1E22] text-white"
                              : "bg-neutral-100 text-neutral-800 group-hover:bg-[#1E1E22] group-hover:text-white"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-neutral-100 text-neutral-600 rounded">
                          {item.tag}
                        </span>
                      </div>

                      <h4 className="text-[15px] font-bold text-neutral-900 group-hover:text-[#47216B] transition-colors leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs text-neutral-600 line-clamp-2 mt-1 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-[#47216B]">
                      <span>{isActive ? "Viewing Now" : "Learn More"}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
