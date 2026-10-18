"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import RotatingGlobe from "./RotatingGlobe";

interface ClientReview {
  id: string;
  name: string;
  logoLabel: string;
  isAchievements?: boolean;
  tagline?: string;
  quote?: string;
  author?: {
    name: string;
    role: string;
    location?: string;
    avatar?: string;
  };
  geo?: {
    lat: number;
    lon: number;
    region: string;
  };
}

const TABS: ClientReview[] = [
  {
    id: "achievements",
    name: "Our Achievements",
    logoLabel: "Our Achievements",
    isAchievements: true,
  },
  {
    id: "sviet",
    name: "SVIET",
    logoLabel: "SVIET",
    tagline: "Swami Vivekanand Group of Institutes & Technology",
    quote:
      "The front end and the back end were both quite technical. They built the lot. We looked at a few different parties. Godigitify was our preferred choice, and we're really happy.",
    author: {
      name: "Mr. Vishal Garg",
      role: "Director Secretarial and Administration",
      location: "SVIET, India",
      avatar: "/images/vishal-sir.jpg",
    },
    geo: {
      lat: 30.5,
      lon: 76.8,
      region: "india",
    },
  },
  {
    id: "alliance",
    name: "Alliance",
    logoLabel: "ALLIANCE",
    tagline: "Global University & Advanced Learning Ecosystem",
    quote:
      "The engineering depth and modern Next.js architecture they delivered gave our academic platform an unmatched edge. Fast, disciplined, and proactive team.",
    author: {
      name: "Rishi Kumar",
      role: "Head of Digital Transformation",
      location: "Alliance University, India",
      avatar: "/images/testimonial-portrait.png",
    },
    geo: {
      lat: 12.9,
      lon: 77.5,
      region: "india",
    },
  },
  {
    id: "uia",
    name: "UIA",
    logoLabel: "UIA",
    tagline: "Global Accreditation & Certification Portal",
    quote:
      "Working across multi-language certification workflows was a challenge until Godigitify modernized our member management engine. A true strategic partner.",
    author: {
      name: "Dr. Elena Rostova",
      role: "Director of Technology",
      location: "UIA, Global",
      avatar: "/images/testimonial-portrait.png",
    },
    geo: {
      lat: 46.2,
      lon: 6.1,
      region: "europe",
    },
  },
  {
    id: "saa",
    name: "saa interiors + architecture",
    logoLabel: "saa interiors + architecture",
    tagline: "Award-Winning Architectural Showcase & CMS",
    quote:
      "Our portfolio needed an editorial, interactive experience that reflected the precision of our architectural designs. The result blew our clients and stakeholders away.",
    author: {
      name: "Samantha Wright",
      role: "Managing Principal",
      location: "SAA Studio, USA",
      avatar: "/images/testimonial-portrait.png",
    },
    geo: {
      lat: 34.0,
      lon: -118.2,
      region: "usa",
    },
  },
  {
    id: "directearcare",
    name: "DirectEarCare",
    logoLabel: "DirectEarCare",
    tagline: "Telehealth Clinical Booking & Patient Workflow",
    quote:
      "From patient intake to real-time audiologist calendar sync, the platform Godigitify built operates seamlessly with zero friction. Patients love the ease of use.",
    author: {
      name: "Dr. Jonathan Blake",
      role: "Lead Audiologist & Founder",
      location: "DirectEarCare, UK",
      avatar: "/images/testimonial-portrait.png",
    },
    geo: {
      lat: 51.5,
      lon: -0.1,
      region: "uk",
    },
  },
];

