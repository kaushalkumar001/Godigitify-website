"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { IconType } from "react-icons";
import {
  HiOutlineBuildingOffice2,
  HiOutlineGlobeAlt,
  HiOutlineCodeBracket,
  HiOutlineShoppingBag,
  HiOutlineCloud,
  HiOutlineCpuChip,
  HiOutlineRocketLaunch,
  HiOutlineServerStack,
  HiOutlineArrowRight,
  HiOutlineUser,
  HiOutlineCalendarDays,
  HiOutlineUserGroup,
  HiChevronRight,
} from "react-icons/hi2";
import {
  TbTargetArrow,
  TbLayersLinked,
  TbDatabase,
  TbAdjustmentsBolt,
  TbShieldCheck,
  TbChartBar,
  TbBrain,
  TbLayoutDashboard,
} from "react-icons/tb";
import { BsBezier2, BsLayers } from "react-icons/bs";
import { FaAws } from "react-icons/fa6";
import { VscAzure } from "react-icons/vsc";
import {
  SiNextdotjs,
  SiWebflow,
  SiWordpress,
  SiPayloadcms,
  SiFigma,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiTailwindcss,
  SiPython,
  SiFastapi,
  SiSupabase,
  SiShopify,
  SiStripe,
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiGithubactions,
  SiCloudflare,
  SiGooglecloud,
  SiDjango,
  SiNestjs,
  SiVuedotjs,
  SiMongodb,
} from "react-icons/si";

import Image from "next/image";

interface SolutionItem {
  number: string;
  title: string;
  description: string;
  href: string;
  theme: {
    accentColor: string;
    cardBg: string;
  };
  whatWeDo: { label: string; icon: IconType }[];
  techStack: { label: string; icon: IconType; iconColor?: string }[];
  mockup: {
    brandName: string;
    tagline: string;
    bodyText: string;
    btnText: string;
    screenGradient: string;
    ambientGlow: string;
    imageSrc?: string;
  };
}

export function getSolutionHrefFromTitle(title: string): string {
  const normalized = title.toLowerCase().trim();

  if (normalized.includes("website") || normalized.includes("web design")) {
    return "/solutions#website-design-development";
  }
  if (
    normalized.includes("custom web") ||
    normalized.includes("application") ||
    normalized.includes("software")
  ) {
    return "/solutions#custom-web-application-development";
  }
  if (normalized.includes("ai") || normalized.includes("automation")) {
    return "/solutions#ai-automation-architecture";
  }
  if (normalized.includes("commerce") || normalized.includes("revenue")) {
    return "/solutions#ecommerce-revenue-infrastructure";
  }
  if (normalized.includes("cloud") || normalized.includes("devops") || normalized.includes("sre")) {
    return "/solutions#cloud-architecture-devops-sre";
  }

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `/solutions#${slug}`;
}

