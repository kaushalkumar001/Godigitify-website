"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { WHY_GODIGITIFY_DATA } from "./whyGodigitifyContentData";

const STAGE_IMAGES: Record<string, string> = {
  "01": "/images/solutions/process-discovery.jpg",
  "02": "/images/solutions/process-design.jpg",
  "03": "/images/solutions/process-development.jpg",
  "04": "/images/why-choose-us/security-by-design.jpg",
  "05": "/images/solutions/process-launch.jpg",
  "06": "/images/why-choose-us/complete-execution.jpg",
};

interface StageRowProps {
  stage: {
    number: string;
    title: string;
    description: string;
  };
  idx: number;
  imgSrc: string;
  isLast: boolean;
}

function G360StageRow({ stage, idx, imgSrc, isLast }: StageRowProps) {
  const isEven = idx % 2 === 1; // 01, 03, 05 are odd (false); 02, 04, 06 are even (true)
  const rowRef = useRef<HTMLDivElement>(null);

  // Smooth scroll tracking relative to this stage container
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  // Inertial spring physics for silky-smooth fluid tracking
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 22,
    mass: 0.6,
    restDelta: 0.001,
  });

  // 1. Amplified Full Content Block Vertical Parallax Travel (190px total travel)
  const blockY = useTransform(smoothProgress, [0, 1], [95, -95]);
  const blockScale = useTransform(smoothProgress, [0, 0.5, 1], [0.96, 1.01, 0.96]);

  // 2. Relative Number Vertical Parallax: Giant number glides with additional 80px spatial travel
  const numberY = useTransform(smoothProgress, [0, 1], [40, -40]);
  const numberRotate = useTransform(smoothProgress, [0, 1], isEven ? [-3, 3] : [3, -3]);

  // 3. Internal Image Parallax: The photo inside the cutout number pans dynamically across 90% of height
  const bgPosY = useTransform(smoothProgress, [0, 1], ["5%", "95%"]);

  // 4. Relative Text Parallax: Counter-drift for enhanced depth separation
  const textY = useTransform(smoothProgress, [0, 1], [-14, 14]);

  // 5. Fluid opacity transition: enters softly, stays 100% vibrant in reading zone, exits gracefully
  const rowOpacity = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [0.35, 1, 1, 0.35]);

  // 6. Precision divider lines unroll in real time based on scroll progress
  const lineWidth = useTransform(smoothProgress, [0.06, 0.3], ["0%", "100%"]);
  const bottomLineWidth = useTransform(smoothProgress, [0.7, 0.94], ["0%", "100%"]);

  return (
    <motion.div
      ref={rowRef}
      style={{ opacity: rowOpacity }}
      className="relative py-12 sm:py-16 lg:py-20 group will-change-transform"
    >
      {/* Precision Scroll-Linked Animated Top Divider Line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-neutral-200/40 overflow-hidden">
        <motion.div
          style={{
            width: lineWidth,
            transformOrigin: isEven ? "right" : "left",
            marginLeft: isEven ? "auto" : "0",
          }}
          className="h-full bg-gradient-to-r from-[#47216B]/20 via-[#47216B]/45 to-[#47216B]/20"
        />
      </div>

      {/* FULL CONTENT DIV WITH NUMBER: Parallax applied directly across the whole grid wrapper */}
      <motion.div
        style={{ y: blockY, scale: blockScale }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 items-center will-change-transform"
      >
        {/* If Even (02, 04, 06): Left column is Giant Number; Right column is Right-aligned Text */}
        {isEven ? (
          <>
            {/* Left: Giant Number with Relative Parallax + 3D Tilt + Internal Image Pan */}
            <motion.div
              style={{ y: numberY }}
              className="order-2 md:order-1 flex justify-center md:justify-start items-center px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 will-change-transform"
            >
              <motion.span
                className="font-black tracking-tighter select-none leading-none inline-block text-[120px] sm:text-[160px] md:text-[190px] lg:text-[230px] xl:text-[250px]"
                style={{
                  backgroundImage: `url('${imgSrc}')`,
                  backgroundSize: "135% 135%",
                  backgroundPositionY: bgPosY,
                  backgroundPositionX: "center",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  filter: "grayscale(100%) contrast(130%) brightness(95%)",
                  rotate: numberRotate,
                }}
              >
                {stage.number}
              </motion.span>
            </motion.div>

            {/* Right: Text Content with Relative Parallax */}
            <motion.div
              style={{ y: textY }}
              className="order-1 md:order-2 text-left md:text-right flex flex-col md:items-end px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 will-change-transform"
            >
              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#47216B] tracking-tight leading-snug mb-3 group-hover:text-[#5B2D90] transition-colors duration-300">
                {stage.title}
              </h3>
              <p className="text-sm sm:text-base lg:text-[17px] text-gray-700 font-normal leading-relaxed max-w-md lg:max-w-lg md:ml-auto">
                {stage.description}
              </p>
            </motion.div>
          </>
        ) : (
          /* If Odd (01, 03, 05): Left column is Left-aligned Text; Right column is Giant Number */
          <>
            {/* Left: Text Content with Relative Parallax */}
            <motion.div
              style={{ y: textY }}
              className="text-left flex flex-col items-start px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 will-change-transform"
            >
              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#47216B] tracking-tight leading-snug mb-3 group-hover:text-[#5B2D90] transition-colors duration-300">
                {stage.title}
              </h3>
              <p className="text-sm sm:text-base lg:text-[17px] text-gray-700 font-normal leading-relaxed max-w-md lg:max-w-lg">
                {stage.description}
              </p>
            </motion.div>

            {/* Right: Giant Number with Relative Parallax + 3D Tilt + Internal Image Pan */}
            <motion.div
              style={{ y: numberY }}
              className="flex justify-center md:justify-end items-center px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 will-change-transform"
            >
              <motion.span
                className="font-black tracking-tighter select-none leading-none inline-block text-[120px] sm:text-[160px] md:text-[190px] lg:text-[230px] xl:text-[250px]"
                style={{
                  backgroundImage: `url('${imgSrc}')`,
                  backgroundSize: "135% 135%",
                  backgroundPositionY: bgPosY,
                  backgroundPositionX: "center",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  filter: "grayscale(100%) contrast(130%) brightness(95%)",
                  rotate: numberRotate,
                }}
              >
                {stage.number}
              </motion.span>
            </motion.div>
          </>
        )}
      </motion.div>

      {/* Closing Animated Divider for the Last Stage */}
      {isLast && (
        <div className="absolute bottom-0 inset-x-0 h-[1px] bg-neutral-200/40 overflow-hidden">
          <motion.div
            style={{
              width: bottomLineWidth,
              margin: "0 auto",
            }}
            className="h-full bg-gradient-to-r from-[#47216B]/20 via-[#47216B]/45 to-[#47216B]/20"
          />
        </div>
      )}
    </motion.div>
  );
}