export default function ReviewSection() {
  const [activeTab, setActiveTab] = useState<string>("achievements");
  const [cycleKey, setCycleKey] = useState<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Auto-switch activates ONLY when user reaches this section in viewport
  const isInView = useInView(sectionRef, {
    amount: 0.2,
  });

  // Reliable 10-second auto-switch timer only when in view
  useEffect(() => {
    if (!isInView) return;

    const timer = setInterval(() => {
      setActiveTab((prevTab) => {
        const currentIndex = TABS.findIndex((t) => t.id === prevTab);
        const nextIndex = (currentIndex + 1) % TABS.length;
        return TABS[nextIndex].id;
      });
      setCycleKey((prev) => prev + 1);
    }, 10000);

    return () => clearInterval(timer);
  }, [isInView, activeTab]);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setCycleKey((prev) => prev + 1);
  };

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white text-neutral-900 py-20 sm:py-28 px-6 sm:px-12 lg:px-20 xl:px-28"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Heading */}
        <div className="mb-10 sm:mb-14">
          <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-tight text-neutral-950 leading-tight">
            Real Stories, Real Results<span className="text-[#47216B]">.</span>
          </h2>
        </div>

        {/* Tab / Client Navigation Bar */}
        <div className="border-b border-neutral-200 mb-10 overflow-x-auto scrollbar-none">
          <div className="flex items-center min-w-max relative">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`relative py-4 px-6 sm:px-8 text-left transition-colors duration-200 ${
                    isActive
                      ? "text-neutral-950 font-medium"
                      : "text-neutral-400 hover:text-neutral-700 font-normal"
                  }`}
                >
                  {/* Premium Animated Active Indicator & Visible 10s Moving Slider */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute top-0 left-0 right-0 h-[3.5px] bg-neutral-200 overflow-hidden z-20"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    >
                      {/* 10s Auto-rotation countdown moving slider */}
                      <motion.div
                        key={`${activeTab}-${cycleKey}-${isInView}`}
                        initial={{ width: "0%" }}
                        animate={isInView ? { width: "100%" } : { width: "0%" }}
                        transition={{ duration: 10, ease: "linear" }}
                        className="h-full bg-[#47216B] shadow-sm"
                      />
                    </motion.div>
                  )}

                  {/* Tab Brand Representation */}
                  {tab.id === "achievements" ? (
                    <span className="text-sm sm:text-base font-medium tracking-tight">
                      {tab.logoLabel}
                    </span>
                  ) : tab.id === "sviet" ? (
                    <div className="flex items-center">
                      <Image
                        src="https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQu21myWuIxcPhlT7oIqrFQ4fRzBdADt6JbiUM"
                        alt="SVIET"
                        width={120}
                        height={26}
                        unoptimized
                        className={`h-5 sm:h-6 w-auto object-contain transition-opacity duration-200 ${
                          isActive ? "opacity-100" : "opacity-60 hover:opacity-100"
                        }`}
                      />
                    </div>
                  ) : tab.id === "alliance" ? (
                    <div className="flex items-center">
                      <Image
                        src="https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQdqjgjJFhkDIUQoLgJ7Fpjx9PK42emGczs8RB"
                        alt="Alliance"
                        width={120}
                        height={26}
                        unoptimized
                        className={`h-5 sm:h-6 w-auto object-contain transition-opacity duration-200 ${
                          isActive ? "opacity-100" : "opacity-60 hover:opacity-100"
                        }`}
                      />
                    </div>
                  ) : tab.id === "uia" ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[9px] font-serif font-bold">
                        UIA
                      </div>
                      <span className="text-xs sm:text-sm font-medium tracking-wide">
                        UIA
                      </span>
                    </div>
                  ) : tab.id === "saa" ? (
                    <div className="flex items-center gap-2">
                      <span className="text-base sm:text-lg font-bold tracking-tighter lowercase leading-none">
                        saa
                      </span>
                      <span className="text-[10px] text-neutral-400 leading-none">
                        interiors + architecture
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M7 13c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7" />
                        <path d="M7 13v4a2 2 0 0 0 2 2h2" />
                        <circle cx="14" cy="13" r="2" />
                      </svg>
                      <span className="text-sm sm:text-base font-medium tracking-tight">
                        DirectEarCare
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Content View */}
        <AnimatePresence mode="wait">
          {activeTab === "achievements" ? (
            /* "Our Achievements" 3-Card Grid matching uploaded image */
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(3px)" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-2 lg:gap-3"
            >
              {/* Card 1: 468+ clients (Dark Card) */}
              <div className="bg-black text-white p-7 sm:p-8 flex flex-col justify-between min-h-[350px] sm:min-h-[370px] relative overflow-hidden group">
                {/* Top part: Metric */}
                <div>
                  <h3 className="text-4xl sm:text-4xl font-semibold tracking-tight text-white mb-1 relative z-10">
                    468+
                  </h3>
                  <p className="text-neutral-400 text-sm font-normal z-50">
                    clients
                  </p>
                </div>

                {/* Wireframe Dotted Globe Background Graphic */}
                <div className="absolute right-0 top-0 w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 opacity-90 pointer-events-none overflow-hidden">
                  <Image
                    src="/images/achievements-globe.png"
                    alt="Global reach in 32+ countries"
                    fill
                    sizes="(max-width: 768px) 180px, 210px"
                    className="object-contain object-top-right mix-blend-screen"
                    priority
                  />
                </div>

                {/* Bottom part: Global Reach Description */}
                <div className="relative z-10 pt-6">
                  <h4 className="text-base sm:text-lg font-semibold text-white mb-1.5 tracking-tight">
                    Global reach in 32+ countries
                  </h4>
                  <p className="text-[#999999] text-xs sm:text-[13px] leading-relaxed max-w-sm font-normal">
                    Different markets need different answers. Building across time
                    zones and languages is just how we work now.
                  </p>
                </div>
              </div>

              {/* Card 2: 9 years and 11 months (Light Card) */}
              <div className="bg-[#f5f5f5] p-7 sm:p-8 flex flex-col justify-between min-h-[350px] sm:min-h-[370px] relative overflow-hidden">
                {/* Top part: Metric */}
                <div>
                  <h3 className="text-3xl sm:text-[30px] font-semibold tracking-tight text-neutral-900 leading-snug mb-1">
                    10 years and 11 months
                  </h3>
                  <p className="text-neutral-500 text-sm font-normal">
                    since inception
                  </p>
                </div>

                {/* Ascending Gradient Bar Chart */}
                <div className="w-full flex items-end justify-end gap-3 sm:gap-4 h-36 sm:h-40 relative pt-2">
                  {/* Bar 1 */}
                  <div className="w-1/4 h-[30%] bg-gradient-to-t from-transparent via-[#47216B]/40 to-[#47216B]/60 rounded-t-sm" />
                  {/* Bar 2 */}
                  <div className="w-1/4 h-[45%] bg-gradient-to-t from-transparent via-[#47216B]/50 to-[#47216B]/75 rounded-t-sm" />
                  {/* Bar 3 */}
                  <div className="w-1/4 h-[68%] bg-gradient-to-t from-transparent via-[#47216B]/60 to-[#47216B]/85 rounded-t-sm" />
                  {/* Bar 4 */}
                  <div className="w-1/4 h-[95%] bg-gradient-to-t from-transparent via-[#47216B]/70 to-[#47216B] rounded-t-sm shadow-sm" />
                </div>
              </div>

              {/* Card 3: 8 out of 10 clients (Light Card) */}
              <div className="bg-[#f5f5f5] p-7 sm:p-8 flex flex-col justify-between min-h-[350px] sm:min-h-[370px] relative overflow-hidden">
                {/* Top part: Metric */}
                <div className="relative z-10">
                  <h3 className="text-2xl sm:text-[28px] lg:text-[30px] font-semibold tracking-tight text-neutral-900 mb-2">
                    8 out of 10 clients
                  </h3>
                  <p className="text-neutral-500 text-sm sm:text-base font-normal max-w-[280px] leading-snug">
                    who worked with us, go on to do multiple projects with us
                  </p>
                </div>

                {/* 3D Isometric Stacked Plates Illustration */}
                <div className="absolute -right-2 -bottom-2 sm:-right-4 sm:-bottom-4 w-36 sm:w-40 md:w-44 pointer-events-none">
                  <svg
                    viewBox="0 0 260 220"
                    className="w-full h-auto"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Top Solid Layer Plate */}
                    <polygon
                      points="130,25 240,78 130,131 20,78"
                      fill="#F5EEFA"
                      stroke="#47216B"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />
                    {/* Floating Layer 2 */}
                    <polyline
                      points="20,105 130,158 240,105"
                      stroke="#47216B"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Floating Layer 3 */}
                    <polyline
                      points="20,132 130,185 240,132"
                      stroke="#47216B"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Floating Layer 4 */}
                    <polyline
                      points="20,159 130,212 240,159"
                      stroke="#47216B"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Floating Layer 5 (Bottom) */}
                    <polyline
                      points="20,186 130,239 240,186"
                      stroke="#47216B"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Client Testimonial Video & Quote View matching uploaded design */
            <div className="py-6 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-16">
              {/* Left & Middle Content with AnimatePresence */}
              <div className="flex-1 w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -10, filter: "blur(2px)" }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col md:flex-row items-center gap-8 sm:gap-12 w-full"
                  >
                    {/* Left: Client Portrait with Play Button */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="relative w-[185px] sm:w-[210px] md:w-[220px] aspect-[4/5] flex-shrink-0 overflow-hidden shadow-sm bg-neutral-100"
                    >
                      <Image
                        src={currentTab.author?.avatar || "/images/testimonial-portrait.png"}
                        alt={currentTab.author?.name || "Client testimonial"}
                        fill
                        sizes="(max-width: 768px) 200px, 240px"
                        className="object-cover"
                        unoptimized
                        priority
                      />
                      {/* Play Button Overlay */}
                      <button
                        type="button"
                        aria-label="Play video review"
                        className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#47216B] hover:bg-[#371954] text-white flex items-center justify-center shadow-md transition-all duration-200 hover:scale-110 active:scale-95 group cursor-pointer"
                      >
                        <svg
                          className="w-5 h-5 fill-current ml-0.5"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </button>
                    </motion.div>

                    {/* Middle: Testimonial Quote & Author Info */}
                    <div className="flex-1 max-w-xl">
                      <motion.blockquote
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="text-xl sm:text-2xl lg:text-[26px] font-normal text-neutral-900 leading-[1.38] tracking-tight mb-8 sm:mb-10"
                      >
                        &ldquo;{currentTab.quote}&rdquo;
                      </motion.blockquote>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <h4 className="text-base sm:text-lg font-semibold text-neutral-950 tracking-tight">
                          {currentTab.author?.name}
                        </h4>
                        <p className="text-sm text-neutral-500 font-normal leading-snug mt-0.5">
                          {currentTab.author?.role}
                        </p>
                        <p className="text-sm text-neutral-500 font-normal leading-snug">
                          {currentTab.author?.location}
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right: Dynamic Persistent Animated Rotating Globe */}
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 lg:w-64 lg:h-64 flex-shrink-0 flex items-center justify-center">
                <RotatingGlobe
                  targetLat={currentTab.geo?.lat ?? 20}
                  targetLon={currentTab.geo?.lon ?? 77}
                  locationName={currentTab.author?.location}
                  highlightRegion={currentTab.geo?.region ?? "india"}
                  accentColor="#47216B"
                  size={250}
                />
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
