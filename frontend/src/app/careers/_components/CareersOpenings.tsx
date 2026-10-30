"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Clock,
  ArrowRight,
  Briefcase,
  X,
  Send,
  CheckCircle,
} from "lucide-react";
import { CAREER_CATEGORIES } from "./CareersCategories";
import { saveApplication } from "@/lib/godigitifyStore";

interface JobOpening {
  id: string;
  title: string;
  categoryId: string;
  categoryName: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

const SAMPLE_JOB_OPENINGS: JobOpening[] = [
  {
    id: "sr-ai-engineer",
    title: "Senior AI & Full-Stack Engineer",
    categoryId: "software-engineering",
    categoryName: "Software Engineering / AI",
    location: "Remote / Hybrid",
    type: "Full-Time",
    experience: "5+ Years",
    summary:
      "Architect and deploy LLM agents, vector retrieval pipelines, and Next.js applications serving enterprise clients.",
    responsibilities: [
      "Design and maintain high-throughput TypeScript microservices and Next.js web applications.",
      "Integrate LangChain, OpenAI, and vector databases (Pinecone/Weaviate) into production workflows.",
      "Collaborate with product designers to ship responsive, pixel-perfect user experiences.",
    ],
    requirements: [
      "5+ years of experience with React, Next.js, TypeScript, and Node.js.",
      "Proven track record building and deploying AI/LLM applications.",
      "Strong understanding of REST/GraphQL APIs and PostgreSQL optimization.",
    ],
  },
  {
    id: "lead-devops-cloud",
    title: "Lead Cloud DevOps & Infrastructure Architect",
    categoryId: "devops-cloud",
    categoryName: "DevOps & Cloud",
    location: "Remote",
    type: "Full-Time",
    experience: "6+ Years",
    summary:
      "Lead multi-cloud infrastructure strategy across AWS/GCP, Kubernetes clusters, and automated Terraform workflows.",
    responsibilities: [
      "Architect scalable, zero-downtime Kubernetes deployments for multi-tenant applications.",
      "Maintain infrastructure-as-code via Terraform and CI/CD automation via GitHub Actions.",
      "Enforce cloud security standards, SOC2 compliance, and cost optimization.",
    ],
    requirements: [
      "6+ years in DevOps/SRE with extensive AWS/GCP and Kubernetes expertise.",
      "Deep experience with Terraform, Docker, Prometheus, and Grafana.",
      "Strong security mindset and experience with zero-trust network configurations.",
    ],
  },
  {
    id: "principal-uiux-designer",
    title: "Principal UI/UX & Design Systems Lead",
    categoryId: "ui-ux",
    categoryName: "UI/UX & Experience Design",
    location: "Hybrid / On-site",
    type: "Full-Time",
    experience: "4+ Years",
    summary:
      "Define Godigitify's core design system, interactive micro-animations, and client product experience benchmarks.",
    responsibilities: [
      "Create high-fidelity design systems, interactive Figma components, and motion prototypes.",
      "Work closely with frontend engineers to translate designs into seamless React code.",
      "Conduct user research and usability testing for flagship SaaS and enterprise apps.",
    ],
    requirements: [
      "4+ years designing high-end digital products and enterprise SaaS applications.",
      "Mastery of Figma, design token architecture, and micro-interactions.",
      "Strong portfolio showcasing web & mobile application UI/UX excellence.",
    ],
  },
  {
    id: "cybersecurity-specialist",
    title: "Senior Cybersecurity & Threat Engineer",
    categoryId: "cybersecurity",
    categoryName: "Cybersecurity",
    location: "Remote",
    type: "Full-Time",
    experience: "5+ Years",
    summary:
      "Conduct threat assessments, pentesting, zero-trust network configurations, and security audits for client workloads.",
    responsibilities: [
      "Execute automated vulnerability scans, penetration testing, and code audits.",
      "Implement zero-trust security controls across AWS, Azure, and on-prem enterprise setups.",
      "Lead incident response and establish continuous compliance monitoring.",
    ],
    requirements: [
      "5+ years in cybersecurity, penetration testing, or SecOps.",
      "Relevant certifications (CISSP, CEH, OSCP) preferred.",
      "Hands-on experience with cloud security tools and threat intelligence frameworks.",
    ],
  },
  {
    id: "data-pipeline-engineer",
    title: "Data Platform & Analytics Engineer",
    categoryId: "data",
    categoryName: "Data",
    location: "Remote",
    type: "Full-Time",
    experience: "4+ Years",
    summary:
      "Build real-time ETL/ELT data pipelines, Snowflake warehouses, and BI dashboards for enterprise decision-making.",
    responsibilities: [
      "Design, build, and maintain automated data pipelines using Python, dbt, and Kafka.",
      "Optimize data warehouse schemas in Snowflake / BigQuery for high-speed reporting.",
      "Collaborate with AI engineers to supply clean training and retrieval datasets.",
    ],
    requirements: [
      "4+ years building production data pipelines and data warehouse solutions.",
      "Proficiency in SQL, Python, dbt, and cloud data platform architectures.",
      "Experience with stream processing (Kafka/Spark) is a major plus.",
    ],
  },
  {
    id: "qa-automation-lead",
    title: "Quality Engineering & Automation Lead",
    categoryId: "quality-engineering",
    categoryName: "Quality Engineering",
    location: "Hybrid / Remote",
    type: "Full-Time",
    experience: "4+ Years",
    summary:
      "Own end-to-end quality assurance, Playwright/Cypress automation, and performance regression suites.",
    responsibilities: [
      "Build and expand automated E2E test suites with Playwright and TypeScript.",
      "Integrate QA checks directly into continuous deployment pipelines.",
      "Conduct stress and load testing to guarantee 99.99% operational uptime.",
    ],
    requirements: [
      "4+ years in software QA automation and framework architecture.",
      "Deep hands-on experience with Playwright or Cypress in JavaScript/TypeScript.",
      "Solid knowledge of CI/CD, API testing (Postman), and performance benchmarking.",
    ],
  },
  {
    id: "growth-marketing-lead",
    title: "Digital Growth & Performance Marketing Lead",
    categoryId: "digital-marketing",
    categoryName: "Digital Marketing",
    location: "Remote",
    type: "Full-Time",
    experience: "3+ Years",
    summary:
      "Drive global organic traffic, performance campaigns, technical SEO, and conversion optimization strategies.",
    responsibilities: [
      "Plan and execute targeted PPC, LinkedIn, and Google Ads growth campaigns.",
      "Optimize technical SEO, page speed performance, and organic conversion funnels.",
      "Analyze GA4 data and heatmaps to iterate on landing page conversion metrics.",
    ],
    requirements: [
      "3+ years managing multi-channel digital marketing campaigns for tech/SaaS brands.",
      "Proven track record boosting organic traffic and customer acquisition metrics.",
      "Mastery of GA4, Google Search Console, Ahrefs, and conversion optimization tools.",
    ],
  },
  {
    id: "technical-product-manager",
    title: "Technical Product Manager",
    categoryId: "product-management",
    categoryName: "Product Management",
    location: "Remote",
    type: "Full-Time",
    experience: "4+ Years",
    summary:
      "Translate complex client requirements into clear technical roadmaps, sprint goals, and high-impact releases.",
    responsibilities: [
      "Define product requirements, user stories, and technical acceptance criteria.",
      "Facilitate sprint planning, daily standups, and roadmap prioritization.",
      "Partner with leadership to align client expectations with engineering capacity.",
    ],
    requirements: [
      "4+ years managing technical software products or engineering initiatives.",
      "Strong technical background with ability to communicate effectively with developers.",
      "Proven track record delivering complex web/SaaS products on schedule.",
    ],
  },
];

interface CareersOpeningsProps {
  initialCategory?: string;
}

export default function CareersOpenings({ initialCategory = "all" }: CareersOpeningsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const [isSubmittingApp, setIsSubmittingApp] = useState(false);
  const [appFullName, setAppFullName] = useState("");
  const [appEmail, setAppEmail] = useState("");
  const [appLinkedin, setAppLinkedin] = useState("");
  const [appExp, setAppExp] = useState("");
  const [appCover, setAppCover] = useState("");

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  // Filtered jobs
  const filteredJobs = SAMPLE_JOB_OPENINGS.filter((job) => {
    const matchesCategory =
      selectedCategory === "all" || job.categoryId === selectedCategory;
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleQuickApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;
    setIsSubmittingApp(true);
    try {
      await saveApplication({
        jobTitle: activeJob.title,
        fullName: appFullName,
        email: appEmail,
        linkedinUrl: appLinkedin,
        experienceYears: appExp,
        coverLetter: appCover,
      });
    } catch (err) {
      console.error("Failed to save application:", err);
    } finally {
      setIsSubmittingApp(false);
      setAppliedSuccess(true);
      setAppFullName("");
      setAppEmail("");
      setAppLinkedin("");
      setAppExp("");
      setAppCover("");
      setTimeout(() => {
        setAppliedSuccess(false);
        setActiveJob(null);
      }, 2500);
    }
  };

  return (
    <section id="openings" className="py-20 lg:py-28 px-4 sm:px-8 lg:px-12 bg-[#0B0E14] text-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-[#C084FC] mb-4">
              <span>CURRENT OPPORTUNITIES</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.18]">
              Open Positions <span className="text-[#C084FC]">At Godigitify™</span>
            </h2>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search roles or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/[0.05] border border-white/15 pl-10 pr-4 py-3 text-sm text-white placeholder-neutral-400 rounded-none focus:outline-none focus:border-[#C084FC] transition-colors"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider rounded-none whitespace-nowrap transition-all ${
              selectedCategory === "all"
                ? "bg-[#5B2D90] text-white shadow-lg"
                : "bg-white/[0.05] text-neutral-300 hover:bg-white/10 hover:text-white border border-white/10"
            }`}
          >
            All Roles ({SAMPLE_JOB_OPENINGS.length})
          </button>
          {CAREER_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider rounded-none whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? "bg-[#5B2D90] text-white shadow-lg"
                  : "bg-white/[0.05] text-neutral-300 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Job Cards List */}
        {filteredJobs.length > 0 ? (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="group bg-white/[0.03] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#C084FC]/50 hover:bg-white/[0.05] transition-all duration-300 relative overflow-hidden"
              >
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono font-semibold px-3 py-1 bg-[#5B2D90]/30 text-purple-300 border border-[#5B2D90]/50 rounded-none">
                      {job.categoryName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-neutral-400">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-neutral-400">
                      <Clock className="w-3.5 h-3.5" />
                      {job.type}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors">
                    {job.title}
                  </h3>

                  <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                    {job.summary}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => setActiveJob(job)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#5B2D90] to-purple-700 hover:from-purple-600 hover:to-[#5B2D90] text-white text-xs font-semibold px-6 py-3.5 rounded-none uppercase tracking-wider transition-all shadow-md group/btn cursor-pointer"
                  >
                    <span>View Role & Apply</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white/[0.02] border border-white/10 p-8">
            <Briefcase className="w-12 h-12 text-neutral-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No matching positions found</h3>
            <p className="text-neutral-400 text-sm mb-6">
              Try adjusting your search terms or filter category.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="text-xs font-semibold text-[#C084FC] hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Application Drawer / Modal */}
      <AnimatePresence>
        {activeJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-[#12151E] border border-white/15 p-6 sm:p-10 overflow-y-auto text-white shadow-2xl rounded-none scrollbar-thin scrollbar-thumb-white/20"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveJob(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {appliedSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                  <h3 className="text-2xl font-bold text-white">Application Received!</h3>
                  <p className="text-neutral-300 text-sm max-w-md mx-auto">
                    Thank you for applying to Godigitify™. Our hiring team will review your application and contact you shortly.
                  </p>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Modal Header */}
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#5B2D90]/40 text-purple-300 text-xs font-mono mb-3">
                      {activeJob.categoryName} • {activeJob.location}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                      {activeJob.title}
                    </h2>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {activeJob.summary}
                    </p>
                  </div>

                  {/* Responsibilities & Requirements */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-3">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-2 text-xs text-neutral-300 list-disc list-inside">
                        {activeJob.responsibilities.map((res, i) => (
                          <li key={i}>{res}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-3">
                        Requirements
                      </h4>
                      <ul className="space-y-2 text-xs text-neutral-300 list-disc list-inside">
                        {activeJob.requirements.map((req, i) => (
                          <li key={i}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Direct Application Form */}
                  <form onSubmit={handleQuickApply} className="pt-6 border-t border-white/10 space-y-4">
                    <h4 className="text-base font-bold text-white">Apply for this role</h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-neutral-300 mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={appFullName}
                          onChange={(e) => setAppFullName(e.target.value)}
                          placeholder="Jane Doe"
                          className="w-full bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C084FC]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-300 mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={appEmail}
                          onChange={(e) => setAppEmail(e.target.value)}
                          placeholder="jane@example.com"
                          className="w-full bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C084FC]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-neutral-300 mb-1">LinkedIn / Portfolio URL</label>
                        <input
                          type="url"
                          required
                          value={appLinkedin}
                          onChange={(e) => setAppLinkedin(e.target.value)}
                          placeholder="https://linkedin.com/in/..."
                          className="w-full bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C084FC]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-300 mb-1">Years of Experience</label>
                        <input
                          type="text"
                          required
                          value={appExp}
                          onChange={(e) => setAppExp(e.target.value)}
                          placeholder="5 Years"
                          className="w-full bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C084FC]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-300 mb-1">Cover Note / Why Godigitify™?</label>
                      <textarea
                        rows={3}
                        required
                        value={appCover}
                        onChange={(e) => setAppCover(e.target.value)}
                        placeholder="Tell us briefly about your background and why you want to build what's next..."
                        className="w-full bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C084FC]"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveJob(null)}
                        className="px-5 py-3 text-xs font-semibold text-neutral-400 hover:text-white"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmittingApp}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-[#5B2D90] to-purple-700 hover:from-purple-600 hover:to-[#5B2D90] disabled:opacity-60 text-white text-xs font-semibold px-6 py-3 uppercase tracking-wider shadow-lg transition-all cursor-pointer"
                      >
                        <span>{isSubmittingApp ? "Submitting..." : "Submit Application"}</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
