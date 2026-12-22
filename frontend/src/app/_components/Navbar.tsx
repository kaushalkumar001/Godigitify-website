"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Layout,
  Palette,
  Globe,
  ShoppingBag,
  Calendar,
  Lock,
  CreditCard,
  Mail,
  TrendingUp,
  BarChart3,
  Camera,
  Store,
  Briefcase,
  Building2,
  Utensils,
  Activity,
  Award,
  Layers,
  GraduationCap,
  HeartPulse,
  CircleDollarSign,
  Film,
  Truck,
  HardHat,
  MessageSquare,
  ChevronRight,
  BrainCircuit,
  Code2,
  Layers3,
  Smartphone,
  Cloud,
  ShieldCheck,
  Bot,
  Workflow,
  Network,
  CheckCircle2,
  Server,
  Database,
  UserCheck,
  Target,
  Settings,
  FileText,
  BookOpen,
  Newspaper,
  PenLine,
} from "lucide-react";
import Logo from "./Logo";
import { INDUSTRIES } from "../industries/industriesData";

export const INSIGHTS_MEGA_DATA = {
  reports: [
    {
      title: "State of Enterprise AI & Agentic Workflows 2026",
      icon: Bot,
      href: "/insights#report",
      tag: "Benchmark",
    },
    {
      title: "Cloud Modernization & TCO ROI Index",
      icon: TrendingUp,
      href: "/insights#report",
      tag: "Research",
    },
    {
      title: "Modern Data Stack & Real-Time Analytics",
      icon: BarChart3,
      href: "/insights#report",
      tag: "Data",
    },
    {
      title: "Cybersecurity & Digital Trust Landscape",
      icon: ShieldCheck,
      href: "/insights#report",
      tag: "Security",
    },
    {
      title: "Next-Gen SaaS Architecture Report",
      icon: Layers3,
      href: "/insights#report",
      tag: "Architecture",
    },
  ],
  guides: [
    {
      title: "Autonomous AI Agents Implementation Playbook",
      icon: Workflow,
      href: "/insights#guide",
      tag: "Playbook",
    },
    {
      title: "Legacy Monolith to Microservices Blueprint",
      icon: Server,
      href: "/insights#guide",
      tag: "Engineering",
    },
    {
      title: "Real-Time Data Streaming Architecture",
      icon: Database,
      href: "/insights#guide",
      tag: "Data",
    },
    {
      title: "Enterprise UI/UX Design System Guide",
      icon: Palette,
      href: "/insights#guide",
      tag: "Design",
    },
    {
      title: "Zero-Trust Cloud Security Framework",
      icon: Network,
      href: "/insights#guide",
      tag: "Cloud",
    },
  ],
  articles: [
    {
      title: "Why 90% of Generative AI PoCs Fail in Production",
      icon: Sparkles,
      href: "/insights#article",
      tag: "Deep Dive",
    },
    {
      title: "Modern Frontend Performance: 60 FPS at Scale",
      icon: Globe,
      href: "/insights#article",
      tag: "Performance",
    },
    {
      title: "The Shift to Intelligent Process Automation",
      icon: Code2,
      href: "/insights#article",
      tag: "Automation",
    },
    {
      title: "Distributed Systems: Reliability vs Velocity",
      icon: Activity,
      href: "/insights#article",
      tag: "Systems",
    },
    {
      title: "Engineering Culture: How Elite Teams Ship Faster",
      icon: Settings,
      href: "/insights#article",
      tag: "Culture",
    },
  ],
};

export const PRODUCTS_MEGA_DATA = {
  services: [
    { title: "AI & Agentic Solutions", icon: Bot, href: "/products#ai-agentic-solutions" },
    { title: "Intelligent Process Automation", icon: Workflow, href: "/products#intelligent-process-automation" },
    { title: "Custom Software Engineering", icon: Code2, href: "/products#custom-software" },
    { title: "Web & Digital Experience Engineering", icon: Globe, href: "/products#web-digital" },
    { title: "Mobile App Development", icon: Smartphone, href: "/products#mobile-apps" },
    { title: "SaaS & Product Engineering", icon: Layers3, href: "/products#product-saas" },
    { title: "UI/UX & Experience Design", icon: Palette, href: "/products#ui-ux-design" },
    { title: "Digital Brand Engineering™", icon: Sparkles, href: "/products#digital-brand-engineering" },
    { title: "Managed Technology Services", icon: Server, href: "/products#managed-tech-services" },
  ],
  technology: [
    { title: "Cloud & Application Modernization", icon: Cloud, href: "/products#cloud-modernization" },
    { title: "Cybersecurity & Digital Trust", icon: ShieldCheck, href: "/products#cybersecurity" },
    { title: "Data Engineering & Analytics", icon: BarChart3, href: "/products#data-analytics" },
    { title: "Enterprise Integrations", icon: Network, href: "/products#enterprise-integrations" },
    { title: "Quality Engineering & Testing", icon: CheckCircle2, href: "/products#quality-engineering" },
  ],
};

export function getUpcomingDays(count = 5): { day: string; date: string }[] {
  const days: { day: string; date: string }[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);

    const dayName = d.toLocaleDateString("en-US", { weekday: "short" });
    const dateNum = String(d.getDate()).padStart(2, "0");

    days.push({ day: dayName, date: dateNum });
  }
  return days;
}

export interface SolutionCardItem {
  id: string;
  title: string;
  line1: string;
  line2: string;
  href: string;
  bgClass: string;
  titleColor: string;
}