const SOLUTIONS_DATA: SolutionItem[] = [
  {
    number: "[01]",
    title: "Website Design and Development",
    description:
      "A website is often the first and only conversation a prospect has with your business before deciding whether to call. We've built 480+ of them, across WordPress, Webflow, and Next.js, choosing whichever fits the job instead of whichever's easiest to pitch. What stays constant is a site that loads fast, is structured properly, and doesn't need us for every small change after launch.",
    href: getSolutionHrefFromTitle("Website Design and Development"),
    theme: {
      accentColor: "#47216B",
      cardBg: "bg-[#111113]",
    },
    whatWeDo: [
      { label: "Corporate websites", icon: HiOutlineBuildingOffice2 },
      { label: "Website redesigns", icon: BsBezier2 },
      { label: "Landing pages", icon: TbTargetArrow },
      { label: "Startup websites", icon: HiOutlineRocketLaunch },
      { label: "Multi-language websites", icon: HiOutlineGlobeAlt },
      { label: "Custom web development", icon: HiOutlineCodeBracket },
    ],
    techStack: [
      { label: "Next.JS", icon: SiNextdotjs, iconColor: "#ffffff" },
      { label: "Webflow", icon: SiWebflow, iconColor: "#146ef5" },
      { label: "WordPress", icon: SiWordpress, iconColor: "#21759b" },
      { label: "Payload CMS", icon: SiPayloadcms, iconColor: "#ffffff" },
      { label: "Headless CMS", icon: TbLayersLinked, iconColor: "#a855f7" },
      { label: "Figma", icon: SiFigma, iconColor: "#F24E1E" },
    ],
    mockup: {
      brandName: "Helixr",
      tagline: "AI-Native Agency",
      bodyText:
        "We find out. We listen. We understand. Focusing on exactly what's needed to fix your problem and move things forward.",
      btnText: "About us ↗",
      screenGradient: "from-[#4c1d95] via-[#2e1065] to-[#0f0728]",
      ambientGlow: "rgba(124, 58, 237, 0.4)",
      imageSrc: "/images/solutions/helixr-mockup.png",
    },
  },
  {
    number: "[02]",
    title: "Custom Web Application Development",
    description:
      "Off–the–shelf tools work until a business outgrows them. That's usually when we get the call – to build something custom: a customer portal, an internal dashboard, a booking system, whatever the actual workflow needs instead of a generic template.",
    href: getSolutionHrefFromTitle("Custom Web Application Development"),
    theme: {
      accentColor: "#47216B",
      cardBg: "bg-white",
    },
    whatWeDo: [
      { label: "Customer Portals", icon: HiOutlineUser },
      { label: "Internal Dashboards", icon: TbLayoutDashboard },
      { label: "Booking Portals", icon: HiOutlineCalendarDays },
      { label: "SaaS Development", icon: HiOutlineCloud },
      { label: "MVP Development", icon: HiOutlineRocketLaunch },
      { label: "ERP Development", icon: HiOutlineBuildingOffice2 },
      { label: "CRM Development", icon: HiOutlineUserGroup },
    ],
    techStack: [
      { label: "Next.JS", icon: SiNextdotjs, iconColor: "#000000" },
      { label: "Python", icon: SiPython, iconColor: "#3776ab" },
      { label: "Django", icon: SiDjango, iconColor: "#092e20" },
      { label: "Nest.JS", icon: SiNestjs, iconColor: "#e0234e" },
      { label: "Vue.JS", icon: SiVuedotjs, iconColor: "#42b883" },
      { label: "Node.JS", icon: SiNodedotjs, iconColor: "#5fa04e" },
      { label: "MongoDB", icon: SiMongodb, iconColor: "#47a248" },
      { label: "PostgreSQL", icon: SiPostgresql, iconColor: "#4169e1" },
      { label: "Supabase", icon: SiSupabase, iconColor: "#3ecf8e" },
      { label: "AWS", icon: FaAws, iconColor: "#ff9900" },
      { label: "Azure", icon: VscAzure, iconColor: "#0078d4" },
    ],
    mockup: {
      brandName: "RaffleRaise Console",
      tagline: "Live Platform Dashboard",
      bodyText:
        "Real-time event sync, multi-tenant billing, and sub-10ms query execution across 40,000 concurrent active users.",
      btnText: "View Live Demo ↗",
      screenGradient: "from-[#0284c7] via-[#0369a1] to-[#082f49]",
      ambientGlow: "rgba(14, 165, 233, 0.4)",
      imageSrc: "/images/solutions/custom-apps-mockup.png",
    },
  },
  {
    number: "[03]",
    title: "AI & Automation Architecture",
    description:
      "AI isn't a gimmick when it cuts 80% of repetitive operational hours. We architect autonomous agent workflows, enterprise RAG search engines, and intelligent customer pipelines that connect deeply with your CRM, databases, and daily tools.",
    href: getSolutionHrefFromTitle("AI & Automation Architecture"),
    theme: {
      accentColor: "#47216B",
      cardBg: "bg-white",
    },
    whatWeDo: [
      { label: "Autonomous AI agents", icon: HiOutlineCpuChip },
      { label: "Enterprise RAG search", icon: TbDatabase },
      { label: "Automated lead qualification", icon: TbTargetArrow },
      { label: "Intelligent CRM sync", icon: TbLayersLinked },
      { label: "Document parsing engines", icon: HiOutlineCodeBracket },
      { label: "AI voice & chat assistants", icon: HiOutlineServerStack },
    ],
    techStack: [
      { label: "OpenAI GPT-4o", icon: TbBrain, iconColor: "#10a37f" },
      { label: "Python", icon: SiPython, iconColor: "#3776ab" },
      { label: "FastAPI", icon: SiFastapi, iconColor: "#009688" },
      { label: "Supabase", icon: SiSupabase, iconColor: "#3ecf8e" },
      { label: "Prisma", icon: SiPrisma, iconColor: "#2d3748" },
      { label: "TypeScript", icon: SiTypescript, iconColor: "#3178c6" },
    ],
    mockup: {
      brandName: "Synapse AI Mesh",
      tagline: "Autonomous Agent Router",
      bodyText:
        "Neural routing active: 142 leads triaged, vector embeddings synchronized, zero human intervention needed.",
      btnText: "Inspect Pipeline ↗",
      screenGradient: "from-[#7e22ce] via-[#581c87] to-[#1e0836]",
      ambientGlow: "rgba(168, 85, 247, 0.4)",
      imageSrc: "/images/solutions/ai-automation-mockup.png",
    },
  },
  {
    number: "[04]",
    title: "E-Commerce & Revenue Infrastructure",
    description:
      "Speed and checkout frictionless design dictate your bottom line. We engineer high-converting digital storefronts, custom subscription engines, and automated multi-warehouse inventory systems built to maximize Average Order Value and eliminate cart abandonment.",
    href: getSolutionHrefFromTitle("E-Commerce & Revenue Infrastructure"),
    theme: {
      accentColor: "#47216B",
      cardBg: "bg-white",
    },
    whatWeDo: [
      { label: "Headless e-commerce stores", icon: HiOutlineShoppingBag },
      { label: "Custom checkout flows", icon: TbAdjustmentsBolt },
      { label: "Subscription billing engines", icon: BsLayers },
      { label: "Global multi-currency checkout", icon: HiOutlineGlobeAlt },
      { label: "ERP & inventory sync", icon: TbDatabase },
      { label: "Conversion rate optimization", icon: HiOutlineRocketLaunch },
    ],
    techStack: [
      { label: "Shopify Plus", icon: SiShopify, iconColor: "#96bf48" },
      { label: "Stripe Connect", icon: SiStripe, iconColor: "#635bff" },
      { label: "Next.js", icon: SiNextdotjs, iconColor: "#ffffff" },
      { label: "React", icon: SiReact, iconColor: "#61dafb" },
      { label: "Tailwind CSS", icon: SiTailwindcss, iconColor: "#38bdf8" },
      { label: "TypeScript", icon: SiTypescript, iconColor: "#3178c6" },
    ],
    mockup: {
      brandName: "Luxe Atelier Store",
      tagline: "High-Velocity Commerce",
      bodyText:
        "0.3s sub-second checkout, Apple Pay 1-click conversion, and automated global localized tax calculation.",
      btnText: "Experience Store ↗",
      screenGradient: "from-[#059669] via-[#047857] to-[#064e3b]",
      ambientGlow: "rgba(16, 185, 129, 0.4)",
      imageSrc: "/images/solutions/ecommerce-mockup.png",
    },
  },
  {
    number: "[05]",
    title: "Cloud Architecture & DevOps SRE",
    description:
      "Zero downtime isn't an accident — it's engineered. We design resilient cloud infrastructure with automated CI/CD deployment pipelines, containerized microservices, multi-region failovers, and 24/7 telemetry monitoring to guarantee 99.99% uptime.",
    href: getSolutionHrefFromTitle("Cloud Architecture & DevOps SRE"),
    theme: {
      accentColor: "#47216B",
      cardBg: "bg-white",
    },
    whatWeDo: [
      { label: "Cloud migration & architecture", icon: HiOutlineCloud },
      { label: "CI/CD pipeline automation", icon: HiOutlineCodeBracket },
      { label: "Kubernetes orchestration", icon: HiOutlineServerStack },
      { label: "Infrastructure as Code", icon: TbAdjustmentsBolt },
      { label: "Zero-downtime deployments", icon: HiOutlineRocketLaunch },
      { label: "24/7 SRE telemetry monitoring", icon: TbShieldCheck },
    ],
    techStack: [
      { label: "AWS", icon: FaAws, iconColor: "#ff9900" },
      { label: "Google Cloud", icon: SiGooglecloud, iconColor: "#4285f4" },
      { label: "Docker", icon: SiDocker, iconColor: "#2496ed" },
      { label: "Kubernetes", icon: SiKubernetes, iconColor: "#326ce5" },
      { label: "Terraform", icon: SiTerraform, iconColor: "#844fba" },
      { label: "Cloudflare", icon: SiCloudflare, iconColor: "#f38020" },
    ],
    mockup: {
      brandName: "Edge Mesh Telemetry",
      tagline: "Multi-Region Cloud Mesh",
      bodyText:
        "99.999% SLA achieved across 28 global edge nodes with automated zero-downtime rollback triggers.",
      btnText: "Live SRE Status ↗",
      screenGradient: "from-[#d97706] via-[#b45309] to-[#451a03]",
      ambientGlow: "rgba(245, 158, 11, 0.4)",
      imageSrc: "/images/solutions/cloud-devops-mockup.png",
    },
  },
];

