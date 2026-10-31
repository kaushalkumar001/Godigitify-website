"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Users,
  Briefcase,
  Target,
  Calendar,
  CheckSquare,
  FileText,
  BarChart2,
  Megaphone,
  Activity,
  Plus,
  Search,
  Filter,
  ArrowRight,
  TrendingUp,
  DollarSign,
  Phone,
  Mail,
  Clock,
  ChevronRight,
  ShieldCheck,
  Building,
  CheckCircle2,
  AlertCircle,
  FolderKanban,
  ExternalLink,
  Trash2,
  Sparkles,
  ArrowUpRight,
  LogOut,
  Layers,
  FileCheck,
  Send,
  MoreVertical,
} from "lucide-react";

import {
  CrmLead,
  CrmDeal,
  CrmTask,
  CrmAccount,
  CrmCampaign,
  CrmTarget,
  CrmDocument,
  CrmActivity,
  LeadStatus,
  PipelineStage,
  DealStage,
  TaskType,
  TaskStatus,
  DEAL_STAGE_PROBABILITIES,
  getCrmLeads,
  saveCrmLead,
  updateLeadStatus,
  updateLeadStage,
  addLeadNote,
  logLeadCall,
  scheduleLeadFollowup,
  deleteCrmLead,
  convertLeadToDeal,
  getCrmDeals,
  saveCrmDeal,
  updateDealStage,
  deleteCrmDeal,
  getCrmTasks,
  saveCrmTask,
  toggleTaskCompleted,
  deleteCrmTask,
  getCrmAccounts,
  saveCrmAccount,
  getCrmCampaigns,
  saveCrmCampaign,
  getCrmTargets,
  saveCrmTarget,
  getCrmDocuments,
  saveCrmDocument,
  getCrmActivities,
} from "@/lib/crmStore";

import { CRMViewSwitcher, CRMViewMode } from "@/components/admin/crm/CRMViewSwitcher";
import { CRMExportButton } from "@/components/admin/crm/CRMExportButton";
import { CRMChartView } from "@/components/admin/crm/CRMChartView";
import { CRMKanbanView, KanbanColumn } from "@/components/admin/crm/CRMKanbanView";

type CRMTab =
  | "command_center"
  | "leads"
  | "deals"
  | "workqueue"
  | "accounts"
  | "campaigns"
  | "forecasts"
  | "documents"
  | "activities";