export const SOLUTIONS_CARDS_DATA: SolutionCardItem[] = [
  {
    id: "data-engineering-pipelines",
    title: "Data Engineering & Pipelines",
    line1: "Data Engineering",
    line2: "& Pipelines",
    href: "/solutions#data-engineering-pipelines",
    bgClass: "bg-[#1E1E22] border border-white/10",
    titleColor: "text-white",
  },
  {
    id: "data-warehousing-architecture",
    title: "Data Warehousing & Architecture",
    line1: "Data Warehousing",
    line2: "& Architecture",
    href: "/solutions#data-warehousing-architecture",
    bgClass: "bg-[#FEEBDD] border border-black/5",
    titleColor: "text-[#141416]",
  },
  {
    id: "data-integration-connectivity",
    title: "Data Integration & Connectivity",
    line1: "Data Integration",
    line2: "& Connectivity",
    href: "/solutions#data-integration-connectivity",
    bgClass: "bg-white border border-black/5",
    titleColor: "text-[#141416]",
  },
  {
    id: "business-intelligence-reporting",
    title: "Business Intelligence & Reporting",
    line1: "Business Intelligence",
    line2: "& Reporting",
    href: "/solutions#business-intelligence-reporting",
    bgClass: "bg-[#1E1E22] border border-white/10",
    titleColor: "text-white",
  },
  {
    id: "real-time-data-dashboards",
    title: "Real-Time Data Dashboards",
    line1: "Real-Time Data",
    line2: "Dashboards",
    href: "/solutions#real-time-data-dashboards",
    bgClass: "bg-[#FEEBDD] border border-black/5",
    titleColor: "text-[#141416]",
  },
  {
    id: "executive-mis-dashboards",
    title: "Executive & MIS Dashboards",
    line1: "Executive & MIS",
    line2: "Dashboards",
    href: "/solutions#executive-mis-dashboards",
    bgClass: "bg-white border border-black/5",
    titleColor: "text-[#141416]",
  },
  {
    id: "predictive-advanced-analytics",
    title: "Predictive & Advanced Analytics",
    line1: "Predictive & Advanced",
    line2: "Analytics",
    href: "/solutions#predictive-advanced-analytics",
    bgClass: "bg-[#1E1E22] border border-white/10",
    titleColor: "text-white",
  },
  {
    id: "customer-analytics",
    title: "Customer Analytics",
    line1: "Customer",
    line2: "Analytics",
    href: "/solutions#customer-analytics",
    bgClass: "bg-[#FEEBDD] border border-black/5",
    titleColor: "text-[#141416]",
  },
  {
    id: "marketing-campaign-analytics",
    title: "Marketing & Campaign Analytics",
    line1: "Marketing & Campaign",
    line2: "Analytics",
    href: "/solutions#marketing-campaign-analytics",
    bgClass: "bg-white border border-black/5",
    titleColor: "text-[#141416]",
  },
  {
    id: "operational-performance-analytics",
    title: "Operational Performance Analytics",
    line1: "Operational Performance",
    line2: "Analytics",
    href: "/solutions#operational-performance-analytics",
    bgClass: "bg-[#1E1E22] border border-white/10",
    titleColor: "text-white",
  },
  {
    id: "ai-ready-data-architecture",
    title: "AI-Ready Data Architecture",
    line1: "AI-Ready Data",
    line2: "Architecture",
    href: "/solutions#ai-ready-data-architecture",
    bgClass: "bg-[#FEEBDD] border border-black/5",
    titleColor: "text-[#141416]",
  },
  {
    id: "data-visualization-insights",
    title: "Data Visualization & Insights",
    line1: "Data Visualization",
    line2: "& Insights",
    href: "/solutions#data-visualization-insights",
    bgClass: "bg-white border border-black/5",
    titleColor: "text-[#141416]",
  },
];

export interface CompanyCardItem {
  id: string;
  title: string;
  line1: string;
  line2: string;
  description: string;
  href: string;
  bgClass: string;
  titleColor: string;
  descColor: string;
  image: string;
  alt: string;
  badge?: string;
}

