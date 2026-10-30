"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Brain,
  Code,
  Globe,
  Smartphone,
  Cloud,
  ShieldCheck,
  Database,
  Palette,
  CheckCircle2,
  Sparkles,
  Layers,
  Cpu,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SolutionContent } from "./solutionsContentData";

const ICON_MAP: Record<string, React.ElementType> = {
  brain: Brain,
  code: Code,
  globe: Globe,
  smartphone: Smartphone,
  cloud: Cloud,
  shield: ShieldCheck,
  database: Database,
  palette: Palette,
  checkCircle: CheckCircle2,
  sparkles: Sparkles,
  layers: Layers,
  cpu: Cpu,
};

interface FlowSolutionsProps {
  solution: SolutionContent;
}

export default function FlowSolutions({ solution }: FlowSolutionsProps) {
  const [activeTab, setActiveTab] = useState<string>(
    solution?.pillars?.[0]?.id || ""
  );

  useEffect(() => {
    if (solution?.pillars && solution.pillars.length > 0) {
      setActiveTab(solution.pillars[0].id);
    }
  }, [solution?.id]);

  const activePillar =
    solution?.pillars?.find((p) => p.id === activeTab) ||
    solution?.pillars?.[0];

  if (!solution || !activePillar) return null;

  return (
    <section className="py-20 lg:py-28 bg-white text-neutral-900 w-full overflow-hidden select-text border-t border-neutral-100">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-10 lg:mb-14">
          <h3 className="text-[#47216B] font-semibold text-sm sm:text-base tracking-wider uppercase mb-3">
            {solution.tagline}
          </h3>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight">
            How We Deliver {solution.title}
          </h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {solution.pillars.map((pillar) => {
              const isActive = activeTab === pillar.id;
              const Icon = ICON_MAP[pillar.iconName] || Cpu;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveTab(pillar.id)}
                  className={`text-left w-full p-5 lg:p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-white border-[#47216B] shadow-md ring-1 ring-[#47216B]/20"
                      : "bg-[#F9F9F9] border-transparent hover:bg-neutral-100/70"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2.5 rounded-lg shrink-0 ${
                        isActive
                          ? "bg-[#47216B]/10 text-[#47216B]"
                          : "bg-neutral-200/60 text-gray-600"
                      }`}
                    >
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <div>
                      <h4
                        className={`text-base sm:text-lg font-semibold mb-1 ${
                          isActive ? "text-gray-950 font-bold" : "text-gray-800"
                        }`}
                      >
                        {pillar.title}
                      </h4>
                      <p className="text-[13px] sm:text-sm text-gray-700 leading-relaxed font-normal pr-2">
                        {pillar.subtext}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Content */}
          <div className="lg:col-span-7">
            <div className="bg-[#F8F9F6] rounded-2xl p-8 lg:p-12 h-full flex flex-col border border-neutral-200/80">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: "easeInOut" }}
                  className="flex-grow flex flex-col"
                >
                  <div className="mb-8">
                    <h3 className="text-2xl sm:text-[30px] font-bold text-gray-950 mb-4 tracking-tight leading-snug">
                      {activePillar.details.title}
                    </h3>
                    <p className="text-gray-700 text-[15px] sm:text-base leading-relaxed mb-6 font-normal">
                      {activePillar.details.description}
                    </p>

                    <div className="grid grid-cols-1 gap-3.5 pt-2">
                      {activePillar.details.bullets.map((bullet, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-[18px] h-[18px] shrink-0 text-[#47216B] mt-1 stroke-[2.5]" />
                          <p className="text-[14px] sm:text-[15px] text-gray-700 leading-relaxed font-medium">
                            {bullet}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative w-full h-[280px] sm:h-[340px] rounded-xl overflow-hidden mt-auto shadow-md border border-neutral-200 bg-neutral-900">
                    <Image
                      src={activePillar.details.image}
                      alt={activePillar.details.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 55vw"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