export default function CRMEnterprisePage() {
  const router = useRouter();

  // Authentication Guard
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [adminUser, setAdminUser] = useState<{ email: string; name: string } | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const sessionRaw = localStorage.getItem("godigitify_admin_session");
      if (!sessionRaw) {
        setIsAuthenticated(false);
        router.replace("/admin/login");
      } else {
        try {
          const parsed = JSON.parse(sessionRaw);
          setAdminUser(parsed);
          setIsAuthenticated(true);
        } catch {
          setIsAuthenticated(false);
          router.replace("/admin/login");
        }
      }
    }
  }, [router]);

  // Active Tab & View Preferences
  const [activeTab, setActiveTab] = useState<CRMTab>("command_center");
  const [leadViewMode, setLeadViewMode] = useState<CRMViewMode>("table");
  const [dealViewMode, setDealViewMode] = useState<CRMViewMode>("kanban");

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>("ALL");
  const [dealStageFilter, setDealStageFilter] = useState<string>("ALL");

  // Live CRM State
  const [leads, setLeads] = useState<CrmLead[]>([]);
  const [deals, setDeals] = useState<CrmDeal[]>([]);
  const [tasks, setTasks] = useState<CrmTask[]>([]);
  const [accounts, setAccounts] = useState<CrmAccount[]>([]);
  const [campaigns, setCampaigns] = useState<CrmCampaign[]>([]);
  const [targets, setTargets] = useState<CrmTarget[]>([]);
  const [documents, setDocuments] = useState<CrmDocument[]>([]);
  const [activities, setActivities] = useState<CrmActivity[]>([]);

  // Modals
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [showAddDealModal, setShowAddDealModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showConvertModal, setShowConvertModal] = useState<CrmLead | null>(null);
  const [showCallModal, setShowCallModal] = useState<CrmLead | null>(null);
  const [showFollowupModal, setShowFollowupModal] = useState<CrmLead | null>(null);
  const [selectedLead, setSelectedLead] = useState<CrmLead | null>(null);
  const [selectedDeal, setSelectedDeal] = useState<CrmDeal | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Forms Drafts
  const [newLead, setNewLead] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    program: "AI & Agentic Engineering",
    experience: "Enterprise Tier ($50k - $150k)",
    source: "Website Direct",
  });

  const [newDeal, setNewDeal] = useState({
    dealName: "",
    accountName: "",
    contactName: "",
    contactEmail: "",
    amount: 75000,
    stage: DealStage.FOLLOW_UP_REQUIRED,
    dealType: "New Business" as const,
  });

  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    type: TaskType.CALL,
    priority: "high" as const,
    dueDate: new Date().toISOString().split("T")[0],
    dueTime: "11:00 AM",
    relatedRecordType: "Lead" as const,
    relatedRecordName: "",
  });

  const [convertDealAmount, setConvertDealAmount] = useState(75000);
  const [callOutcome, setCallOutcome] = useState("Connected");
  const [callNotes, setCallNotes] = useState("");
  const [callDuration, setCallDuration] = useState(15);
  const [followupDate, setFollowupDate] = useState(
    new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0]
  );
  const [followupTime, setFollowupTime] = useState("11:00 AM");
  const [followupNotes, setFollowupNotes] = useState("");
  const [leadNoteDraft, setLeadNoteDraft] = useState("");

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Reload data from storage
  const reloadData = () => {
    setLeads(getCrmLeads());
    setDeals(getCrmDeals());
    setTasks(getCrmTasks());
    setAccounts(getCrmAccounts());
    setCampaigns(getCrmCampaigns());
    setTargets(getCrmTargets());
    setDocuments(getCrmDocuments());
    setActivities(getCrmActivities());
  };

  useEffect(() => {
    reloadData();
    const handleCrmUpdate = () => reloadData();
    window.addEventListener("godigitify_crm_updated", handleCrmUpdate);
    window.addEventListener("storage", handleCrmUpdate);
    return () => {
      window.removeEventListener("godigitify_crm_updated", handleCrmUpdate);
      window.removeEventListener("storage", handleCrmUpdate);
    };
  }, []);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("godigitify_admin_session");
    }
    showToast("Signed out successfully.");
    router.replace("/admin/login");
  };

  // Calculations & Metrics (Specification 7.2)
  const totalPipelineValue = useMemo(
    () => deals.reduce((acc, d) => acc + (Number(d.amount) || 0), 0),
    [deals]
  );

  const totalWeightedRevenue = useMemo(
    () => deals.reduce((acc, d) => acc + (Number(d.expectedRevenue) || 0), 0),
    [deals]
  );

  const wonDealsCount = useMemo(
    () => deals.filter((d) => d.stage === DealStage.WON).length,
    [deals]
  );

  const wonRevenue = useMemo(
    () =>
      deals
        .filter((d) => d.stage === DealStage.WON)
        .reduce((acc, d) => acc + (Number(d.amount) || 0), 0),
    [deals]
  );

  const activeLeadsCount = useMemo(
    () => leads.filter((l) => l.status !== LeadStatus.LOST && l.status !== LeadStatus.CONVERTED).length,
    [leads]
  );

  const overdueTasksCount = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    return tasks.filter((t) => !t.isCompleted && t.dueDate < today).length;
  }, [tasks]);

  const dueTodayTasksCount = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    return tasks.filter((t) => !t.isCompleted && t.dueDate === today).length;
  }, [tasks]);

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      const matchStatus = leadStatusFilter === "ALL" || l.status === leadStatusFilter;
      const matchQuery =
        !searchQuery ||
        l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.program.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (l.company && l.company.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchStatus && matchQuery;
    });
  }, [leads, leadStatusFilter, searchQuery]);

  // Filtered Deals
  const filteredDeals = useMemo(() => {
    return deals.filter((d) => {
      const matchStage = dealStageFilter === "ALL" || d.stage === dealStageFilter;
      const matchQuery =
        !searchQuery ||
        d.dealName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.accountName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.contactName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchStage && matchQuery;
    });
  }, [deals, dealStageFilter, searchQuery]);

  // Kanban Columns for Deals
  const dealKanbanColumns: KanbanColumn<CrmDeal>[] = useMemo(() => {
    return [
      {
        id: DealStage.ON_HOLD,
        title: "Initial Discovery (20%)",
        color: "#9333EA",
        items: filteredDeals.filter((d) => d.stage === DealStage.ON_HOLD),
      },
      {
        id: DealStage.FOLLOW_UP_REQUIRED,
        title: "Proposal Review (50%)",
        color: "#2563EB",
        items: filteredDeals.filter((d) => d.stage === DealStage.FOLLOW_UP_REQUIRED),
      },
      {
        id: DealStage.WON,
        title: "Closed Won (100%)",
        color: "#16A34A",
        items: filteredDeals.filter((d) => d.stage === DealStage.WON),
      },
      {
        id: DealStage.LOST,
        title: "Closed Lost (0%)",
        color: "#DC2626",
        items: filteredDeals.filter((d) => d.stage === DealStage.LOST),
      },
      {
        id: DealStage.DISQUALIFIED,
        title: "Disqualified (0%)",
        color: "#6B7280",
        items: filteredDeals.filter((d) => d.stage === DealStage.DISQUALIFIED),
      },
    ];
  }, [filteredDeals]);

  if (isAuthenticated === null || isAuthenticated === false) {
    return (
      <div className="min-h-screen bg-[#F4F6F9] flex flex-col items-center justify-center p-4">
        <div className="w-14 h-14 rounded-2xl bg-[#47216B]/10 border border-[#47216B]/20 flex items-center justify-center text-[#47216B] mb-4">
          <ShieldCheck className="w-7 h-7 animate-pulse" />
        </div>
        <p className="text-sm font-bold text-neutral-800">Verifying Enterprise CRM Session...</p>
        <p className="text-xs text-neutral-400 mt-1">Directing to Godigitify Security Portal</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F4F6F9] text-neutral-900 font-sans antialiased selection:bg-[#47216B] selection:text-white">
      {/* Toast Alert */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl bg-[#47216B] text-white shadow-xl shadow-purple-950/20 border border-purple-400/30 animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="w-5 h-5 text-purple-200" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide">{notification}</span>
        </div>
      )}

      {/* CRM SIDEBAR NAVIGATION */}
      <aside className="w-64 border-r border-neutral-200/80 bg-white flex flex-col justify-between shrink-0 shadow-xs z-30">
        <div>
          {/* Logo & CRM Badge */}
          <div className="p-6 border-b border-neutral-100 flex items-center gap-3.5">
            <div className="w-9 h-9 relative rounded-xl overflow-hidden bg-[#47216B]/10 border border-[#47216B]/20 flex items-center justify-center font-bold text-sm text-[#47216B]">
              GD
            </div>
            <div>
              <div className="text-[15px] font-bold tracking-tight text-neutral-900 flex items-center gap-1">
                GoDigitify<span className="text-[#47216B]">™</span>
              </div>
              <p className="text-[10px] uppercase font-bold text-[#47216B] tracking-wider">
                Enterprise CRM
              </p>
            </div>
          </div>

          {/* CRM Module Navigation */}
          <nav className="p-3.5 space-y-1">
            {[
              { id: "command_center", label: "Command Center", icon: Target },
              {
                id: "leads",
                label: "Leads & Prospects",
                icon: Users,
                badge: activeLeadsCount > 0 ? activeLeadsCount : undefined,
              },
              {
                id: "deals",
                label: "Deals & Kanban",
                icon: Briefcase,
                badge: deals.length > 0 ? deals.length : undefined,
              },
              {
                id: "workqueue",
                label: "Workqueue & Tasks",
                icon: CheckSquare,
                badge: overdueTasksCount > 0 ? `${overdueTasksCount} due` : undefined,
                badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
              },
              { id: "accounts", label: "Client Accounts", icon: Building },
              { id: "forecasts", label: "Sales Forecasts", icon: TrendingUp },
              { id: "campaigns", label: "Campaigns & ROI", icon: Megaphone },
              { id: "documents", label: "Documents Vault", icon: FileText },
              { id: "activities", label: "Activity Audit", icon: Activity },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as CRMTab);
                    setSearchQuery("");
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#47216B] text-white shadow-md shadow-[#47216B]/25"
                      : "text-neutral-600 hover:text-[#47216B] hover:bg-[#47216B]/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-purple-200" : "text-neutral-500"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        item.badgeColor
                          ? item.badgeColor
                          : isActive
                          ? "bg-white/20 text-white"
                          : "bg-purple-100 text-[#47216B] border border-purple-200"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Details */}
        <div className="p-4 border-t border-neutral-100 space-y-2.5">
          <Link
            href="/admin"
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors"
          >
            <FolderKanban className="w-3.5 h-3.5 text-[#47216B]" />
            <span>General Admin Console</span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 hover:text-rose-800 text-xs font-semibold border border-rose-200/70 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN CRM WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header */}
        <header className="h-16 px-8 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md flex items-center justify-between sticky top-0 z-20 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-[#47216B] text-white rounded-md">
              {activeTab.replace("_", " ")}
            </span>
            <span className="text-neutral-300">&bull;</span>
            <span className="text-xs text-neutral-500 font-medium hidden md:inline">
              Prospect-to-Revenue Enterprise Lifecycle Engine
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Actions */}
            <button
              onClick={() => setShowAddLeadModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold transition-all shadow-xs cursor-pointer active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Lead</span>
            </button>

            <button
              onClick={() => setShowAddDealModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Deal</span>
            </button>

            {/* User Profile */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-neutral-200">
              <div className="w-8 h-8 rounded-full bg-[#47216B] flex items-center justify-center text-xs font-bold text-white shadow-xs">
                {adminUser?.name ? adminUser.name.slice(0, 2).toUpperCase() : "GA"}
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-bold text-neutral-900 leading-tight">
                  {adminUser?.name || "Kaushal Kumar"}
                </div>
                <div className="text-[10px] text-neutral-400 font-mono">
                  {adminUser?.email || "admin@godigitify.com"}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* CRM Body */}
        <main className="p-6 sm:p-8 space-y-8">
          {/* ========================================================= */}
          {/* TAB 1: COMMAND CENTER (EXECUTIVE DASHBOARD) */}
          {/* ========================================================= */}
          {activeTab === "command_center" && (
            <div className="space-y-8 animate-in fade-in">
              {/* Flagship Hero Banner in Godigitify Brand Purple #47216B */}
              <div className="relative w-full rounded-2xl bg-[#47216B] py-8 sm:py-10 px-8 text-white overflow-hidden shadow-sm">
                <div className="relative z-10 max-w-2xl space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-purple-200 text-xs font-bold uppercase tracking-wider mb-1">
                    EXECUTIVE PIPELINE SUMMARY
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    GoDigitify™ Enterprise CRM
                  </h1>
                  <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed">
                    Omnichannel ingestion, high-velocity B2B deal pipelines, solutions delivery, and revenue forecasting.
                  </p>
                </div>
              </div>

              {/* Top 4 KPI Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Total Pipeline Value
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#47216B] flex items-center justify-center">
                      <DollarSign className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-neutral-900 mt-2">
                    ₹{totalPipelineValue.toLocaleString()}
                  </div>
                  <div className="mt-2 text-xs text-neutral-500">
                    <span className="text-purple-700 font-semibold">{deals.length} Active Deals</span>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Weighted Expected Rev
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-neutral-900 mt-2">
                    ₹{totalWeightedRevenue.toLocaleString()}
                  </div>
                  <div className="mt-2 text-xs text-neutral-500">
                    <span className="text-emerald-700 font-semibold">Probability-Adjusted</span>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Closed Won Contracts
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-neutral-900 mt-2">
                    ₹{wonRevenue.toLocaleString()}
                  </div>
                  <div className="mt-2 text-xs text-neutral-500">
                    <span className="text-sky-700 font-semibold">{wonDealsCount} Retainers Executed</span>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Active Prospect Queue
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-neutral-900 mt-2">
                    {activeLeadsCount}
                  </div>
                  <div className="mt-2 text-xs text-neutral-500">
                    <span className="text-amber-700 font-semibold">{dueTodayTasksCount} calls today</span>
                  </div>
                </div>
              </div>

              {/* 2-Column Split: Conversion Funnel Chart + Recent Leads */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-6">
                  <CRMChartView
                    title="Prospect-to-Client Lifecycle Funnel"
                    subtitle="Conversion velocity across the 7 GoDigitify pipeline stages"
                    funnelSteps={[
                      {
                        label: "1. New Web Inquiry / Ingestion",
                        count: leads.length,
                        color: "#47216B",
                      },
                      {
                        label: "2. Sales Contacted & Qualified",
                        count: leads.filter(
                          (l) => l.pipelineStage !== PipelineStage.NEW_INQUIRY
                        ).length,
                        color: "#6B21A8",
                      },
                      {
                        label: "3. Technical Architecture Discovery",
                        count: leads.filter((l) =>
                          [
                            PipelineStage.COUNSELING,
                            PipelineStage.APPLICATION_STARTED,
                            PipelineStage.APPLICATION_SUBMITTED,
                            PipelineStage.ADMISSION_CONFIRMED,
                            PipelineStage.ENROLLED,
                          ].includes(l.pipelineStage)
                        ).length,
                        color: "#8B5CF6",
                      },
                      {
                        label: "4. Proposal & Statement of Work",
                        count: leads.filter((l) =>
                          [
                            PipelineStage.APPLICATION_SUBMITTED,
                            PipelineStage.ADMISSION_CONFIRMED,
                            PipelineStage.ENROLLED,
                          ].includes(l.pipelineStage)
                        ).length,
                        color: "#0284C7",
                      },
                      {
                        label: "5. Contract Won & Retained",
                        count: leads.filter((l) => l.pipelineStage === PipelineStage.ENROLLED)
                          .length,
                        color: "#16A34A",
                      },
                    ]}
                  />
                </div>

                <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-neutral-900">Live Prospect Queue</h3>
                      <p className="text-xs text-neutral-500">Recent enterprise inquiries</p>
                    </div>
                    <button
                      onClick={() => setActiveTab("leads")}
                      className="text-xs font-bold text-[#47216B] hover:underline"
                    >
                      View All ({leads.length}) &rarr;
                    </button>
                  </div>

                  <div className="divide-y divide-neutral-100">
                    {leads.length === 0 ? (
                      <div className="py-12 text-center text-neutral-400">
                        <Users className="w-8 h-8 mx-auto text-neutral-300 mb-2" />
                        <p className="text-sm font-semibold text-neutral-700">No CRM leads recorded yet</p>
                        <p className="text-xs text-neutral-400 mt-1">
                          Inquiries from /contact and /get-started appear here automatically.
                        </p>
                      </div>
                    ) : (
                      leads.slice(0, 5).map((lead) => (
                        <div
                          key={lead.id}
                          onClick={() => setSelectedLead(lead)}
                          className="py-3.5 flex items-center justify-between hover:bg-purple-50/40 -mx-2 px-3 rounded-xl cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#47216B]/10 text-[#47216B] flex items-center justify-center font-bold text-xs">
                              {lead.name[0]}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-neutral-900">{lead.name}</span>
                                {lead.company && (
                                  <span className="text-[11px] text-neutral-500 font-medium">
                                    &bull; {lead.company}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-neutral-500 truncate max-w-xs">
                                {lead.program}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                                lead.status === LeadStatus.CONVERTED
                                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                  : "bg-purple-50 text-[#47216B] border border-purple-200"
                              }`}
                            >
                              {lead.status}
                            </span>
                            <ChevronRight className="w-4 h-4 text-neutral-400" />
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 2: LEADS & PROSPECTS */}
          {/* ========================================================= */}
          {activeTab === "leads" && (
            <div className="space-y-6 animate-in fade-in">
              {/* Header Toolbar */}
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">Leads & Prospects</h2>
                  <p className="text-xs text-neutral-500">
                    Ingested from website inquiries, publications, and outbound campaigns
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <CRMViewSwitcher
                    currentView={leadViewMode}
                    onViewChange={setLeadViewMode}
                    availableViews={["table", "grid", "chart"]}
                  />

                  <CRMExportButton
                    filename="godigitify_crm_leads"
                    data={leads}
                    label="Export CSV"
                  />

                  <button
                    onClick={() => setShowAddLeadModal(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Lead</span>
                  </button>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="relative flex-1 w-full">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by prospect name, email, company, or service..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 bg-white text-xs text-neutral-900 focus:outline-none focus:border-[#47216B]"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <span className="text-xs font-semibold text-neutral-500">Status:</span>
                  <select
                    value={leadStatusFilter}
                    onChange={(e) => setLeadStatusFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-neutral-200 bg-white text-xs font-semibold text-neutral-800 focus:outline-none"
                  >
                    <option value="ALL">All Statuses ({leads.length})</option>
                    <option value={LeadStatus.NEW}>New</option>
                    <option value={LeadStatus.CONTACTED}>Contacted</option>
                    <option value={LeadStatus.INTERESTED}>Interested</option>
                    <option value={LeadStatus.COUNSELING_SCHEDULED}>Discovery Scheduled</option>
                    <option value={LeadStatus.FOLLOWUP_REQUIRED}>Follow-up Required</option>
                    <option value={LeadStatus.CONVERTED}>Converted</option>
                    <option value={LeadStatus.LOST}>Lost</option>
                  </select>
                </div>
              </div>

              {/* TABLE VIEW */}
              {leadViewMode === "table" && (
                <div className="rounded-2xl border border-neutral-200/80 bg-white shadow-xs overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] uppercase font-bold text-neutral-500 tracking-wider">
                        <th className="py-3.5 px-5">Lead / Company</th>
                        <th className="py-3.5 px-4">Service Offering</th>
                        <th className="py-3.5 px-4">Stage</th>
                        <th className="py-3.5 px-4">Score</th>
                        <th className="py-3.5 px-4">Account Executive</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {filteredLeads.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-12 text-center text-neutral-400">
                            <Users className="w-8 h-8 mx-auto text-neutral-300 mb-2" />
                            <p className="text-sm font-semibold text-neutral-700">No leads found matching criteria</p>
                            <p className="text-xs text-neutral-400 mt-1">Try adjusting your filters or create a new lead.</p>
                          </td>
                        </tr>
                      ) : (
                        filteredLeads.map((lead) => (
                          <tr
                            key={lead.id}
                            onClick={() => setSelectedLead(lead)}
                            className="hover:bg-purple-50/30 cursor-pointer transition-colors"
                          >
                            <td className="py-3.5 px-5">
                              <div className="font-bold text-neutral-900">{lead.name}</div>
                              <div className="text-[11px] text-neutral-500">{lead.email}</div>
                              {lead.company && (
                                <div className="text-[10px] text-purple-700 font-semibold">{lead.company}</div>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="font-semibold text-neutral-800">{lead.program}</span>
                              <div className="text-[10px] text-neutral-400">{lead.source}</div>
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                                  lead.status === LeadStatus.CONVERTED
                                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                    : lead.status === LeadStatus.NEW
                                    ? "bg-amber-50 text-amber-800 border border-amber-200"
                                    : "bg-purple-50 text-[#47216B] border border-purple-200"
                                }`}
                              >
                                {lead.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-neutral-900">{lead.score}</span>
                                <div className="w-12 h-1.5 rounded-full bg-neutral-200 overflow-hidden">
                                  <div
                                    className="h-full bg-[#47216B]"
                                    style={{ width: `${lead.score}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-neutral-700 font-medium">
                              {lead.assignedCounselor.name}
                            </td>
                            <td className="py-3.5 px-5 text-right">
                              <div
                                className="flex items-center justify-end gap-2"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  onClick={() => setShowCallModal(lead)}
                                  className="p-1.5 rounded-lg text-neutral-500 hover:text-[#47216B] hover:bg-purple-50 transition-colors"
                                  title="Log Phone Call"
                                >
                                  <Phone className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => setShowFollowupModal(lead)}
                                  className="p-1.5 rounded-lg text-neutral-500 hover:text-[#47216B] hover:bg-purple-50 transition-colors"
                                  title="Schedule Follow-up"
                                >
                                  <Clock className="w-3.5 h-3.5" />
                                </button>
                                {!lead.hasDeal && lead.status !== LeadStatus.CONVERTED && (
                                  <button
                                    onClick={() => {
                                      setShowConvertModal(lead);
                                      setConvertDealAmount(lead.totalFee || 75000);
                                    }}
                                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] uppercase shadow-xs transition-colors"
                                  >
                                    Convert to Deal
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {/* GRID VIEW */}
              {leadViewMode === "grid" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredLeads.map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer space-y-4"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-neutral-900">{lead.name}</h4>
                          <p className="text-xs text-neutral-500">{lead.email}</p>
                          {lead.company && (
                            <p className="text-xs text-[#47216B] font-semibold">{lead.company}</p>
                          )}
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-purple-50 text-[#47216B] border border-purple-200">
                          {lead.status}
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-neutral-50 text-xs space-y-1 text-neutral-600">
                        <div>Service: <span className="font-semibold text-neutral-900">{lead.program}</span></div>
                        <div>Origin: <span className="text-neutral-700">{lead.source}</span></div>
                        <div>Est. Value: <span className="font-bold text-[#47216B]">₹{lead.totalFee.toLocaleString()}</span></div>
                      </div>

                      <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs">
                        <span className="text-neutral-500">{lead.assignedCounselor.name}</span>
                        {!lead.hasDeal && lead.status !== LeadStatus.CONVERTED && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowConvertModal(lead);
                            }}
                            className="text-[#47216B] font-bold hover:underline"
                          >
                            Convert to Deal &rarr;
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 3: DEALS & 5-STAGE KANBAN */}
          {/* ========================================================= */}
          {activeTab === "deals" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">Deals & Visual Pipeline</h2>
                  <p className="text-xs text-neutral-500">
                    5-Stage weighted opportunity Kanban & expected revenue calculations
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <CRMViewSwitcher
                    currentView={dealViewMode}
                    onViewChange={setDealViewMode}
                    availableViews={["kanban", "table"]}
                  />

                  <CRMExportButton
                    filename="godigitify_crm_deals"
                    data={deals}
                    label="Export Deals"
                  />

                  <button
                    onClick={() => setShowAddDealModal(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Deal</span>
                  </button>
                </div>
              </div>

              {/* KANBAN VIEW */}
              {dealViewMode === "kanban" && (
                <CRMKanbanView<CrmDeal>
                  columns={dealKanbanColumns}
                  emptyMessage="No deals in this stage"
                  renderCard={(deal) => (
                    <div
                      onClick={() => setSelectedDeal(deal)}
                      className="p-4 rounded-xl bg-white border border-neutral-200/90 shadow-xs hover:shadow-md transition-all cursor-pointer space-y-2.5"
                    >
                      <div className="flex items-start justify-between">
                        <span className="text-xs font-bold text-neutral-900 leading-tight">
                          {deal.dealName}
                        </span>
                      </div>

                      <p className="text-[11px] text-neutral-500 truncate">
                        {deal.accountName} &bull; {deal.contactName}
                      </p>

                      <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                        <div>
                          <div className="text-xs font-extrabold text-[#47216B]">
                            ₹{deal.amount.toLocaleString()}
                          </div>
                          <div className="text-[10px] text-neutral-400">
                            Exp: ₹{deal.expectedRevenue.toLocaleString()}
                          </div>
                        </div>

                        {/* Stage Dropdown Selector for Fast Movement */}
                        <select
                          value={deal.stage}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => {
                            updateDealStage(
                              deal.id,
                              e.target.value as DealStage,
                              adminUser?.name || "Admin"
                            );
                            showToast(`Deal advanced to ${e.target.value}`);
                          }}
                          className="text-[10px] font-semibold bg-neutral-50 border border-neutral-200 rounded px-1.5 py-1 text-neutral-700"
                        >
                          <option value={DealStage.ON_HOLD}>20% On Hold</option>
                          <option value={DealStage.FOLLOW_UP_REQUIRED}>50% Proposal</option>
                          <option value={DealStage.WON}>100% Won</option>
                          <option value={DealStage.LOST}>0% Lost</option>
                          <option value={DealStage.DISQUALIFIED}>0% Disqualified</option>
                        </select>
                      </div>
                    </div>
                  )}
                />
              )}

              {/* TABLE VIEW */}
              {dealViewMode === "table" && (
                <div className="rounded-2xl border border-neutral-200/80 bg-white shadow-xs overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] uppercase font-bold text-neutral-500 tracking-wider">
                        <th className="py-3.5 px-5">Deal Name / Account</th>
                        <th className="py-3.5 px-4">Deal Amount</th>
                        <th className="py-3.5 px-4">Stage / Probability</th>
                        <th className="py-3.5 px-4">Expected Revenue</th>
                        <th className="py-3.5 px-4">Closing Date</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {filteredDeals.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-12 text-center text-neutral-400">
                            No deals in the pipeline yet.
                          </td>
                        </tr>
                      ) : (
                        filteredDeals.map((deal) => (
                          <tr key={deal.id} className="hover:bg-purple-50/30">
                            <td className="py-3.5 px-5">
                              <div className="font-bold text-neutral-900">{deal.dealName}</div>
                              <div className="text-[11px] text-neutral-500">{deal.accountName}</div>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-neutral-900">
                              ₹{deal.amount.toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-purple-50 text-[#47216B] border border-purple-200 uppercase">
                                {deal.stage} ({deal.probability}%)
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-emerald-700">
                              ₹{deal.expectedRevenue.toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4 text-neutral-600">{deal.closingDate}</td>
                            <td className="py-3.5 px-5 text-right">
                              <button
                                onClick={() => {
                                  deleteCrmDeal(deal.id);
                                  showToast("Deal removed.");
                                }}
                                className="p-1 rounded text-neutral-400 hover:text-rose-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 4: WORKQUEUE & TASKS */}
          {/* ========================================================= */}
          {activeTab === "workqueue" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">Daily Workqueue & Tasks</h2>
                  <p className="text-xs text-neutral-500">
                    Prioritized action center for follow-ups, calls, discovery sessions, and milestone reminders
                  </p>
                </div>

                <button
                  onClick={() => setShowAddTaskModal(true)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Task</span>
                </button>
              </div>

              {/* Summary KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-600">
                    Overdue Actions
                  </div>
                  <div className="text-2xl font-extrabold text-neutral-900 mt-1">
                    {overdueTasksCount}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-600">
                    Due Today
                  </div>
                  <div className="text-2xl font-extrabold text-neutral-900 mt-1">
                    {dueTodayTasksCount}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                    Total Tasks
                  </div>
                  <div className="text-2xl font-extrabold text-neutral-900 mt-1">
                    {tasks.length}
                  </div>
                </div>
              </div>

              {/* Tasks List */}
              <div className="rounded-2xl border border-neutral-200/80 bg-white shadow-xs overflow-hidden divide-y divide-neutral-100">
                {tasks.length === 0 ? (
                  <div className="py-12 text-center text-neutral-400">
                    <CheckSquare className="w-8 h-8 mx-auto text-neutral-300 mb-2" />
                    <p className="text-sm font-semibold text-neutral-700">All tasks completed!</p>
                    <p className="text-xs text-neutral-400 mt-1">
                      New tasks scheduled via follow-up will appear here.
                    </p>
                  </div>
                ) : (
                  tasks.map((task) => (
                    <div
                      key={task.id}
                      className="p-4 flex items-center justify-between hover:bg-neutral-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={task.isCompleted}
                          onChange={() => {
                            toggleTaskCompleted(task.id);
                            showToast("Task status updated.");
                          }}
                          className="w-4 h-4 rounded text-[#47216B] focus:ring-[#47216B] cursor-pointer"
                        />
                        <div>
                          <div
                            className={`text-xs font-bold text-neutral-900 ${
                              task.isCompleted ? "line-through text-neutral-400" : ""
                            }`}
                          >
                            {task.title}
                          </div>
                          <div className="text-[11px] text-neutral-500">
                            {task.type} &bull; Due: {task.dueDate} at {task.dueTime}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            task.priority === "urgent" || task.priority === "high"
                              ? "bg-rose-50 text-rose-700 border border-rose-200"
                              : "bg-neutral-100 text-neutral-600"
                          }`}
                        >
                          {task.priority}
                        </span>

                        <button
                          onClick={() => {
                            deleteCrmTask(task.id);
                            showToast("Task removed.");
                          }}
                          className="p-1 rounded text-neutral-400 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 5: CLIENT ACCOUNTS */}
          {/* ========================================================= */}
          {activeTab === "accounts" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">B2B Client Accounts</h2>
                  <p className="text-xs text-neutral-500">
                    Corporate organizations, enterprises, and institutions partnered with GoDigitify
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {accounts.length === 0 ? (
                  <div className="col-span-full py-12 text-center text-neutral-400 bg-white rounded-2xl border border-neutral-200">
                    <Building className="w-8 h-8 mx-auto text-neutral-300 mb-2" />
                    <p className="text-sm font-semibold text-neutral-700">No B2B accounts created yet</p>
                    <p className="text-xs text-neutral-400 mt-1">
                      Accounts are automatically provisioned when converting leads to deals.
                    </p>
                  </div>
                ) : (
                  accounts.map((acc) => (
                    <div
                      key={acc.id}
                      className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-neutral-900">{acc.name}</h4>
                          <p className="text-xs text-neutral-500">{acc.industry}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-purple-50 text-[#47216B] border border-purple-200">
                          {acc.tier}
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-neutral-50 text-xs text-neutral-600 space-y-1">
                        <div>Contact: <span className="font-semibold text-neutral-900">{acc.primaryContactName}</span></div>
                        <div>Email: <span className="text-neutral-700">{acc.primaryContactEmail}</span></div>
                        <div>Location: <span className="text-neutral-700">{acc.city}, {acc.country}</span></div>
                      </div>

                      <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs">
                        <span className="text-neutral-400">Total Deals Value</span>
                        <span className="font-bold text-[#47216B]">₹{acc.totalDealsValue.toLocaleString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 6: CAMPAIGNS & ROI */}
          {/* ========================================================= */}
          {activeTab === "campaigns" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">Campaigns & Marketing ROI</h2>
                  <p className="text-xs text-neutral-500">
                    Track ad spend vs actual pipeline revenue attribution
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {campaigns.length === 0 ? (
                  <div className="col-span-full py-12 text-center text-neutral-400 bg-white rounded-2xl border border-neutral-200">
                    <Megaphone className="w-8 h-8 mx-auto text-neutral-300 mb-2" />
                    <p className="text-sm font-semibold text-neutral-700">No active marketing campaigns</p>
                    <p className="text-xs text-neutral-400 mt-1">
                      Campaigns link directly to lead attribution in the CRM.
                    </p>
                  </div>
                ) : (
                  campaigns.map((camp) => (
                    <div
                      key={camp.id}
                      className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-neutral-900">{camp.name}</h4>
                          <span className="text-[11px] text-purple-700 font-semibold">{camp.type}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {camp.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-neutral-50 text-xs">
                        <div>
                          <span className="text-neutral-400 block text-[10px]">Actual Cost</span>
                          <span className="font-bold text-neutral-900">₹{camp.actualCost.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-neutral-400 block text-[10px]">Expected Rev</span>
                          <span className="font-bold text-emerald-700">₹{camp.expectedRevenue.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs">
                        <span className="text-neutral-500">{camp.leadsGenerated} Leads Ingested</span>
                        <span className="font-extrabold text-[#47216B]">ROI: +{camp.roi}%</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 7: DOCUMENTS VAULT */}
          {/* ========================================================= */}
          {activeTab === "documents" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">Enterprise Documents Vault</h2>
                  <p className="text-xs text-neutral-500">
                    Proposals, Statements of Work (SOWs), Master Services Agreements (MSAs), and NDAs
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200/80 bg-white shadow-xs overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] uppercase font-bold text-neutral-500 tracking-wider">
                      <th className="py-3.5 px-5">Document Title</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Associated Entity</th>
                      <th className="py-3.5 px-4">Uploaded By</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {documents.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-neutral-400">
                          <FileText className="w-8 h-8 mx-auto text-neutral-300 mb-2" />
                          <p className="text-sm font-semibold text-neutral-700">No documents uploaded yet</p>
                          <p className="text-xs text-neutral-400 mt-1">Client proposals and agreements will be stored here.</p>
                        </td>
                      </tr>
                    ) : (
                      documents.map((doc) => (
                        <tr key={doc.id} className="hover:bg-purple-50/30">
                          <td className="py-3.5 px-5 font-bold text-neutral-900">{doc.title}</td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-purple-50 text-[#47216B]">
                              {doc.category}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-neutral-700">{doc.relatedTo.recordTitle}</td>
                          <td className="py-3.5 px-4 text-neutral-500">{doc.uploadedBy}</td>
                          <td className="py-3.5 px-5 text-right">
                            <a
                              href={doc.downloadUrl || "#"}
                              className="text-xs font-bold text-[#47216B] hover:underline"
                            >
                              Download
                            </a>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 8: ACTIVITY AUDIT */}
          {/* ========================================================= */}
          {activeTab === "activities" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">CRM Activity Stream & Audit Trail</h2>
                  <p className="text-xs text-neutral-500">
                    Chronological audit log of all calls, emails, status shifts, and deal stage progressions
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs space-y-4">
                {activities.length === 0 ? (
                  <div className="py-12 text-center text-neutral-400">
                    <Activity className="w-8 h-8 mx-auto text-neutral-300 mb-2" />
                    <p className="text-sm font-semibold text-neutral-700">No activity recorded yet</p>
                  </div>
                ) : (
                  activities.map((act) => (
                    <div
                      key={act.id}
                      className="flex items-start gap-3.5 py-3 border-b border-neutral-100 last:border-b-0"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#47216B]/10 text-[#47216B] flex items-center justify-center shrink-0 mt-0.5">
                        <Activity className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-neutral-900">{act.title}</span>
                          <span className="text-[10px] text-neutral-400 font-mono">
                            {new Date(act.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-600 mt-0.5">{act.details}</p>
                        <span className="text-[10px] text-neutral-400 block mt-1">
                          Action by: <span className="font-semibold text-neutral-700">{act.performedBy}</span>
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================= */}
      {/* MODAL: NEW LEAD */}
      {/* ========================================================= */}
      {showAddLeadModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-neutral-900">Create New CRM Prospect</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveCrmLead(newLead);
                setShowAddLeadModal(false);
                showToast("Lead added to CRM.");
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-semibold mb-1">Prospect Name</label>
                <input
                  type="text"
                  required
                  value={newLead.name}
                  onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                  placeholder="e.g. Dr. Rajesh Sharma"
                  className="w-full p-2.5 rounded-lg border border-neutral-200"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={newLead.email}
                  onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                  placeholder="rajesh@enterprise.com"
                  className="w-full p-2.5 rounded-lg border border-neutral-200"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Company / Organization</label>
                <input
                  type="text"
                  value={newLead.company}
                  onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                  placeholder="e.g. Apex Health Systems"
                  className="w-full p-2.5 rounded-lg border border-neutral-200"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Service Offering</label>
                <select
                  value={newLead.program}
                  onChange={(e) => setNewLead({ ...newLead, program: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-neutral-200"
                >
                  <option value="AI & Agentic Engineering">AI & Agentic Engineering</option>
                  <option value="Custom Software Engineering">Custom Software Engineering</option>
                  <option value="Cloud Modernization & DevOps">Cloud Modernization & DevOps</option>
                  <option value="Digital Brand Engineering™">Digital Brand Engineering™</option>
                  <option value="Real-Time Data Pipelines">Real-Time Data Pipelines</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddLeadModal(false)}
                  className="px-4 py-2 rounded-lg border border-neutral-200 font-semibold text-neutral-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#47216B] text-white font-bold"
                >
                  Save Prospect
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: 1-CLICK CONVERT LEAD TO DEAL */}
      {/* ========================================================= */}
      {showConvertModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-neutral-900">
              Convert {showConvertModal.name} to Deal
            </h3>
            <p className="text-xs text-neutral-500">
              This will automatically advance the prospect, create a pipeline opportunity, calculate probability-weighted revenue, and provision a B2B Account record.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Estimated Deal Value (₹)</label>
                <input
                  type="number"
                  value={convertDealAmount}
                  onChange={(e) => setConvertDealAmount(Number(e.target.value))}
                  className="w-full p-2.5 rounded-lg border border-neutral-200 text-sm font-bold text-[#47216B]"
                />
              </div>

              <div className="p-3 rounded-xl bg-purple-50 text-[11px] text-purple-900 space-y-1">
                <div>Initial Stage: <strong>Proposal Review (50% Probability)</strong></div>
                <div>Expected Revenue: <strong>₹{Math.round(convertDealAmount * 0.5).toLocaleString()}</strong></div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowConvertModal(null)}
                  className="px-4 py-2 rounded-lg border border-neutral-200 font-semibold text-neutral-600"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    convertLeadToDeal(showConvertModal.id, {
                      amount: convertDealAmount,
                      dealOwner: adminUser?.name || "Kaushal Kumar",
                    });
                    setShowConvertModal(null);
                    showToast("Lead successfully converted to Deal & Account!");
                  }}
                  className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs cursor-pointer"
                >
                  Confirm & Convert
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: LOG CALL */}
      {/* ========================================================= */}
      {showCallModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-neutral-900">
              Log Call: {showCallModal.name}
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Call Outcome</label>
                <select
                  value={callOutcome}
                  onChange={(e) => setCallOutcome(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-neutral-200"
                >
                  <option value="Connected">Connected & Requirements Discussed</option>
                  <option value="Callback Requested">Callback Requested</option>
                  <option value="Busy">Busy / Voicemail</option>
                  <option value="Wrong Number">Wrong Number</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Call Notes / Summary</label>
                <textarea
                  rows={3}
                  value={callNotes}
                  onChange={(e) => setCallNotes(e.target.value)}
                  placeholder="Enter key technical requirements or next milestones discussed..."
                  className="w-full p-2.5 rounded-lg border border-neutral-200"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCallModal(null)}
                  className="px-4 py-2 rounded-lg border border-neutral-200 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    logLeadCall(showCallModal.id, {
                      outcome: callOutcome,
                      notes: callNotes,
                      durationMinutes: callDuration,
                      performedBy: adminUser?.name || "Kaushal Kumar",
                    });
                    setShowCallModal(null);
                    setCallNotes("");
                    showToast("Call logged to timeline.");
                  }}
                  className="px-4 py-2 rounded-lg bg-[#47216B] text-white font-bold"
                >
                  Save Call
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: SCHEDULE FOLLOW-UP */}
      {/* ========================================================= */}
      {showFollowupModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-neutral-900">
              Schedule Follow-up: {showFollowupModal.name}
            </h3>
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Date</label>
                  <input
                    type="date"
                    value={followupDate}
                    onChange={(e) => setFollowupDate(e.target.value)}
                    className="w-full p-2 rounded-lg border border-neutral-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Time</label>
                  <input
                    type="text"
                    value={followupTime}
                    onChange={(e) => setFollowupTime(e.target.value)}
                    className="w-full p-2 rounded-lg border border-neutral-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Agenda / Follow-up Notes</label>
                <textarea
                  rows={3}
                  value={followupNotes}
                  onChange={(e) => setFollowupNotes(e.target.value)}
                  placeholder="Review revised quote and confirm kickoff milestone..."
                  className="w-full p-2.5 rounded-lg border border-neutral-200"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowFollowupModal(null)}
                  className="px-4 py-2 rounded-lg border border-neutral-200 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    scheduleLeadFollowup(showFollowupModal.id, {
                      date: followupDate,
                      time: followupTime,
                      notes: followupNotes,
                    });
                    setShowFollowupModal(null);
                    setFollowupNotes("");
                    showToast("Follow-up scheduled and task assigned!");
                  }}
                  className="px-4 py-2 rounded-lg bg-[#47216B] text-white font-bold"
                >
                  Confirm Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* DRAWER: LEAD 360° PROFILE */}
      {/* ========================================================= */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-lg bg-white h-full shadow-2xl p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
            <div className="space-y-6">
              <div className="flex items-start justify-between border-b border-neutral-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-neutral-900">{selectedLead.name}</h3>
                  <p className="text-xs text-neutral-500">{selectedLead.email} &bull; {selectedLead.phone}</p>
                  {selectedLead.company && (
                    <p className="text-xs text-[#47216B] font-semibold mt-0.5">{selectedLead.company}</p>
                  )}
                </div>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="p-1 rounded-lg text-neutral-400 hover:text-neutral-900"
                >
                  ✕
                </button>
              </div>

              {/* Status & Pipeline Stage Controls */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-neutral-400 font-semibold mb-1">Status</label>
                  <select
                    value={selectedLead.status}
                    onChange={(e) => {
                      const updated = updateLeadStatus(selectedLead.id, e.target.value as LeadStatus);
                      if (updated) setSelectedLead({ ...updated });
                      showToast(`Status changed to ${e.target.value}`);
                    }}
                    className="w-full p-2 rounded-lg border border-neutral-200 font-bold text-[#47216B]"
                  >
                    <option value={LeadStatus.NEW}>New</option>
                    <option value={LeadStatus.CONTACTED}>Contacted</option>
                    <option value={LeadStatus.INTERESTED}>Interested</option>
                    <option value={LeadStatus.COUNSELING_SCHEDULED}>Discovery Scheduled</option>
                    <option value={LeadStatus.FOLLOWUP_REQUIRED}>Follow-up Required</option>
                    <option value={LeadStatus.CONVERTED}>Converted</option>
                    <option value={LeadStatus.LOST}>Lost</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-400 font-semibold mb-1">Pipeline Stage</label>
                  <select
                    value={selectedLead.pipelineStage}
                    onChange={(e) => {
                      const updated = updateLeadStage(selectedLead.id, e.target.value as PipelineStage);
                      if (updated) setSelectedLead({ ...updated });
                      showToast(`Stage changed to ${e.target.value}`);
                    }}
                    className="w-full p-2 rounded-lg border border-neutral-200 font-semibold text-neutral-800"
                  >
                    <option value={PipelineStage.NEW_INQUIRY}>New Inquiry</option>
                    <option value={PipelineStage.CONTACTED}>Contacted</option>
                    <option value={PipelineStage.COUNSELING}>Technical Discovery</option>
                    <option value={PipelineStage.APPLICATION_STARTED}>Scoping</option>
                    <option value={PipelineStage.APPLICATION_SUBMITTED}>Proposal Sent</option>
                    <option value={PipelineStage.ENROLLED}>Contract Won</option>
                    <option value={PipelineStage.LOST}>Lost</option>
                  </select>
                </div>
              </div>

              {/* Key Details Card */}
              <div className="p-4 rounded-xl bg-neutral-50 text-xs space-y-2 text-neutral-700">
                <div>Program / Service: <strong className="text-neutral-900">{selectedLead.program}</strong></div>
                <div>Origin Channel: <strong>{selectedLead.source}</strong></div>
                <div>Account Executive: <strong>{selectedLead.assignedCounselor.name}</strong></div>
                <div>Est. Deal Value: <strong className="text-[#47216B]">₹{selectedLead.totalFee.toLocaleString()}</strong></div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => setShowCallModal(selectedLead)}
                  className="flex-1 py-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 font-semibold text-xs text-neutral-700 flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Log Call</span>
                </button>
                <button
                  onClick={() => setShowFollowupModal(selectedLead)}
                  className="flex-1 py-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 font-semibold text-xs text-neutral-700 flex items-center justify-center gap-1.5"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Follow-up</span>
                </button>
                {!selectedLead.hasDeal && selectedLead.status !== LeadStatus.CONVERTED && (
                  <button
                    onClick={() => {
                      setShowConvertModal(selectedLead);
                      setConvertDealAmount(selectedLead.totalFee || 75000);
                    }}
                    className="flex-1 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                  >
                    Convert
                  </button>
                )}
              </div>

              {/* Notes Stream */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider">
                  Notes & Discussion Stream
                </h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={leadNoteDraft}
                    onChange={(e) => setLeadNoteDraft(e.target.value)}
                    placeholder="Add meeting note or comment..."
                    className="flex-1 p-2 rounded-lg border border-neutral-200 text-xs"
                  />
                  <button
                    onClick={() => {
                      if (!leadNoteDraft.trim()) return;
                      const updated = addLeadNote(
                        selectedLead.id,
                        leadNoteDraft,
                        adminUser?.name || "Kaushal Kumar"
                      );
                      if (updated) setSelectedLead({ ...updated });
                      setLeadNoteDraft("");
                      showToast("Note added.");
                    }}
                    className="px-3 py-2 rounded-lg bg-[#47216B] text-white text-xs font-bold"
                  >
                    Post
                  </button>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {selectedLead.notes?.map((n) => (
                    <div key={n.id} className="p-3 rounded-xl bg-purple-50/50 border border-purple-100/60 text-xs space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-neutral-400">
                        <span className="font-semibold text-[#47216B]">{n.author}</span>
                        <span>{new Date(n.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="text-neutral-700">{n.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-100 flex justify-between items-center">
              <button
                onClick={() => {
                  deleteCrmLead(selectedLead.id);
                  setSelectedLead(null);
                  showToast("Lead removed from CRM.");
                }}
                className="text-xs font-semibold text-rose-600 hover:underline flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Lead</span>
              </button>

              <button
                onClick={() => setSelectedLead(null)}
                className="px-4 py-2 rounded-lg bg-neutral-100 text-xs font-bold text-neutral-700"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

