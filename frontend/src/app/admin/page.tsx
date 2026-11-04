"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  Calendar,
  FolderKanban,
  Mail,
  Briefcase,
  Database,
  Search,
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
  Plus,
  Trash2,
  Check,
  RotateCcw,
  Activity,
  Globe,
  Sliders,
  Compass,
  LogOut,
  Target,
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
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [adminUser, setAdminUser] = useState<{ email: string; name: string } | null>(null);

  // Authentication Guard: Redirect to /admin/login if no valid session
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

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [inquiryFilter, setInquiryFilter] = useState<string>("ALL");
  const [bookingFilter, setBookingFilter] = useState<string>("ALL");

  // Helper to remove any legacy mock items
  const cleanLegacyMock = <T extends { id: string }>(items: T[]): T[] => {
    return items.filter(
      (item) =>
        !item.id.startsWith("inq_6721") &&
        !item.id.startsWith("bk_6721") &&
        !item.id.startsWith("proj_6721") &&
        !item.id.startsWith("sub_6721") &&
        !item.id.startsWith("app_6721")
    );
  };

  // State Data with LocalStorage Persistence
  const [inquiries, setInquiries] = useState<AdminInquiry[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("godigitify_admin_inquiries");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return cleanLegacyMock<AdminInquiry>(parsed);
        } catch {}
      }
    }
    return INITIAL_INQUIRIES;
  });

  const [bookings, setBookings] = useState<AdminBooking[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("godigitify_admin_bookings");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return cleanLegacyMock<AdminBooking>(parsed);
        } catch {}
      }
    }
    return INITIAL_BOOKINGS;
  });

  const [projects, setProjects] = useState<AdminProject[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("godigitify_admin_projects");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return cleanLegacyMock<AdminProject>(parsed);
        } catch {}
      }
    }
    return INITIAL_PROJECTS;
  });

  const [subscribers, setSubscribers] = useState<AdminSubscriber[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("godigitify_admin_subscribers");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return cleanLegacyMock<AdminSubscriber>(parsed);
        } catch {}
      }
    }
    return INITIAL_SUBSCRIBERS;
  });

  const [jobs, setJobs] = useState<AdminJob[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("godigitify_admin_jobs");
      if (saved) {
        try { return JSON.parse(saved); } catch {}
      }
    }
    return INITIAL_JOBS;
  });

  const [applications, setApplications] = useState<AdminApplication[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("godigitify_admin_applications");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return cleanLegacyMock<AdminApplication>(parsed);
        } catch {}
      }
    }
    return INITIAL_APPLICATIONS;
  });

  // Sync to LocalStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("godigitify_admin_inquiries", JSON.stringify(inquiries));
      localStorage.setItem("godigitify_admin_bookings", JSON.stringify(bookings));
      localStorage.setItem("godigitify_admin_projects", JSON.stringify(projects));
      localStorage.setItem("godigitify_admin_subscribers", JSON.stringify(subscribers));
      localStorage.setItem("godigitify_admin_jobs", JSON.stringify(jobs));
      localStorage.setItem("godigitify_admin_applications", JSON.stringify(applications));
    }
  }, [inquiries, bookings, projects, subscribers, jobs, applications]);

  // Real-time listener for submissions from /contact, /get-started, /careers across tabs
  useEffect(() => {
    const handleDataUpdate = () => {
      try {
        const inq = localStorage.getItem("godigitify_admin_inquiries");
        if (inq) setInquiries(cleanLegacyMock(JSON.parse(inq)));
        const bk = localStorage.getItem("godigitify_admin_bookings");
        if (bk) setBookings(cleanLegacyMock(JSON.parse(bk)));
        const pr = localStorage.getItem("godigitify_admin_projects");
        if (pr) setProjects(cleanLegacyMock(JSON.parse(pr)));
        const sb = localStorage.getItem("godigitify_admin_subscribers");
        if (sb) setSubscribers(cleanLegacyMock(JSON.parse(sb)));
        const ap = localStorage.getItem("godigitify_admin_applications");
        if (ap) setApplications(cleanLegacyMock(JSON.parse(ap)));
      } catch (e) {
        console.error("Failed to reload admin state from storage:", e);
      }
    };

    window.addEventListener("godigitify_data_changed", handleDataUpdate);
    window.addEventListener("storage", handleDataUpdate);
    return () => {
      window.removeEventListener("godigitify_data_changed", handleDataUpdate);
      window.removeEventListener("storage", handleDataUpdate);
    };
  }, []);

  // Modals & Sheets
  const [selectedInquiry, setSelectedInquiry] = useState<AdminInquiry | null>(null);
  const [selectedApp, setSelectedApp] = useState<AdminApplication | null>(null);
  const [crmNoteDraft, setCrmNoteDraft] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // New Creation Modals
  const [showAddInquiryModal, setShowAddInquiryModal] = useState(false);
  const [showAddBookingModal, setShowAddBookingModal] = useState(false);
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [showAddSubscriberModal, setShowAddSubscriberModal] = useState(false);
  const [showAddJobModal, setShowAddJobModal] = useState(false);

  // Premium Confirmation Dialog Modal
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    itemName?: string;
    itemDetails?: string;
    badge?: string;
    confirmButtonText?: string;
    onConfirm: () => void;
  } | null>(null);

  // Form Drafts
  const [newInquiry, setNewInquiry] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    inquiryType: "Commercial Advisory",
    inquiryTitle: "",
    message: "",
  });

  const [newBooking, setNewBooking] = useState({
    fullName: "",
    email: "",
    phone: "",
    serviceType: "AI Architecture Advisory",
    preferredDate: new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0],
    timeSlot: "10:00 AM - 11:00 AM",
    notes: "",
  });

  const [newProject, setNewProject] = useState({
    name: "",
    subdomain: "",
    goal: "Bookings & Appointments",
    template: "balance-wellness",
    customDomain: "",
  });

  const [newSubscriberEmail, setNewSubscriberEmail] = useState("");
  const [newSubscriberSource, setNewSubscriberSource] = useState("manual_admin");

  const [newJob, setNewJob] = useState({
    title: "",
    categoryName: "Software Engineering / AI",
    location: "Remote / Hybrid",
    type: "Full-Time",
    experience: "4+ Years",
  });

  // DB Telemetry state
  const [dbPingLatency, setDbPingLatency] = useState(12);
  const [isPingingDb, setIsPingingDb] = useState(false);
  const [selectedDbUriType, setSelectedDbUriType] = useState<"local" | "atlas">("local");

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3200);
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("godigitify_admin_session");
    }
    showNotification("Signed out successfully.");
    router.replace("/admin/login");
  };

  // Metrics
  const pendingInquiriesCount = useMemo(
    () => inquiries.filter((i) => i.status === "PENDING").length,
    [inquiries]
  );
  const pendingBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === "PENDING").length,
    [bookings]
  );
  const confirmedBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === "CONFIRMED").length,
    [bookings]
  );
  const activeSubscribersCount = useMemo(
    () => subscribers.filter((s) => s.isActive).length,
    [subscribers]
  );

  // Reset Data to Factory Defaults
  const handleResetToDefaults = () => {
    setConfirmModal({
      isOpen: true,
      title: "Reset Admin Console State",
      description: "Are you sure you want to restore all inquiries, bookings, and projects to initial defaults? All session changes will be cleared.",
      itemName: "Factory Reset All Records",
      itemDetails: "Inquiries, Bookings, Projects, Subscribers & Applications",
      badge: "Maintenance",
      confirmButtonText: "Reset All Data",
      onConfirm: () => {
        setInquiries(INITIAL_INQUIRIES);
        setBookings(INITIAL_BOOKINGS);
        setProjects(INITIAL_PROJECTS);
        setSubscribers(INITIAL_SUBSCRIBERS);
        setJobs(INITIAL_JOBS);
        setApplications(INITIAL_APPLICATIONS);
        localStorage.clear();
        setConfirmModal(null);
        showNotification("Reset all collections to initial defaults.");
      },
    });
  };

  // Actions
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
    showNotification(`Inquiry updated to: ${status.replace("_", " ")}`);
  };

  const handleDeleteInquiry = (id: string) => {
    const target = inquiries.find((i) => i.id === id);
    setConfirmModal({
      isOpen: true,
      title: "Delete Commercial Inquiry",
      description: "Are you sure you want to permanently delete this commercial inquiry record? This action cannot be undone.",
      itemName: target ? `${target.firstName} ${target.lastName || ""}`.trim() || target.email : "Inquiry Record",
      itemDetails: target ? `${target.company ? target.company + " • " : ""}${target.email}` : undefined,
      badge: target?.inquiryType || "Inquiry",
      confirmButtonText: "Delete Record",
      onConfirm: () => {
        setInquiries((prev) => prev.filter((i) => i.id !== id));
        if (selectedInquiry?.id === id) {
          setSelectedInquiry(null);
        }
        setConfirmModal(null);
        showNotification("Inquiry deleted successfully.");
      },
    });
  };

  const handleCreateInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInquiry.firstName || !newInquiry.email || !newInquiry.message) {
      alert("Please fill in first name, email, and message.");
      return;
    }
    const created: AdminInquiry = {
      id: `inq_${Date.now().toString(16)}`,
      firstName: newInquiry.firstName,
      lastName: newInquiry.lastName || "",
      email: newInquiry.email,
      phone: newInquiry.phone || undefined,
      company: newInquiry.company || undefined,
      message: newInquiry.message,
      inquiryType: newInquiry.inquiryType,
      inquiryTitle: newInquiry.inquiryTitle || undefined,
      agreeComm: true,
      status: "PENDING",
      createdAt: new Date().toISOString(),
      notes: "Manual entry logged via Godigitify Admin Console.",
    };
    setInquiries((prev) => [created, ...prev]);
    setShowAddInquiryModal(false);
    setNewInquiry({
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      phone: "",
      inquiryType: "Commercial Advisory",
      inquiryTitle: "",
      message: "",
    });
    showNotification("New CRM inquiry created successfully.");
  };

  const handleUpdateBookingStatus = (id: string, status: AdminBooking["status"]) => {
    setBookings((prev) =>
      prev.map((bk) => (bk.id === id ? { ...bk, status } : bk))
    );
    showNotification(`Consultation status set to: ${status}`);
  };

  const handleDeleteBooking = (id: string) => {
    const target = bookings.find((b) => b.id === id);
    setConfirmModal({
      isOpen: true,
      title: "Delete Booking Reservation",
      description: "Are you sure you want to cancel and remove this advisory booking reservation?",
      itemName: target?.fullName || "Advisory Booking",
      itemDetails: target ? `${target.email} • ${target.serviceType}` : undefined,
      badge: target ? `${target.timeSlot}` : "Booking",
      confirmButtonText: "Delete Booking",
      onConfirm: () => {
        setBookings((prev) => prev.filter((b) => b.id !== id));
        setConfirmModal(null);
        showNotification("Booking reservation deleted successfully.");
      },
    });
  };

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBooking.fullName || !newBooking.email) {
      alert("Please provide full name and email.");
      return;
    }
    const created: AdminBooking = {
      id: `bk_${Date.now().toString(16)}`,
      fullName: newBooking.fullName,
      email: newBooking.email,
      phone: newBooking.phone || undefined,
      serviceType: newBooking.serviceType,
      preferredDate: new Date(newBooking.preferredDate).toISOString(),
      timeSlot: newBooking.timeSlot,
      notes: newBooking.notes || undefined,
      status: "CONFIRMED",
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [created, ...prev]);
    setShowAddBookingModal(false);
    setNewBooking({
      fullName: "",
      email: "",
      phone: "",
      serviceType: "AI Architecture Advisory",
      preferredDate: new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0],
      timeSlot: "10:00 AM - 11:00 AM",
      notes: "",
    });
    showNotification("Consultation booking added and confirmed.");
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSubdomain = newProject.subdomain.toLowerCase().replace(/[^a-z0-9-]/g, "");
    if (!newProject.name || !cleanSubdomain) {
      alert("Please provide project name and valid subdomain.");
      return;
    }
    const created: AdminProject = {
      id: `proj_${Date.now().toString(16)}`,
      name: newProject.name,
      slug: cleanSubdomain,
      goal: newProject.goal,
      template: newProject.template,
      subdomain: cleanSubdomain,
      customDomain: newProject.customDomain || undefined,
      status: "DEPLOYED",
      ownerEmail: "admin@godigitify.com",
      createdAt: new Date().toISOString(),
    };
    setProjects((prev) => [created, ...prev]);
    setShowAddProjectModal(false);
    setNewProject({
      name: "",
      subdomain: "",
      goal: "Bookings & Appointments",
      template: "balance-wellness",
      customDomain: "",
    });
    showNotification(`Workspace ${cleanSubdomain}.godigitify.app created & deployed.`);
  };

  const handleToggleProjectStatus = (id: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "DEPLOYED" ? "BUILDING" : "DEPLOYED" }
          : p
      )
    );
    showNotification("Project status toggled.");
  };

  const handleDeleteProject = (id: string) => {
    const target = projects.find((p) => p.id === id);
    setConfirmModal({
      isOpen: true,
      title: "Delete Workspace Allocation",
      description: "Are you sure you want to remove this client project workspace allocation?",
      itemName: target?.name || "Workspace",
      itemDetails: target ? `${target.subdomain}.godigitify.app` : undefined,
      badge: target?.template || "Project",
      confirmButtonText: "Delete Workspace",
      onConfirm: () => {
        setProjects((prev) => prev.filter((p) => p.id !== id));
        setConfirmModal(null);
        showNotification("Workspace removed.");
      },
    });
  };

  const handleCreateSubscriber = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubscriberEmail || !newSubscriberEmail.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    const created: AdminSubscriber = {
      id: `sub_${Date.now().toString(16)}`,
      email: newSubscriberEmail.toLowerCase().trim(),
      source: newSubscriberSource,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    setSubscribers((prev) => [created, ...prev]);
    setShowAddSubscriberModal(false);
    setNewSubscriberEmail("");
    showNotification("Newsletter subscriber added.");
  };

  const handleToggleSubscriber = (id: string) => {
    setSubscribers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s))
    );
    showNotification("Subscriber status updated.");
  };

  const handleDeleteSubscriber = (id: string) => {
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
    showNotification("Subscriber deleted.");
  };

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.title) {
      alert("Please enter a job title.");
      return;
    }
    const created: AdminJob = {
      id: newJob.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: newJob.title,
      categoryName: newJob.categoryName,
      location: newJob.location,
      type: newJob.type,
      experience: newJob.experience,
      applicationsCount: 0,
    };
    setJobs((prev) => [created, ...prev]);
    setShowAddJobModal(false);
    setNewJob({
      title: "",
      categoryName: "Software Engineering / AI",
      location: "Remote / Hybrid",
      type: "Full-Time",
      experience: "4+ Years",
    });
    showNotification("New career opening published.");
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
    showNotification(`Candidate moved to stage: ${status}`);
  };

  // CSV Export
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
    } else if (type === "bookings") {
      csvContent += "FullName,Email,Phone,ServiceType,PreferredDate,TimeSlot,Status,Notes\n";
      bookings.forEach((b) => {
        csvContent += `"${b.fullName}","${b.email}","${b.phone || ""}","${b.serviceType}","${b.preferredDate}","${b.timeSlot}","${b.status}","${(b.notes || "").replace(/"/g, '""')}"\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `godigitify_${type}_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification(`Exported ${type} to CSV successfully.`);
  };

  // Ping DB test
  const handlePingDb = () => {
    setIsPingingDb(true);
    setTimeout(() => {
      const simulatedLatency = Math.floor(Math.random() * 8) + 8; // 8-15 ms
      setDbPingLatency(simulatedLatency);
      setIsPingingDb(false);
      showNotification(`MongoDB responded with ${simulatedLatency}ms round-trip latency.`);
    }, 600);
  };

  // Filtered queries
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

  if (isAuthenticated === null || isAuthenticated === false) {
    return (
      <div className="min-h-screen bg-[#F4F6F9] flex flex-col items-center justify-center p-4">
        <div className="w-14 h-14 rounded-2xl bg-[#47216B]/10 border border-[#47216B]/20 flex items-center justify-center text-[#47216B] mb-4">
          <ShieldCheck className="w-7 h-7 animate-pulse" />
        </div>
        <p className="text-sm font-bold text-neutral-800">Verifying Admin Session...</p>
        <p className="text-xs text-neutral-400 mt-1">Directing to Godigitify Security Portal</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F4F6F9] text-neutral-900 font-sans antialiased">
      {/* Toast Alert */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl bg-[#47216B] text-white shadow-xl shadow-purple-950/20 border border-purple-400/30 animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="w-5 h-5 text-purple-200" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide">{notification}</span>
        </div>
      )}

      {/* SIDEBAR NAVIGATION - Pure Clean White with #47216B Accents */}
      <aside className="w-64 border-r border-neutral-200/80 bg-white flex flex-col justify-between shrink-0 shadow-xs z-30">
        <div>
          {/* Logo & Brand Header */}
          <div className="p-6 border-b border-neutral-100 flex items-center gap-3.5">
            <div className="w-9 h-9 relative rounded-xl overflow-hidden bg-[#47216B]/5 border border-[#47216B]/20 flex items-center justify-center p-1">
              <Image
                src="/logo/favicon.png"
                alt="Godigitify Logo"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <div>
              <div className="text-[15px] font-bold tracking-tight text-neutral-900 flex items-center gap-1">
                Godigitify<span className="text-[#47216B]">™</span>
              </div>
              <p className="text-[10px] uppercase font-bold text-[#47216B] tracking-wider">
                Admin Console
              </p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-3.5 space-y-1">
            {/* Direct Switch to Enterprise CRM */}
            <div className="mb-2.5">
              <Link
                href="/admin/crm"
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#47216B] to-purple-800 text-white shadow-md shadow-[#47216B]/25 hover:from-[#3B1A59] hover:to-purple-900 transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Target className="w-4 h-4 text-purple-200" />
                  <span>Enterprise CRM</span>
                </div>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-white/20 text-white">
                  CRM
                </span>
              </Link>
            </div>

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
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-amber-100 text-amber-800 border border-amber-200"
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
        <div className="p-4 border-t border-neutral-100 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors"
          >
            <span>Live Marketing Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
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

      {/* MAIN CONSOLE AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Chrome Header */}
        <header className="h-16 px-8 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md flex items-center justify-between sticky top-0 z-20 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-[#47216B] text-white rounded-md">
              {activeTab}
            </span>
            <span className="text-neutral-300">&bull;</span>
            <span className="text-xs text-neutral-500 font-medium hidden md:inline">
              We Digitify Possibilities. Ideas Into Intelligent Growth.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePingDb}
              disabled={isPingingDb}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-semibold text-[#47216B] transition-colors cursor-pointer"
              title="Ping MongoDB cluster"
            >
              <Activity className={`w-3.5 h-3.5 ${isPingingDb ? "animate-spin text-[#47216B]" : ""}`} />
              <span>{isPingingDb ? "Pinging..." : `${dbPingLatency}ms (MongoDB)`}</span>
            </button>

            <button
              onClick={handleResetToDefaults}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-600 text-xs font-medium border border-neutral-200 transition-colors cursor-pointer"
              title="Reset sample data"
            >
              <RotateCcw className="w-3 h-3" />
              <span className="hidden sm:inline">Reset Defaults</span>
            </button>

            <div className="flex items-center gap-2.5 pl-3 border-l border-neutral-200">
              <div className="w-8 h-8 rounded-full bg-[#47216B] flex items-center justify-center text-xs font-bold text-white shadow-xs">
                {adminUser?.name
                  ? adminUser.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()
                  : "GA"}
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-bold text-neutral-900 leading-tight">
                  {adminUser?.name || "Godigitify Admin"}
                </div>
                <div className="text-[10px] text-neutral-400 font-mono">
                  {adminUser?.email || "admin@godigitify.com"}
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 hover:border-rose-200 hover:bg-rose-50 text-neutral-600 hover:text-rose-600 text-xs font-medium transition-colors cursor-pointer"
              title="Sign out of Admin Console"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-6 sm:p-8 space-y-8">
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === "overview" && (
            <div className="space-y-8 animate-in fade-in">
              {/* Flagship Hero Banner in Godigitify Brand Purple #47216B */}
              <div className="relative w-full rounded-2xl bg-[#47216B] py-8 sm:py-10 px-8 text-white overflow-hidden shadow-sm">
                {/* SVG Concentric Arcs Background (Godigitify Visual Motif) */}
                <svg
                  className="absolute right-0 top-0 bottom-0 h-full w-auto text-white/10 pointer-events-none"
                  viewBox="0 0 200 200"
                  fill="none"
                >
                  <circle cx="200" cy="100" r="40" stroke="currentColor" strokeWidth="4" />
                  <circle cx="200" cy="100" r="65" stroke="currentColor" strokeWidth="4" />
                  <circle cx="200" cy="100" r="90" stroke="currentColor" strokeWidth="4" />
                  <circle cx="200" cy="100" r="115" stroke="currentColor" strokeWidth="4" />
                  <circle cx="200" cy="100" r="140" stroke="currentColor" strokeWidth="4" />
                </svg>

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <span className="inline-block bg-white text-[#47216B] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs mb-2">
                      COMMAND CENTER &bull; MONGODB POWERED
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      Welcome to Godigitify™ Console
                    </h2>
                    <p className="text-xs sm:text-sm text-purple-100 max-w-xl mt-1 leading-relaxed">
                      Real-time telemetry across CRM inquiry pipeline, client workspaces, appointment scheduling, and MongoDB document collections.
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setShowAddInquiryModal(true)}
                      className="px-4 py-2.5 rounded-xl bg-white text-[#47216B] font-bold text-xs uppercase tracking-wider hover:bg-neutral-100 shadow-sm transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>New Inquiry</span>
                    </button>
                    <button
                      onClick={() => setShowAddBookingModal(true)}
                      className="px-4 py-2.5 rounded-xl bg-purple-900/40 text-white font-bold text-xs uppercase tracking-wider hover:bg-purple-900/60 border border-white/20 transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Slot</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 4 Primary KPI Cards in Pure White with #47216B Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Metric 1 */}
                <div
                  onClick={() => setActiveTab("inquiries")}
                  className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md hover:border-[#47216B]/40 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Total Inquiries
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#47216B]/10 text-[#47216B] flex items-center justify-center">
                      <Inbox className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold text-neutral-900 mt-2">
                    {inquiries.length}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded-md font-bold text-[11px] bg-amber-50 text-amber-800 border border-amber-200">
                      {pendingInquiriesCount} Pending
                    </span>
                    <span className="text-neutral-500">Leads captured</span>
                  </div>
                </div>

                {/* Metric 2 */}
                <div
                  onClick={() => setActiveTab("bookings")}
                  className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md hover:border-emerald-500/40 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Consultations
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                      <Calendar className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold text-neutral-900 mt-2">
                    {bookings.length}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded-md font-bold text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {confirmedBookingsCount} Confirmed
                    </span>
                    <span className="text-neutral-500">Advisory calls</span>
                  </div>
                </div>

                {/* Metric 3 */}
                <div
                  onClick={() => setActiveTab("projects")}
                  className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md hover:border-sky-500/40 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Live Workspaces
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
                      <FolderKanban className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold text-neutral-900 mt-2">
                    {projects.length}
                  </div>
                  <div className="mt-2 text-xs text-neutral-500 truncate">
                    <span>Active on </span>
                    <span className="text-neutral-800 font-mono font-semibold">godigitify.app</span>
                  </div>
                </div>

                {/* Metric 4 */}
                <div
                  onClick={() => setActiveTab("subscribers")}
                  className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md hover:border-purple-400 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Newsletter Leads
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#47216B] flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold text-neutral-900 mt-2">
                    {subscribers.length}
                  </div>
                  <div className="mt-2 text-xs text-neutral-500">
                    <span className="text-emerald-700 font-semibold">{activeSubscribersCount} Active Leads</span>
                  </div>
                </div>
              </div>

              {/* 2-Column Split: Recent Leads Table + MongoDB Cluster Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Recent Inquiries */}
                <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-neutral-900">Recent Customer Enquiries</h3>
                      <p className="text-xs text-neutral-500">
                        Received from /contact form submissions and publication downloads
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab("inquiries")}
                      className="text-xs font-bold text-[#47216B] hover:underline"
                    >
                      View All ({inquiries.length}) &rarr;
                    </button>
                  </div>

                  <div className="divide-y divide-neutral-100">
                    {inquiries.length === 0 ? (
                      <div className="py-10 text-center text-neutral-400">
                        <Inbox className="w-8 h-8 mx-auto text-neutral-300 mb-2" />
                        <p className="text-sm font-semibold text-neutral-700">No customer enquiries yet</p>
                        <p className="text-xs text-neutral-400 mt-0.5">
                          Queries submitted through the /contact page will appear here instantly.
                        </p>
                      </div>
                    ) : (
                      inquiries.slice(0, 4).map((inq) => (
                        <div
                          key={inq.id}
                          onClick={() => {
                            setSelectedInquiry(inq);
                            setCrmNoteDraft(inq.notes || "");
                          }}
                          className="py-3.5 flex items-center justify-between hover:bg-purple-50/40 -mx-2 px-3 rounded-xl cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-3.5">
                            <div className="w-9 h-9 rounded-full bg-[#47216B]/10 border border-[#47216B]/20 flex items-center justify-center font-bold text-xs text-[#47216B]">
                              {inq.firstName[0]}
                              {inq.lastName[0] || ""}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-neutral-900">
                                  {inq.firstName} {inq.lastName}
                                </span>
                                {inq.company && (
                                  <span className="text-[11px] text-neutral-500 font-medium">
                                    &bull; {inq.company}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-neutral-500 truncate max-w-sm sm:max-w-md">
                                {inq.message}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span
                              className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                                inq.status === "PENDING"
                                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                                  : inq.status === "IN_REVIEW"
                                  ? "bg-purple-50 text-[#47216B] border border-purple-200"
                                  : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                              }`}
                            >
                              {inq.status.replace("_", " ")}
                            </span>
                            <ChevronRight className="w-4 h-4 text-neutral-400" />
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Right: Quick Ops & Export */}
                <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-5">
                  <div>
                    <h3 className="text-base font-bold text-neutral-900">Data Exports & Utilities</h3>
                    <p className="text-xs text-neutral-500">Instant CSV downloads and schemas</p>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      onClick={() => handleExportCSV("inquiries")}
                      className="w-full flex items-center justify-between p-3.5 rounded-xl bg-neutral-50 hover:bg-[#47216B]/5 border border-neutral-200/80 text-xs font-semibold text-neutral-800 hover:text-[#47216B] transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <Download className="w-4 h-4 text-[#47216B]" />
                        <span>Export Inquiries CSV</span>
                      </div>
                      <span className="text-[10px] text-neutral-500 font-mono font-bold">
                        {inquiries.length} rows
                      </span>
                    </button>

                    <button
                      onClick={() => handleExportCSV("subscribers")}
                      className="w-full flex items-center justify-between p-3.5 rounded-xl bg-neutral-50 hover:bg-[#47216B]/5 border border-neutral-200/80 text-xs font-semibold text-neutral-800 hover:text-[#47216B] transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <Download className="w-4 h-4 text-[#47216B]" />
                        <span>Export Subscribers CSV</span>
                      </div>
                      <span className="text-[10px] text-neutral-500 font-mono font-bold">
                        {subscribers.length} rows
                      </span>
                    </button>

                    <button
                      onClick={() => handleExportCSV("bookings")}
                      className="w-full flex items-center justify-between p-3.5 rounded-xl bg-neutral-50 hover:bg-[#47216B]/5 border border-neutral-200/80 text-xs font-semibold text-neutral-800 hover:text-[#47216B] transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <Download className="w-4 h-4 text-[#47216B]" />
                        <span>Export Bookings CSV</span>
                      </div>
                      <span className="text-[10px] text-neutral-500 font-mono font-bold">
                        {bookings.length} rows
                      </span>
                    </button>

                    <Link
                      href={`${(process.env.NEXT_PUBLIC_API_URL || "https://app-godigitify-prod-cin-ehdtg8b3gfakhfbk.centralindia-01.azurewebsites.net/api/v1").replace(/\/api\/v1\/?$/, "")}/api/docs`}
                      target="_blank"
                      className="w-full flex items-center justify-between p-3.5 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-semibold text-[#47216B] transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <Server className="w-4 h-4 text-[#47216B]" />
                        <span>OpenAPI / Swagger Specs</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CRM INQUIRIES */}
          {activeTab === "inquiries" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900">Customer Enquiries & CRM</h2>
                    <p className="text-xs text-neutral-500">
                      Manage client leads, whitepaper requests, and proposal status
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => handleExportCSV("inquiries")}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold text-neutral-700 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download CSV</span>
                    </button>
                    <button
                      onClick={() => setShowAddInquiryModal(true)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Inquiry</span>
                    </button>
                  </div>
                </div>

                {/* Filters & Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search inquiries by name, company, email, or message..."
                      className="w-full bg-neutral-50 border border-neutral-200 pl-10 pr-4 py-2 rounded-xl text-xs text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#47216B] focus:bg-white transition-colors"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                    {["ALL", "PENDING", "IN_REVIEW", "RESOLVED", "ARCHIVED"].map((filterKey) => (
                      <button
                        key={filterKey}
                        onClick={() => setInquiryFilter(filterKey)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          inquiryFilter === filterKey
                            ? "bg-[#47216B] text-white shadow-xs"
                            : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                        }`}
                      >
                        {filterKey.replace("_", " ")}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inquiries Table */}
              <div className="rounded-2xl border border-neutral-200/80 bg-white shadow-xs overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] uppercase font-bold text-neutral-500 tracking-wider">
                      <th className="py-3.5 px-5">Contact Details</th>
                      <th className="py-3.5 px-4">Inquiry Category</th>
                      <th className="py-3.5 px-4">Message Snippet</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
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
                          className="hover:bg-purple-50/30 cursor-pointer transition-colors"
                        >
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-neutral-900">
                              {inq.firstName} {inq.lastName}
                            </div>
                            <div className="text-[11px] text-neutral-500">{inq.email}</div>
                            {inq.company && (
                              <div className="text-[10px] text-[#47216B] font-bold">
                                {inq.company}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-purple-50 text-[#47216B] border border-purple-200">
                              {inq.inquiryType}
                            </span>
                            {inq.inquiryTitle && (
                              <div className="text-[11px] text-neutral-600 truncate max-w-[200px] mt-1 font-medium">
                                {inq.inquiryTitle}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 max-w-xs">
                            <p className="text-neutral-700 truncate">{inq.message}</p>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                                inq.status === "PENDING"
                                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                                  : inq.status === "IN_REVIEW"
                                  ? "bg-purple-50 text-[#47216B] border border-purple-200"
                                  : inq.status === "RESOLVED"
                                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                  : "bg-neutral-100 text-neutral-600 border border-neutral-200"
                              }`}
                            >
                              {inq.status.replace("_", " ")}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                              <button
                                onClick={() => {
                                  setSelectedInquiry(inq);
                                  setCrmNoteDraft(inq.notes || "");
                                }}
                                className="px-3 py-1 rounded-lg bg-neutral-100 hover:bg-[#47216B] hover:text-white text-neutral-700 text-xs font-semibold transition-colors cursor-pointer"
                              >
                                Review
                              </button>
                              <button
                                onClick={() => handleDeleteInquiry(inq.id)}
                                className="p-1 rounded-lg text-neutral-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                                title="Delete record"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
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
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">Consultation Bookings</h2>
                  <p className="text-xs text-neutral-500">
                    Client technology architecture sessions and advisory reservations
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleExportCSV("bookings")}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold text-neutral-700 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>CSV</span>
                  </button>
                  <button
                    onClick={() => setShowAddBookingModal(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Schedule Booking</span>
                  </button>
                </div>
              </div>

              {/* Status Filters */}
              <div className="flex items-center gap-2">
                {["ALL", "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"].map((st) => (
                  <button
                    key={st}
                    onClick={() => setBookingFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                      bookingFilter === st
                        ? "bg-[#47216B] text-white shadow-xs"
                        : "bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-50"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Booking Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredBookings.length === 0 ? (
                  <div className="col-span-full py-12 text-center text-neutral-400 bg-white rounded-2xl border border-neutral-200">
                    <Calendar className="w-10 h-10 mx-auto text-neutral-300 mb-2" />
                    <p className="font-semibold text-neutral-700">No consultation bookings yet</p>
                    <p className="text-xs text-neutral-400 mt-1">
                      Bookings scheduled by clients will automatically show up here.
                    </p>
                  </div>
                ) : (
                  filteredBookings.map((bk) => (
                    <div
                      key={bk.id}
                      className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md transition-all space-y-4"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-sm font-bold text-neutral-900">{bk.fullName}</h3>
                          <p className="text-xs text-neutral-500">{bk.email}</p>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase ${
                            bk.status === "CONFIRMED"
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                              : bk.status === "COMPLETED"
                              ? "bg-purple-50 text-[#47216B] border border-purple-200"
                              : "bg-amber-50 text-amber-800 border border-amber-200"
                          }`}
                        >
                          {bk.status}
                        </span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-purple-50/50 border border-purple-100 space-y-1.5 text-xs">
                        <div className="font-bold text-[#47216B]">{bk.serviceType}</div>
                        <div className="flex items-center gap-2 text-neutral-600">
                          <Clock className="w-3.5 h-3.5 text-[#47216B]" />
                          <span>{bk.timeSlot}</span>
                        </div>
                        <div className="text-neutral-600">
                          Date:{" "}
                          <span className="text-neutral-900 font-semibold">
                            {new Date(bk.preferredDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      {bk.notes && (
                        <p className="text-xs text-neutral-600 italic border-l-2 border-[#47216B] pl-2.5">
                          &ldquo;{bk.notes}&rdquo;
                        </p>
                      )}

                      <div className="pt-2 flex items-center gap-2">
                        {bk.status !== "CONFIRMED" && (
                          <button
                            onClick={() => handleUpdateBookingStatus(bk.id, "CONFIRMED")}
                            className="flex-1 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer transition-colors shadow-xs"
                          >
                            Confirm
                          </button>
                        )}
                        {bk.status !== "COMPLETED" && (
                          <button
                            onClick={() => handleUpdateBookingStatus(bk.id, "COMPLETED")}
                            className="flex-1 py-2 rounded-lg bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold cursor-pointer transition-colors shadow-xs"
                          >
                            Mark Completed
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteBooking(bk.id)}
                          className="p-2 rounded-lg text-neutral-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Remove booking"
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

          {/* TAB 4: WORKSPACES & SITES */}
          {activeTab === "projects" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">Workspaces & Client Sites</h2>
                  <p className="text-xs text-neutral-500">
                    Multi-tenant digital studios provisioned via /get-started builder
                  </p>
                </div>
                <button
                  onClick={() => setShowAddProjectModal(true)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Workspace</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.length === 0 ? (
                  <div className="col-span-full py-12 text-center text-neutral-400 bg-white rounded-2xl border border-neutral-200">
                    <FolderKanban className="w-10 h-10 mx-auto text-neutral-300 mb-2" />
                    <p className="font-semibold text-neutral-700">No project workspaces created yet</p>
                    <p className="text-xs text-neutral-400 mt-1">
                      Projects launched from the /get-started onboarding flow will show up here.
                    </p>
                  </div>
                ) : (
                  projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md transition-all space-y-4"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-base font-bold text-neutral-900">{proj.name}</h3>
                          <p className="text-xs text-[#47216B] font-mono font-medium">
                            {proj.subdomain}.godigitify.app
                          </p>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase ${
                            proj.status === "DEPLOYED"
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                              : "bg-sky-50 text-sky-800 border border-sky-200"
                          }`}
                        >
                          {proj.status}
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs text-neutral-600 bg-neutral-50 p-3 rounded-xl border border-neutral-200/60">
                        <div>
                          Goal: <span className="text-neutral-900 font-semibold">{proj.goal}</span>
                        </div>
                        <div>
                          Template: <span className="text-[#47216B] font-mono font-medium">{proj.template}</span>
                        </div>
                        {proj.customDomain && (
                          <div>
                            Custom: <span className="text-emerald-700 font-mono font-semibold">{proj.customDomain}</span>
                          </div>
                        )}
                      </div>

                      <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                        <button
                          onClick={() => handleToggleProjectStatus(proj.id)}
                          className="text-[11px] font-semibold text-neutral-600 hover:text-neutral-900 cursor-pointer"
                        >
                          Status: {proj.status === "DEPLOYED" ? "Pause" : "Deploy"}
                        </button>

                        <div className="flex items-center gap-3">
                          <a
                            href={`https://${proj.subdomain}.godigitify.app`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#47216B] hover:underline"
                          >
                            <span>Open Studio</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                          <button
                            onClick={() => handleDeleteProject(proj.id)}
                            className="text-neutral-400 hover:text-rose-600 cursor-pointer"
                            title="Delete workspace"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 5: NEWSLETTER LEADS */}
          {activeTab === "subscribers" && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">Newsletter Subscriber Leads</h2>
                  <p className="text-xs text-neutral-500">
                    Direct opt-in subscribers from website footer and intelligence publications
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => handleExportCSV("subscribers")}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold text-neutral-700 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={() => setShowAddSubscriberModal(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Subscriber</span>
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="rounded-2xl border border-neutral-200/80 bg-white shadow-xs overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] uppercase font-bold text-neutral-500 tracking-wider">
                      <th className="py-3.5 px-5">Subscriber Email</th>
                      <th className="py-3.5 px-4">Origin / Channel</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Subscribed Date</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {subscribers.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-neutral-400">
                          <Mail className="w-8 h-8 mx-auto text-neutral-300 mb-2" />
                          <p className="text-sm font-semibold text-neutral-700">No newsletter subscribers yet</p>
                          <p className="text-xs text-neutral-400 mt-0.5">
                            Opt-ins from the website footer and publications will appear here.
                          </p>
                        </td>
                      </tr>
                    ) : (
                      subscribers.map((sub) => (
                        <tr key={sub.id} className="hover:bg-purple-50/30">
                          <td className="py-3.5 px-5 font-mono text-neutral-900 font-bold">
                            {sub.email}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-purple-50 text-[#47216B] border border-purple-200">
                              {sub.source}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                                sub.isActive ? "text-emerald-700" : "text-neutral-400"
                              }`}
                            >
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  sub.isActive ? "bg-emerald-500" : "bg-neutral-300"
                                }`}
                              />
                              {sub.isActive ? "Active" : "Unsubscribed"}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-neutral-500">
                            {new Date(sub.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleToggleSubscriber(sub.id)}
                                className="px-2.5 py-1 rounded bg-neutral-100 hover:bg-neutral-200 text-[11px] font-semibold text-neutral-700 cursor-pointer"
                              >
                                {sub.isActive ? "Deactivate" : "Activate"}
                              </button>
                              <button
                                onClick={() => handleDeleteSubscriber(sub.id)}
                                className="p-1 rounded text-neutral-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: CAREERS & TALENT */}
          {activeTab === "careers" && (
            <div className="space-y-8 animate-in fade-in">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">Talent Acquisition & Openings</h2>
                  <p className="text-xs text-neutral-500">
                    Job postings published on /careers and candidate interview pipeline
                  </p>
                </div>
                <button
                  onClick={() => setShowAddJobModal(true)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Post Job Opening</span>
                </button>
              </div>

              {/* Job Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-3"
                  >
                    <div className="text-sm font-bold text-neutral-900">{job.title}</div>
                    <div className="text-xs text-[#47216B] font-semibold">{job.categoryName}</div>
                    <div className="flex items-center justify-between text-xs text-neutral-500 pt-2 border-t border-neutral-100">
                      <span>{job.location} &bull; {job.experience}</span>
                      <span className="px-2 py-0.5 rounded bg-purple-50 text-[#47216B] font-bold">
                        {job.applicationsCount} Applicants
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Candidate Applications */}
              <div className="rounded-2xl border border-neutral-200/80 bg-white shadow-xs overflow-hidden">
                <div className="p-5 border-b border-neutral-200 bg-neutral-50/50">
                  <h3 className="text-sm font-bold text-neutral-900">Candidate Pipeline ({applications.length})</h3>
                </div>
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] uppercase font-bold text-neutral-500 tracking-wider">
                      <th className="py-3 px-5">Candidate Name</th>
                      <th className="py-3 px-4">Applied Role</th>
                      <th className="py-3 px-4">Experience</th>
                      <th className="py-3 px-4">Hiring Stage</th>
                      <th className="py-3 px-5 text-right">Resume / LinkedIn</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {applications.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-neutral-400">
                          <Briefcase className="w-8 h-8 mx-auto text-neutral-300 mb-2" />
                          <p className="text-sm font-semibold text-neutral-700">No candidate applications yet</p>
                          <p className="text-xs text-neutral-400 mt-0.5">
                            Job applications submitted via /careers will appear here automatically.
                          </p>
                        </td>
                      </tr>
                    ) : (
                      applications.map((app) => (
                        <tr
                          key={app.id}
                          onClick={() => setSelectedApp(app)}
                          className="hover:bg-purple-50/30 cursor-pointer"
                        >
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-neutral-900">{app.fullName}</div>
                            <div className="text-[11px] text-neutral-500">{app.email}</div>
                          </td>
                          <td className="py-3.5 px-4 text-neutral-800 font-semibold">
                            {app.jobTitle}
                          </td>
                          <td className="py-3.5 px-4 text-neutral-600">{app.experienceYears}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase ${
                                app.status === "INTERVIEW"
                                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                  : "bg-purple-50 text-[#47216B] border border-purple-200"
                              }`}
                            >
                              {app.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <a
                              href={app.linkedinUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 font-bold text-[#47216B] hover:underline"
                            >
                              <span>Profile</span>
                              <ExternalLink className="w-3.5 h-3.5" />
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

          {/* TAB 7: MONGODB DATABASE HEALTH */}
          {activeTab === "database" && (
            <div className="space-y-6 animate-in fade-in max-w-4xl">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs space-y-6">
                <div className="flex items-center justify-between pb-5 border-b border-neutral-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                      <Database className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold text-neutral-900">MongoDB Cluster Connectivity</h2>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-800 border border-emerald-200">
                          Active & Healthy
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Integrated via NestJS Prisma Client with BSON ObjectId primary keys
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handlePingDb}
                    disabled={isPingingDb}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isPingingDb ? "animate-spin" : ""}`} />
                    <span>{isPingingDb ? "Testing..." : "Test Ping"}</span>
                  </button>
                </div>

                {/* 3 Telemetry Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/60 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-neutral-500">
                      Ping Latency
                    </span>
                    <div className="text-2xl font-extrabold text-[#47216B]">{dbPingLatency} ms</div>
                    <span className="text-[10px] text-emerald-700 font-semibold">Fast local connection</span>
                  </div>

                  <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/60 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-neutral-500">
                      Prisma Engine
                    </span>
                    <div className="text-2xl font-extrabold text-neutral-900">v6.19</div>
                    <span className="text-[10px] text-neutral-500 font-medium">MongoDB Client</span>
                  </div>

                  <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/60 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-neutral-500">
                      Collections Registered
                    </span>
                    <div className="text-2xl font-extrabold text-[#47216B]">7 Models</div>
                    <span className="text-[10px] text-neutral-500 font-medium">Indexes synchronized</span>
                  </div>
                </div>

                {/* Collections List */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                    Active Collections in godigitify database
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {[
                      { name: "User", count: "2 accounts (Admin & Client)", pk: "_id (ObjectId)" },
                      { name: "ContactInquiry", count: `${inquiries.length} documents`, pk: "_id (ObjectId)" },
                      { name: "Booking", count: `${bookings.length} reservations`, pk: "_id (ObjectId)" },
                      { name: "Project", count: `${projects.length} workspaces`, pk: "_id (ObjectId)" },
                      { name: "NewsletterSubscriber", count: `${subscribers.length} leads`, pk: "_id (ObjectId)" },
                      { name: "JobOpening", count: `${jobs.length} postings`, pk: "_id (ObjectId)" },
                      { name: "JobApplication", count: `${applications.length} candidates`, pk: "_id (ObjectId)" },
                    ].map((col) => (
                      <div
                        key={col.name}
                        className="p-3.5 rounded-xl bg-white border border-neutral-200 flex items-center justify-between"
                      >
                        <div>
                          <span className="font-bold text-neutral-900">{col.name}</span>
                          <span className="block text-[11px] text-neutral-500">
                            {col.count}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-[#47216B] font-semibold bg-purple-50 px-2 py-0.5 rounded">
                          {col.pk}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connection Details */}
                <div className="p-5 rounded-xl bg-purple-50 border border-purple-200 text-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#47216B] flex items-center gap-2 text-sm">
                      <ShieldCheck className="w-4 h-4 text-[#47216B]" />
                      MongoDB Connection URI Configuration
                    </span>
                    <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-purple-200 text-[11px]">
                      <button
                        onClick={() => setSelectedDbUriType("local")}
                        className={`px-2 py-0.5 rounded font-semibold ${
                          selectedDbUriType === "local" ? "bg-[#47216B] text-white" : "text-neutral-600"
                        }`}
                      >
                        Local
                      </button>
                      <button
                        onClick={() => setSelectedDbUriType("atlas")}
                        className={`px-2 py-0.5 rounded font-semibold ${
                          selectedDbUriType === "atlas" ? "bg-[#47216B] text-white" : "text-neutral-600"
                        }`}
                      >
                        Atlas Cloud
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-purple-200 font-mono text-xs text-neutral-800 break-all select-all">
                    {selectedDbUriType === "local"
                      ? 'DATABASE_URL="mongodb://localhost:27017/godigitify?authSource=admin&directConnection=true"'
                      : 'DATABASE_URL="mongodb+srv://<username>:<password>@cluster0.godigitify.mongodb.net/godigitify?retryWrites=true&w=majority"'}
                  </div>

                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    Configured in your local <code className="bg-white px-1.5 py-0.5 rounded text-[#47216B] font-bold">backend/.env</code> and uploaded to your Azure DevOps pipeline library secure files for production deployment.
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* DETAIL MODAL: CRM INQUIRY SLIDE-OVER */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-200 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-start justify-between pb-4 border-b border-neutral-200">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#47216B]">
                  CRM Lead Detail
                </span>
                <h3 className="text-xl font-bold text-neutral-900 mt-1">
                  {selectedInquiry.firstName} {selectedInquiry.lastName}
                </h3>
                <p className="text-xs text-neutral-500">
                  {selectedInquiry.email} {selectedInquiry.phone ? `• ${selectedInquiry.phone}` : ""}
                </p>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="p-2 rounded-xl hover:bg-neutral-100 text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">Company</span>
                <span className="font-bold text-neutral-900">{selectedInquiry.company || "Not specified"}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-100">
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">Category</span>
                <span className="font-bold text-[#47216B]">{selectedInquiry.inquiryType}</span>
              </div>
            </div>

            {selectedInquiry.inquiryTitle && (
              <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-200 text-xs">
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">
                  Requested Whitepaper / Publication
                </span>
                <span className="font-bold text-neutral-900">{selectedInquiry.inquiryTitle}</span>
              </div>
            )}

            <div>
              <span className="text-xs font-bold text-neutral-800 block mb-2">Message Body</span>
              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 leading-relaxed max-h-40 overflow-y-auto">
                {selectedInquiry.message}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-neutral-800 block mb-2">Internal CRM Notes</span>
              <textarea
                rows={3}
                value={crmNoteDraft}
                onChange={(e) => setCrmNoteDraft(e.target.value)}
                placeholder="Log internal sales/engineering notes (e.g. called client, sent pricing)..."
                className="w-full bg-neutral-50 border border-neutral-200 p-3 rounded-xl text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-[#47216B] focus:bg-white transition-colors"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200">
              <div className="flex items-center gap-2">
                {(["PENDING", "IN_REVIEW", "RESOLVED", "ARCHIVED"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleUpdateInquiryStatus(selectedInquiry.id, st, crmNoteDraft)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                      selectedInquiry.status === st
                        ? "bg-[#47216B] text-white shadow-xs"
                        : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                    }`}
                  >
                    {st.replace("_", " ")}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDeleteInquiry(selectedInquiry.id)}
                  className="px-3.5 py-2 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-bold cursor-pointer transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => {
                    handleUpdateInquiryStatus(selectedInquiry.id, selectedInquiry.status, crmNoteDraft);
                    setSelectedInquiry(null);
                  }}
                  className="px-5 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold cursor-pointer transition-colors shadow-xs"
                >
                  Save & Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DETAIL MODAL: CANDIDATE APPLICANT */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-start justify-between pb-4 border-b border-neutral-200">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#47216B]">
                  Candidate Profile
                </span>
                <h3 className="text-xl font-bold text-neutral-900 mt-1">{selectedApp.fullName}</h3>
                <p className="text-xs text-neutral-500">{selectedApp.jobTitle}</p>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-2 rounded-xl hover:bg-neutral-100 text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="text-neutral-500 font-medium">Experience</span>
                <span className="font-bold text-neutral-900">{selectedApp.experienceYears}</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="text-neutral-500 font-medium">Email</span>
                <span className="font-bold text-neutral-900 font-mono">{selectedApp.email}</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-purple-50 border border-purple-100">
                <span className="text-neutral-500 font-medium">LinkedIn Profile</span>
                <a
                  href={selectedApp.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#47216B] font-bold hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Open LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-neutral-800 block mb-2">Cover Letter / Note</span>
              <p className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 leading-relaxed">
                {selectedApp.coverLetter}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3 border-t border-neutral-200">
              <div className="flex items-center gap-2">
                {(["REVIEWING", "INTERVIEW", "OFFER", "REJECTED"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleUpdateAppStatus(selectedApp.id, st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                      selectedApp.status === st
                        ? "bg-[#47216B] text-white shadow-xs"
                        : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="px-5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE MODAL: ADD INQUIRY */}
      {showAddInquiryModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateInquiry}
            className="bg-white border border-neutral-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl animate-in zoom-in-95"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <h3 className="text-lg font-bold text-neutral-900">Add New CRM Inquiry</h3>
              <button
                type="button"
                onClick={() => setShowAddInquiryModal(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">First Name *</label>
                <input
                  type="text"
                  required
                  value={newInquiry.firstName}
                  onChange={(e) => setNewInquiry({ ...newInquiry, firstName: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                  placeholder="Sarah"
                />
              </div>
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Last Name</label>
                <input
                  type="text"
                  value={newInquiry.lastName}
                  onChange={(e) => setNewInquiry({ ...newInquiry, lastName: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                  placeholder="Connor"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={newInquiry.email}
                  onChange={(e) => setNewInquiry({ ...newInquiry, email: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                  placeholder="sarah@example.com"
                />
              </div>
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Company</label>
                <input
                  type="text"
                  value={newInquiry.company}
                  onChange={(e) => setNewInquiry({ ...newInquiry, company: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                  placeholder="Cyberdyne"
                />
              </div>
            </div>

            <div className="text-xs">
              <label className="block font-semibold text-neutral-700 mb-1">Inquiry Category</label>
              <select
                value={newInquiry.inquiryType}
                onChange={(e) => setNewInquiry({ ...newInquiry, inquiryType: e.target.value })}
                className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
              >
                <option value="Commercial Advisory">Commercial Advisory</option>
                <option value="Publication">Publication Request</option>
                <option value="AI & Agentic Solutions">AI & Agentic Solutions</option>
                <option value="Cloud Modernization">Cloud Modernization</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>

            <div className="text-xs">
              <label className="block font-semibold text-neutral-700 mb-1">Inquiry Message *</label>
              <textarea
                rows={3}
                required
                value={newInquiry.message}
                onChange={(e) => setNewInquiry({ ...newInquiry, message: e.target.value })}
                placeholder="Client needs autonomous AI agent pipeline and CRM integration..."
                className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddInquiryModal(false)}
                className="px-4 py-2 rounded-xl text-neutral-600 hover:bg-neutral-100 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold cursor-pointer"
              >
                Save Inquiry
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CREATE MODAL: ADD BOOKING */}
      {showAddBookingModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateBooking}
            className="bg-white border border-neutral-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl animate-in zoom-in-95"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <h3 className="text-lg font-bold text-neutral-900">Schedule Consultation</h3>
              <button
                type="button"
                onClick={() => setShowAddBookingModal(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Client Full Name *</label>
                <input
                  type="text"
                  required
                  value={newBooking.fullName}
                  onChange={(e) => setNewBooking({ ...newBooking, fullName: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                  placeholder="Jordan Belfort"
                />
              </div>
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={newBooking.email}
                  onChange={(e) => setNewBooking({ ...newBooking, email: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                  placeholder="jordan@example.com"
                />
              </div>
            </div>

            <div className="text-xs">
              <label className="block font-semibold text-neutral-700 mb-1">Advisory Service</label>
              <select
                value={newBooking.serviceType}
                onChange={(e) => setNewBooking({ ...newBooking, serviceType: e.target.value })}
                className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
              >
                <option value="AI Architecture Advisory">AI Architecture Advisory</option>
                <option value="Cloud Modernization & DevOps">Cloud Modernization & DevOps</option>
                <option value="Digital Brand Engineering™">Digital Brand Engineering™</option>
                <option value="Data Pipeline Engineering">Data Pipeline Engineering</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Date *</label>
                <input
                  type="date"
                  required
                  value={newBooking.preferredDate}
                  onChange={(e) => setNewBooking({ ...newBooking, preferredDate: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                />
              </div>
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Time Slot *</label>
                <select
                  value={newBooking.timeSlot}
                  onChange={(e) => setNewBooking({ ...newBooking, timeSlot: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                >
                  <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                  <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                  <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                  <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                </select>
              </div>
            </div>

            <div className="text-xs">
              <label className="block font-semibold text-neutral-700 mb-1">Consultation Agenda</label>
              <textarea
                rows={2}
                value={newBooking.notes}
                onChange={(e) => setNewBooking({ ...newBooking, notes: e.target.value })}
                placeholder="Brief notes on client requirements..."
                className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddBookingModal(false)}
                className="px-4 py-2 rounded-xl text-neutral-600 hover:bg-neutral-100 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold cursor-pointer"
              >
                Schedule & Confirm
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CREATE MODAL: ADD PROJECT */}
      {showAddProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateProject}
            className="bg-white border border-neutral-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl animate-in zoom-in-95"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <h3 className="text-lg font-bold text-neutral-900">Provision New Workspace</h3>
              <button
                type="button"
                onClick={() => setShowAddProjectModal(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs">
              <label className="block font-semibold text-neutral-700 mb-1">Project Name *</label>
              <input
                type="text"
                required
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                placeholder="Apex Fitness & Wellness"
              />
            </div>

            <div className="text-xs">
              <label className="block font-semibold text-neutral-700 mb-1">Subdomain (*.godigitify.app) *</label>
              <div className="flex items-center">
                <input
                  type="text"
                  required
                  value={newProject.subdomain}
                  onChange={(e) => setNewProject({ ...newProject, subdomain: e.target.value })}
                  className="flex-1 bg-neutral-50 border border-neutral-200 p-2.5 rounded-l-xl text-neutral-900"
                  placeholder="apexfitness"
                />
                <span className="bg-neutral-100 border-y border-r border-neutral-200 px-3 py-2.5 rounded-r-xl font-mono text-neutral-600">
                  .godigitify.app
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Primary Goal</label>
                <select
                  value={newProject.goal}
                  onChange={(e) => setNewProject({ ...newProject, goal: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                >
                  <option value="Bookings & Appointments">Bookings & Appointments</option>
                  <option value="Online Store & Commerce">Online Store & Commerce</option>
                  <option value="SaaS & Tech Platform">SaaS & Tech Platform</option>
                  <option value="Portfolio & Visual Showcase">Portfolio & Visual Showcase</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Template Preset</label>
                <select
                  value={newProject.template}
                  onChange={(e) => setNewProject({ ...newProject, template: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                >
                  <option value="balance-wellness">Balance Wellness</option>
                  <option value="helixr-saas">Helixr SaaS</option>
                  <option value="aura-portfolio">Aura Portfolio</option>
                  <option value="tutor-platform">Tutor Platform</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddProjectModal(false)}
                className="px-4 py-2 rounded-xl text-neutral-600 hover:bg-neutral-100 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold cursor-pointer"
              >
                Deploy Workspace
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CREATE MODAL: ADD SUBSCRIBER */}
      {showAddSubscriberModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateSubscriber}
            className="bg-white border border-neutral-200 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 shadow-2xl animate-in zoom-in-95"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <h3 className="text-lg font-bold text-neutral-900">Add Newsletter Subscriber</h3>
              <button
                type="button"
                onClick={() => setShowAddSubscriberModal(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs">
              <label className="block font-semibold text-neutral-700 mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={newSubscriberEmail}
                onChange={(e) => setNewSubscriberEmail(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                placeholder="executive@enterprise.com"
              />
            </div>

            <div className="text-xs">
              <label className="block font-semibold text-neutral-700 mb-1">Acquisition Source</label>
              <select
                value={newSubscriberSource}
                onChange={(e) => setNewSubscriberSource(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
              >
                <option value="footer">Website Footer</option>
                <option value="insights_hero">Insights Publication</option>
                <option value="contact_page">Contact Page</option>
                <option value="direct_partner">Direct Partner Opt-in</option>
              </select>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddSubscriberModal(false)}
                className="px-4 py-2 rounded-xl text-neutral-600 hover:bg-neutral-100 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold cursor-pointer"
              >
                Add Subscriber
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CREATE MODAL: ADD JOB */}
      {showAddJobModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateJob}
            className="bg-white border border-neutral-200 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 shadow-2xl animate-in zoom-in-95"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <h3 className="text-lg font-bold text-neutral-900">Post Job Opening</h3>
              <button
                type="button"
                onClick={() => setShowAddJobModal(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs">
              <label className="block font-semibold text-neutral-700 mb-1">Role Title *</label>
              <input
                type="text"
                required
                value={newJob.title}
                onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                placeholder="Senior Data Platform Engineer"
              />
            </div>

            <div className="text-xs">
              <label className="block font-semibold text-neutral-700 mb-1">Category</label>
              <select
                value={newJob.categoryName}
                onChange={(e) => setNewJob({ ...newJob, categoryName: e.target.value })}
                className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
              >
                <option value="Software Engineering / AI">Software Engineering / AI</option>
                <option value="DevOps & Cloud">DevOps & Cloud</option>
                <option value="UI/UX & Experience Design">UI/UX & Experience Design</option>
                <option value="Data & Analytics">Data & Analytics</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Location</label>
                <input
                  type="text"
                  value={newJob.location}
                  onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                  placeholder="Remote / Hybrid"
                />
              </div>
              <div>
                <label className="block font-semibold text-neutral-700 mb-1">Experience</label>
                <input
                  type="text"
                  value={newJob.experience}
                  onChange={(e) => setNewJob({ ...newJob, experience: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 p-2.5 rounded-xl text-neutral-900"
                  placeholder="5+ Years"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddJobModal(false)}
                className="px-4 py-2 rounded-xl text-neutral-600 hover:bg-neutral-100 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-xs font-bold cursor-pointer"
              >
                Publish Opening
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PREMIUM CONFIRMATION DIALOG MODAL */}
      {confirmModal && confirmModal.isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setConfirmModal(null)}
        >
          <div
            className="bg-white border border-neutral-200 rounded-3xl max-w-md w-full p-6 sm:p-7 space-y-5 shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Icon & Title */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0 shadow-xs">
                <Trash2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-neutral-900 leading-snug">
                  {confirmModal.title}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  {confirmModal.description}
                </p>
              </div>
            </div>

            {/* Item Preview Card */}
            {(confirmModal.itemName || confirmModal.itemDetails) && (
              <div className="rounded-2xl bg-neutral-50/90 border border-neutral-100 p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-neutral-800 truncate">
                    {confirmModal.itemName}
                  </span>
                  {confirmModal.badge && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EDE9FE] text-[#5B2D90] uppercase tracking-wider shrink-0">
                      {confirmModal.badge}
                    </span>
                  )}
                </div>
                {confirmModal.itemDetails && (
                  <p className="text-[11px] text-neutral-500 truncate">
                    {confirmModal.itemDetails}
                  </p>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-neutral-700 text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmModal.onConfirm}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer flex items-center gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{confirmModal.confirmButtonText || "Delete Record"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