export const COMPANY_CARDS_DATA: CompanyCardItem[] = [
  {
    id: "about-godigitify",
    title: "About Godigitify",
    line1: "About",
    line2: "Godigitify",
    description: "Discover our mission, vision, and how we empower ambitious creators & enterprises.",
    href: "/about",
    bgClass: "bg-[#1E1E22] border border-white/10",
    titleColor: "text-white",
    descColor: "text-neutral-400",
    image: "/images/solutions/company-profile.jpg",
    alt: "About Godigitify company and culture",
    badge: "Our Story",
  },
  {
    id: "founder-leadership",
    title: "Founder & Leadership",
    line1: "Founder &",
    line2: "Leadership",
    description: "Meet the engineering leadership and product visionaries behind the Godigitify ecosystem.",
    href: "/about",
    bgClass: "bg-[#FEEBDD] border border-black/5",
    titleColor: "text-[#141416]",
    descColor: "text-neutral-700",
    image: "/images/solutions/process-discovery.jpg",
    alt: "Founder journey and leadership vision",
    badge: "Leadership",
  },
  {
    id: "contact-partnerships",
    title: "Get in Touch",
    line1: "Get in",
    line2: "Touch",
    description: "Connect with our specialist engineering team for custom solutions, enterprise SLAs, and partnerships.",
    href: "/contact",
    bgClass: "bg-white border border-black/5",
    titleColor: "text-[#141416]",
    descColor: "text-neutral-600",
    image: "/images/solutions/card-seo.jpg",
    alt: "Contact Godigitify specialist team",
    badge: "24/7 Support",
  },
];

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<"products" | "solutions" | "industry" | "company" | "insights" | null>(null);
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [activeIndustry, setActiveIndustry] = useState<number>(0);
  const [calendarDays, setCalendarDays] = useState<{ day: string; date: string }[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setCalendarDays(getUpcomingDays(5));
  }, []);

  const displayDays = calendarDays.length > 0 ? calendarDays : getUpcomingDays(5);

  const handleMouseEnter = (menu: "products" | "solutions" | "industry" | "company" | "insights") => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = pathname === "/" ? window.innerHeight - 100 : 20;
      if (window.scrollY > threshold) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  const isSolidDarkNavbar =
    pathname === "/products" ||
    pathname?.startsWith("/products") ||
    pathname === "/about" ||
    pathname?.startsWith("/about") ||
    pathname === "/contact" ||
    pathname?.startsWith("/contact") ||
    pathname === "/careers" ||
    pathname?.startsWith("/careers") ||
    pathname === "/insights" ||
    pathname?.startsWith("/insights");

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-neutral-200/90 shadow-md py-3"
          : "bg-white border-b border-neutral-200/80 shadow-xs py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between relative h-10">
          {/* Left: Logo */}
          <div className="flex items-center shrink-0 z-10">
            <Logo size="md" theme="colored" src="/logo/GodigitifyColoredLogo.png" />
          </div>

          {/* Center: Absolute Fixed Navigation (Immune to any sibling layout changes) */}
          <nav
            className="hidden lg:flex items-center space-x-5 xl:space-x-7 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            onMouseEnter={() => {
              if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
              }
            }}
            onMouseLeave={handleMouseLeave}
          >
            {/* Services Trigger */}
            <div
              className="shrink-0"
              onMouseEnter={() => handleMouseEnter("products")}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(activeMenu === "products" ? null : "products")
                }
                className={`group inline-flex items-center gap-1.5 py-1 text-sm xl:text-base font-medium tracking-wider uppercase transition-colors cursor-pointer select-none ${
                  activeMenu === "products" || pathname === "/products" || pathname?.startsWith("/products")
                    ? "text-[#47216B] font-semibold"
                    : "text-neutral-800 hover:text-[#47216B]"
                }`}
                aria-expanded={activeMenu === "products"}
              >
                <span className="shrink-0">Services</span>
                <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 transform-gpu origin-center ${
                      activeMenu === "products"
                        ? "rotate-180 text-[#47216B]"
                        : "text-neutral-500 group-hover:text-[#47216B]"
                    }`}
                  />
                </span>
              </button>
            </div>

            {/* Solutions Trigger */}
            <div
              className="shrink-0"
              onMouseEnter={() => handleMouseEnter("solutions")}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(activeMenu === "solutions" ? null : "solutions")
                }
                className={`group inline-flex items-center gap-1.5 py-1 text-sm xl:text-base font-medium tracking-wider uppercase transition-colors cursor-pointer select-none ${
                  activeMenu === "solutions" || pathname === "/solutions"
                    ? "text-[#47216B] font-semibold"
                    : "text-neutral-800 hover:text-[#47216B]"
                }`}
                aria-expanded={activeMenu === "solutions"}
              >
                <span className="shrink-0">Solutions</span>
                <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 transform-gpu origin-center ${
                      activeMenu === "solutions"
                        ? "rotate-180 text-[#47216B]"
                        : "text-neutral-500 group-hover:text-[#47216B]"
                    }`}
                  />
                </span>
              </button>
            </div>

            {/* Industry Trigger */}
            <div
              className="shrink-0"
              onMouseEnter={() => handleMouseEnter("industry")}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(activeMenu === "industry" ? null : "industry")
                }
                className={`group inline-flex items-center gap-1.5 py-1 text-sm xl:text-base font-medium tracking-wider uppercase transition-colors cursor-pointer select-none ${
                  activeMenu === "industry" || pathname?.startsWith("/industries")
                    ? "text-[#47216B] font-semibold"
                    : "text-neutral-800 hover:text-[#47216B]"
                }`}
                aria-expanded={activeMenu === "industry"}
              >
                <span className="shrink-0">Industry</span>
                <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 transform-gpu origin-center ${
                      activeMenu === "industry"
                        ? "rotate-180 text-[#47216B]"
                        : "text-neutral-500 group-hover:text-[#47216B]"
                    }`}
                  />
                </span>
              </button>
            </div>

            {/* Company Trigger */}
            <div
              className="shrink-0"
              onMouseEnter={() => handleMouseEnter("company")}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(activeMenu === "company" ? null : "company")
                }
                className={`group inline-flex items-center gap-1.5 py-1 text-sm xl:text-base font-medium tracking-wider uppercase transition-colors cursor-pointer select-none ${
                  activeMenu === "company" ||
                  pathname === "/about" ||
                  pathname?.startsWith("/about") ||
                  pathname === "/careers" ||
                  pathname?.startsWith("/careers")
                    ? "text-[#47216B] font-semibold"
                    : "text-neutral-800 hover:text-[#47216B]"
                }`}
                aria-expanded={activeMenu === "company"}
              >
                <span className="shrink-0">Company</span>
                <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 transform-gpu origin-center ${
                      activeMenu === "company"
                        ? "rotate-180 text-[#47216B]"
                        : "text-neutral-500 group-hover:text-[#47216B]"
                    }`}
                  />
                </span>
              </button>
            </div>

            {/* Insights Trigger */}
            <div
              className="shrink-0"
              onMouseEnter={() => handleMouseEnter("insights")}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(activeMenu === "insights" ? null : "insights")
                }
                className={`group inline-flex items-center gap-1.5 py-1 text-sm xl:text-base font-medium tracking-wider uppercase transition-colors cursor-pointer select-none ${
                  activeMenu === "insights" ||
                  pathname === "/insights" ||
                  pathname?.startsWith("/insights")
                    ? "text-[#47216B] font-semibold"
                    : "text-neutral-800 hover:text-[#47216B]"
                }`}
                aria-expanded={activeMenu === "insights"}
              >
                <span className="shrink-0">Insights</span>
                <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 transform-gpu origin-center ${
                      activeMenu === "insights"
                        ? "rotate-180 text-[#47216B]"
                        : "text-neutral-500 group-hover:text-[#47216B]"
                    }`}
                  />
                </span>
              </button>
            </div>
          </nav>

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center space-x-5 lg:space-x-6 z-10 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[#47216B] hover:bg-[#361952] text-white font-semibold text-xs lg:text-sm uppercase tracking-wider px-6 py-2.5 rounded-sm transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] select-none"
            >
              Contact
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex lg:hidden items-center space-x-2 z-10">
            <Link
              href="/contact"
              className="bg-[#47216B] hover:bg-[#361952] text-white font-bold text-xs uppercase px-3 py-1.5 rounded-sm transition-colors"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-neutral-800 hover:text-black hover:bg-neutral-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width White Mega Dropdown (Spans Full Left & Right Screen Width) */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            onMouseEnter={() => {
              if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
              }
            }}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{
              duration: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute top-full left-0 right-0 w-full bg-white border-b border-neutral-200 shadow-2xl z-50 pointer-events-auto text-neutral-900"
          >
            {/* Invisible top hover bridge */}
            <div className="absolute -top-3 left-0 right-0 h-3" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <AnimatePresence mode="wait" initial={false}>
                {activeMenu === "products" && (
                  <motion.div
                    key="products-panel"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="w-full"
                  >
                    <div className="grid grid-cols-3 gap-6">
                      {/* Column 1: Services */}
                      <div className="bg-white border border-neutral-200/90 p-7 sm:p-8 rounded-none flex flex-col justify-between relative overflow-hidden group shadow-xs">
                        {/* Diagonal Line Texture on Bottom-Right */}
                        <svg
                          className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none opacity-30 select-none"
                          viewBox="0 0 200 200"
                          fill="none"
                        >
                          <line x1="200" y1="40" x2="40" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="65" x2="65" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="90" x2="90" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="115" x2="115" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="140" x2="140" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="165" x2="165" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="15" x2="15" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.3" />
                          <line x1="200" y1="0" x2="0" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.2" />
                        </svg>

                        <div className="relative z-10">
                          <h3 className="text-[26px] sm:text-[30px] font-bold text-neutral-900 tracking-tight mb-5">
                            Services
                          </h3>
                          <ul className="space-y-2.5 sm:space-y-3">
                            {PRODUCTS_MEGA_DATA.services.map((item, idx) => {
                              const Icon = item.icon;
                              return (
                                <li key={idx}>
                                  <Link
                                    href={item.href}
                                    onClick={() => {
                                      setActiveMenu(null);
                                      if (pathname === "/products" && item.href.startsWith("/products")) {
                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                      }
                                    }}
                                    className="group/item flex items-center gap-3 text-neutral-900 hover:text-[#5B2D90] transition-colors py-0.5"
                                  >
                                    <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 text-[#5B2D90] stroke-[1.75]" />
                                    <span className="text-[14.5px] sm:text-[15.5px] font-medium tracking-tight group-hover/item:translate-x-0.5 transition-transform">
                                      {item.title}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>

                      {/* Column 2: Technology & Engineering */}
                      <div className="bg-white border border-neutral-200/90 p-7 sm:p-8 rounded-none flex flex-col justify-between relative overflow-hidden group shadow-xs">
                        {/* Diagonal Line Texture on Bottom-Right */}
                        <svg
                          className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none opacity-30 select-none"
                          viewBox="0 0 200 200"
                          fill="none"
                        >
                          <line x1="200" y1="40" x2="40" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="65" x2="65" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="90" x2="90" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="115" x2="115" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="140" x2="140" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="165" x2="165" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="15" x2="15" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.3" />
                          <line x1="200" y1="0" x2="0" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.2" />
                        </svg>

                        <div className="relative z-10">
                          <h3 className="text-[26px] sm:text-[30px] font-bold text-neutral-900 tracking-tight mb-5 leading-tight">
                            Technology & Engineering
                          </h3>
                          <ul className="space-y-3 sm:space-y-3.5">
                            {PRODUCTS_MEGA_DATA.technology.map((item, idx) => {
                              const Icon = item.icon;
                              return (
                                <li key={idx}>
                                  <Link
                                    href={item.href}
                                    onClick={() => {
                                      setActiveMenu(null);
                                      if (pathname === "/products" && item.href.startsWith("/products")) {
                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                      }
                                    }}
                                    className="group/item flex items-center gap-3 text-neutral-900 hover:text-[#5B2D90] transition-colors py-0.5"
                                  >
                                    <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 text-[#5B2D90] stroke-[1.75]" />
                                    <span className="text-[14.5px] sm:text-[15.5px] font-medium tracking-tight group-hover/item:translate-x-0.5 transition-transform">
                                      {item.title}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        <div className="relative z-10 pt-5 mt-6 border-t border-neutral-100">
                          <Link
                            href="/products"
                            onClick={() => setActiveMenu(null)}
                            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#5B2D90] hover:text-[#47216B] group/more"
                          >
                            <span>Explore All Capabilities</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover/more:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                      </div>

                      {/* Column 3: Start your project Now */}
                      <div className="bg-white border border-neutral-200/90 p-7 sm:p-8 rounded-none flex flex-col justify-between relative overflow-hidden group shadow-xs">
                        {/* Diagonal Line Texture on Bottom-Right */}
                        <svg
                          className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none opacity-30 select-none"
                          viewBox="0 0 200 200"
                          fill="none"
                        >
                          <line x1="200" y1="40" x2="40" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="65" x2="65" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="90" x2="90" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="115" x2="115" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="140" x2="140" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="165" x2="165" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="15" x2="15" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.3" />
                          <line x1="200" y1="0" x2="0" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.2" />
                        </svg>

                        <div className="relative z-10">
                          <div className="mb-4">
                            <h3 className="text-[28px] sm:text-[30px] font-bold text-neutral-900 tracking-tight leading-none">
                              Start your project
                            </h3>
                            <h4 className="text-[28px] sm:text-[30px] font-bold text-[#5B2D90] italic tracking-tight mt-1.5 leading-none">
                              Now
                            </h4>
                          </div>

                          <p className="text-[14px] text-neutral-800 leading-relaxed mb-7 max-w-xs font-normal">
                            Book a call with our team to kick off your project planning.
                          </p>

                          {/* Mini Date Strip */}
                          <div className="grid grid-cols-5 gap-2 mb-8">
                            {displayDays.map((item, idx) => {
                              const isSelected = selectedDay === idx;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => setSelectedDay(idx)}
                                  className={`flex flex-col items-center justify-center py-2.5 px-1 border transition-all cursor-pointer rounded-none select-none bg-white ${
                                    isSelected
                                      ? "border-[#5B2D90] shadow-xs"
                                      : "border-neutral-200 hover:border-neutral-400"
                                  }`}
                                >
                                  <span className="text-[11px] font-normal text-neutral-500 mb-0.5">
                                    {item.day}
                                  </span>
                                  <span className="text-[16px] font-bold text-neutral-900">
                                    {item.date}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="relative z-10">
                          <Link
                            href="/contact"
                            className="inline-flex items-center justify-between bg-[#141416] hover:bg-black text-white px-6 py-3.5 text-[13px] font-semibold tracking-wide rounded-none transition-all group"
                          >
                            <span>Schedule A Call</span>
                            <ChevronRight className="w-4 h-4 ml-3 text-white group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeMenu === "solutions" && (
                  <motion.div
                    key="solutions-panel"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="w-full"
                  >
                    {/* Solutions Cards Grid (Original Architectural Style) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                      {SOLUTIONS_CARDS_DATA.map((card) => {
                        const isDark = card.bgClass.includes("1E1E22");
                        return (
                          <Link
                            key={card.id}
                            href={card.href}
                            onClick={() => setActiveMenu(null)}
                            className={`group relative rounded-none overflow-hidden flex flex-col justify-between p-6 sm:p-7 min-h-[150px] sm:min-h-[165px] transition-all duration-300 ${card.bgClass} ${
                              isDark
                                ? "hover:bg-[#26262B] hover:border-purple-500/70 hover:shadow-[0_0_25px_rgba(168,85,247,0.25)] hover:-translate-y-1"
                                : "hover:bg-neutral-50/90 hover:border-[#5B2D90]/50 hover:shadow-[0_10px_30px_rgba(91,45,144,0.12)] hover:-translate-y-1"
                            }`}
                          >
                            {/* Top Highlight Border Accent on Hover */}
                            <div
                              className={`absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                                isDark
                                  ? "bg-gradient-to-r from-purple-500 via-fuchsia-400 to-indigo-500"
                                  : "bg-gradient-to-r from-[#5B2D90] via-purple-500 to-[#FFDECE]"
                              }`}
                            />

                            {/* Architectural Grid Lines Overlay */}
                            <div className="absolute inset-0 pointer-events-none select-none">
                              <div
                                className={`absolute top-0 bottom-0 left-[70%] w-px ${
                                  isDark ? "bg-[#5B2D90]/30" : "bg-[#5B2D90]/15"
                                }`}
                              />
                              <div
                                className={`absolute top-0 bottom-0 left-[85%] w-px ${
                                  isDark ? "bg-[#5B2D90]/30" : "bg-[#5B2D90]/15"
                                }`}
                              />
                              <div
                                className={`absolute left-0 right-0 top-[60%] h-px ${
                                  isDark ? "bg-[#5B2D90]/30" : "bg-[#5B2D90]/15"
                                }`}
                              />
                              <div
                                className={`absolute left-0 right-0 top-[80%] h-px ${
                                  isDark ? "bg-[#5B2D90]/30" : "bg-[#5B2D90]/15"
                                }`}
                              />
                            </div>

                            {/* Diagonal Line Texture on Bottom-Right */}
                            <svg
                              className="absolute bottom-0 right-0 w-36 h-36 pointer-events-none opacity-25 select-none transition-all duration-300 group-hover:opacity-65 group-hover:scale-105"
                              viewBox="0 0 200 200"
                              fill="none"
                            >
                              <line
                                x1="200"
                                y1="40"
                                x2="40"
                                y2="200"
                                stroke={isDark ? "#C084FC" : "#5B2D90"}
                                strokeWidth="1"
                                strokeOpacity="0.4"
                              />
                              <line
                                x1="200"
                                y1="65"
                                x2="65"
                                y2="200"
                                stroke={isDark ? "#C084FC" : "#5B2D90"}
                                strokeWidth="1"
                                strokeOpacity="0.4"
                              />
                              <line
                                x1="200"
                                y1="90"
                                x2="90"
                                y2="200"
                                stroke={isDark ? "#C084FC" : "#5B2D90"}
                                strokeWidth="1"
                                strokeOpacity="0.4"
                              />
                              <line
                                x1="200"
                                y1="115"
                                x2="115"
                                y2="200"
                                stroke={isDark ? "#C084FC" : "#5B2D90"}
                                strokeWidth="1"
                                strokeOpacity="0.4"
                              />
                              <line
                                x1="200"
                                y1="140"
                                x2="140"
                                y2="200"
                                stroke={isDark ? "#C084FC" : "#5B2D90"}
                                strokeWidth="1"
                                strokeOpacity="0.4"
                              />
                              <line
                                x1="200"
                                y1="165"
                                x2="165"
                                y2="200"
                                stroke={isDark ? "#C084FC" : "#5B2D90"}
                                strokeWidth="1"
                                strokeOpacity="0.4"
                              />
                              <line
                                x1="200"
                                y1="15"
                                x2="15"
                                y2="200"
                                stroke={isDark ? "#C084FC" : "#5B2D90"}
                                strokeWidth="1"
                                strokeOpacity="0.3"
                              />
                              <line
                                x1="200"
                                y1="0"
                                x2="0"
                                y2="200"
                                stroke={isDark ? "#C084FC" : "#5B2D90"}
                                strokeWidth="1"
                                strokeOpacity="0.2"
                              />
                            </svg>

                            {/* Card Header Title */}
                            <div className="relative z-10">
                              <h3
                                className={`text-[19px] lg:text-[21px] font-bold tracking-tight leading-[1.2] transition-colors duration-300 ${
                                  isDark
                                    ? `${card.titleColor} group-hover:text-purple-300`
                                    : `${card.titleColor} group-hover:text-[#5B2D90]`
                                }`}
                              >
                                <span>{card.line1}</span>
                                {card.line2 && (
                                  <>
                                    <br />
                                    <span>{card.line2}</span>
                                  </>
                                )}
                              </h3>
                            </div>

                            {/* Bottom Accent: Hover Arrow & Label */}
                            <div className="relative z-10 flex items-center justify-end mt-4">
                              <div
                                className={`flex items-center gap-1.5 text-xs font-semibold tracking-wider transition-all duration-300 ${
                                  isDark
                                    ? "text-purple-400 group-hover:text-purple-200"
                                    : "text-[#5B2D90] group-hover:text-purple-700"
                                }`}
                              >
                                <span className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-[11px] font-bold uppercase tracking-widest">
                                  Explore
                                </span>
                                <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {activeMenu === "industry" && (
                  <motion.div
                    key="industry-panel"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="w-full"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 min-h-[440px]">
                      {/* Left: numbered industry index (hover / focus to preview) */}
                      <div className="flex flex-col">
                        <div className="flex items-baseline justify-between mb-5">
                          <h3 className="text-[32px] sm:text-[36px] font-bold text-neutral-900 tracking-tight">
                            Industries
                          </h3>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                            {String(INDUSTRIES.length).padStart(2, "0")} sectors
                          </span>
                        </div>
                        <ul className="border-t border-neutral-200">
                          {INDUSTRIES.map((ind, i) => {
                            const Icon = ind.icon;
                            const on = i === activeIndustry;
                            return (
                              <li key={ind.slug}>
                                <Link
                                  href={`/industries#${ind.slug}`}
                                  onMouseEnter={() => setActiveIndustry(i)}
                                  onFocus={() => setActiveIndustry(i)}
                                  onClick={() => setActiveMenu(null)}
                                  className={`relative flex items-center gap-4 py-3 pl-3 pr-2 border-b border-neutral-200 transition-colors ${
                                    on ? "text-[#5B2D90] bg-[#5B2D90]/[0.04]" : "text-neutral-800 hover:text-[#5B2D90]"
                                  }`}
                                >
                                  <span
                                    className={`absolute left-0 top-0 bottom-0 w-[2px] transition-colors ${on ? "bg-[#5B2D90]" : "bg-transparent"}`}
                                  />
                                  <span className={`text-[11px] font-mono tabular-nums w-5 ${on ? "text-[#5B2D90]" : "text-neutral-400"}`}>
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  <Icon className="w-[18px] h-[18px] shrink-0" />
                                  <span className="text-[16px] font-medium flex-1">{ind.short}</span>
                                  <ArrowRight
                                    className={`w-4 h-4 transition-all duration-200 ${on ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1"}`}
                                  />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      {/* Right: dark feature pane for the highlighted industry */}
                      <div className="relative overflow-hidden bg-[#0B1F3A] text-white p-8 sm:p-10 flex flex-col min-h-[440px]">
                        <div
                          className="absolute inset-0 pointer-events-none opacity-[0.06]"
                          style={{
                            backgroundImage:
                              "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
                            backgroundSize: "48px 48px",
                          }}
                        />
                        <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#5B2D90] blur-[110px] opacity-60 pointer-events-none" />
                        <AnimatePresence mode="wait" initial={false}>
                          {(() => {
                            const ind = INDUSTRIES[activeIndustry];
                            const Icon = ind.icon;
                            return (
                              <motion.div
                                key={ind.slug}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.18, ease: "easeOut" }}
                                className="relative z-10 flex flex-col h-full"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="w-12 h-12 grid place-items-center bg-[#5B2D90]">
                                    <Icon className="w-6 h-6 text-white" />
                                  </span>
                                  <span className="text-[12px] font-mono tracking-[0.2em] text-white/50">
                                    {String(activeIndustry + 1).padStart(2, "0")} / {String(INDUSTRIES.length).padStart(2, "0")}
                                  </span>
                                </div>
                                <h4 className="mt-6 text-[28px] sm:text-[32px] font-bold leading-tight tracking-tight max-w-lg">
                                  {ind.name}
                                </h4>
                                <p className="mt-3 text-[15px] text-white/70 max-w-lg leading-relaxed">{ind.challenge}</p>
                                <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9B6F2]">
                                  What we build
                                </p>
                                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                                  {ind.builds.map((b) => (
                                    <li
                                      key={b}
                                      className="flex items-start gap-2 border border-white/15 bg-white/[0.04] px-3 py-3 text-[13px] leading-snug"
                                    >
                                      <CheckCircle2 className="w-4 h-4 text-[#C9B6F2] shrink-0 mt-px" />
                                      <span>{b}</span>
                                    </li>
                                  ))}
                                </ul>
                                <div className="mt-auto pt-6 border-t border-white/10 flex flex-wrap items-end justify-between gap-4">
                                  <div>
                                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Outcome</p>
                                    <p className="text-[18px] font-semibold mt-1">{ind.outcome}</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Link
                                      href={`/industries#${ind.slug}`}
                                      onClick={() => setActiveMenu(null)}
                                      className="inline-flex items-center gap-2 bg-white text-[#0B1F3A] text-[13px] font-semibold px-5 py-3 hover:bg-[#EDE6FA] transition-colors group"
                                    >
                                      Explore {ind.short}
                                      <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                    </Link>
                                    <Link
                                      href="/industries"
                                      onClick={() => setActiveMenu(null)}
                                      className="text-[13px] font-medium text-white/70 hover:text-white px-3 py-3 transition-colors"
                                    >
                                      All industries
                                    </Link>
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })()}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeMenu === "company" && (
                  <motion.div
                    key="company-panel"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="w-full"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[440px]">
                      {/* Left Card: Company Navigation & Architectural Grid */}
                      <div className="bg-white border border-neutral-200/90 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xs min-h-[440px]">
                        {/* Architectural Purple Grid Lines */}
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute top-0 bottom-0 left-[72%] w-px bg-[#5B2D90]/20" />
                          <div className="absolute top-0 bottom-0 left-[87%] w-px bg-[#5B2D90]/20" />
                          <div className="absolute left-0 right-0 top-[65%] h-px bg-[#5B2D90]/20" />
                          <div className="absolute left-0 right-0 top-[83%] h-px bg-[#5B2D90]/20" />
                        </div>

                        {/* Diagonal Line Texture on Bottom-Right */}
                        <svg
                          className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none opacity-30 select-none"
                          viewBox="0 0 200 200"
                          fill="none"
                        >
                          <line x1="200" y1="40" x2="40" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="65" x2="65" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="90" x2="90" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="115" x2="115" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="140" x2="140" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="165" x2="165" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="15" x2="15" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.3" />
                          <line x1="200" y1="0" x2="0" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.2" />
                        </svg>

                        {/* Title & Navigation Links */}
                        <div className="relative z-10">
                          <h3 className="text-[32px] sm:text-[36px] font-bold text-neutral-900 tracking-tight mb-6">
                            Company
                          </h3>

                          <ul className="space-y-3">
                            <li>
                              <Link
                                href="/about"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                About Us
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/#our-work"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                Our Work
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/careers"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                Careers
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/why-godigitify"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                Why Godigitify
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/contact"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                FAQs
                              </Link>
                            </li>
                          </ul>
                        </div>

                        {/* Bottom-Right Logo/Favicon */}
                        <div className="absolute bottom-25 right-1 z-10 pointer-events-none">
                          <div className="relative w-[72px] h-[72px]">
                            <Image
                              src="/logo/favicon.png"
                              alt="Godigitify Logo"
                              width={72}
                              height={72}
                              className="object-contain"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right Card: Start your project Now (Peach Background + ArtHub Mockup) */}
                      <div className="bg-[#FFDECE] border border-[#FFCEB6] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xs min-h-[440px]">
                        {/* Subtle Background Grid Texture */}
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute top-0 bottom-0 left-[35%] w-px bg-[#5B2D90]/15" />
                          <div className="absolute top-0 bottom-0 left-[70%] w-px bg-[#5B2D90]/15" />
                          <div className="absolute left-0 right-0 top-[40%] h-px bg-[#5B2D90]/15" />
                          <div className="absolute left-0 right-0 top-[75%] h-px bg-[#5B2D90]/15" />
                        </div>

                        {/* Header & CTA */}
                        <div className="relative z-10">
                          <h3 className="text-[30px] sm:text-[34px] font-bold text-neutral-900 tracking-tight leading-tight">
                            Start your project <span className="text-[#5B2D90]">Now</span>
                          </h3>

                          <p className="text-[15px] text-neutral-800 mt-3 mb-6 max-w-sm font-normal leading-relaxed">
                            Let&apos;s Build Something Great Together.
                          </p>

                          <div>
                            <Link
                              href="/contact"
                              className="inline-flex items-center gap-2 bg-[#1E1E22] hover:bg-black text-white text-[13px] font-semibold px-6 py-3.5 rounded-none transition-all shadow-md group"
                            >
                              <span>Schedule A Call</span>
                              <ChevronRight className="w-4 h-4 ml-1 text-white group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                          </div>
                        </div>

                        {/* ArtHub Preview Browser Mockup (Positioned at bottom right) */}
                        <div className="relative z-10 mt-6 -mr-10 -mb-10 pl-6 overflow-hidden select-none pointer-events-none">
                          <div className="bg-white rounded-tl-xl border-t border-l border-neutral-300/80 shadow-2xl p-5 pb-8">
                            {/* Browser Header / Navbar */}
                            <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-3 text-[9px] text-neutral-500 font-medium">
                              <div className="flex items-center gap-1.5 font-bold text-neutral-900 text-[11px]">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#141416] inline-block" />
                                <span>ArtHub</span>
                              </div>
                              <div className="flex items-center gap-3 text-[9px] text-neutral-500">
                                <span>Get Started</span>
                                <span>Our Strategy</span>
                                <span>Pricing</span>
                                <span>Contact</span>
                                <span>Solution</span>
                                <span>E-Commerce</span>
                              </div>
                            </div>

                            {/* Headline */}
                            <div className="text-center my-2 relative">
                              <span className="absolute -top-1 left-4 px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[8px] font-semibold">
                                • Inspire
                              </span>
                              <span className="absolute -top-1 right-4 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[8px] font-semibold">
                                • Exclusive
                              </span>
                              <h4 className="text-[17px] font-bold text-neutral-900 leading-tight">
                                A place to display your
                                <br />
                                masterpiece.
                              </h4>
                            </div>

                            {/* Artwork Cards Row */}
                            <div className="flex items-center justify-center gap-2 my-3 px-1">
                              <div className="w-13 h-17 rounded-md bg-gradient-to-br from-red-500 to-rose-700 shadow-md transform -rotate-3 overflow-hidden border border-white/30 flex items-end p-1">
                                <span className="text-[7px] font-bold text-white leading-none">Art #1</span>
                              </div>
                              <div className="w-13 h-17 rounded-md bg-gradient-to-br from-blue-500 to-indigo-700 shadow-md transform rotate-1 overflow-hidden border border-white/30 flex items-end p-1">
                                <span className="text-[7px] font-bold text-white leading-none">Abstract</span>
                              </div>
                              <div className="w-13 h-17 rounded-md bg-gradient-to-br from-amber-400 to-orange-500 shadow-md transform -rotate-1 overflow-hidden border border-white/30 flex items-end p-1">
                                <span className="text-[7px] font-bold text-white leading-none">Modern</span>
                              </div>
                              <div className="w-13 h-17 rounded-md bg-gradient-to-br from-purple-500 to-pink-600 shadow-md transform rotate-2 overflow-hidden border border-white/30 flex items-end p-1">
                                <span className="text-[7px] font-bold text-white leading-none">Gallery</span>
                              </div>
                              <div className="w-13 h-17 rounded-md bg-gradient-to-br from-emerald-400 to-teal-600 shadow-md transform -rotate-2 overflow-hidden border border-white/30 flex items-end p-1">
                                <span className="text-[7px] font-bold text-white leading-none">Neo</span>
                              </div>
                            </div>

                            {/* Subtitle & Buttons */}
                            <p className="text-[8px] text-neutral-500 text-center max-w-xs mx-auto mb-2.5">
                              Artists can display their masterpieces, and buyers can discover and purchase items that resonate with them.
                            </p>
                            <div className="flex items-center justify-center gap-2">
                              <span className="px-3 py-1 rounded-full bg-[#141416] text-white text-[8px] font-bold">
                                Join As A Member
                              </span>
                              <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-[8px] font-medium border border-neutral-200">
                                Read More
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeMenu === "insights" && (
                  <motion.div
                    key="insights-panel"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="w-full"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[440px]">
                      {/* Left Card: Insights Navigation & Architectural Grid */}
                      <div className="bg-white border border-neutral-200/90 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xs min-h-[440px]">
                        {/* Architectural Purple Grid Lines */}
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute top-0 bottom-0 left-[72%] w-px bg-[#5B2D90]/20" />
                          <div className="absolute top-0 bottom-0 left-[87%] w-px bg-[#5B2D90]/20" />
                          <div className="absolute left-0 right-0 top-[65%] h-px bg-[#5B2D90]/20" />
                          <div className="absolute left-0 right-0 top-[83%] h-px bg-[#5B2D90]/20" />
                        </div>

                        {/* Diagonal Line Texture on Bottom-Right */}
                        <svg
                          className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none opacity-30 select-none"
                          viewBox="0 0 200 200"
                          fill="none"
                        >
                          <line x1="200" y1="40" x2="40" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="65" x2="65" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="90" x2="90" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="115" x2="115" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="140" x2="140" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="165" x2="165" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.4" />
                          <line x1="200" y1="15" x2="15" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.3" />
                          <line x1="200" y1="0" x2="0" y2="200" stroke="#5B2D90" strokeWidth="1" strokeOpacity="0.2" />
                        </svg>

                        {/* Title & Navigation Links */}
                        <div className="relative z-10">
                          <h3 className="text-[32px] sm:text-[36px] font-bold text-neutral-900 tracking-tight mb-6">
                            Insights
                          </h3>

                          <ul className="space-y-3">
                            <li>
                              <Link
                                href="/insights#report"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                Report
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/insights#guide"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                Guide
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/insights#article"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                Article
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/insights#blog"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                Blogs
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/insights"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                All Publications
                              </Link>
                            </li>
                          </ul>
                        </div>

                        {/* Bottom-Right Logo/Favicon */}
                        <div className="absolute bottom-25 right-1 z-10 pointer-events-none">
                          <div className="relative w-[72px] h-[72px]">
                            <Image
                              src="/logo/favicon.png"
                              alt="Godigitify Logo"
                              width={72}
                              height={72}
                              className="object-contain"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right Card: Read our latest Research (Tinted Lavender Background + TechDigest Mockup) */}
                      <div className="bg-[#F0EBF8] border border-[#E0D5F3] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xs min-h-[440px]">
                        {/* Subtle Background Grid Texture */}
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute top-0 bottom-0 left-[35%] w-px bg-[#5B2D90]/15" />
                          <div className="absolute top-0 bottom-0 left-[70%] w-px bg-[#5B2D90]/15" />
                          <div className="absolute left-0 right-0 top-[40%] h-px bg-[#5B2D90]/15" />
                          <div className="absolute left-0 right-0 top-[75%] h-px bg-[#5B2D90]/15" />
                        </div>

                        {/* Header & CTA */}
                        <div className="relative z-10">
                          <h3 className="text-[30px] sm:text-[34px] font-bold text-neutral-900 tracking-tight leading-tight">
                            Read our latest <span className="text-[#5B2D90]">Research</span>
                          </h3>

                          <p className="text-[15px] text-neutral-800 mt-3 mb-6 max-w-sm font-normal leading-relaxed">
                            Access our comprehensive benchmarks, engineering blueprints, and executive technology studies.
                          </p>

                          <div>
                            <Link
                              href="/insights"
                              onClick={() => setActiveMenu(null)}
                              className="inline-flex items-center gap-2 bg-[#1E1E22] hover:bg-black text-white text-[13px] font-semibold px-6 py-3.5 rounded-none transition-all shadow-md group"
                            >
                              <span>Explore Insights</span>
                              <ChevronRight className="w-4 h-4 ml-1 text-white group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                          </div>
                        </div>

                        {/* TechDigest Preview Browser Mockup (Positioned at bottom right) */}
                        <div className="relative z-10 mt-6 -mr-10 -mb-10 pl-6 overflow-hidden select-none pointer-events-none">
                          <div className="bg-white rounded-tl-xl border-t border-l border-neutral-300/80 shadow-2xl p-5 pb-8">
                            {/* Browser Header / Navbar */}
                            <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-3 text-[9px] text-neutral-500 font-medium">
                              <div className="flex items-center gap-1.5 font-bold text-neutral-900 text-[11px]">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#5B2D90] inline-block" />
                                <span>TechDigest</span>
                              </div>
                              <div className="flex items-center gap-3 text-[9px] text-neutral-500">
                                <span className="text-[#5B2D90] font-semibold">Report</span>
                                <span>Guide</span>
                                <span>Article</span>
                                <span>Blogs</span>
                                <span>Whitepapers</span>
                                <span>Q1 2026</span>
                              </div>
                            </div>

                            {/* Headline */}
                            <div className="text-center my-2 relative">
                              <span className="absolute -top-1 left-4 px-2 py-0.5 rounded-full bg-purple-100 text-[#5B2D90] text-[8px] font-semibold">
                                • Research
                              </span>
                              <span className="absolute -top-1 right-4 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[8px] font-semibold">
                                • Verified
                              </span>
                              <h4 className="text-[17px] font-bold text-neutral-900 leading-tight">
                                A place to discover technical
                                <br />
                                breakthroughs.
                              </h4>
                            </div>

                            {/* Publication Cards Row - 5 angled cards matching Company ArtHub style */}
                            <div className="flex items-center justify-center gap-2 my-3 px-1">
                              <div className="w-13 h-17 rounded-md bg-gradient-to-br from-purple-600 to-indigo-800 shadow-md transform -rotate-3 overflow-hidden border border-white/30 flex items-end p-1">
                                <span className="text-[7px] font-bold text-white leading-none">Report</span>
                              </div>
                              <div className="w-13 h-17 rounded-md bg-gradient-to-br from-blue-600 to-cyan-700 shadow-md transform rotate-1 overflow-hidden border border-white/30 flex items-end p-1">
                                <span className="text-[7px] font-bold text-white leading-none">Guide</span>
                              </div>
                              <div className="w-13 h-17 rounded-md bg-gradient-to-br from-amber-500 to-orange-600 shadow-md transform -rotate-1 overflow-hidden border border-white/30 flex items-end p-1">
                                <span className="text-[7px] font-bold text-white leading-none">Article</span>
                              </div>
                              <div className="w-13 h-17 rounded-md bg-gradient-to-br from-rose-500 to-pink-600 shadow-md transform rotate-2 overflow-hidden border border-white/30 flex items-end p-1">
                                <span className="text-[7px] font-bold text-white leading-none">AI Ops</span>
                              </div>
                              <div className="w-13 h-17 rounded-md bg-gradient-to-br from-emerald-500 to-teal-700 shadow-md transform -rotate-2 overflow-hidden border border-white/30 flex items-end p-1">
                                <span className="text-[7px] font-bold text-white leading-none">Cloud</span>
                              </div>
                            </div>

                            {/* Subtitle & Buttons */}
                            <p className="text-[8px] text-neutral-500 text-center max-w-xs mx-auto mb-2.5">
                              Engineers can explore production architecture guides, and teams can discover industry benchmarks that drive digital growth.
                            </p>
                            <div className="flex items-center justify-center gap-2">
                              <span className="px-3 py-1 rounded-full bg-[#141416] text-white text-[8px] font-bold">
                                Read Publications
                              </span>
                              <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-[8px] font-medium border border-neutral-200">
                                Download PDF
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {mobileOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-2xl border-b border-neutral-200 px-4 pt-4 pb-8 space-y-5 animate-in slide-in-from-top duration-300 shadow-2xl max-h-[85vh] overflow-y-auto">
          <div className="space-y-1">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest px-3 mb-1">
              Services
            </p>
            {PRODUCTS_MEGA_DATA.services.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#5B2D90] shrink-0" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>

          <div className="space-y-1 pt-3 border-t border-neutral-200">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest px-3 mb-1">
              Technology & Engineering
            </p>
            {PRODUCTS_MEGA_DATA.technology.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#5B2D90] shrink-0" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>

          <div className="space-y-1 pt-2 border-t border-neutral-200">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest px-3 mb-1">
              Solutions
            </p>
            {SOLUTIONS_CARDS_DATA.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </div>

          <div className="space-y-1 pt-2 border-t border-neutral-200">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest px-3 mb-1">
              Industry
            </p>
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={ind.slug}
                  href={`/industries#${ind.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#5B2D90] shrink-0" />
                  <span>{ind.short}</span>
                </Link>
              );
            })}
          </div>

          <div className="space-y-1 pt-2 border-t border-neutral-200">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest px-3">
              Company
            </p>
            {COMPANY_CARDS_DATA.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="block px-3 py-2 text-sm font-medium text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
              >
                {item.title}
              </Link>
            ))}
            <Link
              href="/#our-work"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
            >
              Our Work
            </Link>
          </div>

          <div className="space-y-1 pt-2 border-t border-neutral-200">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest px-3">
              Insights
            </p>
            <Link
              href="/insights#report"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-3 py-2 text-sm font-medium text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-[#5B2D90]" />
                <span>Report</span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
            <Link
              href="/insights#guide"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-3 py-2 text-sm font-medium text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-[#5B2D90]" />
                <span>Guide</span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
            <Link
              href="/insights#article"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-3 py-2 text-sm font-medium text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <Newspaper className="w-4 h-4 text-[#5B2D90]" />
                <span>Article</span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
            <Link
              href="/insights#blog"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-3 py-2 text-sm font-medium text-neutral-800 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <PenLine className="w-4 h-4 text-[#5B2D90]" />
                <span>Blogs</span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
          </div>

          <div className="pt-2 border-t border-neutral-200 space-y-2">
            <Link
              href="/solutions"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 text-sm font-semibold uppercase tracking-wider text-neutral-800 hover:text-[#47216B]"
            >
              All Solutions
            </Link>
            <Link
              href="/industries"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 text-sm font-semibold uppercase tracking-wider text-neutral-800 hover:text-[#47216B]"
            >
              All Industries
            </Link>
            <Link
              href="/insights"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 text-sm font-semibold uppercase tracking-wider text-neutral-800 hover:text-[#47216B]"
            >
              All Insights
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 text-sm font-semibold uppercase tracking-wider text-neutral-800 hover:text-[#47216B]"
            >
              Log In
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full mt-3 flex items-center justify-center bg-[#47216B] hover:bg-[#361952] text-white font-bold text-sm uppercase py-3 rounded-sm tracking-wider shadow-sm transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


