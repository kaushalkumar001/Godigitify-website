"use client";

import React, { useRef, useEffect } from "react";
import {
  HiOutlineCheck,
  HiOutlineMagnifyingGlass,
  HiOutlineSparkles,
  HiOutlineCodeBracket,
  HiOutlineRocketLaunch,
  HiOutlineArrowTrendingUp,
} from "react-icons/hi2";
import { TbLayersLinked, TbChartBar } from "react-icons/tb";
import { BsCheckCircleFill } from "react-icons/bs";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  cardBg: string;
  textColor: string;
  descColor: string;
  borderColor: string;
  accentColor: string;
  type: "audit" | "blueprinting" | "design" | "integration" | "qa" | "optimization";
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "[01]",
    title: "Discovery & Audit",
    description:
      "We begin with a comprehensive audit of your current digital ecosystem. We identify disconnected systems, manual bottlenecks, and opportunities for automation — giving you a clear picture of what's working and what's holding you back.",
    cardBg: "bg-white",
    textColor: "text-neutral-900",
    descColor: "text-neutral-700",
    borderColor: "border-neutral-300",
    accentColor: "#47216B",
    type: "audit",
  },
  {
    number: "[02]",
    title: "System Blueprinting",
    description:
      "We design a unified system architecture that connects your brand, technology, and data. Every component is planned for integration, automation, and measurable outcomes — no isolated solutions.",
    cardBg: "bg-[#FAF1E6]",
    textColor: "text-neutral-900",
    descColor: "text-neutral-700",
    borderColor: "border-[#E8DACB]",
    accentColor: "#47216B",
    type: "blueprinting",
  },
  {
    number: "[03]",
    title: "UI/UX & Interactive Design",
    description:
      "We translate architectural blueprints into high-fidelity, interactive prototypes. Through design systems, responsive micro-interactions, and conversion-focused layouts, we engineer experiences that captivate prospects.",
    cardBg: "bg-[#F5F2F9]",
    textColor: "text-neutral-900",
    descColor: "text-neutral-700",
    borderColor: "border-[#DFD6EB]",
    accentColor: "#47216B",
    type: "design",
  },
  {
    number: "[04]",
    title: "Implementation & Integration",
    description:
      "We build and deploy your growth infrastructure — connecting platforms, automating workflows, and integrating data sources. Every system is stress-tested for security, speed, and scale before launch.",
    cardBg: "bg-[#0B0B0C]",
    textColor: "text-white",
    descColor: "text-neutral-300",
    borderColor: "border-neutral-800",
    accentColor: "#47216B",
    type: "integration",
  },
  {
    number: "[05]",
    title: "Automated QA & Live Launch",
    description:
      "Rigorous end-to-end testing, zero-downtime CI/CD rollout, and multi-region CDN propagation ensure a flawless go-live with 99.99% uptime and sub-second page performance from day one.",
    cardBg: "bg-[#F0F7F4]",
    textColor: "text-neutral-900",
    descColor: "text-neutral-700",
    borderColor: "border-[#D0E5DC]",
    accentColor: "#47216B",
    type: "qa",
  },
  {
    number: "[06]",
    title: "Measurement & Optimization",
    description:
      "We measure what matters. Custom dashboards track system performance, revenue impact, and efficiency gains. We continuously optimize based on real data — ensuring your infrastructure evolves with your growth.",
    cardBg: "bg-white",
    textColor: "text-neutral-900",
    descColor: "text-neutral-700",
    borderColor: "border-neutral-300",
    accentColor: "#47216B",
    type: "optimization",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    let isRunning = true;
    let currentX = 0;
    let targetX = 0;

    const calculateScroll = () => {
      if (!sectionRef.current || !trackRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScroll = rect.height - windowHeight;

      if (totalScroll <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.min(Math.max(0, scrolled / totalScroll), 1);

      const trackEl = trackRef.current;
      const trackWidth = trackEl.scrollWidth;
      const trackParent = trackEl.parentElement;
      const parentRect = trackParent ? trackParent.getBoundingClientRect() : { left: 0 };

      // Total horizontal travel needed so the last card finishes in comfortable viewport view
      const maxTranslate = Math.max(0, trackWidth - (window.innerWidth - parentRect.left) + 48);

      targetX = progress * maxTranslate;
    };

    const renderLoop = () => {
      if (!isRunning) return;

      if (trackRef.current) {
        currentX += (targetX - currentX) * 0.16;
        trackRef.current.style.transform = `translate3d(-${currentX.toFixed(2)}px, 0px, 0px)`;
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const onScroll = () => {
      calculateScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    calculateScroll();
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
      ref={sectionRef}
      className="relative bg-white text-neutral-900 border-t border-neutral-200/80"
      style={{ height: "300vh" }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden w-full">
        {/* Unified Container matching header left margin */}
        <div className="w-full max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
          {/* Header */}
          <div className="mb-8 sm:mb-10 text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-neutral-950 leading-tight">
              Our trusted process designed to{" "}
              <span className="italic font-normal" style={{ color: "#47216B" }}>
                deliver great results.
              </span>
            </h2>
          </div>

          {/* Cards Track - starts aligned with header, overflows to right */}
          <div className="overflow-visible w-full">
            <div
              ref={trackRef}
              style={{ willChange: "transform" }}
              className="flex gap-5 w-max"
            >
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className={`flex-shrink-0 w-[300px] sm:w-[340px] lg:w-[360px] ${step.cardBg} ${step.borderColor} border p-5 sm:p-6 flex flex-col justify-between min-h-[480px] shadow-sm transition-shadow duration-300 hover:shadow-md`}
              >
                {/* Top Card Info */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <h3
                      className={`text-lg sm:text-xl font-normal tracking-tight ${step.textColor} leading-snug`}
                    >
                      {step.title}
                    </h3>
                    <span
                      className="font-mono text-base sm:text-lg font-normal shrink-0"
                      style={{ color: step.accentColor }}
                    >
                      {step.number}
                    </span>
                  </div>

                  <p className={`text-xs sm:text-[13px] leading-relaxed ${step.descColor} font-normal`}>
                    {step.description}
                  </p>
                </div>

                {/* Bottom Visual Mockup Graphic */}
                <div className="mt-5 pt-2 w-full h-[210px] relative flex items-center justify-center overflow-hidden">
                  {step.type === "audit" && (
                    /* Card 1: Discovery & Audit Mockup */
                    <div className="relative w-full max-w-[290px] bg-white rounded-lg shadow-[0_10px_25px_rgba(0,0,0,0.06)] border border-neutral-200/80 p-3">
                      {/* Discovery Call Badge */}
                      <div className="absolute -top-3 left-4 bg-white px-3 py-1 rounded-full shadow-md border border-neutral-200 flex items-center gap-2 z-10">
                        <div className="w-5 h-5 rounded-full bg-[#47216B] text-white flex items-center justify-center text-[10px] font-semibold">
                          G
                        </div>
                        <span className="text-[11px] font-medium text-neutral-700">Discovery Call</span>
                      </div>

                      {/* Checkmark bubble */}
                      <div className="absolute -top-2 right-4 w-7 h-7 rounded-full bg-[#47216B]/10 text-[#47216B] flex items-center justify-center shadow-sm">
                        <HiOutlineCheck className="w-4 h-4 stroke-[2.5]" />
                      </div>

                      {/* Form Layout */}
                      <div className="pt-3 space-y-2.5">
                        <div className="text-[11px] font-semibold text-neutral-800 flex items-center gap-1.5">
                          <TbLayersLinked className="w-3.5 h-3.5 text-[#47216B]" />
                          <span>Onboarding Form</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[10px]">
                          <div className="bg-neutral-50 p-2 rounded border border-neutral-100">
                            <span className="text-neutral-400 block text-[9px]">Project Name</span>
                            <span className="font-medium text-neutral-800">Growth Engine 2.0</span>
                          </div>
                          <div className="bg-neutral-50 p-2 rounded border border-neutral-100">
                            <span className="text-neutral-400 block text-[9px]">Primary Goal</span>
                            <span className="font-medium text-neutral-800">Scale Pipeline</span>
                          </div>
                        </div>

                        {/* Goals Checkboxes */}
                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center gap-2 text-[10px] text-neutral-700 bg-neutral-50/70 px-2 py-1 rounded">
                            <BsCheckCircleFill className="w-3 h-3 text-emerald-500 shrink-0" />
                            <span>Increase conversion rate by 40%</span>
                          </div>
                          <div className="flex items-center gap-2 text-[10px] text-neutral-700 bg-neutral-50/70 px-2 py-1 rounded">
                            <BsCheckCircleFill className="w-3 h-3 text-emerald-500 shrink-0" />
                            <span>Streamline multi-step checkout</span>
                          </div>
                        </div>

                        {/* Sticky Note */}
                        <div className="absolute -bottom-2 right-2 bg-[#dbeafe] text-[#1e40af] p-2 rounded shadow-sm text-[9px] font-medium rotate-[-4deg] border border-[#bfdbfe]">
                          📌 SEO is top priority
                        </div>
                      </div>
                    </div>
                  )}

                  {step.type === "blueprinting" && (
                    /* Card 2: System Blueprinting Mockup */
                    <div className="relative w-full max-w-[290px] bg-white/90 backdrop-blur-sm rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.06)] border border-[#E8DACB] p-4">
                      <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#47216B]/15 text-[#47216B] flex items-center justify-center text-xs">
                            👤
                          </div>
                          <div>
                            <span className="text-[11px] font-semibold text-neutral-800 block leading-none">
                              User Insights
                            </span>
                            <span className="text-[9px] text-neutral-400">Audience Architecture</span>
                          </div>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-white shadow-sm border border-neutral-200 flex items-center justify-center text-neutral-500">
                          <HiOutlineMagnifyingGlass className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <div className="pt-3 space-y-2">
                        <div className="flex items-center justify-between text-[9px] text-neutral-500">
                          <span>User Flow Analysis</span>
                          <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-medium">
                            Journey Map
                          </span>
                        </div>

                        <div className="flex items-center justify-center gap-2 py-1">
                          <div className="px-2.5 py-1 rounded bg-[#47216B] text-white text-[10px] font-medium shadow-sm">
                            Landing
                          </div>
                          <div className="w-5 h-[1.5px] bg-[#47216B]/40" />
                          <div className="px-2.5 py-1 rounded bg-neutral-100 text-neutral-800 text-[10px] font-medium border border-neutral-200">
                            Solution
                          </div>
                          <div className="w-5 h-[1.5px] bg-neutral-300" />
                          <div className="px-2.5 py-1 rounded bg-emerald-500 text-white text-[10px] font-medium shadow-sm">
                            Convert
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 pt-1">
                          <span className="text-[9px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full border border-rose-100">
                            • High bounce rate fixed
                          </span>
                          <span className="text-[9px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full border border-indigo-100">
                            • Clear value proposition
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {step.type === "design" && (
                    /* Card 3: UI/UX Design System Mockup */
                    <div className="relative w-full max-w-[290px] bg-white rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.06)] border border-[#DFD6EB] p-3.5">
                      <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#47216B]/15 text-[#47216B] flex items-center justify-center text-xs">
                            🎨
                          </div>
                          <div>
                            <span className="text-[11px] font-semibold text-neutral-800 block leading-none">
                              Design System
                            </span>
                            <span className="text-[9px] text-neutral-400">Tokens & Component Mesh</span>
                          </div>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-[#47216B]/10 text-[#47216B] flex items-center justify-center">
                          <HiOutlineSparkles className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <div className="pt-2.5 space-y-2">
                        <div className="flex items-center justify-between bg-neutral-50 px-2.5 py-1.5 rounded border border-neutral-100">
                          <span className="text-[9px] text-neutral-500 font-medium">Color Palette</span>
                          <div className="flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-[#47216B] ring-1 ring-neutral-200" />
                            <span className="w-3 h-3 rounded-full bg-[#652D96] ring-1 ring-neutral-200" />
                            <span className="w-3 h-3 rounded-full bg-[#10B981] ring-1 ring-neutral-200" />
                            <span className="w-3 h-3 rounded-full bg-[#111113] ring-1 ring-neutral-200" />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="bg-neutral-50 p-1.5 rounded border border-neutral-100">
                            <span className="text-neutral-400 block text-[8px]">Typography</span>
                            <span className="font-semibold text-neutral-800 text-[9.5px]">Geist & Outfit</span>
                          </div>
                          <div className="bg-neutral-50 p-1.5 rounded border border-neutral-100">
                            <span className="text-neutral-400 block text-[8px]">Components</span>
                            <span className="font-semibold text-neutral-800 text-[9.5px]">48 UI Variants</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 pt-0.5">
                          <span className="text-[8.5px] bg-purple-50 text-[#47216B] px-2 py-0.5 rounded-full border border-purple-100 font-medium">
                            • 8pt Grid System
                          </span>
                          <span className="text-[8.5px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-100 font-medium">
                            • WCAG AA Compliant
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {step.type === "integration" && (
                    /* Card 4: Implementation & Integration Blueprint Mockup */
                    <div className="relative w-full max-w-[290px] bg-[#16161A] rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-neutral-800 p-3.5">
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="bg-[#202026] rounded-lg p-2 border border-neutral-700/80 space-y-1.5">
                          <div className="w-full h-12 border border-dashed border-neutral-600 rounded bg-[#2a2a33] flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center text-neutral-500 text-[10px]">
                              ✕
                            </div>
                          </div>
                          <div className="h-1.5 w-3/4 bg-neutral-600 rounded" />
                          <div className="h-1.5 w-1/2 bg-neutral-700 rounded" />
                        </div>

                        <div className="bg-[#202026] rounded-lg p-2 border border-neutral-700/80 space-y-1.5">
                          <div className="flex items-center justify-between pb-1 border-b border-neutral-700">
                            <div className="h-1.5 w-1/3 bg-neutral-600 rounded" />
                            <div className="h-2 w-2 rounded-full bg-[#47216B]" />
                          </div>
                          <div className="h-1.5 w-full bg-neutral-700 rounded" />
                          <div className="h-1.5 w-4/5 bg-neutral-700 rounded" />
                          <div className="h-3.5 w-full bg-[#32323e] rounded flex items-center justify-center text-[7.5px] text-neutral-400">
                            Button CTA
                          </div>
                        </div>
                      </div>

                      <div className="mt-2 pt-1.5 border-t border-neutral-800 flex items-center justify-between text-[8.5px] text-neutral-400">
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Architecture Validated
                        </span>
                        <span>12-col Grid</span>
                      </div>
                    </div>
                  )}

                  {step.type === "qa" && (
                    /* Card 5: Automated QA & Live Launch Mockup */
                    <div className="relative w-full max-w-[290px] bg-white rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.08)] border border-[#D0E5DC] p-3.5">
                      <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-800">
                          <HiOutlineRocketLaunch className="w-4 h-4 text-[#47216B]" />
                          <span>Live Production Deploy</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-semibold">
                          99.99% Uptime
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 py-2 text-center">
                        <div className="bg-neutral-50 p-1 rounded border border-neutral-100">
                          <span className="text-xs font-bold text-emerald-600 block">100</span>
                          <span className="text-[7.5px] text-neutral-400">Performance</span>
                        </div>
                        <div className="bg-neutral-50 p-1 rounded border border-neutral-100">
                          <span className="text-xs font-bold text-emerald-600 block">100</span>
                          <span className="text-[7.5px] text-neutral-400">Accessibility</span>
                        </div>
                        <div className="bg-neutral-50 p-1 rounded border border-neutral-100">
                          <span className="text-xs font-bold text-emerald-600 block">100</span>
                          <span className="text-[7.5px] text-neutral-400">Best Practices</span>
                        </div>
                      </div>

                      <div className="pt-1 flex items-center justify-between text-[8.5px] text-neutral-500">
                        <span className="flex items-center gap-1">
                          <HiOutlineCodeBracket className="w-3 h-3 text-[#47216B]" />
                          <span>Next.js 15 & SSR Ready</span>
                        </span>
                        <span className="text-emerald-600 font-medium">✓ SSL Active</span>
                      </div>
                    </div>
                  )}

                  {step.type === "optimization" && (
                    /* Card 6: Measurement & Optimization Dashboard Mockup */
                    <div className="relative w-full max-w-[290px] bg-white rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.08)] border border-neutral-200 p-3.5">
                      <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-800">
                          <TbChartBar className="w-4 h-4 text-[#47216B]" />
                          <span>Growth Telemetry</span>
                        </div>
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 text-[#47216B] text-[9px] font-bold">
                          <HiOutlineArrowTrendingUp className="w-3 h-3" />
                          +48.6%
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 py-2">
                        <div className="bg-neutral-50 p-2 rounded border border-neutral-100">
                          <span className="text-[8px] text-neutral-400 block">Conversion Rate</span>
                          <span className="text-xs font-bold text-neutral-900">4.82%</span>
                        </div>
                        <div className="bg-neutral-50 p-2 rounded border border-neutral-100">
                          <span className="text-[8px] text-neutral-400 block">Monthly Revenue</span>
                          <span className="text-xs font-bold text-emerald-600">$142.8k</span>
                        </div>
                      </div>

                      <div className="pt-1 flex items-center justify-between text-[8.5px] text-neutral-500">
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>Automated Sync Active</span>
                        </span>
                        <span className="text-[#47216B] font-semibold">Real-time</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
}
