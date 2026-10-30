"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Brain,
  Database,
  Code,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Smartphone,
  Cloud,
  Layers,
  Globe,
  Bot,
  Workflow,
  Palette,
  Sparkles,
  Server,
  Network,
  CheckCircle2,
} from "lucide-react";
import { SERVICES_CONTENT_MAP } from "./servicesContentData";

const ICON_MAP: Record<string, any> = {
  "ai-automation": Brain,
  "ai-agentic-solutions": Bot,
  "intelligent-process-automation": Workflow,
  "custom-software": Code,
  "product-saas": Layers,
  "web-digital": Globe,
  "mobile-apps": Smartphone,
  "cloud-modernization": Cloud,
  "data-analytics": Database,
  "cybersecurity": ShieldCheck,
  "ui-ux-design": Palette,
  "digital-brand-engineering": Sparkles,
  "managed-tech-services": Server,
  "enterprise-integrations": Network,
  "quality-engineering": CheckCircle2,
};

export interface OtherServicesProps {
  activeServiceId?: string;
}

export default function OtherServices({ activeServiceId }: OtherServicesProps = {}) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      // Scroll by roughly the width of one card + gap, or half container
      const scrollAmount = current.clientWidth > 768 ? 364 : current.clientWidth;
      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const services = Object.values(SERVICES_CONTENT_MAP).filter(
    (service, index, self) =>
      service.id !== activeServiceId &&
      service.id !== "ai-automation" &&
      self.findIndex((s) => s.id === service.id || s.title === service.title) === index
  );

  return (
    <section className="w-full bg-[#fafafa] py-20 sm:py-28 px-6 sm:px-12 lg:px-20 xl:px-28 border-t border-gray-200 overflow-hidden">
      <div className="max-w-[1360px] mx-auto relative">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-14">
          <div>
            <span className="text-[#47216B] font-semibold tracking-wide uppercase text-sm mb-3 block">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-950 tracking-tight">
              Need other Services?
            </h2>
          </div>
          
          <div className="flex items-center gap-4 self-start sm:self-auto">
            {/* Slider Arrows */}
            <div className="flex items-center gap-2 mr-2 hidden sm:flex">
              <button 
                onClick={() => scroll("left")}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-[#47216B] hover:text-white hover:border-[#47216B] transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => scroll("right")}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-[#47216B] hover:text-white hover:border-[#47216B] transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <Link 
              href="/products"
              className="inline-flex items-center justify-center px-6 py-2.5 border border-[#47216B] text-[#47216B] font-medium rounded hover:bg-[#47216B] hover:text-white transition-colors"
            >
              View All
            </Link>
          </div>
        </div>

        {/* Mobile Arrows (Visible only on small screens) */}
        <div className="flex items-center gap-3 mb-6 sm:hidden">
          <button 
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-[#47216B] hover:text-white hover:border-[#47216B] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-[#47216B] hover:text-white hover:border-[#47216B] transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Cards Slider Grid */}
        <div className="relative -mx-6 sm:-mx-12 lg:-mx-20 xl:-mx-28 px-6 sm:px-12 lg:px-20 xl:px-28">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 snap-x snap-mandatory scrollbar-none pb-8 pt-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {services.map((service, idx) => {
              const Icon = ICON_MAP[service.id] || Code;
              
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="bg-white rounded-xl border border-gray-200 p-8 flex flex-col min-w-[280px] sm:min-w-[340px] max-w-[340px] shrink-0 snap-start shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <Icon className="w-6 h-6 text-[#47216B] stroke-[1.5]" />
                    <h3 className="text-lg font-semibold text-gray-900 leading-tight">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 leading-relaxed text-[15px] mb-8 flex-grow line-clamp-4">
                    {service.catalogSubtext}
                  </p>
                  
                  <Link 
                    href={`/products#${service.id}`}
                    onClick={(e) => {
                      if (typeof window !== "undefined") {
                        if (window.location.pathname.includes('/products')) {
                           window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }
                    }}
                    className="inline-flex items-center text-[#47216B] font-semibold text-[15px] hover:text-[#361751] transition-colors mt-auto group-hover:underline decoration-2 underline-offset-4 w-fit"
                  >
                    Learn More
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