export default function WhyGodigitifyG360() {
  const { g360 } = WHY_GODIGITIFY_DATA;
  const sectionRef = useRef<HTMLElement>(null);

  // Multi-plane depth parallax for the background atmosphere
  const { scrollYProgress: sectionScroll } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothSectionScroll = useSpring(sectionScroll, {
    stiffness: 60,
    damping: 24,
    restDelta: 0.001,
  });

  const orb1Y = useTransform(smoothSectionScroll, [0, 1], [-70, 70]);
  const orb2Y = useTransform(smoothSectionScroll, [0, 1], [60, -60]);
  const waveY = useTransform(smoothSectionScroll, [0, 1], [-35, 35]);
  const gridY = useTransform(smoothSectionScroll, [0, 1], [-20, 20]);

  return (
    <section
      ref={sectionRef}
      id="g360-framework"
      className="relative py-24 lg:py-32 px-6 sm:px-12 md:px-16 lg:px-20 xl:px-28 text-neutral-900 w-full select-text overflow-hidden font-sans"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #FAF6FD 15%, #F3ECF9 45%, #F5EEFA 68%, #F8F7FB 100%)",
      }}
    >
      {/* Seamless Atmosphere Container with feathered fade-in from above and fade-out to below */}
      <div
        className="absolute inset-0 pointer-events-none select-none"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
        }}
      >
        {/* 1. Precision Technical Cross-Grid with slow-drift parallax */}
        <motion.div
          style={{ y: gridY }}
          className="absolute inset-0 opacity-[0.38] will-change-transform"
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(71, 33, 107, 0.08) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(71, 33, 107, 0.08) 1px, transparent 1px),
                radial-gradient(circle at 1px 1px, rgba(71, 33, 107, 0.35) 1.2px, transparent 0)
              `,
              backgroundSize: "64px 64px, 64px 64px, 32px 32px",
            }}
          />
        </motion.div>

        {/* 2. Luminous Ambient Radial Gradient Light Orbs with dual-plane counter parallax */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div style={{ y: orb1Y }} className="absolute inset-0 will-change-transform">
            <div className="absolute top-10 right-0 w-[650px] h-[650px] bg-gradient-to-br from-[#47216B]/16 via-[#69329E]/10 to-transparent rounded-full blur-[130px]" />
            <div className="absolute bottom-10 right-1/4 w-[550px] h-[550px] bg-gradient-to-tl from-[#47216B]/14 via-[#622894]/8 to-transparent rounded-full blur-[120px]" />
          </motion.div>
          <motion.div style={{ y: orb2Y }} className="absolute inset-0 will-change-transform">
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#5B2D90]/15 via-[#8341BE]/8 to-transparent rounded-full blur-[140px]" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[750px] h-[750px] bg-[#47216B]/[0.06] rounded-full blur-[150px]" />
          </motion.div>
        </div>

        {/* 3. Architectural Flow Vector Waves with parallax */}
        <motion.div style={{ y: waveY }} className="absolute inset-0 overflow-hidden opacity-50 will-change-transform">
          <svg
            className="w-full h-full object-cover"
            viewBox="0 0 1440 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M-100 200 C 300 90, 700 370, 1540 200"
              stroke="url(#gradient-line-1)"
              strokeWidth="1.6"
              strokeDasharray="5 7"
            />
            <path
              d="M-100 500 C 400 670, 900 390, 1540 600"
              stroke="url(#gradient-line-2)"
              strokeWidth="1.8"
              strokeDasharray="6 8"
            />
            <path
              d="M-100 800 C 500 680, 1000 870, 1540 730"
              stroke="url(#gradient-line-1)"
              strokeWidth="1.6"
              strokeDasharray="5 7"
            />
            <defs>
              <linearGradient id="gradient-line-1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#47216B" stopOpacity="0.05" />
                <stop offset="50%" stopColor="#47216B" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#47216B" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="gradient-line-2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#5B2D90" stopOpacity="0.05" />
                <stop offset="50%" stopColor="#5B2D90" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#5B2D90" stopOpacity="0.05" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-[1300px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        {/* Centered Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#47216B] block mb-2.5">
            {g360.kicker}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#47216B] tracking-tight leading-tight">
            {g360.title}
          </h2>
        </motion.div>

        {/* Alternating List with Multi-Layer Parallax & Spatial Depth */}
        <div className="relative">
          {g360.stages.map((stage, idx) => {
            const imgSrc = STAGE_IMAGES[stage.number] || STAGE_IMAGES["01"];
            const isLast = idx === g360.stages.length - 1;

            return (
              <G360StageRow
                key={stage.number}
                stage={stage}
                idx={idx}
                imgSrc={imgSrc}
                isLast={isLast}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
