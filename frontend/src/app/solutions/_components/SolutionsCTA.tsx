"use client";

import React from "react";
import Link from "next/link";
import { SolutionContent } from "./solutionsContentData";

interface SolutionsCTAProps {
  solution?: SolutionContent;
}

export default function SolutionsCTA({ solution }: SolutionsCTAProps = {}) {
  const title = solution?.title || "digital growth";

  return (
    <section className="py-20 lg:py-28 border-t border-white/10 bg-[#0B0F17] text-center select-text">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-16">
        <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight mb-5">
          Ready to engineer your {title}?
        </h2>
        <p className="text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
          Whether you need an enterprise architecture review, zero-downtime migration, or dedicated engineering sprints, our solution specialists are ready to build your roadmap.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="bg-white hover:bg-neutral-100 text-black font-semibold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-sm transition-all shadow-xl hover:scale-[1.02]"
          >
            Schedule a Consultation
          </Link>
          <Link
            href="/contact"
            className="border border-white/20 hover:border-[#47216B] hover:bg-[#47216B]/20 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-sm transition-all"
          >
            Talk to an Architect
          </Link>
        </div>
      </div>
    </section>
  );
}