function CardMockup({ mockup }: { mockup: SolutionItem["mockup"] }) {
  return (
    <div className="w-full flex items-center justify-center relative min-h-[380px] sm:min-h-[440px] lg:min-h-[500px]">
      {/* Ambient Spotlight */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(circle at 75% 30%, ${mockup.ambientGlow}, transparent 65%)`,
        }}
      />

      {/* Pedestal & Screen Stage */}
      <div className="relative w-full max-w-[560px] lg:translate-x-4">
        {/* Studio Display Screen Frame */}
        <div className="relative rounded-[18px] bg-[#1a1a1f] p-3 sm:p-4 border-[3px] border-[#383842] shadow-[0_40px_100px_rgba(0,0,0,0.9)]">
          {/* Display Screen Glass */}
          <div
            className={`relative rounded-[12px] bg-gradient-to-br ${mockup.screenGradient} p-6 sm:p-8 aspect-[16/10] flex flex-col justify-between overflow-hidden shadow-inner border border-white/10`}
          >
            {/* Ambient Screen Grid & Top Bar */}
            <div className="flex items-center justify-between text-white/70 text-xs pb-3 border-b border-white/10">
              <span className="font-semibold text-white tracking-wide">
                {mockup.brandName}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-white/50">Overview</span>
                <span className="text-[10px] text-white/50">Services</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 text-white font-medium">
                  Contact ↗
                </span>
              </div>
            </div>

            {/* Center Screen Headline */}
            <div className="my-auto text-center px-4 relative z-10">
              <span className="text-[10px] uppercase tracking-widest text-white/60 block mb-2 font-mono">
                {mockup.tagline}
              </span>
              <h4 className="text-sm sm:text-base lg:text-lg font-medium text-white max-w-sm mx-auto leading-snug">
                &ldquo;{mockup.bodyText}&rdquo;
              </h4>
            </div>

            {/* Bottom Screen Button */}
            <div className="flex justify-center relative z-10 pt-2">
              <span className="px-3.5 py-1 rounded-full bg-white text-black text-[11px] font-semibold shadow-lg">
                {mockup.btnText}
              </span>
            </div>

            {/* Organic Fluid Wave Layer */}
            <div className="absolute -bottom-10 -left-10 -right-10 h-32 bg-gradient-to-t from-white/15 to-transparent rounded-[50%] blur-sm pointer-events-none" />
          </div>

          {/* Display Stand */}
          <div className="w-20 h-10 mx-auto bg-gradient-to-b from-[#2a2a30] to-[#121216] shadow-md mt-1" />
          <div className="w-28 h-2 mx-auto bg-[#3a3a42] rounded-full shadow-lg" />
        </div>

        {/* Shadow Pedestal Effect */}
        <div className="w-full h-8 bg-gradient-to-t from-black/80 to-transparent mt-2 rounded-full blur-md" />
      </div>
    </div>
  );
}

export default function SolutionsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let animationFrameId: number;
    let isRunning = true;

    // Track smoothed lerp progress values per card for buttery 120fps interpolation
    const currentProgress = SOLUTIONS_DATA.map(() => 0);
    const targetProgress = SOLUTIONS_DATA.map(() => 0);

    const updateTargets = () => {
      const windowHeight = window.innerHeight;
      const stickyTop = 72;

      SOLUTIONS_DATA.forEach((_, index) => {
        const nextCardEl = cardRefs.current[index + 1];
        if (!nextCardEl) {
          targetProgress[index] = 0;
          return;
        }

        const nextRect = nextCardEl.getBoundingClientRect();
        const startShrink = windowHeight;
        const endShrink = stickyTop + 10;

        if (nextRect.top < startShrink) {
          const raw = Math.min(
            Math.max(0, (startShrink - nextRect.top) / (startShrink - endShrink)),
            1
          );
          targetProgress[index] = raw;
        } else {
          targetProgress[index] = 0;
        }
      });
    };

    const renderLoop = () => {
      if (!isRunning) return;

      SOLUTIONS_DATA.forEach((_, index) => {
        const cardEl = cardRefs.current[index];
        if (!cardEl) return;

        // Smooth lerp physics for zero-stutter frame rate
        currentProgress[index] += (targetProgress[index] - currentProgress[index]) * 0.18;
        const p = currentProgress[index];

        // Smooth cubic mapping
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

        if (p > 0.0005) {
          const scale = (1 - eased * 0.12).toFixed(4);
          const rotateX = (eased * 7.0).toFixed(3);
          const translateY = (-eased * 32).toFixed(2);
          const translateZ = (-eased * 140).toFixed(2);
          const opacity = (1 - eased * 0.35).toFixed(3);
          const brightness = (1 - eased * 0.38).toFixed(3);

          cardEl.style.transform = `perspective(1200px) translate3d(0px, ${translateY}px, ${translateZ}px) rotateX(${rotateX}deg) scale3d(${scale}, ${scale}, 1)`;
          cardEl.style.opacity = `${opacity}`;
          cardEl.style.filter = `brightness(${brightness})`;
        } else {
          cardEl.style.transform = `perspective(1200px) translate3d(0px, 0px, 0px) rotateX(0deg) scale3d(1, 1, 1)`;
          cardEl.style.opacity = "1";
          cardEl.style.filter = "brightness(1)";
        }
      });

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const onScroll = () => {
      updateTargets();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateTargets();
    renderLoop();

    return () => {
      isRunning = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="solutions"
      ref={containerRef}
      className="pt-6 sm:pt-10 pb-0 bg-white text-neutral-900 relative overflow-visible"
      style={{ perspective: "1500px" }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 max-w-[1540px] mx-auto">
        {/* Header: ONLY "Our Solutions" */}
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-tight text-neutral-950 leading-tight">
            Our Solutions
          </h2>
        </div>

        {/* 5 Full-Screen 3D Stacking & Receding Cards */}
        <div className="flex flex-col gap-8 sm:gap-12 pb-0 relative">
          {SOLUTIONS_DATA.map((solution, index) => {
            const isLight = solution.theme.cardBg === "bg-white" || solution.theme.cardBg.includes("bg-white");

            return (
              <div
                key={solution.number}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                style={{
                  top: `calc(70px + ${index * 8}px)`,
                  zIndex: index + 10,
                  transformOrigin: "50% 0%",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  willChange: "transform, opacity, filter",
                }}
                className={`sticky w-full rounded-[28px] sm:rounded-[36px] ${solution.theme.cardBg} ${
                  isLight
                    ? "border border-black/10 shadow-[0_40px_100px_rgba(0,0,0,0.12)]"
                    : "border border-white/10 shadow-[0_45px_100px_rgba(0,0,0,0.92)]"
                } overflow-hidden flex flex-col justify-between min-h-[85vh] lg:min-h-[88vh]`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch h-full flex-1">
                  {/* Left Column Content */}
                  <div className="lg:col-span-6 xl:col-span-6 p-6 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-between">
                    <div>
                      {/* [01] Number */}
                      <p
                        className="font-mono text-xl sm:text-2xl font-normal tracking-tight mb-4"
                        style={{ color: solution.theme.accentColor }}
                      >
                        {solution.number}
                      </p>

                      {/* Main Title */}
                      <h3
                        className={`text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-normal tracking-tight leading-[1.15] mb-5 ${
                          isLight ? "text-neutral-950" : "text-white"
                        }`}
                      >
                        {solution.title}
                      </h3>

                      {/* Description */}
                      <p
                        className={`text-sm sm:text-[15px] lg:text-base leading-relaxed font-normal max-w-xl mb-7 ${
                          isLight ? "text-neutral-600" : "text-[#B3B3B3]"
                        }`}
                      >
                        {solution.description}
                      </p>

                      {/* Learn More Button */}
                      <div className="mb-7">
                        <Link
                          href={solution.href || getSolutionHrefFromTitle(solution.title)}
                          className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-none text-xs sm:text-sm font-semibold transition-all duration-300 active:scale-95 shadow-sm ${
                            isLight
                              ? "bg-black text-white hover:bg-neutral-800 border border-black"
                              : "bg-white text-black hover:bg-neutral-100 border border-white/20"
                          }`}
                        >
                          <span>Learn More</span>
                          <HiChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>

                    {/* Dotted Divider */}
                    <div
                      className={`w-full my-5 pointer-events-none ${isLight ? "opacity-25" : "opacity-30"}`}
                      style={{
                        borderBottom: isLight
                          ? "1.5px dotted #000000"
                          : "1.5px dotted #ffffff",
                      }}
                    />

                    {/* What We Do & Technology Stack Columns */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 pt-1">
                      {/* What We Do */}
                      <div>
                        <p
                          className={`text-xs font-medium tracking-wide mb-3 ${
                            isLight ? "text-neutral-500" : "text-white/50"
                          }`}
                        >
                          What We Do
                        </p>
                        <ul className="space-y-2">
                          {solution.whatWeDo.map((item, idx) => {
                            const IconComp = item.icon;
                            return (
                              <li
                                key={idx}
                                className={`flex items-center gap-2.5 text-xs sm:text-[13px] ${
                                  isLight ? "text-neutral-800" : "text-white/90"
                                }`}
                              >
                                <IconComp
                                  className="w-4 h-4 shrink-0"
                                  style={{ color: solution.theme.accentColor }}
                                />
                                <span>{item.label}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      {/* Technology Stack with authentic react-icons */}
                      <div>
                        <p
                          className={`text-xs font-medium tracking-wide mb-3 ${
                            isLight ? "text-neutral-500" : "text-white/50"
                          }`}
                        >
                          Technology Stack
                        </p>
                        <ul
                          className={
                            solution.techStack.length > 6
                              ? "grid grid-cols-2 gap-x-4 gap-y-2"
                              : "space-y-2"
                          }
                        >
                          {solution.techStack.map((tech, idx) => {
                            const TechIcon = tech.icon;
                            const effectiveIconColor =
                              isLight && (tech.iconColor === "#ffffff" || !tech.iconColor)
                                ? "#171717"
                                : tech.iconColor || "#ffffff";

                            return (
                              <li
                                key={idx}
                                className={`flex items-center gap-2 text-xs sm:text-[13px] ${
                                  isLight ? "text-neutral-800" : "text-white/90"
                                }`}
                              >
                                <TechIcon
                                  className="w-4 h-4 shrink-0 text-base"
                                  style={{ color: effectiveIconColor }}
                                />
                                <span className="truncate">{tech.label}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Full-Bleed Image or 3D Mockup */}
                  {solution.mockup.imageSrc ? (
                    <div className="lg:col-span-6 xl:col-span-6 relative w-full h-full min-h-[380px] sm:min-h-[460px] lg:min-h-full overflow-hidden">
                      <Image
                        src={solution.mockup.imageSrc}
                        alt={solution.mockup.brandName || solution.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-center"
                        priority
                      />
                    </div>
                  ) : (
                    <div className="lg:col-span-6 xl:col-span-6 p-6 sm:p-10 lg:p-12 xl:p-14 flex items-center justify-center relative min-h-[380px] sm:min-h-[440px] lg:min-h-full">
                      <CardMockup mockup={solution.mockup} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
