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
} from "lucide-react";
import Logo from "./Logo";

export const PRODUCTS_MEGA_DATA = {
  services: [
    { title: "AI & Intelligent Automation", icon: BrainCircuit, href: "/products#ai-automation" },
    { title: "Custom Software Engineering", icon: Code2, href: "/products#custom-software" },
    { title: "Product & SaaS Engineering", icon: Layers3, href: "/products#product-saas" },
    { title: "Web & Digital Experience Engineering", icon: Globe, href: "/products#web-digital" },
  ],
  technology: [
    { title: "Mobile App Development", icon: Smartphone, href: "/products#mobile-apps" },
    { title: "Cloud & Application Modernization", icon: Cloud, href: "/products#cloud-modernization" },
    { title: "Data Engineering & Analytics", icon: BarChart3, href: "/products#data-analytics" },
    { title: "Cybersecurity & Digital Trust", icon: ShieldCheck, href: "/products#cybersecurity" },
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
    id: "ai-automation",
    title: "AI & Automation",
    line1: "AI &",
    line2: "Automation",
    href: "/solutions",
    bgClass: "bg-[#1E1E22] border border-white/10",
    titleColor: "text-white",
  },

  {
    id: "custom-software",
    title: "Custom Software",
    line1: "Custom",
    line2: "Software",
    href: "/solutions",
    bgClass: "bg-[#FEEBDD] border border-black/5",
    titleColor: "text-[#141416]",
  },

  {
    id: "web-digital-experiences",
    title: "Web & Digital Experiences",
    line1: "Web & Digital",
    line2: "Experiences",
    href: "/solutions",
    bgClass: "bg-white border border-black/5",
    titleColor: "text-[#141416]",
  },

  {
    id: "mobile-apps",
    title: "Mobile Apps",
    line1: "Mobile",
    line2: "Apps",
    href: "/solutions",
    bgClass: "bg-[#1E1E22] border border-white/10",
    titleColor: "text-white",
  },

  {
    id: "saas-digital-products",
    title: "SaaS & Digital Products",
    line1: "SaaS & Digital",
    line2: "Products",
    href: "/solutions",
    bgClass: "bg-[#FEEBDD] border border-black/5",
    titleColor: "text-[#141416]",
  },

  {
    id: "cloud-modernization",
    title: "Cloud & Modernization",
    line1: "Cloud &",
    line2: "Modernization",
    href: "/solutions",
    bgClass: "bg-white border border-black/5",
    titleColor: "text-[#141416]",
  },

  {
    id: "cybersecurity",
    title: "Cybersecurity",
    line1: "Cyber",
    line2: "Security",
    href: "/solutions",
    bgClass: "bg-[#1E1E22] border border-white/10",
    titleColor: "text-white",
  },

  {
    id: "data-analytics",
    title: "Data & Analytics",
    line1: "Data &",
    line2: "Analytics",
    href: "/solutions",
    bgClass: "bg-[#FEEBDD] border border-black/5",
    titleColor: "text-[#141416]",
  },

  {
    id: "ui-ux-design",
    title: "UI/UX & Experience Design",
    line1: "UI/UX &",
    line2: "Experience Design",
    href: "/solutions",
    bgClass: "bg-white border border-black/5",
    titleColor: "text-[#141416]",
  },

  {
    id: "quality-engineering",
    title: "Quality Engineering & Testing",
    line1: "Quality Eng.",
    line2: "& Testing",
    href: "/solutions",
    bgClass: "bg-[#1E1E22] border border-white/10",
    titleColor: "text-white",
  },

  {
    id: "digital-brand-engineering",
    title: "Digital Brand Engineering™",
    line1: "Digital Brand",
    line2: "Engineering™",
    href: "/solutions",
    bgClass: "bg-[#FEEBDD] border border-black/5",
    titleColor: "text-[#141416]",
  },

  {
    id: "managed-tech-services",
    title: "Managed Technology Services",
    line1: "Managed Tech",
    line2: "Services",
    href: "/solutions",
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
  const [activeMenu, setActiveMenu] = useState<"products" | "solutions" | "company" | null>(null);
  const [selectedDay, setSelectedDay] = useState<number>(0);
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

  const handleMouseEnter = (menu: "products" | "solutions" | "company") => {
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
    pathname?.startsWith("/careers");

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolidDarkNavbar
          ? "bg-black border-b border-white/10 shadow-xl py-3.5"
          : scrolled
          ? "bg-black/85 backdrop-blur-md border-b border-white/10 shadow-2xl py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between relative h-10">
          {/* Left: Logo */}
          <div className="flex items-center shrink-0 z-10">
            <Logo size="md" theme="dark" />
          </div>

          {/* Center: Absolute Fixed Navigation (Immune to any sibling layout changes) */}
          <nav
            className="hidden md:flex items-center space-x-6 lg:space-x-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            onMouseEnter={() => {
              if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
              }
            }}
            onMouseLeave={handleMouseLeave}
          >
            {/* Products Trigger */}
            <div
              className="shrink-0"
              onMouseEnter={() => handleMouseEnter("products")}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu(activeMenu === "products" ? null : "products")
                }
                className={`group inline-flex items-center gap-1.5 py-1 text-sm lg:text-base font-medium tracking-wider uppercase transition-colors cursor-pointer select-none ${
                  activeMenu === "products"
                    ? "text-white"
                    : "text-neutral-300 hover:text-white"
                }`}
                aria-expanded={activeMenu === "products"}
              >
                <span className="shrink-0">Products</span>
                <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 transform-gpu origin-center ${
                      activeMenu === "products"
                        ? "rotate-180 text-white"
                        : "text-neutral-400 group-hover:text-white"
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
                className={`group inline-flex items-center gap-1.5 py-1 text-sm lg:text-base font-medium tracking-wider uppercase transition-colors cursor-pointer select-none ${
                  activeMenu === "solutions" || pathname === "/solutions"
                    ? "text-white"
                    : "text-neutral-300 hover:text-white"
                }`}
                aria-expanded={activeMenu === "solutions"}
              >
                <span className="shrink-0">Solutions</span>
                <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 transform-gpu origin-center ${
                      activeMenu === "solutions"
                        ? "rotate-180 text-white"
                        : "text-neutral-400 group-hover:text-white"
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
                className={`group inline-flex items-center gap-1.5 py-1 text-sm lg:text-base font-medium tracking-wider uppercase transition-colors cursor-pointer select-none ${
                  activeMenu === "company" ||
                  pathname === "/about" ||
                  pathname?.startsWith("/about") ||
                  pathname === "/careers" ||
                  pathname?.startsWith("/careers")
                    ? "text-white"
                    : "text-neutral-300 hover:text-white"
                }`}
                aria-expanded={activeMenu === "company"}
              >
                <span className="shrink-0">Company</span>
                <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 transform-gpu origin-center ${
                      activeMenu === "company"
                        ? "rotate-180 text-white"
                        : "text-neutral-400 group-hover:text-white"
                    }`}
                  />
                </span>
              </button>
            </div>

            {/* Contact Trigger (Arrow moves on hover, text remains completely fixed) */}
            <div
              className="shrink-0"
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
                setActiveMenu(null);
              }}
            >
              <Link
                href="/contact"
                className={`group inline-flex items-center gap-1.5 py-1 text-sm lg:text-base font-medium tracking-wider uppercase transition-colors select-none ${
                  pathname === "/contact"
                    ? "text-white"
                    : "text-neutral-300 hover:text-white"
                }`}
              >
                <span className="shrink-0">Contact</span>
                <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 text-neutral-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-200" />
                </span>
              </Link>
            </div>
          </nav>

          {/* Right: Actions */}
          <div className="hidden md:flex items-center space-x-5 lg:space-x-6 z-10 shrink-0">
            <Link
              href="/get-started"
              className="inline-flex items-center justify-center bg-white hover:bg-neutral-100 text-black font-semibold text-xs lg:text-sm uppercase tracking-wider px-6 py-2.5 rounded-sm transition-all duration-200 shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] select-none"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center space-x-2 z-10">
            <Link
              href="/get-started"
              className="bg-white text-black font-bold text-xs uppercase px-3 py-1.5 rounded-sm"
            >
              Start
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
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
                      {/* Column 1: Websites */}
                      <div className="bg-white border border-neutral-200/90 p-8 sm:p-9 rounded-none flex flex-col justify-between min-h-[440px] relative overflow-hidden group shadow-xs">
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
                          <h3 className="text-[28px] sm:text-[32px] font-bold text-neutral-900 tracking-tight mb-7">
                            Services
                          </h3>
                          <ul className="space-y-4">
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
                                    className="group/item flex items-center gap-3.5 text-neutral-900 hover:text-[#5B2D90] transition-colors"
                                  >
                                    <Icon className="w-5 h-5 shrink-0 text-[#5B2D90] stroke-[1.75]" />
                                    <span className="text-[16px] sm:text-[17px] font-medium tracking-tight group-hover/item:translate-x-0.5 transition-transform">
                                      {item.title}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>

                      {/* Column 2: Technology */}
                      <div className="bg-white border border-neutral-200/90 p-8 sm:p-9 rounded-none flex flex-col justify-between min-h-[440px] relative overflow-hidden group shadow-xs">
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
                          <h3 className="text-[28px] sm:text-[32px] font-bold text-neutral-900 tracking-tight mb-7">
                            Technology
                          </h3>
                          <ul className="space-y-4">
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
                                    className="group/item flex items-center gap-3.5 text-neutral-900 hover:text-[#5B2D90] transition-colors"
                                  >
                                    <Icon className="w-5 h-5 shrink-0 text-[#5B2D90] stroke-[1.75]" />
                                    <span className="text-[16px] sm:text-[17px] font-medium tracking-tight group-hover/item:translate-x-0.5 transition-transform">
                                      {item.title}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>

                      {/* Column 3: Start your project Now */}
                      <div className="bg-white border border-neutral-200/90 p-8 sm:p-9 rounded-none flex flex-col justify-between min-h-[440px] relative overflow-hidden group shadow-xs">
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
                    {/* Solutions Cards Grid (Architectural Style) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                      {SOLUTIONS_CARDS_DATA.map((card) => {
                        const isDark = card.bgClass.includes("1E1E22");
                        return (
                          <Link
                            key={card.id}
                            href={card.href}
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
                                <br />
                                <span>{card.line2}</span>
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
                          <h3 className="text-[32px] sm:text-[36px] font-bold text-neutral-900 tracking-tight mb-8">
                            Company
                          </h3>

                          <ul className="space-y-4">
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
                                href="/careers"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                Careers
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/solutions"
                                onClick={() => setActiveMenu(null)}
                                className="text-[17px] sm:text-[19px] font-normal text-neutral-900 hover:text-[#5B2D90] transition-colors inline-block"
                              >
                                Tech Stack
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
                            Book a call with our CEO Anand to kick off your project planning.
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
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {mobileOpen && (
        <div className="md:hidden bg-neutral-950/98 backdrop-blur-2xl border-b border-white/10 px-4 pt-4 pb-8 space-y-5 animate-in slide-in-from-top duration-300">
          <div className="space-y-1">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest px-3">
              Services & Tech
            </p>
            {PRODUCTS_MEGA_DATA.services.slice(0, 4).map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="block px-3 py-2 text-sm font-medium text-neutral-200 hover:text-white hover:bg-white/5 rounded-lg"
              >
                {item.title}
              </Link>
            ))}
          </div>

          <div className="space-y-1 pt-2 border-t border-white/10">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest px-3">
              Solutions
            </p>
            {SOLUTIONS_CARDS_DATA.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="block px-3 py-2 text-sm font-medium text-neutral-200 hover:text-white hover:bg-white/5 rounded-lg"
              >
                {item.title}
              </Link>
            ))}
          </div>

          <div className="space-y-1 pt-2 border-t border-white/10">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest px-3">
              Company
            </p>
            {COMPANY_CARDS_DATA.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="block px-3 py-2 text-sm font-medium text-neutral-200 hover:text-white hover:bg-white/5 rounded-lg"
              >
                {item.title}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 space-y-2">
            <Link
              href="/solutions"
              className="block px-3 py-2 text-sm font-semibold uppercase tracking-wider text-neutral-200 hover:text-white"
            >
              All Solutions
            </Link>
            <Link
              href="/contact"
              className="block px-3 py-2 text-sm font-semibold uppercase tracking-wider text-neutral-200 hover:text-white"
            >
              Contact Us
            </Link>
            <Link
              href="/login"
              className="block px-3 py-2 text-sm font-semibold uppercase tracking-wider text-neutral-200 hover:text-white"
            >
              Log In
            </Link>
            <Link
              href="/get-started"
              className="w-full mt-3 flex items-center justify-center bg-white text-black font-bold text-sm uppercase py-3 rounded-sm tracking-wider"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


