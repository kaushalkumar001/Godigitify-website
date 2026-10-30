"use client";

import React from "react";
import {
  Code,
  BrainCircuit,
  Cpu,
  ShieldCheck,
  Palette,
  Sparkles,
  Plus,
} from "lucide-react";
import { WHY_GODIGITIFY_DATA } from "./whyGodigitifyContentData";

const PILLAR_ICONS = [
  Code,
  BrainCircuit,
  Cpu,
  ShieldCheck,
  Palette,
  Sparkles,
];

export default function WhyGodigitifyDifferentiator() {
  const { differentiator } = WHY_GODIGITIFY_DATA;

  return (
    <section className="py-20 lg:py-28 bg-[#F8F7FB] text-neutral-900 w-full select-text border-b border-neutral-200 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#47216B] block mb-2">
            {differentiator.kicker}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 tracking-tight leading-snug mb-3">
            {differentiator.title}
          </h2>
          <p className="text-base sm:text-lg font-semibold text-[#47216B]">
            {differentiator.subtitle}
          </p>
        </div>

        {/* 6 Intersection Items in a Clean Grid with + Connectors */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 mb-14">
          {differentiator.intersections.map((name, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];

            return (
              <div
                key={name}
                className="relative bg-white rounded-xl p-5 border border-neutral-200/90 shadow-[0_4px_20px_rgb(0,0,0,0.05)] text-center flex flex-col items-center justify-center hover:-translate-y-1 hover:border-[#47216B]/40 transition-all duration-300"
              >
                {/* Plus connector between cards */}
                {idx < differentiator.intersections.length - 1 && (
                  <div className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border border-neutral-300 text-[#47216B] items-center justify-center shadow-xs z-10">
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                )}

                <div className="w-10 h-10 rounded-lg bg-[#47216B]/10 text-[#47216B] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="text-xs sm:text-sm font-bold text-neutral-950 leading-tight">
                  {name}
                </div>
              </div>
            );
          })}
        </div>

        {/* Advantage Callout Box */}
        <div className="max-w-4xl mx-auto rounded-2xl p-8 sm:p-12 bg-gradient-to-br from-[#47216B] to-[#361852] text-white text-center shadow-xl shadow-[#47216B]/20">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-200 block mb-3">
            {differentiator.advantageLead}
          </span>
          <blockquote className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
            “{differentiator.advantageQuote}”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
