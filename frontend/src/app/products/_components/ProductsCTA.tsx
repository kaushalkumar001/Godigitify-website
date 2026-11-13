"use client";

import React from "react";
import Link from "next/link";
import { ServiceContent } from "./servicesContentData";

interface ProductsCTAProps {
  product?: ServiceContent;
}

export default function ProductsCTA({ product }: ProductsCTAProps) {
  const heading = product
    ? `Ready to build your ${product.title} ${product.category}?`
    : "Ready to accelerate your digital growth?";

  return (
    <section className="py-20 border-t border-white/10 bg-[#0B0F17] text-center">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-16">
        <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight mb-5">
          {heading}
        </h2>
        <p className="text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto mb-8 font-light">
          Whether you need a full platform build, custom integrations, technical SEO overhaul, or unified infrastructure, our solution architects are ready to build your roadmap.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href={product ? `/contact?product=${product.id}` : "/contact"}
            className="bg-white hover:bg-neutral-100 text-black font-semibold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-sm transition-all shadow-xl hover:scale-[1.02]"
          >
            Get Started Free
          </Link>
          <Link
            href={product ? `/contact?product=${product.id}` : "/contact"}
            className="border border-white/20 hover:border-white/40 hover:bg-white/5 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-sm transition-all"
          >
            Book a Strategy Call
          </Link>
        </div>
      </div>
    </section>
  );
}
