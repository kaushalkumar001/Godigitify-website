"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Cookie,
  ShieldCheck,
  Settings2,
  Sliders,
  ChevronRight,
  ExternalLink,
  Search,
  CheckCircle2,
  Printer,
  Mail,
  ArrowRight,
} from "lucide-react";

export default function CookieNoticePage() {
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [cookieSearch, setCookieSearch] = useState("");

  const cookieInventory = [
    {
      name: "__godigitify_session",
      provider: "Godigitify (First Party)",
      category: "essential",
      categoryLabel: "Strictly Necessary",
      purpose: "Maintains user authentication state and secure enterprise session tokens across page navigations.",
      duration: "Session",
      type: "HTTP Cookie",
    },
    {
      name: "__cf_bm",
      provider: "Cloudflare",
      category: "essential",
      categoryLabel: "Strictly Necessary",
      purpose: "Cloudflare bot management token used to distinguish between real human traffic and automated attacks.",
      duration: "30 minutes",
      type: "HTTP Cookie",
    },
    {
      name: "godigitify_cookie_consent",
      provider: "Godigitify (First Party)",
      category: "essential",
      categoryLabel: "Strictly Necessary",
      purpose: "Stores user cookie consent choices and category preferences.",
      duration: "12 months",
      type: "Local Storage",
    },
    {
      name: "_ga",
      provider: "Google Analytics (Privacy-Preserving)",
      category: "analytics",
      categoryLabel: "Performance & Analytics",
      purpose: "Distinguishes unique users and calculates visit counts with IP anonymization enabled.",
      duration: "24 months",
      type: "HTTP Cookie",
    },
    {
      name: "_ga_GDGTY",
      provider: "Google Analytics",
      category: "analytics",
      categoryLabel: "Performance & Analytics",
      purpose: "Maintains session state and telemetry for technical performance debugging.",
      duration: "24 months",
      type: "HTTP Cookie",
    },
    {
      name: "godigitify_theme_preference",
      provider: "Godigitify (First Party)",
      category: "functional",
      categoryLabel: "Functional",
      purpose: "Persists user interface preferences, code view settings, and accessibility options.",
      duration: "Persistent",
      type: "Local Storage",
    },
    {
      name: "li_sugr",
      provider: "LinkedIn Corporation",
      category: "marketing",
      categoryLabel: "Targeting & Marketing",
      purpose: "Used to track conversions from B2B enterprise technology campaigns (opt-in only).",
      duration: "90 days",
      type: "HTTP Cookie",
    },
  ];

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const filteredCookies = cookieInventory.filter((c) => {
    const matchesCat = filterCategory === "all" || c.category === filterCategory;
    const matchesSearch =
      c.name.toLowerCase().includes(cookieSearch.toLowerCase()) ||
      c.provider.toLowerCase().includes(cookieSearch.toLowerCase()) ||
      c.purpose.toLowerCase().includes(cookieSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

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
            <span className="text-[#47216B] font-semibold">Cookie Notice</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#47216B]/10 text-[#47216B] px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
                <Cookie className="w-3.5 h-3.5" />
                ePrivacy &amp; Tracking Transparency Policy
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-neutral-950 leading-tight">
                Cookie Notice &amp; Web Technologies
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-3xl leading-relaxed">
                Comprehensive information regarding how Godigitify utilizes cookies, local storage, and telemetry to deliver
                secure, high-speed digital engineering experiences while honoring your privacy rights.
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
              <Link
                href="/cookie-settings"
                className="inline-flex items-center justify-center gap-2 bg-[#47216B] hover:bg-[#391a56] text-white px-5 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                <Sliders className="w-4 h-4" />
                Manage Cookie Preferences
              </Link>
            </div>
          </div>

          {/* Quick Info Bar */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 pt-6 border-t border-neutral-100 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5 font-medium text-neutral-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <strong>Compliant with:</strong> EU ePrivacy Directive 2002/58/EC &amp; GDPR Art. 5(3)
            </span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <span>
              <strong>Audit Cycle:</strong> Quarterly Review (Last Audited: October 2026)
            </span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <span>
              <strong>Tracking Policy:</strong> Zero Third-Party Advertising Without Prior Explicit Consent
            </span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Callout Card to Cookie Settings */}
        <div className="bg-gradient-to-r from-[#47216B] to-[#60318E] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Looking to customize your cookie preferences?</h2>
            <p className="text-xs sm:text-sm text-neutral-200 max-w-2xl leading-relaxed">
              You maintain total autonomy over non-essential cookies. You can enable or disable analytics, functional, and
              marketing cookies at any time via our interactive Cookie Settings Dashboard.
            </p>
          </div>
          <Link
            href="/cookie-settings"
            className="inline-flex items-center gap-2 bg-white text-[#47216B] hover:bg-neutral-100 font-bold text-xs px-6 py-3 rounded-xl shadow-xs transition-all shrink-0 cursor-pointer"
          >
            <Settings2 className="w-4 h-4" />
            Open Cookie Settings <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 1. What Are Cookies */}
        <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            1. What Are Cookies &amp; Similar Technologies?
          </h2>
          <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
            <p>
              Cookies are compact text files placed onto your computer, smartphone, or tablet when accessing web domains.
              They are extensively utilized across modern digital infrastructure to facilitate website operation, maintain
              session integrity, remember user preferences, and provide aggregated analytics to site owners.
            </p>
            <p>
              In addition to standard HTTP cookies, Godigitify may utilize modern HTML5 Local Storage, Session Storage, and
              lightweight technical telemetry beacons. These technologies function under strict privacy guardrails and do not
              harvest personal files or executable code from your hardware.
            </p>
          </div>
        </section>

        {/* 2. Categories of Cookies We Use */}
        <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            2. Categories of Cookies Utilized by Godigitify
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Essential */}
            <div className="border border-neutral-200 rounded-xl p-5 bg-neutral-50/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-neutral-900 text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#47216B]" /> Strictly Necessary Cookies
                </span>
                <span className="bg-[#47216B]/10 text-[#47216B] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Always Active
                </span>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Essential for core website operation, load balancing, CSRF security verification, and bot protection. These
                cookies cannot be disabled as the site cannot function without them.
              </p>
            </div>

            {/* Performance */}
            <div className="border border-neutral-200 rounded-xl p-5 bg-neutral-50/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-neutral-900 text-sm flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#47216B]" /> Performance &amp; Analytics
                </span>
                <span className="bg-neutral-200 text-neutral-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Optional
                </span>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Aggregated, anonymized statistics evaluating page load latency, network rendering bottlenecks, and user
                navigation flows to help optimize developer documentation and platform speed.
              </p>
            </div>

            {/* Functional */}
            <div className="border border-neutral-200 rounded-xl p-5 bg-neutral-50/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-neutral-900 text-sm flex items-center gap-2">
                  <Settings2 className="w-4 h-4 text-[#47216B]" /> Functional Cookies
                </span>
                <span className="bg-neutral-200 text-neutral-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Optional
                </span>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Enables enhanced usability by remembering technical preferences such as active programming language tabs, code
                syntax themes, and expanded sidebar menus.
              </p>
            </div>

            {/* Marketing */}
            <div className="border border-neutral-200 rounded-xl p-5 bg-neutral-50/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-neutral-900 text-sm flex items-center gap-2">
                  <Cookie className="w-4 h-4 text-[#47216B]" /> Targeting &amp; Marketing
                </span>
                <span className="bg-neutral-200 text-neutral-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Optional
                </span>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Allows Godigitify to deliver tailored enterprise announcements and measure engagement on professional
                networks like LinkedIn. Strictly deactivated by default until explicit consent is granted.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Detailed Cookie Inventory Table */}
        <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                3. Detailed Technical Cookie Inventory
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Full technical audit of cookies deployed across godigitify.com.
              </p>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              {/* Category Filter */}
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="text-xs px-3 py-2 border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-hidden focus:border-[#47216B]"
              >
                <option value="all">All Categories</option>
                <option value="essential">Strictly Necessary</option>
                <option value="analytics">Performance &amp; Analytics</option>
                <option value="functional">Functional</option>
                <option value="marketing">Targeting &amp; Marketing</option>
              </select>

              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search cookie or provider..."
                  value={cookieSearch}
                  onChange={(e) => setCookieSearch(e.target.value)}
                  className="pl-8 pr-3 py-2 text-xs border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-hidden focus:border-[#47216B]"
                />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto border border-neutral-200 rounded-xl">
            <table className="w-full text-xs text-left">
              <thead className="bg-neutral-50 text-neutral-900 border-b border-neutral-200 font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-3.5">Cookie Identifier</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">Provider</th>
                  <th className="p-3.5">Purpose &amp; Description</th>
                  <th className="p-3.5">Lifespan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-600">
                {filteredCookies.map((cookie, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50/70 transition-colors">
                    <td className="p-3.5 font-mono font-semibold text-neutral-900">{cookie.name}</td>
                    <td className="p-3.5">
                      <span className="bg-neutral-100 text-neutral-800 px-2 py-0.5 rounded-sm font-medium">
                        {cookie.categoryLabel}
                      </span>
                    </td>
                    <td className="p-3.5 font-medium text-neutral-700">{cookie.provider}</td>
                    <td className="p-3.5 max-w-xs">{cookie.purpose}</td>
                    <td className="p-3.5 font-mono text-neutral-500">{cookie.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Browser Specific Management Instructions */}
        <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            4. Managing Cookies via Browser Settings
          </h2>
          <div className="text-sm text-neutral-700 leading-relaxed space-y-3">
            <p>
              In addition to our on-site Cookie Settings, you can configure cookie restrictions directly within your web
              browser. Please note that blocking all cookies may impact the technical functionality of modern web
              applications.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="p-4 border border-neutral-200 rounded-xl bg-neutral-50 text-xs space-y-1">
                <strong className="text-neutral-900 block text-sm">Google Chrome</strong>
                <p className="text-neutral-600">Settings &gt; Privacy and security &gt; Third-party cookies.</p>
              </div>
              <div className="p-4 border border-neutral-200 rounded-xl bg-neutral-50 text-xs space-y-1">
                <strong className="text-neutral-900 block text-sm">Mozilla Firefox</strong>
                <p className="text-neutral-600">Options &gt; Privacy &amp; Security &gt; Enhanced Tracking Protection.</p>
              </div>
              <div className="p-4 border border-neutral-200 rounded-xl bg-neutral-50 text-xs space-y-1">
                <strong className="text-neutral-900 block text-sm">Apple Safari</strong>
                <p className="text-neutral-600">Preferences &gt; Privacy &gt; Block all cookies / Prevent tracking.</p>
              </div>
              <div className="p-4 border border-neutral-200 rounded-xl bg-neutral-50 text-xs space-y-1">
                <strong className="text-neutral-900 block text-sm">Microsoft Edge</strong>
                <p className="text-neutral-600">Settings &gt; Cookies and site permissions &gt; Manage cookies.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Contact */}
        <section className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-bold text-neutral-900 text-base">Questions regarding our Cookie Policy?</h3>
            <p className="text-xs text-neutral-600 max-w-xl">
              Our data protection team is available to assist with technical queries regarding our tracking architectures.
            </p>
          </div>
          <a
            href="mailto:privacy@godigitify.com"
            className="inline-flex items-center gap-2 bg-[#47216B] text-white px-5 py-2.5 rounded-lg text-xs font-semibold hover:bg-[#381a54] transition-all shrink-0 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            Contact Privacy Team
          </a>
        </section>
      </div>
    </div>
  );
}
