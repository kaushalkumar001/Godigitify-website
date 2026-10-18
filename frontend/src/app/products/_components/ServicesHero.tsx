"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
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
            {/* Reviews / Trust Badges */}
            <div className="flex items-center gap-8 pt-1">
              {/* Clutch Badge */}
              <div className="flex items-center gap-2">
                <span className="text-[#47216B] font-extrabold text-lg sm:text-xl leading-none">
                  4.5
                </span>
                <span className="text-neutral-500 text-xs font-semibold uppercase tracking-wider">
                  Stars
                </span>
                <span className="font-extrabold text-lg sm:text-xl text-neutral-950 tracking-tight ml-1 font-sans">
                  Clutch
                </span>
              </div>

              {/* DesignRush Badge */}
              <div className="flex items-center gap-2">
                <span className="text-[#47216B] font-extrabold text-lg sm:text-xl leading-none">
                  4.5
                </span>
                <span className="text-neutral-500 text-xs font-semibold uppercase tracking-wider">
                  Stars
                </span>
                <div className="flex items-center gap-1.5 ml-1">
                  <div className="flex flex-col items-center justify-center space-y-0.5">
                    <span className="w-2 h-2 rotate-45 border-t-2 border-r-2 border-black" />
                  </div>
                  <span className="font-extrabold text-sm sm:text-base tracking-widest text-neutral-950 uppercase">
                    DESIGNRUSH
                  </span>
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-medium text-neutral-950 tracking-tight leading-[1.14]">
              {service.heroHeadline}
            </h1>

            {/* Subtext Paragraphs */}
            <div className="space-y-4 text-base sm:text-[17px] text-neutral-700 leading-relaxed max-w-xl font-normal">
              <p>{service.heroSubtext1}</p>
              <p>{service.heroSubtext2}</p>
            </div>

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
