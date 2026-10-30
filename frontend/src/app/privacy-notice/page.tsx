"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Shield,
  Lock,
  Globe,
  Database,
  Eye,
  CheckCircle2,
  ChevronRight,
  Search,
  Printer,
  Mail,
  Send,
  UserCheck,
  FileText,
  AlertTriangle,
} from "lucide-react";

export default function PrivacyNoticePage() {
  const [activeSection, setActiveSection] = useState("scope");
  const [searchQuery, setSearchQuery] = useState("");

  // Interactive DSAR (Data Subject Access Request) Form State
  const [dsarType, setDsarType] = useState("access");
  const [dsarName, setDsarName] = useState("");
  const [dsarEmail, setDsarEmail] = useState("");
  const [dsarDetails, setDsarDetails] = useState("");
  const [dsarSubmitted, setDsarSubmitted] = useState(false);

  const sections = [
    { id: "scope", title: "1. Scope & Controller vs. Processor Status" },
    { id: "data-collected", title: "2. Categories of Personal Data We Collect" },
    { id: "lawful-bases", title: "3. Lawful Bases for Processing (GDPR Art. 6)" },
    { id: "ai-privacy", title: "4. Strict Enterprise AI & Code Privacy Guarantee" },
    { id: "subprocessors", title: "5. Approved Sub-Processors & Infrastructure" },
    { id: "cross-border", title: "6. International Cross-Border Data Transfers" },
    { id: "retention", title: "7. Data Retention & Cryptographic Deletion" },
    { id: "rights", title: "8. Your Global Privacy Rights (GDPR, CCPA, DPDP)" },
    { id: "dsar-portal", title: "9. Interactive Privacy Rights (DSAR) Portal" },
    { id: "security-measures", title: "10. Technical & Organizational Security (TOMs)" },
    { id: "dpo-contact", title: "11. Data Protection Officer (DPO) & Supervisory Contact" },
  ];

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleDsarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dsarEmail || !dsarName) return;
    setDsarSubmitted(true);
    setTimeout(() => {
      setDsarSubmitted(false);
      setDsarName("");
      setDsarEmail("");
      setDsarDetails("");
    }, 6000);
  };

  const filteredSections = sections.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            <span className="text-neutral-500">Legal &amp; Compliance</span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-[#47216B] font-semibold">Global Privacy Notice</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#47216B]/10 text-[#47216B] px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
                <Shield className="w-3.5 h-3.5" />
                Global Regulatory Data Protection Framework
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-neutral-950 leading-tight">
                Global Privacy Notice &amp; Data Policy
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-3xl leading-relaxed">
                Detailing how Godigitify LLP processes, safeguards, and isolates enterprise data across custom software
                deployments, cloud workloads, and AI systems in compliance with EU GDPR, UK GDPR, CCPA/CPRA, and India DPDP
                Act 2023.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
              <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                <Printer className="w-4 h-4 text-neutral-600" />
                Print / Save PDF
              </button>
              <a
                href="#dsar-portal"
                className="inline-flex items-center justify-center gap-2 bg-[#47216B] hover:bg-[#391a56] text-white px-4 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                Submit Privacy Request (DSAR)
              </a>
            </div>
          </div>

          {/* Compliance Badges */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 pt-6 border-t border-neutral-100 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5 font-medium text-neutral-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <strong>EU GDPR &amp; UK GDPR:</strong> Compliant (Art. 13 &amp; 14)
            </span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <span className="flex items-center gap-1.5 font-medium text-neutral-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <strong>CCPA/CPRA:</strong> Non-Sale Warranty
            </span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <span className="flex items-center gap-1.5 font-medium text-neutral-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <strong>DPDP Act 2023:</strong> Aligned
            </span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <span>
              <strong>DPO Contact:</strong> dpo@godigitify.com
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Navigation Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-4 sticky top-28 space-y-6">
            <div className="bg-white border border-neutral-200/90 rounded-2xl p-5 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                Notice Sections
              </h3>

              {/* Search */}
              <div className="relative mb-4">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Filter privacy terms..."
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

            {/* DPO Direct Contact Box */}
            <div className="bg-neutral-900 text-white rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300 mb-2">
                <Lock className="w-4 h-4" />
                Data Protection Officer
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Godigitify has designated a dedicated corporate Data Protection Officer reachable for privacy inquiries,
                statutory audits, and regulatory communications.
              </p>
              <div className="mt-4 pt-4 border-t border-neutral-800 text-xs space-y-1.5 font-mono text-neutral-300">
                <p>Email: dpo@godigitify.com</p>
                <p>PGP Fingerprint available upon request</p>
              </div>
            </div>
          </aside>

          {/* Right Column: In-Depth Privacy Provisions */}
          <main className="lg:col-span-8 xl:col-span-8 bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-12">
            {/* Preamble */}
            <div className="prose prose-neutral max-w-none text-sm text-neutral-700 leading-relaxed border-b border-neutral-200/80 pb-8">
              <p className="font-semibold text-neutral-900 text-base">
                COMMITMENT TO ENTERPRISE PRIVACY &amp; DATA CONFIDENTIALITY:
              </p>
              <p>
                Godigitify LLP (&quot;Godigitify&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) understands that trust is the cornerstone of
                enterprise digital transformation. When corporate leaders, CTOs, and global institutions partner with us
                to engineer mission-critical systems and deploy autonomous AI models, they entrust us with valuable
                business intelligence. This Notice sets forth our comprehensive standards regarding personal data
                processing, data residency, sub-processor vetting, and individual data subject rights.
              </p>
            </div>

            {/* Section 1 */}
            <section id="scope" className="scroll-mt-32 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Globe className="w-4 h-4" /> Section 1
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                1. Scope &amp; Controller vs. Processor Status
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  Under European Union and United Kingdom data protection legislation (GDPR / UK GDPR), Godigitify operates
                  in two distinct capacities:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-neutral-600">
                  <li>
                    <strong>As a Data Controller:</strong> With respect to business contact details, consultation inquiries,
                    website visitor analytics, and vendor relationships collected directly via Godigitify.com.
                  </li>
                  <li>
                    <strong>As a Data Processor / Service Provider:</strong> With respect to end-user personal data,
                    proprietary databases, and customer records processed on behalf of our enterprise clients pursuant to a
                    bilateral Data Processing Addendum (DPA). In such circumstances, our client remains the Data Controller,
                    and we process data strictly in accordance with their documented instructions.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 2 */}
            <section id="data-collected" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Database className="w-4 h-4" /> Section 2
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                2. Categories of Personal Data We Collect
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>We restrict data collection to strictly necessary categories:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                  <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/70">
                    <h4 className="font-bold text-neutral-900 text-xs uppercase tracking-wider mb-1.5">
                      Directly Provided Data
                    </h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      Corporate name, professional email address, telephone number, job title, company name, billing
                      information, and consultation project specifications.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/70">
                    <h4 className="font-bold text-neutral-900 text-xs uppercase tracking-wider mb-1.5">
                      Automated &amp; Telemetry Data
                    </h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      Masked IP address, browser type, operating system, session referrer, performance metrics, and latency
                      telemetry collected to maintain platform security.
                    </p>
                  </div>
                </div>
                <p>
                  <strong>No Sensitive Personal Data:</strong> Godigitify does not knowingly collect or solicit sensitive
                  personal data (e.g., genetic data, biometric identification, racial/ethnic origin, political affiliations)
                  via marketing properties.
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section id="lawful-bases" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <CheckCircle2 className="w-4 h-4" /> Section 3
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                3. Lawful Bases for Processing (GDPR Article 6)
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>We process personal data solely where a recognized legal basis exists under Article 6 of the GDPR:</p>
                <ul className="list-disc pl-5 space-y-2 text-neutral-600">
                  <li>
                    <strong>Performance of a Contract (Art. 6(1)(b)):</strong> Executing statements of work, provisioning cloud
                    environments, and delivering contracted software engineering services.
                  </li>
                  <li>
                    <strong>Legitimate Interests (Art. 6(1)(f)):</strong> Safeguarding our digital networks against cyber
                    threats, preventing fraud, optimizing infrastructure latency, and communicating with corporate peers.
                  </li>
                  <li>
                    <strong>Legal Obligation (Art. 6(1)(c)):</strong> Fulfilling tax reporting, corporate accounting, export
                    control compliance, and statutory retention mandates.
                  </li>
                  <li>
                    <strong>Explicit Consent (Art. 6(1)(a)):</strong> Delivering technical research papers, newsletters, or
                    optional analytics cookies where consent has been actively granted.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section id="ai-privacy" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Lock className="w-4 h-4" /> Section 4
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                4. Strict Enterprise AI &amp; Code Privacy Guarantee
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <div className="bg-[#47216B]/5 border border-[#47216B]/20 rounded-xl p-5">
                  <h4 className="font-bold text-[#47216B] text-sm mb-1.5 flex items-center gap-2">
                    <Shield className="w-4 h-4" /> Zero Public Training &amp; Model Isolation
                  </h4>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    Under no circumstance does Godigitify input client confidential source code, proprietary algorithms,
                    internal enterprise datasets, or prompt interactions into publicly shared foundational models. All AI
                    inference, Retrieval-Augmented Generation (RAG), and agentic workflows operate via zero-data-retention
                    enterprise API endpoints or private single-tenant virtual private cloud (VPC) deployments.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section id="subprocessors" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Database className="w-4 h-4" /> Section 5
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                5. Approved Sub-Processors &amp; Infrastructure
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  Godigitify engages certified, enterprise-grade cloud sub-processors bound by stringent Data Processing
                  Agreements:
                </p>
                <div className="overflow-x-auto my-3 border border-neutral-200 rounded-xl">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-neutral-50 text-neutral-900 border-b border-neutral-200 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="p-3">Sub-Processor</th>
                        <th className="p-3">Processing Activity</th>
                        <th className="p-3">Data Residency Options</th>
                        <th className="p-3">Certifications</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 text-neutral-600">
                      <tr>
                        <td className="p-3 font-semibold text-neutral-900">Amazon Web Services (AWS)</td>
                        <td className="p-3">Primary cloud compute, VPCs, encrypted S3 buckets</td>
                        <td className="p-3">EU (Frankfurt, Ireland), US (Virginia, Oregon)</td>
                        <td className="p-3 font-mono">SOC 2, ISO 27001</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-neutral-900">Google Cloud Platform (GCP)</td>
                        <td className="p-3">AI inference pipelines, Kubernetes (GKE)</td>
                        <td className="p-3">EU (Belgium, Netherlands), US (Iowa)</td>
                        <td className="p-3 font-mono">SOC 2, ISO 27018</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-neutral-900">Cloudflare, Inc.</td>
                        <td className="p-3">Edge caching, WAF, DDoS mitigation, DNS</td>
                        <td className="p-3">Global Edge Network</td>
                        <td className="p-3 font-mono">PCI-DSS, ISO 27001</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section id="cross-border" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Globe className="w-4 h-4" /> Section 6
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                6. International Cross-Border Data Transfers
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  Where personal data originating in the European Economic Area (EEA), United Kingdom, or Switzerland is
                  transferred internationally, Godigitify ensures adequate safeguards are instituted pursuant to Chapter V of
                  the GDPR:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-neutral-600">
                  <li>
                    Execution of European Commission Standard Contractual Clauses (SCCs) Commission Implementing Decision
                    (EU) 2021/914.
                  </li>
                  <li>Execution of the UK International Data Transfer Addendum (IDTA) to the EU SCCs.</li>
                  <li>
                    Implementation of supplementary Transfer Impact Assessments (TIAs) confirming local surveillance laws do
                    not impair contractual protections.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 7 */}
            <section id="retention" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Database className="w-4 h-4" /> Section 7
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                7. Data Retention &amp; Cryptographic Deletion
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  We retain personal data only for as long as strictly necessary to fulfill the purposes for which it was
                  gathered. Client development artifacts and testing databases are subjected to automated cryptographic
                  deletion ninety (90) days following contract closure, unless statutory tax retention mandates require
                  prolonged archiving.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section id="rights" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <UserCheck className="w-4 h-4" /> Section 8
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                8. Your Global Privacy Rights (GDPR, CCPA, DPDP)
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>Depending on your jurisdiction, you possess the following enforceable statutory rights:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-700 my-3">
                  <div className="p-3 border border-neutral-200 rounded-lg bg-neutral-50/50">
                    <strong>Right of Access &amp; Portability:</strong> Obtain confirmation and an exportable JSON/CSV copy
                    of your processed records.
                  </div>
                  <div className="p-3 border border-neutral-200 rounded-lg bg-neutral-50/50">
                    <strong>Right to Erasure (&quot;Right to be Forgotten&quot;):</strong> Request immediate permanent deletion where
                    no prevailing statutory basis exists.
                  </div>
                  <div className="p-3 border border-neutral-200 rounded-lg bg-neutral-50/50">
                    <strong>Right to Rectification:</strong> Promptly correct inaccurate or incomplete corporate records.
                  </div>
                  <div className="p-3 border border-neutral-200 rounded-lg bg-neutral-50/50">
                    <strong>California Do Not Sell / Share:</strong> Godigitify does not sell personal data or share data for
                    cross-context behavioral advertising.
                  </div>
                </div>
              </div>
            </section>

            {/* Section 9: Interactive DSAR Portal */}
            <section id="dsar-portal" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Mail className="w-4 h-4" /> Section 9
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                9. Interactive Privacy Rights (DSAR) Portal
              </h2>
              <p className="text-sm text-neutral-600">
                Exercise your statutory data protection rights directly. Our compliance team acknowledges all submissions
                within 24 hours and provides conclusive responses within thirty (30) calendar days.
              </p>

              {/* Form */}
              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 sm:p-8 mt-4">
                {dsarSubmitted ? (
                  <div className="text-center py-8 space-y-3">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900">Request Registered Successfully</h3>
                    <p className="text-xs text-neutral-600 max-w-md mx-auto">
                      Your Data Subject Access Request has been logged into our secure compliance ticket queue. A verification
                      email has been dispatched to {dsarEmail}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleDsarSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">
                          Full Legal Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={dsarName}
                          onChange={(e) => setDsarName(e.target.value)}
                          placeholder="e.g. Jane Doe"
                          className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">
                          Business / Personal Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={dsarEmail}
                          onChange={(e) => setDsarEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        Request Type *
                      </label>
                      <select
                        value={dsarType}
                        onChange={(e) => setDsarType(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                      >
                        <option value="access">Right of Access / Data Export (GDPR Art. 15 / CCPA)</option>
                        <option value="erasure">Right to Erasure / Account Deletion (GDPR Art. 17)</option>
                        <option value="rectification">Right to Rectification / Correction (GDPR Art. 16)</option>
                        <option value="opt-out">Opt-out of Communications &amp; Marketing</option>
                        <option value="inquiry">General Privacy Inquiry / DPO Question</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        Specific Details or Additional Context
                      </label>
                      <textarea
                        rows={3}
                        value={dsarDetails}
                        onChange={(e) => setDsarDetails(e.target.value)}
                        placeholder="Please provide any relevant details, account identifiers, or specific records you are inquiring about..."
                        className="w-full text-xs px-3.5 py-2.5 border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#47216B]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#47216B] hover:bg-[#381a54] text-white font-semibold text-xs px-6 py-3 rounded-lg shadow-xs transition-all cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Submit Verification Request
                    </button>
                  </form>
                )}
              </div>
            </section>

            {/* Section 10 */}
            <section id="security-measures" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Shield className="w-4 h-4" /> Section 10
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                10. Technical &amp; Organizational Security Measures (TOMs)
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  Pursuant to Article 32 GDPR, Godigitify maintains state-of-the-art administrative, physical, and technical
                  safeguards:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-neutral-600">
                  <li>
                    <strong>Encryption:</strong> AES-256 for all stored data at rest; TLS 1.3 with Perfect Forward Secrecy for
                    all transit pipes.
                  </li>
                  <li>
                    <strong>Access Control:</strong> Zero Trust architecture, mandatory hardware security key / TOTP MFA for
                    all staff, role-based least-privilege policies.
                  </li>
                  <li>
                    <strong>Auditability:</strong> Continuous SIEM logging, SOC 2 Type II compliance audits, and annual
                    independent penetration testing.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 11 */}
            <section id="dpo-contact" className="scroll-mt-32 space-y-4 border-t border-neutral-200/80 pt-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#47216B]">
                <Mail className="w-4 h-4" /> Section 11
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                11. Data Protection Officer (DPO) &amp; Supervisory Authority Contact
              </h2>
              <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
                <p>
                  For escalated privacy concerns or statutory inquiries, please contact our Data Protection Officer:
                </p>
                <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5 space-y-2 text-xs text-neutral-700 font-mono">
                  <p className="font-bold text-neutral-900 font-sans text-sm">Godigitify LLP Data Protection Office</p>
                  <p>Attn: Chief Privacy Officer &amp; DPO</p>
                  <p>Email: dpo@godigitify.com</p>
                  <p>General Compliance: privacy@godigitify.com</p>
                  <p className="font-sans text-neutral-500 pt-2 border-t border-neutral-200">
                    If you reside within the European Union or United Kingdom and believe your data has been handled in
                    violation of applicable law, you retain the right to lodge a formal complaint with your national
                    supervisory authority (e.g., the UK Information Commissioner&apos;s Office - ICO at ico.org.uk).
                  </p>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
