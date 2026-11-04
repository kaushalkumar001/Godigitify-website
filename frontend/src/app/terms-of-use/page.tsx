"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Scale,
  Clock,
  Printer,
  Mail,
  ChevronRight,
  Search,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

export default function TermsOfUsePage() {
  const [activeSection, setActiveSection] = useState("acceptance");
  const [searchQuery, setSearchQuery] = useState("");

  const sections = [
    { id: "acceptance", title: "1. Acceptance of Terms & Corporate Capacity" },
    { id: "services", title: "2. Description of Godigitify Engineering Services" },
    { id: "sla", title: "3. Enterprise Service Level Agreement (SLA) & Uptime" },
    { id: "ip", title: "4. Intellectual Property, Deliverables & Work Product" },
    { id: "aup", title: "5. Client Responsibilities & Acceptable Use Policy" },
    { id: "ai-governance", title: "6. Agentic AI, Foundation Models & Data Confidentiality" },
    { id: "fees", title: "7. Commercial Terms, Invoicing & Payment Schedules" },
    { id: "liability", title: "8. Warranties, Disclaimers & Limitation of Liability" },
    { id: "indemnity", title: "9. Mutual Indemnification & Infringement Defense" },
    { id: "termination", title: "10. Term, Suspension & Orderly Transition" },
    { id: "arbitration", title: "11. Governing Law, Jurisdiction & Dispute Resolution" },
    { id: "contact", title: "12. Regulatory Notices & Legal Contact Information" },
  ];

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const filteredSections = sections.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#FAFBFD] text-neutral-900 pt-28 sm:pt-32 pb-24 min-h-screen font-sans selection:bg-[#47216B]/15 selection:text-[#47216B]">
      {/* Top Banner / Breadcrumb & Metadata Header */}
      <div className="border-b border-neutral-200/80 bg-white shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-neutral-500 mb-4 font-medium">
            <Link href="/" className="hover:text-[#47216B] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-neutral-500">Legal &amp; Compliance</span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-[#47216B] font-semibold">Terms of Use</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#47216B]/10 text-[#47216B] px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
                <Scale className="w-3.5 h-3.5" />
                Enterprise Master Services Agreement
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-neutral-950 leading-tight">
                Terms of Use &amp; Service Agreement
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-3xl leading-relaxed">
                Governing your access to Godigitify&apos;s digital engineering platform, bespoke enterprise software
                deliverables, cloud orchestration frameworks, and autonomous AI systems.
              </p>
            </div>

            {/* Quick Actions & Revision Metadata */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
              <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                <Printer className="w-4 h-4 text-neutral-600" />
                Print / Save PDF
              </button>
              <a
                href="mailto:legal@godigitify.com?subject=Enterprise%20Terms%20Inquiry"
                className="inline-flex items-center justify-center gap-2 bg-[#47216B] hover:bg-[#391a56] text-white px-4 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Contact Legal Counsel
              </a>
            </div>
          </div>

          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 pt-6 border-t border-neutral-100 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5 font-medium text-neutral-700">
              <Clock className="w-3.5 h-3.5 text-[#47216B]" />
              <strong>Version:</strong> 4.2 (Enterprise Edition)
            </span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <span>
              <strong>Effective Date:</strong> January 1, 2026
            </span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <span>
              <strong>Last Material Revision:</strong> October 2026
            </span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <span>
              <strong>Applicable Entities:</strong> Godigitify LLP &amp; Global Enterprise Affiliates
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Area with 2-Column Sidebar Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Sticky Navigation & Quick Search */}
          <aside className="lg:col-span-4 xl:col-span-4 sticky top-28 space-y-6">
            <div className="bg-white border border-neutral-200/90 rounded-2xl p-5 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                Contents Navigation
              </h3>

              {/* Search Bar */}
              <div className="relative mb-4">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Filter sections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-neutral-200 rounded-lg focus:outline-hidden focus:border-[#47216B] bg-neutral-50/60"
                />
              </div>

              {/* Section Links */}
              <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
                {filteredSections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setActiveSection(sec.id)}
                    className={`block px-3 py-2 text-xs font-medium rounded-lg transition-colors leading-snug ${
                      activeSection === sec.id
                        ? "bg-[#47216B] text-white"
                        : "text-neutral-700 hover:bg-neutral-100/80 hover:text-neutral-900"
                    }`}
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            </div>

            {/* Compliance Quick Box */}
            <div className="bg-gradient-to-br from-[#F8F5FC] to-[#EFE9F7] border border-[#D9C8ED] rounded-2xl p-5">
              <div className="flex items-center gap-2 text-[#47216B] font-bold text-xs uppercase tracking-wider mb-2">
                <ShieldCheck className="w-4 h-4" />
                Enterprise Compliance
              </div>
              <p className="text-xs text-neutral-700 leading-relaxed">
                Godigitify contracts are fully compatible with SOC 2 Type II, ISO 27001, GDPR, and standard enterprise
                vendor onboarding requirements. Need a customized Master Services Agreement (MSA) or Business Associate
                Agreement (BAA)?
              </p>
              <Link
                href="/contact?inquiry=msa"
                className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#47216B] hover:underline"
              >
                Request Custom Enterprise MSA <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>

          {/* Right Column: In-depth Legal Provisions */}
          <main className="lg:col-span-8 xl:col-span-8 bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-12">
            {/* Introductory Preamble */}
            <div className="prose prose-neutral max-w-none text-sm text-neutral-700 leading-relaxed border-b border-neutral-200/80 pb-8">
              <p className="font-semibold text-neutral-900 text-base">
                IMPORTANT LEGAL NOTICE TO ALL ENTERPRISE CLIENTS, USERS, AND SUBSCRIBERS:
              </p>
              <p>
                These Terms of Use (&quot;Terms&quot;, &quot;Agreement&quot;) constitute a legally binding contractual agreement
                between <strong>Godigitify LLP</strong>, a premier enterprise digital engineering, cloud architecture, and
                artificial intelligence agency (&quot;Godigitify&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), and the corporate entity,
                governmental agency, commercial enterprise, or individual (&quot;Client&quot;, &quot;you&quot;, or &quot;your&quot;) accessing or
                utilizing Godigitify&apos;s web applications, platforms, application programming interfaces (&quot;APIs&quot;),
                technical consulting, agentic AI frameworks, and software development services.
              </p>
            </div>

            {/* Section 1 */}
            <section id="acceptance" className="scroll-mt-32 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Scale className="w-4 h-4" /> Section 1
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                1. Acceptance of Terms &amp; Corporate Capacity
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  <strong>1.1 Corporate Authority:</strong> By registering an enterprise account, executing a Statement of
                  Work (&quot;SOW&quot;), or otherwise accessing Godigitify platforms, you represent and warrant that you are of legal
                  age and possess the requisite corporate authority, power, and legal capacity to bind your organization to
                  these Terms.
                </p>
                <p>
                  <strong>1.2 Electronic Assent:</strong> You acknowledge that your electronic signature, digital execution of
                  an order form, or continued navigation through Godigitify digital properties constitutes full, unequivocal
                  acceptance of this Agreement, superseding all prior oral or written negotiations.
                </p>
                <p>
                  <strong>1.3 Hierarchy of Documents:</strong> In the event of an express conflict between these Terms and a
                  mutually executed written Statement of Work or Enterprise Master Services Agreement, the terms of the SOW
                  or MSA shall govern solely with respect to the specific engagement.
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section id="services" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <FileText className="w-4 h-4" /> Section 2
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                2. Description of Godigitify Engineering Services
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  Godigitify provides end-to-end digital engineering and AI superpower infrastructure, including but not
                  limited to:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-neutral-600">
                  <li>
                    <strong>Custom Software Engineering:</strong> High-performance distributed web applications, enterprise
                    backends, and microservices architectures built on modern stacks.
                  </li>
                  <li>
                    <strong>Agentic AI &amp; LLM Systems:</strong> Multi-agent autonomous workflow automation, Retrieval-Augmented
                    Generation (&quot;RAG&quot;) knowledge engines, semantic search, and fine-tuned domain intelligence.
                  </li>
                  <li>
                    <strong>Cloud Native &amp; DevOps Orchestration:</strong> Zero-downtime Kubernetes deployments, multi-region
                    cloud architectures (AWS, Google Cloud, Microsoft Azure), CI/CD pipelines, and infrastructure-as-code (IaC).
                  </li>
                  <li>
                    <strong>Digital Brand Engineering™:</strong> Cohesive design systems, UI/UX architecture, enterprise design
                    tokenization, and brand digital transformation.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section id="sla" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Clock className="w-4 h-4" /> Section 3
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                3. Enterprise Service Level Agreement (SLA) &amp; Availability
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  <strong>3.1 Availability Standard:</strong> Godigitify targets an annual cloud infrastructure uptime of
                  <strong> 99.95%</strong> (&quot;Target Availability&quot;), excluding scheduled maintenance windows notified at least
                  72 hours in advance.
                </p>
                <div className="overflow-x-auto my-4 border border-neutral-200 rounded-xl">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-neutral-50 text-neutral-900 border-b border-neutral-200 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="p-3">Severity Level</th>
                        <th className="p-3">Impact Definition</th>
                        <th className="p-3">Initial Response SLA</th>
                        <th className="p-3">Resolution Target</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 text-neutral-600">
                      <tr>
                        <td className="p-3 font-semibold text-red-600">Severity 1 (Critical)</td>
                        <td className="p-3">Core production outage; critical data loss or total system halt.</td>
                        <td className="p-3 font-semibold">Under 15 minutes</td>
                        <td className="p-3">Continuous 24/7 until hotfix</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-amber-600">Severity 2 (High)</td>
                        <td className="p-3">Major feature degraded; production functions with workaround.</td>
                        <td className="p-3 font-semibold">Under 1 hour</td>
                        <td className="p-3">Under 8 hours</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-blue-600">Severity 3 (Moderate)</td>
                        <td className="p-3">Non-critical bug, administrative feature impacted.</td>
                        <td className="p-3 font-semibold">Under 4 hours</td>
                        <td className="p-3">Under 2 business days</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-neutral-600">Severity 4 (Low)</td>
                        <td className="p-3">Cosmetic issues, technical questions, documentation queries.</td>
                        <td className="p-3 font-semibold">Under 1 business day</td>
                        <td className="p-3">Next release cycle</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="ip" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <ShieldCheck className="w-4 h-4" /> Section 4
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                4. Intellectual Property, Deliverables &amp; Work Product
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  <strong>4.1 Client Deliverables Assignment:</strong> Upon full and final settlement of all applicable fees
                  specified in the pertinent Statement of Work, Godigitify irrevocably assigns to Client all right, title, and
                  interest in bespoke software deliverables, source code repositories, and custom brand assets created
                  specifically for Client.
                </p>
                <p>
                  <strong>4.2 Godigitify Pre-Existing IP:</strong> Notwithstanding Section 4.1, Godigitify retains sole
                  ownership of all pre-existing software, architectural boilerplates, algorithm libraries, proprietary
                  deployment tools, and foundational SDKs (&quot;Background Technology&quot;). To the extent Background Technology is
                  embedded in Client Deliverables, Godigitify grants Client a perpetual, worldwide, non-exclusive,
                  royalty-free license to use and execute such technology solely in connection with the deliverable.
                </p>
                <p>
                  <strong>4.3 Open Source Components:</strong> Deliverables may integrate third-party open-source software
                  governed by permissive licenses (e.g., MIT, Apache 2.0). Godigitify guarantees that no copyleft licenses
                  (e.g., GPL v3) shall be injected into Client proprietary codebase without explicit prior consent.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section id="aup" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <AlertCircle className="w-4 h-4 text-amber-600" /> Section 5
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                5. Client Responsibilities &amp; Acceptable Use Policy (AUP)
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>Client agrees that it shall not, directly or indirectly:</p>
                <ul className="list-disc pl-5 space-y-2 text-neutral-600">
                  <li>Decompile, disassemble, or reverse-engineer Godigitify core platform engines or APIs.</li>
                  <li>
                    Conduct non-consensual security vulnerability scanning, stress-testing, or denial-of-service simulations
                    against Godigitify infrastructure without explicit written penetration testing agreement.
                  </li>
                  <li>
                    Transmit malware, ransomware, weaponized payloads, or malicious scripts across Godigitify data pipes.
                  </li>
                  <li>
                    Utilize Godigitify AI services to generate deceptive, defamatory, bio-hazardous, illicit, or harmful content
                    in violation of global ethical standards.
                  </li>
                  <li>
                    Violate applicable United States, European Union, United Kingdom, or Indian export control and trade sanctions
                    laws.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 6 */}
            <section id="ai-governance" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Scale className="w-4 h-4" /> Section 6
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                6. Agentic AI, Foundation Models &amp; Data Confidentiality
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <div className="bg-[#47216B]/5 border border-[#47216B]/20 rounded-xl p-4 my-2">
                  <h4 className="font-bold text-[#47216B] text-xs uppercase tracking-wider mb-1">
                    Enterprise Zero-Retraining Guarantee
                  </h4>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    Godigitify expressly warrants that Client proprietary code, business logic, training vectors, and
                    confidential operational data are never utilized to train, retrain, or improve generalized public artificial
                    intelligence models. Client retains strict multi-tenant or single-tenant data isolation at all times.
                  </p>
                </div>
                <p>
                  <strong>6.1 AI Model Validation:</strong> While Godigitify implements enterprise-grade guardrails,
                  syntactic checks, and safety filtering, Client acknowledges that autonomous AI agents and large language
                  models generate probabilistic outputs. Client maintains final verification responsibility for production
                  business decisions made using AI-assisted analysis.
                </p>
              </div>
            </section>

            {/* Section 7 */}
            <section id="fees" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <FileText className="w-4 h-4" /> Section 7
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                7. Commercial Terms, Invoicing &amp; Payment Schedules
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  <strong>7.1 Payment Terms:</strong> Invoices are rendered pursuant to the milestone schedule or recurring
                  retainer specified in the relevant SOW and are payable within thirty (30) calendar days from receipt (Net 30),
                  unless explicitly agreed otherwise in writing.
                </p>
                <p>
                  <strong>7.2 Taxes &amp; Duties:</strong> All stated fees are exclusive of applicable value-added tax (VAT),
                  goods and services tax (GST), sales tax, or international withholding levies, which shall be remitted by
                  Client in accordance with statutory requirements.
                </p>
                <p>
                  <strong>7.3 Delinquency:</strong> Uncontested overdue balances accrue interest at the statutory rate of 1.5%
                  per month or the maximum rate permissible by law, whichever is lower.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section id="liability" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Scale className="w-4 h-4" /> Section 8
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                8. Warranties, Disclaimers &amp; Limitation of Liability
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  <strong>8.1 Professional Warranty:</strong> Godigitify warrants that all engineering services shall be
                  rendered in a professional, workmanlike manner conforming to prevailing industry standards and the technical
                  specifications set forth in the pertinent Statement of Work.
                </p>
                <p>
                  <strong>8.2 Liability Cap:</strong> TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE JURISDICTION, NEITHER PARTY
                  SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, PUNITIVE, OR EXEMPLARY DAMAGES
                  (INCLUDING LOSS OF PROFITS, DATA, BUSINESS INTERRUPTION, OR GOODWILL). EACH PARTY&apos;S AGGREGATE LIABILITY ARISING
                  OUT OF OR RELATING TO THIS AGREEMENT SHALL BE STRICTLY LIMITED TO THE TOTAL SUMS ACTUALLY PAID BY CLIENT TO
                  GODIGITIFY UNDER THE SPECIFIC APPLICABLE ORDER IN THE TWELVE (12) MONTHS PRECEDING THE OCCURRENCE.
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section id="indemnity" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <ShieldCheck className="w-4 h-4" /> Section 9
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                9. Mutual Indemnification &amp; Infringement Defense
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  <strong>9.1 Godigitify Indemnity:</strong> Godigitify shall defend, indemnify, and hold harmless Client
                  against third-party claims alleging that bespoke software deliverables infringe a valid patent, copyright,
                  or trademark, subject to prompt notification and sole control of defense.
                </p>
                <p>
                  <strong>9.2 Client Indemnity:</strong> Client shall defend and indemnify Godigitify against claims arising
                  from Client-provided datasets, unauthorized modifications to deliverables, or breaches of Section 5
                  (Acceptable Use Policy).
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section id="termination" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Clock className="w-4 h-4" /> Section 10
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                10. Term, Suspension &amp; Orderly Transition
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  <strong>10.1 Termination for Cause:</strong> Either party may terminate an engagement immediately upon written
                  notice if the other party commits a material breach and fails to cure such breach within thirty (30) days of
                  receiving written notification.
                </p>
                <p>
                  <strong>10.2 Transition Assistance:</strong> Upon expiration or termination, Godigitify provides up to sixty
                  (60) days of reasonable technical handover and data export assistance to facilitate seamless migration to
                  Client internal teams or successor providers.
                </p>
              </div>
            </section>

            {/* Section 11 */}
            <section id="arbitration" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Scale className="w-4 h-4" /> Section 11
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                11. Governing Law, Jurisdiction &amp; Dispute Resolution
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  <strong>11.1 Governing Law:</strong> These Terms shall be construed, interpreted, and governed in accordance
                  with the substantive laws of England and Wales / international commercial standards, without regard to
                  principles of conflict of laws.
                </p>
                <p>
                  <strong>11.2 Arbitration:</strong> Any dispute, controversy, or claim arising under this Agreement that cannot
                  be amicably resolved through good-faith executive escalation within thirty (30) days shall be settled
                  conclusively under the Rules of the London Court of International Arbitration (LCIA) or Singapore
                  International Arbitration Centre (SIAC) by a single arbitrator appointed pursuant to said rules.
                </p>
              </div>
            </section>

            {/* Section 12 */}
            <section id="contact" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Mail className="w-4 h-4" /> Section 12
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                12. Regulatory Notices &amp; Legal Contact Information
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  Official legal notices, regulatory inquiries, subpoena requests, and contractual notices should be directed
                  to:
                </p>
                <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5 space-y-2 text-xs text-neutral-700 font-mono">
                  <p className="font-bold text-neutral-900 font-sans text-sm">Godigitify LLP — Legal &amp; Compliance Office</p>
                  <p>Attn: Office of General Counsel &amp; Corporate Secretary</p>
                  <p>Email: legal@godigitify.com</p>
                  <p>Compliance Inquiries: compliance@godigitify.com</p>
                  <p>Security Response: security@godigitify.com</p>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
