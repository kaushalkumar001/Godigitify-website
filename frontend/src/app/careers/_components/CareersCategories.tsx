"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Cpu,
  Database,
  Shield,
  Cloud,
  Layout,
  CheckCircle2,
  Briefcase,
  TrendingUp,
  Palette,
  Target,
  Headphones,
  ArrowUpRight,
} from "lucide-react";

export const CAREER_CATEGORIES = [
  {
    id: "software-engineering",
    title: "Software Engineering",
    icon: Code,
    openingsCount: "4 Openings",
    description:
      "Build scalable microservices, full-stack web applications, and resilient APIs that process millions of requests.",
    tags: ["TypeScript", "Next.js", "Node.js", "Python", "Rust"],
  },
  {
    id: "ai-machine-learning",
    title: "AI & Machine Learning",
    icon: Cpu,
    openingsCount: "3 Openings",
    description:
      "Develop custom LLMs, autonomous agents, RAG systems, and predictive models for enterprise workflows.",
    tags: ["PyTorch", "LangChain", "OpenAI", "Vector DBs", "MLOps"],
  },
  {
    id: "data",
    title: "Data",
    icon: Database,
    openingsCount: "2 Openings",
    description:
      "Design real-time data pipelines, data warehouses, and analytics engines driving key business decisions.",
    tags: ["Snowflake", "dbt", "Kafka", "PostgreSQL", "BigQuery"],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    icon: Shield,
    openingsCount: "2 Openings",
    description:
      "Protect client ecosystems through proactive threat modeling, penetration testing, and Zero Trust security.",
    tags: ["SecOps", "Zero Trust", "ISO 27001", "Pentesting", "IAM"],
  },
  {
    id: "devops-cloud",
    title: "DevOps & Cloud",
    icon: Cloud,
    openingsCount: "3 Openings",
    description:
      "Automate cloud infrastructure, Kubernetes clusters, CI/CD pipelines, and high-availability deployments.",
    tags: ["Kubernetes", "AWS", "Terraform", "Docker", "GCP"],
  },
  {
    id: "ui-ux",
    title: "UI/UX & Product Design",
    icon: Layout,
    openingsCount: "2 Openings",
    description:
      "Craft world-class digital experiences, design systems, micro-animations, and user-centric interfaces.",
    tags: ["Figma", "Design Systems", "Prototyping", "UX Research"],
  },
  {
    id: "quality-engineering",
    title: "Quality Engineering",
    icon: CheckCircle2,
    openingsCount: "2 Openings",
    description:
      "Ensure software reliability with automated end-to-end testing, load simulation, and QA frameworks.",
    tags: ["Playwright", "Cypress", "Jest", "LoadTesting", "CI/CD"],
  },
  {
    id: "product-management",
    title: "Product Management",
    icon: Briefcase,
    openingsCount: "1 Opening",
    description:
      "Bridge technical capabilities and strategic goals to define roadmaps and deliver impactful digital products.",
    tags: ["Roadmapping", "Agile", "User Stories", "Analytics"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: TrendingUp,
    openingsCount: "2 Openings",
    description:
      "Drive global organic reach, performance advertising, SEO strategy, and high-converting funnel campaigns.",
    tags: ["Growth Hacking", "SEO", "PPC", "Conversion Rate", "GA4"],
  },
  {
    id: "content-creative",
    title: "Content & Creative",
    icon: Palette,
    openingsCount: "2 Openings",
    description:
      "Tell compelling technical stories through high-impact copywriting, video production, and brand assets.",
    tags: ["Copywriting", "Motion Graphics", "Branding", "Video"],
  },
  {
    id: "business-development",
    title: "Business Development",
    icon: Target,
    openingsCount: "2 Openings",
    description:
      "Build strategic enterprise partnerships, manage high-value sales pipelines, and scale client relationships.",
    tags: ["Enterprise Sales", "SLA Negotiation", "Account Exec"],
  },
  {
    id: "customer-success",
    title: "Customer Success",
    icon: Headphones,
    openingsCount: "1 Opening",
    description:
      "Empower client organizations with dedicated onboarding, technical SLA support, and continuous value realization.",
    tags: ["Client Retention", "Technical Support", "Onboarding"],
  },
];

interface CareersCategoriesProps {
  onSelectCategory?: (categoryId: string) => void;
  selectedCategory?: string;
}

export default function CareersCategories({
  onSelectCategory,
  selectedCategory,
}: CareersCategoriesProps) {
  return (
    <section id="categories" className="py-20 lg:py-28 px-4 sm:px-8 lg:px-12 bg-white text-neutral-900 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 lg:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-xs font-semibold text-[#5B2D90] mb-4">
            <span>DISCIPLINE & TEAMS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.18] mb-6">
            Where Do You{" "}
            <span className="text-[#5B2D90]">Fit In?</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 font-normal leading-relaxed">
            We operate across 12 specialized disciplines. Explore our core teams and discover where your skills can make a transformative impact.
          </p>
        </div>

        {/* 12 Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAREER_CATEGORIES.map((cat, idx) => {
            const IconComp = cat.icon;
            const isSelected = selectedCategory === cat.id;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onClick={() => onSelectCategory && onSelectCategory(cat.id)}
                className={`group relative p-7 bg-white border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "border-[#5B2D90] shadow-xl ring-2 ring-[#5B2D90]/20"
                    : "border-neutral-200 hover:border-[#5B2D90]/50 hover:shadow-lg hover:-translate-y-1"
                }`}
              >
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-[#5B2D90] transition-colors" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-lg bg-purple-50 border border-purple-100 flex items-center justify-center text-[#5B2D90] group-hover:bg-[#5B2D90] group-hover:text-white transition-colors">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-neutral-100 text-neutral-700">
                      {cat.openingsCount}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-neutral-900 group-hover:text-[#5B2D90] transition-colors mb-3 flex items-center justify-between">
                    <span>{cat.title}</span>
                    <ArrowUpRight className="w-5 h-5 text-neutral-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>

                  <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                    {cat.description}
                  </p>
                </div>

                {/* Tech / Skill Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-100">
                  {cat.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
