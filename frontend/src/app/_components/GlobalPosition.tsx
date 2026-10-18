"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Globe2,
  Cpu,
  Smartphone,
  Layers,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

export interface GlobalPositionCardItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const GLOBAL_REGIONS: GlobalPositionCardItem[] = [
  {
    id: "region-1",
    number: "01",
    tag: "HQ & Engineering",
    title: "India",
    description: "Core AI, software engineering, and digital innovation hub.",
    icon: Briefcase,
  },
  {
    id: "region-2",
    number: "02",
    tag: "Enterprise Strategy",
    title: "North America",
    description: "Enterprise solutions, cloud architecture, and strategic growth.",
    icon: Globe2,
  },
  {
    id: "region-3",
    number: "03",
    tag: "Modernization",
    title: "Europe",
    description: "Scalable cloud modernization, security, and digital experiences.",
    icon: Cpu,
  },
  {
    id: "region-4",
    number: "04",
    tag: "Digital Ecosystems",
    title: "Middle East & Africa",
    description: "High-impact web products, automation, and brand engineering.",
    icon: Smartphone,
  },
  {
    id: "region-5",
    number: "05",
    tag: "Product Scaling",
    title: "Asia-Pacific",
    description: "Agile product development, UI/UX, and performance optimization.",
    icon: Layers,
  },
  {
    id: "region-6",
    number: "06",
    tag: "24/7 SLA Delivery",
    title: "Global Remote Teams",
    description: "Seamless follow-the-sun collaboration across timezones.",
    icon: Lightbulb,
  },
];

export default function GlobalPosition() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full bg-[#EBECEE] text-[#141416] py-16 sm:py-24 px-4 sm:px-8 lg:px-14">
      <div className="max-w-[1450px] mx-auto">
        {/* Top Header Row: Left Text & Right Nav Arrow Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#47216B] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#47216B] animate-pulse" />
              GLOBAL POSITIONING
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141416] leading-[1.12] mb-4">
              Built in India.{" "}
              <span className="text-[#47216B]">Engineered for the World.</span>
            </h2>

            <p className="text-gray-700 text-base sm:text-lg font-normal leading-relaxed">
              Godigitify™ operates with a global-first delivery model, empowering organizations, founders, and enterprises with agile engineering, AI, and scalable digital ecosystems.
            </p>
          </motion.div>

          {/* Controls: Horizontal Scroll Nav Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="w-12 h-12 rounded-full border border-gray-300 hover:border-[#47216B] bg-white text-gray-700 hover:text-[#47216B] flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs hover:shadow"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="w-12 h-12 rounded-full bg-[#47216B] hover:bg-[#381a54] text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs hover:shadow"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Carousel */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-6 pt-2 snap-x snap-mandatory scrollbar-none scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {GLOBAL_REGIONS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="w-[290px] sm:w-[340px] shrink-0 snap-start bg-[#D9DDE2] border border-black/5 hover:border-black/20 p-7 sm:p-8 rounded-none flex flex-col justify-between min-h-[300px] sm:min-h-[320px] transition-all duration-300 group relative overflow-hidden shadow-xs cursor-pointer"
              >
                {/* Line Art Background Grid Texture */}
                <svg
                  className="absolute bottom-0 right-0 w-44 h-44 pointer-events-none opacity-15 select-none transition-all duration-500 group-hover:opacity-40 group-hover:scale-110"
                  viewBox="0 0 200 200"
                  fill="none"
                >
                  <circle cx="150" cy="150" r="120" stroke="#47216B" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="150" cy="150" r="80" stroke="#47216B" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="200" y1="30" x2="30" y2="200" stroke="#47216B" strokeWidth="1" opacity="0.5" />
                  <line x1="200" y1="70" x2="70" y2="200" stroke="#47216B" strokeWidth="1" opacity="0.5" />
                </svg>

                {/* Top Row: Badge & Icon */}
                <div className="relative z-10 flex items-start justify-between">
                  <span className="text-xs font-mono font-semibold text-[#47216B] px-3 py-1 rounded-full bg-white/90 border border-[#47216B]/20 shadow-2xs">
                    {card.number}
                  </span>

                  <div className="w-12 h-12 rounded-lg bg-white border border-[#47216B]/20 flex items-center justify-center text-[#47216B] shadow-2xs transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-6 h-6 stroke-[1.75]" />
                  </div>
                </div>

                {/* Middle / Bottom Content */}
                <div className="relative z-10 mt-6">
                  <span className="text-xs font-medium text-gray-700 uppercase tracking-wider block mb-1">
                    {card.tag}
                  </span>
                  <h3 className="text-2xl font-bold text-[#141416] tracking-tight mb-2 group-hover:text-[#47216B] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-700 font-normal leading-relaxed mb-4">
                    {card.description}
                  </p>

                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#47216B] group-hover:translate-x-1 transition-transform">
                    <span>Explore Delivery</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Sub-Bar */}
        <div className="mt-8 pt-6 border-t border-gray-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-700 font-medium">
          <p className="italic">Serving clients and partners across global markets.</p>
          <p className="text-[#47216B] font-semibold">Global Thinking. Agile Delivery. Local Understanding.</p>
        </div>
      </div>
    </section>
  );
}
