"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { SolutionContent } from "./solutionsContentData";

interface SolutionsHeroProps {
  solution: SolutionContent;
  activeKey?: string;
  onSelectSolution?: (key: string) => void;
}

export default function SolutionsHero({
  solution,
}: SolutionsHeroProps) {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-transparent text-white pt-24 lg:pt-32 pb-16 select-text">
      {/* Top Spotlight Effect */}
      <div
        className="absolute top-0 left-12 w-[380px] sm:w-[480px] h-[350px] pointer-events-none -z-10 opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 45%, transparent 75%)",
          filter: "blur(28px)",
        }}
      />

      <div className="w-full max-w-10xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-5 lg:gap-30 items-center">
          {/* Left Column: Heading, Copy, CTA, and Stats */}
          <div className="lg:col-span-5 flex flex-col justify-center">

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] xl:text-[58px] font-medium text-white tracking-tight leading-[1.1] mb-6">
              {solution.heroHeadline} <br />
              <span className="italic font-serif font-normal text-[#A855F7] text-3xl">
                {solution.heroHighlight}
              </span>
            </h1>

            {/* Subtitle Description */}
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed mb-8 max-w-2xl">
              {solution.heroDescription}
            </p>

            {/* CTA Button */}
            <div className="mb-10 flex flex-wrap gap-4 items-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-white hover:bg-neutral-100 text-black font-semibold text-sm sm:text-base px-6 py-3.5 rounded-[4px] transition-all duration-200 shadow-xl hover:scale-[1.02] active:scale-[0.98] group"
              >
                <span>Consult With {solution.title.split("&")[0].trim()} Specialists</span>
                <ChevronRight className="w-4 h-4 text-[#47216B] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* 3 Metric Stats */}
            <div className="grid grid-cols-3 gap-6 pt-2 max-w-2xl border-t border-white/10">
              {solution.stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-400 mt-1 font-normal">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Video Showcase Player */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end overflow-visible">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full lg:scale-110 xl:scale-125 origin-center h-auto object-contain rounded-xl block pointer-events-none"
              src="https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQ4EuUXipMt0kKHb3CN4vFu1QTDzWA2gLdhlms"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
