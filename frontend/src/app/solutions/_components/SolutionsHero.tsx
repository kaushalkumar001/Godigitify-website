"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function SolutionsHero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-transparent text-white pt-24 lg:pt-32 pb-16">
      {/* Top Spotlight Effect */}
      <div 
        className="absolute top-0 left-12 w-[380px] sm:w-[480px] h-[350px] pointer-events-none -z-10 opacity-35"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 45%, transparent 75%)",
          filter: "blur(28px)",
        }}
      />

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Heading, Copy, CTA, and Stats */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] xl:text-[60px] font-medium text-white tracking-tight leading-[1.08] mb-6">
            Websites that <br />
            turn into <span className="italic font-serif font-medium text-[#A855F7]">leads.</span>
          </h1>

          {/* Subtitle Description */}
          <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed mb-8 max-w-100">
            We design and build conversion-focused websites for B2B businesses across the US, UK, Europe, and beyond. Strategy-first. Source code yours. No templates, ever.
          </p>

          {/* CTA Button */}
          <div className="mb-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-white hover:bg-neutral-100 text-black font-semibold text-sm sm:text-base px-6 py-3 rounded-[3px] transition-all duration-200 shadow-xl hover:scale-[1.02] active:scale-[0.98] group"
            >
              <span>See Our Work</span>
              <ChevronRight className="w-4 h-4 text-[#A855F7] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* 3 Metric Stats */}
          <div className="grid grid-cols-3 gap-6 pt-2 max-w-md">
            <div>
              <div className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-white tracking-tight">
                238+
              </div>
              <div className="text-xs sm:text-sm text-neutral-400 mt-1 font-normal">
                Projects
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-white tracking-tight">
                23
              </div>
              <div className="text-xs sm:text-sm text-neutral-400 mt-1 font-normal">
                Countries
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-white tracking-tight">
                7+
              </div>
              <div className="text-xs sm:text-sm text-neutral-400 mt-1 font-normal">
                Years
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Video Showcase Player */}
        <div className="lg:col-span-7 flex items-center justify-center lg:justify-end overflow-visible">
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

