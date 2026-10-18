"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiTypescript,
  SiTailwindcss,
  SiWordpress,
  SiWebflow,
  SiShopify,
  SiPayloadcms,
  SiStrapi,
  SiSanity,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiKubernetes,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { TbBrandOpenai } from "react-icons/tb";

interface TechItem {
  name: string;
  icon?: React.ElementType;
  iconColor?: string;
  customSvg?: React.ReactNode;
}

interface TechCategory {
  id: string;
  name: string;
  technologies: TechItem[];
}

const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    name: "Languages & Frontend Technologies",
    technologies: [
      {
        name: "React.js",
        icon: SiReact,
        iconColor: "#00d8ff",
      },
      {
        name: "Next.js",
        icon: SiNextdotjs,
        iconColor: "#000000",
      },
      {
        name: "Vue.js",
        icon: SiVuedotjs,
        iconColor: "#42b883",
      },
      {
        name: "JavaScript",
        customSvg: (
          <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 3l1.8 15.6L12 21l7.2-2.4L21 3H3z"
              fill="#F7DF1E"
            />
            <path
              d="M12 4.5v15l5.8-1.9L19.3 4.5H12z"
              fill="#E5A910"
            />
            <path
              d="M7.8 8.2h2.2v6.2c0 .9-.5 1.5-1.4 1.5-.6 0-1.1-.3-1.4-.7l.9-1.2c.2.2.3.4.5.4.3 0 .4-.2.4-.6V8.2zm4.8 5.4c.5.5 1.1.9 1.8.9.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.3-1-1.3-.5-2.2-.9-2.2-2.1 0-1.2.9-2.1 2.3-2.1 1 0 1.7.4 2.2.9l-1 1.2c-.3-.4-.7-.6-1.2-.6-.5 0-.8.3-.8.6 0 .4.4.6 1.2.9 1.4.5 2.3 1 2.3 2.2 0 1.3-1 2.2-2.5 2.2-1.2 0-2.1-.5-2.7-1.2l1.1-1.2z"
              fill="#ffffff"
            />
          </svg>
        ),
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        iconColor: "#3178c6",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        iconColor: "#38bdf8",
      },
    ],
  },
  {
    id: "cms",
    name: "CMS & Content Platforms",
    technologies: [
      {
        name: "WordPress",
        icon: SiWordpress,
        iconColor: "#21759b",
      },
      {
        name: "Webflow",
        icon: SiWebflow,
        iconColor: "#146ef5",
      },
      {
        name: "Shopify",
        icon: SiShopify,
        iconColor: "#96bf48",
      },
      {
        name: "Payload CMS",
        icon: SiPayloadcms,
        iconColor: "#000000",
      },
      {
        name: "Strapi",
        icon: SiStrapi,
        iconColor: "#4945ff",
      },
      {
        name: "Sanity",
        icon: SiSanity,
        iconColor: "#f03e2f",
      },
    ],
  },
  {
    id: "backend",
    name: "Backend & Databases",
    technologies: [
      {
        name: "Node.js",
        icon: SiNodedotjs,
        iconColor: "#339933",
      },
      {
        name: "Python",
        icon: SiPython,
        iconColor: "#3776ab",
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        iconColor: "#4169e1",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        iconColor: "#47a248",
      },
      {
        name: "OpenAI GPT-4",
        icon: TbBrandOpenai,
        iconColor: "#10a37f",
      },
      {
        name: "AWS Cloud",
        icon: FaAws,
        iconColor: "#ff9900",
      },
    ],
  },
];

export default function TechSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("frontend");
  const [cycleKey, setCycleKey] = useState<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Auto-switch activates ONLY when user reaches this section in viewport
  const isInView = useInView(sectionRef, {
    amount: 0.2,
  });

  // Reliable 10-second auto-switch timer for categories only when in view
  useEffect(() => {
    if (!isInView) return;

    const timer = setInterval(() => {
      setActiveCategoryId((prevId) => {
        const currentIndex = TECH_CATEGORIES.findIndex((c) => c.id === prevId);
        const nextIndex = (currentIndex + 1) % TECH_CATEGORIES.length;
        return TECH_CATEGORIES[nextIndex].id;
      });
      setCycleKey((prev) => prev + 1);
    }, 10000);

    return () => clearInterval(timer);
  }, [isInView, activeCategoryId]);

  const handleCategoryClick = (id: string) => {
    setActiveCategoryId(id);
    setCycleKey((prev) => prev + 1);
  };

  const currentCategory =
    TECH_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    TECH_CATEGORIES[0];

  return (
    <section
      ref={sectionRef}
      id="tech-stack"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #f9fafb 12%, #f3f4f6 25%, #e5e7eb 40%, #d1d5db 55%, #9ca3af 70%, #6b7280 85%, #374151 100%)",
      }}
      className="w-full text-neutral-900 py-24 sm:py-32 px-6 sm:px-12 lg:px-20 xl:px-28 relative overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Section Heading matching exact design */}
        <div className="mb-14 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-tight text-neutral-950 leading-tight">
            <span className="italic font-normal text-[#47216B]">Tech Stack</span>{" "}
            {" "}We Use In Our Software Development?
          </h2>
        </div>

        {/* 2-Column Layout: Categories List (Left) + Tech Grid (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Category Tabs */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-6 sm:space-y-8">
            {TECH_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategoryId;

              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className="group relative text-left transition-all duration-200 cursor-pointer w-full max-w-sm"
                >
                  <span
                    className={`text-lg sm:text-xl font-medium tracking-tight transition-colors duration-200 block ${
                      isActive
                        ? "text-neutral-950 font-semibold"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    {cat.name}
                  </span>

                  {/* Active Indicator Underline with Moving 10s Slider */}
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryIndicator"
                      className="mt-2 h-[3.5px] w-full bg-neutral-300 rounded-full overflow-hidden"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    >
                      <motion.div
                        key={`${activeCategoryId}-${cycleKey}-${isInView}`}
                        initial={{ width: "0%" }}
                        animate={isInView ? { width: "100%" } : { width: "0%" }}
                        transition={{ duration: 10, ease: "linear" }}
                        className="h-full bg-[#47216B] rounded-full shadow-sm"
                      />
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Clean Bordered Tech Grid */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCategory.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-neutral-300/80 rounded-sm overflow-hidden shadow-sm bg-white/70 backdrop-blur-md"
              >
                {currentCategory.technologies.map((tech, idx) => {
                  const Icon = tech.icon;

                  return (
                    <div
                      key={idx}
                      className="border-r border-b border-neutral-300/80 p-8 sm:p-10 flex flex-col items-center justify-center gap-4 bg-white/95 backdrop-blur-sm transition-all duration-300 hover:bg-white hover:shadow-md group"
                    >
                      {/* Icon */}
                      <div className="w-12 h-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                        {tech.customSvg ? (
                          tech.customSvg
                        ) : Icon ? (
                          <Icon
                            className="w-10 h-10"
                            style={{ color: tech.iconColor || "#000000" }}
                          />
                        ) : null}
                      </div>

                      {/* Name */}
                      <span className="text-sm sm:text-base font-medium text-neutral-900 tracking-tight text-center">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
