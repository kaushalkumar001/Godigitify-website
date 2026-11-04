"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, ShieldCheck, BrainCircuit, Workflow } from "lucide-react";
import { ServiceContent, SERVICES_CONTENT_MAP, DEFAULT_SERVICE_KEY } from "./servicesContentData";

interface ServicesHeroProps {
  service?: ServiceContent;
}

export default function ServicesHero({ service = SERVICES_CONTENT_MAP[DEFAULT_SERVICE_KEY] }: ServicesHeroProps) {
  return (
    <section id={service.id} className="relative bg-white text-neutral-900 pt-24 lg:pt-28 pb-16 lg:pb-20 border-b border-neutral-200 scroll-mt-24">
      {/* Breadcrumbs Row */}
      <div className="border-b border-neutral-200 pb-4 mb-8 lg:mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-neutral-500 font-medium">
            <Link
              href="/products"
              className="hover:text-neutral-900 transition-colors"
            >
              Products
            </Link>
            <ChevronRight className="w-4 h-4 text-neutral-400 stroke-[2]" />
            <span className="text-neutral-500">{service.breadcrumbCategory}</span>
            <ChevronRight className="w-4 h-4 text-neutral-400 stroke-[2]" />
            <span className="text-neutral-900 font-medium">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Reviews, Headline, Copy, Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-7"
          >
            {/* Core Capability Highlights */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
              {/* Security-First */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#47216B]/10 border border-[#47216B]/15 flex items-center justify-center text-[#47216B] shrink-0">
                  <ShieldCheck className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-[13px] font-bold text-neutral-950 leading-tight tracking-tight">
                    Security-First
                  </span>
                  <span className="text-[11px] text-neutral-500 font-medium leading-tight mt-0.5">
                    By design
                  </span>
                </div>
              </div>

              <div className="hidden sm:block w-px h-6 bg-neutral-200" />

              {/* AI-Enabled */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#47216B]/10 border border-[#47216B]/15 flex items-center justify-center text-[#47216B] shrink-0">
                  <BrainCircuit className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-[13px] font-bold text-neutral-950 leading-tight tracking-tight">
                    AI-Enabled
                  </span>
                  <span className="text-[11px] text-neutral-500 font-medium leading-tight mt-0.5">
                    Intelligent systems
                  </span>
                </div>
              </div>

              <div className="hidden sm:block w-px h-6 bg-neutral-200" />

              {/* End-to-End */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#47216B]/10 border border-[#47216B]/15 flex items-center justify-center text-[#47216B] shrink-0">
                  <Workflow className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-[13px] font-bold text-neutral-950 leading-tight tracking-tight">
                    End-to-End
                  </span>
                  <span className="text-[11px] text-neutral-500 font-medium leading-tight mt-0.5">
                    Digital execution
                  </span>
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-medium text-neutral-950 tracking-tight leading-[1.14]">
              {service.heroHeadline}
            </h2>

            {/* Subtext Paragraphs */}
            <div className="space-y-4 text-base sm:text-[17px] text-neutral-700 leading-relaxed max-w-xl font-normal">
              <p>{service.heroSubtext1}</p>
              <p>{service.heroSubtext2}</p>
            </div>

            {/* Solutions Include List */}
            {service.solutionsInclude && service.solutionsInclude.length > 0 && (
              <div className="pt-2 pb-1">
                <span className="text-xs font-semibold text-[#47216B] uppercase tracking-wider block mb-2.5">
                  Solutions include:
                </span>
                <div className="flex flex-wrap gap-2">
                  {service.solutionsInclude.map((item, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-[13px] font-medium bg-neutral-100 text-neutral-800 border border-neutral-200 hover:border-[#47216B]/50 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#47216B]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/contact?service=${service.id}`}
                className="inline-flex items-center justify-center gap-2.5 bg-[#47216B] hover:bg-gray-700 text-white font-semibold text-sm sm:text-base px-6 sm:px-7 py-3.5 transition-all shadow-sm hover:shadow group"
              >
                <span>Book a free consultation</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-300 font-semibold text-sm sm:text-base px-6 sm:px-7 py-3.5 transition-all"
              >
                <span>See Our Work</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Architectural Showcase Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 relative w-full flex items-center justify-center"
          >
            <div className="relative w-full aspect-[473/510] max-w-[560px] bg-[#141416] rounded-none overflow-hidden shadow-2xl border border-neutral-200">
              <Image
                src="/images/products/hero-blocks.png"
                alt={`${service.title} Services Showcase`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-left-top"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
