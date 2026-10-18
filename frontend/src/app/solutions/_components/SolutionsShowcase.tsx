"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export type SolutionTabKey = "web-development" | "seo" | "analytics";

export interface ShowcaseCard {
  num: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}

export interface TabContent {
  tabLabel: string;
  title: string;
  subtitle: string;
  cards: ShowcaseCard[];
}

export const TAB_DATA: Record<SolutionTabKey, TabContent> = {
  "web-development": {
    tabLabel: "Web Development",
    title: "Web Development",
    subtitle:
      "Modern, data-informed websites built for performance, security, and scalability.",
    cards: [
      {
        num: "01",
        title: "Company\nprofile",
        description:
          "Credible presence with structured, on-brand storytelling.",
        image: "/images/solutions/company-profile.jpg",
        alt: "Company profile website mockup on laptop",
        href: "/products#builder",
      },
      {
        num: "02",
        title: "Landing\npage",
        description:
          "Conversion-focused pages built for speed and clarity.",
        image: "/images/solutions/landing-page.jpg",
        alt: "Landing page mockup on laptop",
        href: "/products#builder",
      },
      {
        num: "03",
        title: "E-\ncommerce",
        description:
          "Modern storefronts with seamless discovery and checkout.",
        image: "/images/solutions/ecommerce-phone.jpg",
        alt: "E-commerce mobile app on smartphone",
        href: "/products#store",
      },
    ],
  },
  seo: {
    tabLabel: "SEO",
    title: "Search Engine Optimization",
    subtitle:
      "Data-backed organic growth strategies engineered to capture high-intent search traffic and outrank competitors.",
    cards: [
      {
        num: "01",
        title: "Technical\nSEO",
        description:
          "Site architecture, Core Web Vitals, schema markup, and crawl optimization.",
        image: "/images/solutions/ai-automation-mockup.png",
        alt: "Technical SEO and site architecture",
        href: "/products#seo",
      },
      {
        num: "02",
        title: "Keyword\nsystems",
        description:
          "High-ranking keyword clustering, topical authority, and editorial hubs.",
        image: "/images/solutions/helixr-mockup.png",
        alt: "Keyword clustering and content systems",
        href: "/products#seo",
      },
      {
        num: "03",
        title: "Local &\nglobal",
        description:
          "Google Map Pack dominance and multi-region international search presence.",
        image: "/images/solutions/cloud-devops-mockup.png",
        alt: "Local and global search ranking",
        href: "/products#seo",
      },
    ],
  },
  analytics: {
    tabLabel: "Analytics",
    title: "Analytics & Telemetry",
    subtitle:
      "Actionable user behavior telemetry, conversion tracking, and multi-touch revenue attribution.",
    cards: [
      {
        num: "01",
        title: "Conversion\ntelemetry",
        description:
          "Privacy-first event tracking, user journeys, and funnel drop-off diagnostics.",
        image: "/images/solutions/ecommerce-mockup.png",
        alt: "Conversion tracking and analytics",
        href: "/products#analytics",
      },
      {
        num: "02",
        title: "Attribution\nmodeling",
        description:
          "Multi-touch ROI tracking across marketing channels and organic touchpoints.",
        image: "/images/solutions/custom-apps-mockup.png",
        alt: "Multi-touch revenue attribution",
        href: "/products#analytics",
      },
      {
        num: "03",
        title: "Executive\ndashboards",
        description:
          "Automated KPI dashboards, real-time metrics, and behavioral heatmaps.",
        image: "/images/solutions/helixr-mockup.png",
        alt: "Executive dashboards and telemetry",
        href: "/products#analytics",
      },
    ],
  },
};

const TABS: { key: SolutionTabKey; label: string }[] = [
  { key: "web-development", label: "Web Development" },
  { key: "seo", label: "SEO" },
  { key: "analytics", label: "Analytics" },
];

export default function SolutionsShowcase() {
  const [activeTab, setActiveTab] = useState<SolutionTabKey>("web-development");
  const [hoveredCardIdx, setHoveredCardIdx] = useState<number | null>(null);

  const currentTabContent = TAB_DATA[activeTab];

  return (
    <section className="py-16 sm:py-24 border-t border-white/10 bg-[#080B11]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="pl-2 sm:pl-6 lg:pl-10">
          {/* Top Navigation Tabs with Sliding Motion Indicator */}
          <div className="relative flex items-center gap-6 sm:gap-8 mb-10 border-b border-white/10 pb-4">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.key);
                    setHoveredCardIdx(null);
                  }}
                  className={`relative text-xs sm:text-sm tracking-wide font-medium transition-colors duration-200 pb-4 -mb-4 cursor-pointer select-none ${
                    isActive
                      ? "text-[#A855F7] font-semibold"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeSolutionTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A855F7] shadow-[0_0_12px_rgba(168,85,247,0.7)]"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Animated Tab Content Body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Category Title & Subtitle */}
              <div className="mb-10 sm:mb-14">
                <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-normal text-white tracking-tight leading-tight mb-3">
                  {currentTabContent.title}
                </h2>
                <p className="text-sm sm:text-base text-neutral-400 max-w-3xl font-light leading-relaxed">
                  {currentTabContent.subtitle}
                </p>
              </div>

              {/* 3 Showcase Cards Grid */}
              <div
                className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
                onMouseLeave={() => setHoveredCardIdx(null)}
              >
                {currentTabContent.cards.map((card, idx) => {
                  const isDimmed =
                    hoveredCardIdx !== null && hoveredCardIdx !== idx;
                  return (
                    <motion.div
                      key={card.num + card.title}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.35,
                          delay: idx * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }}
                    >
                      <Link
                        href={card.href}
                        onMouseEnter={() => setHoveredCardIdx(idx)}
                        className={`block transform-gpu transition-opacity duration-300 ease-out will-change-[opacity] ${
                          isDimmed ? "opacity-70" : "opacity-100"
                        }`}
                      >
                        {/* Card Image Container */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900 border border-white/10 shadow-2xl">
                          <Image
                            src={card.image}
                            alt={card.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover w-full h-full"
                            priority={idx === 0}
                          />
                        </div>

                        {/* Card Title with Number */}
                        <div className="flex items-start justify-between gap-3 mt-6 mb-3">
                          <h3 className="text-5xl sm:text-7xl lg:text-[50px] font-medium text-white tracking-tight leading-[1] whitespace-pre-line">
                            {card.title}
                          </h3>
                          <span className="text-xs font-mono text-neutral-400 tracking-widest pt-1.5 shrink-0">
                            {card.num}
                          </span>
                        </div>

                        {/* Card Description */}
                        <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                          {card.description}
                        </p>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
