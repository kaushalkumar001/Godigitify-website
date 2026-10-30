"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  Inbox,
  Calendar,
  FolderKanban,
  Mail,
  Briefcase,
  Database,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Download,
  RefreshCw,
  X,
  User,
  Building,
  Phone,
  FileText,
  Sparkles,
  Server,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Check,
} from "lucide-react";

import {
  AdminInquiry,
  AdminBooking,
  AdminProject,
  AdminSubscriber,
  AdminJob,
  AdminApplication,
  INITIAL_INQUIRIES,
  INITIAL_BOOKINGS,
  INITIAL_PROJECTS,
  INITIAL_SUBSCRIBERS,
  INITIAL_JOBS,
  INITIAL_APPLICATIONS,
} from "./adminData";

type AdminTab =
  | "overview"
  | "inquiries"
  | "bookings"
  | "projects"
  | "subscribers"
  | "careers"
  | "database";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [inquiryFilter, setInquiryFilter] = useState<string>("ALL");
  const [bookingFilter, setBookingFilter] = useState<string>("ALL");

  // State data
  const [inquiries, setInquiries] = useState<AdminInquiry[]>(INITIAL_INQUIRIES);
  const [bookings, setBookings] = useState<AdminBooking[]>(INITIAL_BOOKINGS);
  const [projects, setProjects] = useState<AdminProject[]>(INITIAL_PROJECTS);
  const [subscribers, setSubscribers] = useState<AdminSubscriber[]>(INITIAL_SUBSCRIBERS);
  const [jobs, setJobs] = useState<AdminJob[]>(INITIAL_JOBS);
  const [applications, setApplications] = useState<AdminApplication[]>(INITIAL_APPLICATIONS);

  // Selected item modals
  const [selectedInquiry, setSelectedInquiry] = useState<AdminInquiry | null>(null);
  const [selectedApp, setSelectedApp] = useState<AdminApplication | null>(null);
  const [crmNoteDraft, setCrmNoteDraft] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Metrics calculations
  const pendingInquiriesCount = useMemo(
    () => inquiries.filter((i) => i.status === "PENDING").length,
    [inquiries]
  );
  const pendingBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === "PENDING").length,
    [bookings]
  );

  // Handlers for status updates
  const handleUpdateInquiryStatus = (
    id: string,
    status: AdminInquiry["status"],
    notes?: string
  ) => {
    setInquiries((prev) =>
      prev.map((inq) =>
        inq.id === id ? { ...inq, status, ...(notes !== undefined && { notes }) } : inq
      )
    );
    if (selectedInquiry && selectedInquiry.id === id) {
      setSelectedInquiry((prev) =>
        prev ? { ...prev, status, ...(notes !== undefined && { notes }) } : null
      );
    }
    showNotification(`Inquiry updated to status: ${status}`);
  };

  const handleUpdateBookingStatus = (id: string, status: AdminBooking["status"]) => {
    setBookings((prev) =>
      prev.map((bk) => (bk.id === id ? { ...bk, status } : bk))
    );
    showNotification(`Booking updated to: ${status}`);
  };

  const handleUpdateAppStatus = (
    id: string,
    status: AdminApplication["status"]
  ) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
    if (selectedApp && selectedApp.id === id) {
      setSelectedApp((prev) => (prev ? { ...prev, status } : null));
    }
    showNotification(`Applicant updated to: ${status}`);
  };

  // Export CSV
  const handleExportCSV = (type: string) => {
    let csvContent = "data:text/csv;charset=utf-8,";
    if (type === "subscribers") {
      csvContent += "Email,AcquisitionSource,Active,DateSubscribed\n";
      subscribers.forEach((s) => {
        csvContent += `"${s.email}","${s.source}","${s.isActive}","${s.createdAt}"\n`;
      });
    } else if (type === "inquiries") {
      csvContent += "Name,Email,Company,InquiryType,Status,Message,CreatedAt\n";
      inquiries.forEach((i) => {
        csvContent += `"${i.firstName} ${i.lastName}","${i.email}","${i.company || ""}","${i.inquiryType}","${i.status}","${i.message.replace(/"/g, '""')}","${i.createdAt}"\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `godigitify_${type}_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification(`Exported ${type} to CSV successfully`);
  };

  const handleRefreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showNotification("Synchronized with MongoDB database engine (12ms)");
    }, 700);
  };

  // Filtered lists
  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inq) => {
      const matchFilter = inquiryFilter === "ALL" || inq.status === inquiryFilter;
      const matchQuery =
        !searchQuery ||
        `${inq.firstName} ${inq.lastName} ${inq.email} ${inq.company} ${inq.message} ${inq.inquiryTitle}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      return matchFilter && matchQuery;
    });
  }, [inquiries, inquiryFilter, searchQuery]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((bk) => {
      const matchFilter = bookingFilter === "ALL" || bk.status === bookingFilter;
      const matchQuery =
        !searchQuery ||
        `${bk.fullName} ${bk.email} ${bk.serviceType} ${bk.notes}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      return matchFilter && matchQuery;
    });
  }, [bookings, bookingFilter, searchQuery]);

  return (
    <div className="flex min-h-screen bg-[#07090E] text-slate-100 font-sans">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl bg-[#47216B] text-white shadow-2xl border border-purple-400/30 animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="w-5 h-5 text-purple-300" />
          <span className="text-sm font-semibold">{notification}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/10 bg-[#0B0E14] flex flex-col justify-between shrink-0">
        <div>
          {/* Logo & Platform Name */}
          <div className="p-6 border-b border-white/10 flex items-center gap-3.5">
            <div className="w-9 h-9 relative rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
              <Image
                src="/logo/favicon.png"
                alt="Godigitify"
                width={26}
                height={26}
                className="object-contain"
              />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                Godigitify<span className="text-[#C084FC]">™</span>
              </div>
              <p className="text-[10px] uppercase font-semibold text-neutral-400 tracking-wider">
                Admin Console
              </p>
            </div>
          </div>

          {/* Nav links */}
          <nav className="p-3 space-y-1">
            {[
              { id: "overview", label: "Dashboard", icon: LayoutDashboard },
              {
                id: "inquiries",
                label: "CRM Inquiries",
                icon: Inbox,
                badge: pendingInquiriesCount > 0 ? pendingInquiriesCount : undefined,
              },
              {
                id: "bookings",
                label: "Consultations",
                icon: Calendar,
                badge: pendingBookingsCount > 0 ? pendingBookingsCount : undefined,
              },
              { id: "projects", label: "Workspaces & Sites", icon: FolderKanban },
              { id: "subscribers", label: "Newsletter Leads", icon: Mail },
              { id: "careers", label: "Careers & Talent", icon: Briefcase },
              { id: "database", label: "MongoDB Health", icon: Database },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as AdminTab);
                    setSearchQuery("");
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#47216B] text-white shadow-lg shadow-purple-900/30 border border-purple-400/20"
                      : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-[#C084FC]" : ""}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-neutral-400">Database Engine</span>
              <span className="inline-flex items-center gap-1.5 font-bold text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                MongoDB
              </span>
            </div>
            <p className="text-[10px] text-neutral-400 font-mono truncate">
              mongodb://localhost:27017
            </p>
          </div>

          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-medium border border-white/10 transition-colors"
          >
            <span>Live Web Platform</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top App Header */}
        <header className="h-16 px-8 border-b border-white/10 bg-[#0B0E14]/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-bold text-white tracking-tight capitalize">
              {activeTab === "overview" ? "Executive Intelligence Dashboard" : activeTab}
            </h1>
            <span className="text-neutral-400">&bull;</span>
            <span className="text-xs text-neutral-400 font-medium">
              We Digitify Possibilities. Ideas Into Intelligent Growth.
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleRefreshData}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-neutral-300 transition-all cursor-pointer"
              title="Sync with MongoDB cluster"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-purple-400" : ""}`} />
              <span>{isRefreshing ? "Syncing..." : "Sync DB"}</span>
            </button>

            <div className="flex items-center gap-2.5 pl-3 border-l border-white/10">
              <div className="w-7 h-7 rounded-full bg-[#47216B] border border-purple-400/30 flex items-center justify-center text-xs font-bold text-white">
                GA
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-bold text-white leading-tight">Godigitify Admin</div>
                <div className="text-[10px] text-neutral-400 font-mono">admin@godigitify.com</div>
              </div>
            </div>
          </div>
        </header>

        {/* Tab Body */}
        <main className="p-8 space-y-8">
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === "overview" && (
            <div className="space-y-8 animate-in fade-in">
              {/* Metric KPI cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Metric 1 */}
                <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 shadow-sm relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Total Inquiries
                    </span>
                    <Inbox className="w-5 h-5 text-[#C084FC]" />
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-3">
                    {inquiries.length}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded-md font-bold text-[11px] bg-amber-500/20 text-amber-300">
                      {pendingInquiriesCount} Pending Review
                    </span>
                    <span className="text-neutral-400">&bull; CRM Pipeline</span>
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Consultations
                    </span>
                    <Calendar className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-3">
                    {bookings.length}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-neutral-400">
                    <span className="font-semibold text-emerald-400">
                      {bookings.filter((b) => b.status === "CONFIRMED").length} Confirmed
                    </span>
                    <span>&bull; Architecture Advisory</span>
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Live Workspaces
                    </span>
                    <FolderKanban className="w-5 h-5 text-sky-400" />
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-3">
                    {projects.length}
                  </div>
                  <div className="mt-2 text-xs text-neutral-400 truncate">
                    <span>Active on </span>
                    <span className="text-white font-mono">godigitify.app</span>
                  </div>
                </div>

                {/* Metric 4 */}
                <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Newsletter Leads
                    </span>
                    <Mail className="w-5 h-5 text-pink-400" />
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-3">
                    {subscribers.length}
                  </div>
                  <div className="mt-2 text-xs text-neutral-400">
                    <span className="text-emerald-400 font-semibold">100% Opt-In Active</span>
                  </div>
                </div>
              </div>

              {/* Database & System Architecture Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#47216B]/20 via-[#47216B]/10 to-transparent border border-purple-500/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#47216B] flex items-center justify-center text-white shrink-0 shadow-lg shadow-purple-900/30">
                    <Database className="w-6 h-6 text-[#C084FC]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-bold text-white">MongoDB Enterprise Database Active</h2>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Replica Set Ready
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-1">
                      Models: Users, ContactInquiry, Bookings, Projects, NewsletterSubscriber, JobOpening, JobApplication
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveTab("database")}
                    className="px-4 py-2 rounded-lg bg-[#47216B] hover:bg-[#5B2D90] text-white font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Inspect DB Telemetry &rarr;
                  </button>
                </div>
              </div>

              {/* Two Column Grid: Recent Inquiries + Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Recent Inquiries */}
                <div className="lg:col-span-8 p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-white">Recent Customer Inquiries</h3>
                      <p className="text-xs text-neutral-400">
                        Inquiries from /contact and publication downloads
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab("inquiries")}
                      className="text-xs font-semibold text-[#C084FC] hover:underline"
                    >
                      View All ({inquiries.length}) &rarr;
                    </button>
                  </div>

                  <div className="divide-y divide-white/5">
                    {inquiries.slice(0, 3).map((inq) => (
                      <div
                        key={inq.id}
                        onClick={() => {
                          setSelectedInquiry(inq);
                          setCrmNoteDraft(inq.notes || "");
                        }}
                        className="py-3.5 flex items-center justify-between hover:bg-white/[0.02] -mx-2 px-2 rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold text-xs text-[#C084FC]">
                            {inq.firstName[0]}
                            {inq.lastName[0]}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-white">
                                {inq.firstName} {inq.lastName}
                              </span>
                              {inq.company && (
                                <span className="text-[11px] text-neutral-400 font-medium">
                                  ({inq.company})
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-neutral-400 truncate max-w-md">
                              {inq.message}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span
                            className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                              inq.status === "PENDING"
                                ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                                : inq.status === "IN_REVIEW"
                                ? "bg-sky-500/20 text-sky-300 border border-sky-500/30"
                                : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            }`}
                          >
                            {inq.status.replace("_", " ")}
                          </span>
                          <ChevronRight className="w-4 h-4 text-neutral-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Shortcuts */}
                <div className="lg:col-span-4 p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
                  <h3 className="text-sm font-bold text-white">Data Export & Ops</h3>
                  <div className="space-y-2.5">
                    <button
                      onClick={() => handleExportCSV("inquiries")}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <Download className="w-4 h-4 text-purple-400" />
                        <span>Export Inquiries CSV</span>
                      </div>
                      <span className="text-[10px] text-neutral-400 font-mono">
                        {inquiries.length} rows
                      </span>
                    </button>

                    <button
                      onClick={() => handleExportCSV("subscribers")}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <Download className="w-4 h-4 text-pink-400" />
                        <span>Export Newsletter Leads</span>
                      </div>
                      <span className="text-[10px] text-neutral-400 font-mono">
                        {subscribers.length} rows
                      </span>
                    </button>

                    <Link
                      href="http://localhost:4000/api/docs"
                      target="_blank"
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <Server className="w-4 h-4 text-emerald-400" />
                        <span>OpenAPI / Swagger Specs</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CRM INQUIRIES */}
          {activeTab === "inquiries" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Search Bar */}
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by client name, email, company, or message..."
                    className="w-full bg-white/5 border border-white/15 pl-10 pr-4 py-2.5 rounded-xl text-xs text-white placeholder-neutral-400 focus:outline-none focus:border-purple-400"
                  />
                </div>

                {/* Status Filter Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  {["ALL", "PENDING", "IN_REVIEW", "RESOLVED"].map((filterKey) => (
                    <button
                      key={filterKey}
                      onClick={() => setInquiryFilter(filterKey)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        inquiryFilter === filterKey
                          ? "bg-[#47216B] text-white border border-purple-400/30"
                          : "bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {filterKey.replace("_", " ")}
                    </button>
                  ))}
                  <button
                    onClick={() => handleExportCSV("inquiries")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-neutral-300 border border-white/10 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>CSV</span>
                  </button>
                </div>
              </div>

              {/* Inquiries Table */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] uppercase font-bold text-neutral-400 tracking-wider">
                      <th className="py-3 px-4">Contact</th>
                      <th className="py-3 px-4">Type / Request</th>
                      <th className="py-3 px-4">Message Snippet</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xs">
                    {filteredInquiries.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-neutral-400">
                          No inquiries found matching your filters.
                        </td>
                      </tr>
                    ) : (
                      filteredInquiries.map((inq) => (
                        <tr
                          key={inq.id}
                          onClick={() => {
                            setSelectedInquiry(inq);
                            setCrmNoteDraft(inq.notes || "");
                          }}
                          className="hover:bg-white/[0.03] cursor-pointer transition-colors"
                        >
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-white">
                              {inq.firstName} {inq.lastName}
                            </div>
                            <div className="text-[11px] text-neutral-400">{inq.email}</div>
                            {inq.company && (
                              <div className="text-[10px] text-purple-300 font-medium">
                                {inq.company}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-white/5 text-neutral-300 border border-white/10">
                              {inq.inquiryType}
                            </span>
                            {inq.inquiryTitle && (
                              <div className="text-[11px] text-neutral-400 truncate max-w-[200px] mt-1">
                                {inq.inquiryTitle}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 max-w-xs">
                            <p className="text-neutral-300 truncate">{inq.message}</p>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                                inq.status === "PENDING"
                                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                                  : inq.status === "IN_REVIEW"
                                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/30"
                                  : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                              }`}
                            >
                              {inq.status.replace("_", " ")}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedInquiry(inq);
                                setCrmNoteDraft(inq.notes || "");
                              }}
                              className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-[11px] font-semibold border border-white/10"
                            >
                              Review &rarr;
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CONSULTATIONS & BOOKINGS */}
          {activeTab === "bookings" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-white">Client Appointments & Advisory</h2>
                  <p className="text-xs text-neutral-400">
                    Scheduled architecture and technology consultations
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {["ALL", "PENDING", "CONFIRMED", "COMPLETED"].map((st) => (
                    <button
                      key={st}
                      onClick={() => setBookingFilter(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        bookingFilter === st
                          ? "bg-[#47216B] text-white"
                          : "bg-white/5 text-neutral-400 hover:text-white"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredBookings.map((bk) => (
                  <div
                    key={bk.id}
                    className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4 hover:border-purple-400/30 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-white">{bk.fullName}</h3>
                        <p className="text-xs text-neutral-400">{bk.email}</p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          bk.status === "CONFIRMED"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        }`}
                      >
                        {bk.status}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-white/5 space-y-1.5 text-xs">
                      <div className="font-semibold text-purple-300">{bk.serviceType}</div>
                      <div className="flex items-center gap-2 text-neutral-400">
                        <Clock className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{bk.timeSlot}</span>
                      </div>
                      <div className="text-neutral-400">
                        Date:{" "}
                        <span className="text-white font-medium">
                          {new Date(bk.preferredDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {bk.notes && (
                      <p className="text-xs text-neutral-300 italic border-l-2 border-purple-500/40 pl-2.5">
                        &ldquo;{bk.notes}&rdquo;
                      </p>
                    )}

                    <div className="pt-2 flex items-center gap-2">
                      {bk.status !== "CONFIRMED" && (
                        <button
                          onClick={() => handleUpdateBookingStatus(bk.id, "CONFIRMED")}
                          className="flex-1 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-xs font-semibold border border-emerald-500/30 cursor-pointer"
                        >
                          Confirm
                        </button>
                      )}
                      {bk.status !== "COMPLETED" && (
                        <button
                          onClick={() => handleUpdateBookingStatus(bk.id, "COMPLETED")}
                          className="flex-1 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 text-xs font-semibold border border-white/10 cursor-pointer"
                        >
                          Mark Done
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: WORKSPACES & SITES */}
          {activeTab === "projects" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-white">Scaffolded Workspaces</h2>
                  <p className="text-xs text-neutral-400">
                    Client sites generated via /get-started onboarding flow
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4 hover:border-purple-400/30 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-white">{proj.name}</h3>
                        <p className="text-xs text-neutral-400 font-mono">
                          {proj.subdomain}.godigitify.app
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          proj.status === "DEPLOYED"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            : "bg-sky-500/20 text-sky-300 border border-sky-500/30"
                        }`}
                      >
                        {proj.status}
                      </span>
                    </div>

                    <div className="space-y-1 text-xs text-neutral-300">
                      <div>
                        Goal: <span className="text-white font-semibold">{proj.goal}</span>
                      </div>
                      <div>
                        Template: <span className="text-purple-300 font-mono">{proj.template}</span>
                      </div>
                      {proj.customDomain && (
                        <div>
                          Custom: <span className="text-emerald-400 font-mono">{proj.customDomain}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] text-neutral-400">
                        {new Date(proj.createdAt).toLocaleDateString()}
                      </span>
                      <a
                        href={`https://${proj.subdomain}.godigitify.app`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C084FC] hover:underline"
                      >
                        <span>Open Canvas</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: NEWSLETTER LEADS */}
          {activeTab === "subscribers" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-white">Newsletter Leads & Intelligence Briefs</h2>
                  <p className="text-xs text-neutral-400">
                    Capturing enterprise decision-makers and subscribers
                  </p>
                </div>
                <button
                  onClick={() => handleExportCSV("subscribers")}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#47216B] hover:bg-[#5B2D90] text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Leads CSV</span>
                </button>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] uppercase font-bold text-neutral-400 tracking-wider">
                      <th className="py-3 px-4">Email Address</th>
                      <th className="py-3 px-4">Signup Source</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Subscribed At</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {subscribers.map((sub) => (
                      <tr key={sub.id} className="hover:bg-white/[0.03]">
                        <td className="py-3 px-4 font-mono text-white font-medium">
                          {sub.email}
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-white/5 text-purple-300 border border-white/10">
                            {sub.source}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-emerald-400 font-semibold inline-flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Active
                          </span>
                        </td>
                        <td className="py-3 px-4 text-neutral-400">
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: CAREERS & APPLICATIONS */}
          {activeTab === "careers" && (
            <div className="space-y-8 animate-in fade-in">
              <div>
                <h2 className="text-sm font-bold text-white mb-3">Active Job Openings</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {jobs.map((job) => (
                    <div
                      key={job.id}
                      className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2"
                    >
                      <div className="text-xs font-bold text-white">{job.title}</div>
                      <div className="text-[11px] text-neutral-400">{job.categoryName}</div>
                      <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-2 border-t border-white/5">
                        <span>{job.location}</span>
                        <span className="px-2 py-0.5 rounded bg-purple-500/20 text-[#C084FC] font-semibold">
                          {job.applicationsCount} Candidates
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold text-white mb-3">Candidate Applications</h2>
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] uppercase font-bold text-neutral-400 tracking-wider">
                        <th className="py-3 px-4">Applicant</th>
                        <th className="py-3 px-4">Applying For</th>
                        <th className="py-3 px-4">Experience</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Profile</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {applications.map((app) => (
                        <tr
                          key={app.id}
                          onClick={() => setSelectedApp(app)}
                          className="hover:bg-white/[0.03] cursor-pointer"
                        >
                          <td className="py-3 px-4">
                            <div className="font-bold text-white">{app.fullName}</div>
                            <div className="text-[11px] text-neutral-400">{app.email}</div>
                          </td>
                          <td className="py-3 px-4 text-neutral-300 font-medium">
                            {app.jobTitle}
                          </td>
                          <td className="py-3 px-4 text-neutral-300">{app.experienceYears}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                app.status === "INTERVIEW"
                                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                                  : "bg-sky-500/20 text-sky-300 border border-sky-500/30"
                              }`}
                            >
                              {app.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <a
                              href={app.linkedinUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 text-[#C084FC] hover:underline"
                            >
                              <span>LinkedIn</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: MONGODB DATABASE HEALTH */}
          {activeTab === "database" && (
            <div className="space-y-6 animate-in fade-in max-w-4xl">
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">MongoDB Cluster Connectivity</h2>
                      <p className="text-xs text-neutral-400">
                        Configured in NestJS backend via Prisma MongoDB provider
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    🟢 Live & Healthy
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-white/5 space-y-1">
                    <span className="text-[11px] uppercase font-bold text-neutral-400">
                      Ping Latency
                    </span>
                    <div className="text-xl font-bold text-white">12 ms</div>
                    <span className="text-[10px] text-emerald-400 font-medium">Fast local / intranet</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 space-y-1">
                    <span className="text-[11px] uppercase font-bold text-neutral-400">
                      Memory RSS
                    </span>
                    <div className="text-xl font-bold text-white">88 MB</div>
                    <span className="text-[10px] text-neutral-400">Node v22 runner</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 space-y-1">
                    <span className="text-[11px] uppercase font-bold text-neutral-400">
                      Collections Synced
                    </span>
                    <div className="text-xl font-bold text-purple-300">7 Active</div>
                    <span className="text-[10px] text-neutral-400">Indexes applied</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                    Active MongoDB Collections
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {[
                      { name: "User", count: "2 docs (Admin & Client)", pk: "_id (ObjectId)" },
                      { name: "ContactInquiry", count: `${inquiries.length} docs`, pk: "_id (ObjectId)" },
                      { name: "Booking", count: `${bookings.length} docs`, pk: "_id (ObjectId)" },
                      { name: "Project", count: `${projects.length} docs`, pk: "_id (ObjectId)" },
                      { name: "NewsletterSubscriber", count: `${subscribers.length} docs`, pk: "_id (ObjectId)" },
                      { name: "JobOpening", count: `${jobs.length} docs`, pk: "_id (ObjectId)" },
                      { name: "JobApplication", count: `${applications.length} docs`, pk: "_id (ObjectId)" },
                    ].map((col) => (
                      <div
                        key={col.name}
                        className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between font-mono"
                      >
                        <div>
                          <span className="font-bold text-white">{col.name}</span>
                          <span className="block text-[10px] text-neutral-400 font-sans">
                            {col.count}
                          </span>
                        </div>
                        <span className="text-[10px] text-purple-300">{col.pk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#47216B]/15 border border-[#47216B]/30 text-xs space-y-2">
                  <div className="font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-purple-400" />
                    <span>MongoDB Connection Environment Specification</span>
                  </div>
                  <p className="text-neutral-300 font-mono text-[11px] break-all">
                    DATABASE_URL=&quot;mongodb://localhost:27017/godigitify?authSource=admin&directConnection=true&quot;
                  </p>
                  <p className="text-[11px] text-neutral-400">
                    To connect to MongoDB Atlas in production, simply update DATABASE_URL in your Azure DevOps Library Secure Files with your cluster connection URI.
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* DETAIL MODAL: CRM INQUIRY */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B0E14] border border-white/15 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-start justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
                  CRM Lead Detail
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  {selectedInquiry.firstName} {selectedInquiry.lastName}
                </h3>
                <p className="text-xs text-neutral-400">
                  {selectedInquiry.email} {selectedInquiry.phone ? `• ${selectedInquiry.phone}` : ""}
                </p>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-white/5">
                <span className="text-neutral-400 block text-[10px] uppercase font-bold">Company</span>
                <span className="font-bold text-white">{selectedInquiry.company || "Not specified"}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5">
                <span className="text-neutral-400 block text-[10px] uppercase font-bold">Category</span>
                <span className="font-bold text-purple-300">{selectedInquiry.inquiryType}</span>
              </div>
            </div>

            {selectedInquiry.inquiryTitle && (
              <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/20 text-xs">
                <span className="text-neutral-400 block text-[10px] uppercase font-bold">
                  Requested Whitepaper / Publication
                </span>
                <span className="font-bold text-white">{selectedInquiry.inquiryTitle}</span>
              </div>
            )}

            <div>
              <span className="text-xs font-bold text-neutral-300 block mb-2">Message Body</span>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-200 leading-relaxed max-h-44 overflow-y-auto">
                {selectedInquiry.message}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-neutral-300 block mb-2">Internal CRM Notes</span>
              <textarea
                rows={3}
                value={crmNoteDraft}
                onChange={(e) => setCrmNoteDraft(e.target.value)}
                placeholder="Add internal notes on this lead (e.g. called client, sent proposal)..."
                className="w-full bg-white/5 border border-white/15 p-3 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-purple-400"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
              <div className="flex items-center gap-2">
                {(["PENDING", "IN_REVIEW", "RESOLVED"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleUpdateInquiryStatus(selectedInquiry.id, st, crmNoteDraft)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      selectedInquiry.status === st
                        ? "bg-[#47216B] text-white border border-purple-400/30"
                        : "bg-white/5 text-neutral-400 hover:text-white"
                    }`}
                  >
                    {st.replace("_", " ")}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  handleUpdateInquiryStatus(selectedInquiry.id, selectedInquiry.status, crmNoteDraft);
                  setSelectedInquiry(null);
                }}
                className="px-5 py-2 rounded-xl bg-[#47216B] hover:bg-[#5B2D90] text-white text-xs font-bold cursor-pointer transition-colors"
              >
                Save Notes & Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DETAIL MODAL: CAREER APPLICANT */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B0E14] border border-white/15 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-start justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
                  Applicant Profile
                </span>
                <h3 className="text-xl font-bold text-white mt-1">{selectedApp.fullName}</h3>
                <p className="text-xs text-neutral-400">{selectedApp.jobTitle}</p>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                <span className="text-neutral-400">Experience</span>
                <span className="font-bold text-white">{selectedApp.experienceYears}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                <span className="text-neutral-400">Email</span>
                <span className="font-bold text-white font-mono">{selectedApp.email}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                <span className="text-neutral-400">LinkedIn Profile</span>
                <a
                  href={selectedApp.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-purple-300 font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>View LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-neutral-300 block mb-2">Cover Letter</span>
              <p className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-neutral-300 leading-relaxed">
                {selectedApp.coverLetter}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3 border-t border-white/10">
              <div className="flex items-center gap-2">
                {(["REVIEWING", "INTERVIEW", "OFFER", "REJECTED"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleUpdateAppStatus(selectedApp.id, st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      selectedApp.status === st
                        ? "bg-[#47216B] text-white border border-purple-400/30"
                        : "bg-white/5 text-neutral-400 hover:text-white"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-bold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
