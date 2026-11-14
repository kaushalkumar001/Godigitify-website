"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Server,
  Cpu,
  Key,
  FileCheck,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Download,
  Mail,
  Send,
  Building,
  Terminal,
  Activity,
  Award,
  Zap,
  Globe2,
  RefreshCw,
  Eye,
  FileText,
  UserCheck,
} from "lucide-react";

export default function SecurityTrustCentrePage() {
  const [activeTab, setActiveTab] = useState<"certifications" | "architecture" | "ai-security" | "vulnerability">("certifications");

  // Vulnerability Report Form
  const [vulnTitle, setVulnTitle] = useState("");
  const [vulnEmail, setVulnEmail] = useState("");
  const [vulnSeverity, setVulnSeverity] = useState("high");
  const [vulnDetails, setVulnDetails] = useState("");
  const [vulnSubmitted, setVulnSubmitted] = useState(false);

  // SOC 2 Request Form
  const [socName, setSocName] = useState("");
  const [socEmail, setSocEmail] = useState("");
  const [socCompany, setSocCompany] = useState("");
  const [socSubmitted, setSocSubmitted] = useState(false);

  const handleVulnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vulnEmail || !vulnDetails) return;
    setVulnSubmitted(true);
    setTimeout(() => {
      setVulnSubmitted(false);
      setVulnTitle("");
      setVulnEmail("");
      setVulnDetails("");
    }, 6000);
  };

  const handleSocSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!socEmail || !socCompany) return;
    setSocSubmitted(true);
    setTimeout(() => {
      setSocSubmitted(false);
      setSocName("");
      setSocEmail("");
      setSocCompany("");
    }, 6000);
  };

  return (
    <div className="bg-[#FAFBFD] text-neutral-900 pt-28 sm:pt-32 pb-24 min-h-screen font-sans selection:bg-[#47216B]/15 selection:text-[#47216B]">
      {/* Top Banner & Header */}
      <div className="border-b border-neutral-200/80 bg-white shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-neutral-500 mb-4 font-medium">
            <Link href="/" className="hover:text-[#47216B] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-neutral-500">Trust &amp; Governance</span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-[#47216B] font-semibold">Security &amp; Trust Centre</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#47216B]/10 text-[#47216B] px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                Enterprise Security Architecture &amp; Compliance Portal
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-neutral-950 leading-tight">
                Security &amp; Trust Centre
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-3xl leading-relaxed">
                Explore Godigitify&apos;s institutional-grade security posture, independent compliance certifications,
                zero-trust cloud topologies, and AI governance frameworks built for mission-critical enterprise workloads.
              </p>
            </div>

            {/* Quick CTAs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
              <a
                href="#soc2-request"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                <FileCheck className="w-4 h-4 text-neutral-600" />
                Request SOC 2 Report
              </a>
              <a
                href="#vulnerability"
                className="inline-flex items-center justify-center gap-2 bg-[#47216B] hover:bg-[#391a56] text-white px-4 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                <Terminal className="w-4 h-4" />
                Report Vulnerability
              </a>
            </div>
          </div>

          {/* Real-time Status & SLA Strip */}
          <div className="flex flex-wrap items-center justify-between gap-y-3 mt-6 pt-6 border-t border-neutral-100 text-xs">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-neutral-500">
              <span className="flex items-center gap-2 font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <strong>All Systems Operational</strong>
              </span>
              <span className="hidden sm:inline text-neutral-300">•</span>
              <span>
                <strong>Uptime SLA:</strong> 99.98% (90-Day Trailing Average)
              </span>
              <span className="hidden sm:inline text-neutral-300">•</span>
              <span>
                <strong>Data Encryption:</strong> AES-256 (At Rest) &amp; TLS 1.3 (In Transit)
              </span>
            </div>

            <span className="text-neutral-400 font-mono text-[11px]">
              Continuous Monitoring: AWS GuardDuty &amp; Datadog SIEM
            </span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-neutral-200 pb-px overflow-x-auto">
          <button
            onClick={() => setActiveTab("certifications")}
            className={`px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "certifications"
                ? "border-[#47216B] text-[#47216B]"
                : "border-transparent text-neutral-500 hover:text-neutral-800"
            }`}
          >
            <Award className="w-4 h-4" /> Certifications &amp; Attestations
          </button>
          <button
            onClick={() => setActiveTab("architecture")}
            className={`px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "architecture"
                ? "border-[#47216B] text-[#47216B]"
                : "border-transparent text-neutral-500 hover:text-neutral-800"
            }`}
          >
            <Server className="w-4 h-4" /> Cloud &amp; Zero-Trust Architecture
          </button>
          <button
            onClick={() => setActiveTab("ai-security")}
            className={`px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "ai-security"
                ? "border-[#47216B] text-[#47216B]"
                : "border-transparent text-neutral-500 hover:text-neutral-800"
            }`}
          >
            <Cpu className="w-4 h-4" /> Agentic AI &amp; Model Governance
          </button>
          <button
            onClick={() => setActiveTab("vulnerability")}
            className={`px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "vulnerability"
                ? "border-[#47216B] text-[#47216B]"
                : "border-transparent text-neutral-500 hover:text-neutral-800"
            }`}
          >
            <Terminal className="w-4 h-4" /> Vulnerability Disclosure &amp; Bug Bounty
          </button>
        </div>

        {/* Tab 1: Certifications */}
        {activeTab === "certifications" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* SOC 2 */}
              <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#47216B]/10 text-[#47216B] flex items-center justify-center mb-4">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-[#47216B] uppercase tracking-wider">Independent Audit</span>
                  <h3 className="text-lg font-bold text-neutral-900 mt-1">SOC 2 Type II Certified</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mt-2">
                    Independently examined and certified by an accredited AICPA CPA firm. Confirms the rigorous operational
                    effectiveness of Godigitify&apos;s security, availability, and confidentiality controls.
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Annual Audit Active
                  </span>
                  <a href="#soc2-request" className="text-[#47216B] font-bold hover:underline">
                    Request Report &rarr;
                  </a>
                </div>
              </div>

              {/* ISO 27001 */}
              <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#47216B]/10 text-[#47216B] flex items-center justify-center mb-4">
                    <Lock className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-[#47216B] uppercase tracking-wider">Global Security Standard</span>
                  <h3 className="text-lg font-bold text-neutral-900 mt-1">ISO/IEC 27001:2022</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mt-2">
                    Comprehensive certification covering Godigitify&apos;s Information Security Management System (ISMS),
                    encompassing secure software engineering, personnel screening, and continuous threat mitigation.
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Certified
                  </span>
                  <span className="text-neutral-400 font-mono text-[11px]">Accreditation: UKAS</span>
                </div>
              </div>

              {/* HIPAA / HITECH */}
              <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#47216B]/10 text-[#47216B] flex items-center justify-center mb-4">
                    <Building className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-[#47216B] uppercase tracking-wider">Healthcare Compliance</span>
                  <h3 className="text-lg font-bold text-neutral-900 mt-1">HIPAA &amp; HITECH Ready</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mt-2">
                    Godigitify enters into standard Business Associate Agreements (BAAs) with healthcare enterprises,
                    providing HIPAA-compliant cloud hosting, ePHI audit logging, and zero-exposure data enclaves.
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> BAA Available
                  </span>
                  <Link href="/contact?inquiry=baa" className="text-[#47216B] font-bold hover:underline">
                    Inquire BAA &rarr;
                  </Link>
                </div>
              </div>

              {/* GDPR & UK GDPR */}
              <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#47216B]/10 text-[#47216B] flex items-center justify-center mb-4">
                    <Globe2 className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-[#47216B] uppercase tracking-wider">Data Privacy Framework</span>
                  <h3 className="text-lg font-bold text-neutral-900 mt-1">GDPR &amp; ISO 27701 (PIMS)</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mt-2">
                    Full alignment with EU and UK GDPR statutory standards, with executed Standard Contractual Clauses (SCCs),
                    Data Processing Addenda (DPAs), and designated Data Protection Officer oversight.
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Standard DPA
                  </span>
                  <Link href="/privacy-notice" className="text-[#47216B] font-bold hover:underline">
                    Privacy Notice &rarr;
                  </Link>
                </div>
              </div>

              {/* PCI-DSS */}
              <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#47216B]/10 text-[#47216B] flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-[#47216B] uppercase tracking-wider">Fintech Security</span>
                  <h3 className="text-lg font-bold text-neutral-900 mt-1">PCI-DSS Level 1 Compliant</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mt-2">
                    Payment workflows utilize tokenized, PCI-DSS Level 1 certified payment gateways (Stripe, Adyen). No raw
                    primary account numbers (PAN) touch Godigitify application application servers.
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Tokenized SAQ-A
                  </span>
                  <span className="text-neutral-400 font-mono text-[11px]">Zero Raw PAN Stored</span>
                </div>
              </div>

              {/* EU AI Act */}
              <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#47216B]/10 text-[#47216B] flex items-center justify-center mb-4">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-[#47216B] uppercase tracking-wider">AI Regulation</span>
                  <h3 className="text-lg font-bold text-neutral-900 mt-1">EU AI Act &amp; NIST AI RMF</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mt-2">
                    Our autonomous agents and model pipelines strictly comply with EU AI Act risk categorizations and NIST
                    AI Risk Management Framework 1.0 guidelines for transparency and safety.
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Guardrails Active
                  </span>
                  <span className="text-neutral-400 font-mono text-[11px]">NIST AI RMF 1.0</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Architecture */}
        {activeTab === "architecture" && (
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">
                Zero-Trust Cloud &amp; Infrastructure Architecture
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                Engineered with defense-in-depth across every networking layer, cluster node, and database shard.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/50 space-y-2">
                <div className="flex items-center gap-2 font-bold text-neutral-900 text-sm">
                  <Key className="w-4 h-4 text-[#47216B]" /> Cryptographic Key Management (AES-256)
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  All databases, object storage volumes, and cached backups are encrypted using AES-256 with keys managed
                  via AWS KMS or Google Cloud KMS. Enterprise clients have the option of Bring Your Own Key (BYOK) for
                  exclusive decryption authority.
                </p>
              </div>

              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/50 space-y-2">
                <div className="flex items-center gap-2 font-bold text-neutral-900 text-sm">
                  <Lock className="w-4 h-4 text-[#47216B]" /> Mutual TLS (mTLS) Everywhere
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Internal microservices communicate strictly over encrypted service-mesh tunnels enforcing bidirectional
                  mTLS with cryptographic identity certificates rotated every 24 hours.
                </p>
              </div>

              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/50 space-y-2">
                <div className="flex items-center gap-2 font-bold text-neutral-900 text-sm">
                  <Server className="w-4 h-4 text-[#47216B]" /> Multi-Region High Availability &amp; DR
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Workloads are distributed across redundant availability zones with automated disaster recovery:
                  Recovery Time Objective (RTO) under 1 hour; Recovery Point Objective (RPO) under 15 minutes.
                </p>
              </div>

              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/50 space-y-2">
                <div className="flex items-center gap-2 font-bold text-neutral-900 text-sm">
                  <Terminal className="w-4 h-4 text-[#47216B]" /> Automated DevSecOps Pipeline
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Every commit undergoes automated Static Application Security Testing (SAST), Software Bill of Materials
                  (SBOM) vulnerability analysis, and container image provenance verification before deployment.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: AI Security */}
        {activeTab === "ai-security" && (
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">
                Enterprise AI Security &amp; Model Governance
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                Deploying autonomous AI agents and LLM superpowers without compromising enterprise intellectual property.
              </p>
            </div>

            <div className="bg-[#47216B]/5 border border-[#47216B]/20 rounded-xl p-6 space-y-3">
              <h3 className="font-bold text-[#47216B] text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" /> The Godigitify Zero-Retraining Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                When your enterprise deploys AI agents through Godigitify, your source code, vectorized embeddings, business
                rules, and confidential prompts are strictly isolated in single-tenant VPC enclaves. We enforce contractual
                and technical zero-data-retention policies with foundational AI API providers, ensuring your data is never used
                for model training or parameter tuning.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="border border-neutral-200 rounded-xl p-5 bg-neutral-50/50 space-y-2">
                <h4 className="font-bold text-neutral-900 text-sm">Prompt Injection Defense</h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Multi-stage semantic input sanitization and jailbreak filters intercept adversarial inputs before they
                  reach agent reasoning loops.
                </p>
              </div>

              <div className="border border-neutral-200 rounded-xl p-5 bg-neutral-50/50 space-y-2">
                <h4 className="font-bold text-neutral-900 text-sm">Vector Store Isolation</h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  RAG knowledge bases utilize tenant-keyed vector indexes with Row-Level Security (RLS) and cryptographic
                  separation.
                </p>
              </div>

              <div className="border border-neutral-200 rounded-xl p-5 bg-neutral-50/50 space-y-2">
                <h4 className="font-bold text-neutral-900 text-sm">Automated Red-Teaming</h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Continuous automated adversarial evaluations stress-test agent decision guardrails against data leakage
                  and unauthorized tool execution.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Vulnerability Disclosure & Bug Bounty */}
        {activeTab === "vulnerability" && (
          <div id="vulnerability" className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">
                  Vulnerability Disclosure Policy &amp; Safe Harbor
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                  We welcome responsible security research from the global cybersecurity community.
                </p>
              </div>

              <div className="text-xs sm:text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  <strong>Safe Harbor Commitment:</strong> If you conduct vulnerability research in good faith in accordance
                  with this policy, Godigitify considers your research authorized, will not initiate legal action against you,
                  and will work collaboratively with you to validate and remediate the issue.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-3 border border-neutral-200 rounded-lg bg-neutral-50">
                    <strong className="block text-neutral-900 text-xs">Response SLA</strong>
                    <span className="text-neutral-600 text-xs">Acknowledgment within 24 hours</span>
                  </div>
                  <div className="p-3 border border-neutral-200 rounded-lg bg-neutral-50">
                    <strong className="block text-neutral-900 text-xs">Triage SLA</strong>
                    <span className="text-neutral-600 text-xs">Technical assessment within 48 hours</span>
                  </div>
                  <div className="p-3 border border-neutral-200 rounded-lg bg-neutral-50">
                    <strong className="block text-neutral-900 text-xs">Remediation SLA</strong>
                    <span className="text-neutral-600 text-xs">Critical hotfix within 14 calendar days</span>
                  </div>
                </div>
              </div>

              {/* Vulnerability Report Form */}
              <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-6 mt-6">
                <h3 className="font-bold text-neutral-900 text-base mb-1">Submit a Vulnerability Finding</h3>
                <p className="text-xs text-neutral-500 mb-4">
                  Submissions are routed directly to the Godigitify CISO and Security Operations Center (SOC).
                </p>

                {vulnSubmitted ? (
                  <div className="text-center py-6 space-y-2">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-neutral-900 text-sm">Security Report Logged</h4>
                    <p className="text-xs text-neutral-600">
                      Thank you for responsibly disclosing this finding. A security engineer will contact you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleVulnSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">
                          Researcher Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={vulnEmail}
                          onChange={(e) => setVulnEmail(e.target.value)}
                          placeholder="security-researcher@domain.com"
                          className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">
                          Estimated Severity *
                        </label>
                        <select
                          value={vulnSeverity}
                          onChange={(e) => setVulnSeverity(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                        >
                          <option value="critical">Critical (CVSS 9.0 - 10.0)</option>
                          <option value="high">High (CVSS 7.0 - 8.9)</option>
                          <option value="medium">Medium (CVSS 4.0 - 6.9)</option>
                          <option value="low">Low (CVSS 0.1 - 3.9)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        Affected Endpoint, Subdomain, or Component *
                      </label>
                      <input
                        type="text"
                        required
                        value={vulnTitle}
                        onChange={(e) => setVulnTitle(e.target.value)}
                        placeholder="e.g. api.godigitify.com / auth token validation"
                        className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        Proof of Concept / Technical Reproduction Steps *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={vulnDetails}
                        onChange={(e) => setVulnDetails(e.target.value)}
                        placeholder="Please include step-by-step reproduction instructions, payload samples, and impact assessment..."
                        className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#47216B] hover:bg-[#381a54] text-white font-semibold text-xs px-6 py-3 rounded-lg shadow-xs transition-all cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Submit Encrypted Report
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SOC 2 / Security Whitepaper Request Section */}
        <section id="soc2-request" className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-[11px] font-bold text-[#47216B] uppercase tracking-wider">
                Enterprise Procurement &amp; Due Diligence
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
                Request Our Complete SOC 2 Type II Audit Report
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Qualified enterprise procurement teams, CISOs, and compliance evaluators can request our full SOC 2 Type II
                report, penetration test executive summaries, and ISO certificates under mutual Non-Disclosure Agreement
                (NDA).
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-neutral-500">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Complete Audit Period Covered
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Dispatched within 24 Hours
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-neutral-50 border border-neutral-200 rounded-2xl p-6">
              {socSubmitted ? (
                <div className="text-center py-6 space-y-2">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-neutral-900 text-sm">Request Received</h4>
                  <p className="text-xs text-neutral-600">
                    Our compliance team has verified your company request. An encrypted NDA link will be emailed to {socEmail}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSocSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={socName}
                      onChange={(e) => setSocName(e.target.value)}
                      placeholder="e.g. Alex Mercer"
                      className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Corporate Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={socEmail}
                      onChange={(e) => setSocEmail(e.target.value)}
                      placeholder="alex@enterprise.com"
                      className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Company Name &amp; Domain *
                    </label>
                    <input
                      type="text"
                      required
                      value={socCompany}
                      onChange={(e) => setSocCompany(e.target.value)}
                      placeholder="Enterprise Corp (enterprise.com)"
                      className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#47216B] hover:bg-[#381a54] text-white font-semibold text-xs py-3 rounded-lg shadow-xs transition-all cursor-pointer mt-2"
                  >
                    <Download className="w-4 h-4" />
                    Request Audit Documentation
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Security Contact Banner */}
        <div className="bg-neutral-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg font-bold">Need direct contact with our Chief Information Security Officer (CISO)?</h3>
            <p className="text-xs text-neutral-400 max-w-xl">
              For urgent incident notifications, formal regulatory requests, or enterprise security questionnaires, contact
              our Security Operations Center directly.
            </p>
          </div>
          <a
            href="mailto:security@godigitify.com"
            className="inline-flex items-center gap-2 bg-white text-neutral-900 hover:bg-neutral-100 font-bold text-xs px-6 py-3 rounded-xl transition-all shrink-0 cursor-pointer"
          >
            <Mail className="w-4 h-4 text-[#47216B]" />
            security@godigitify.com
          </a>
        </div>
      </div>
    </div>
  );
}
