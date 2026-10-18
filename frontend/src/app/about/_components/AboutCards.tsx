"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";

function BlurTextHeading({ text }: { text: string }) {
  const words = text.split(" ");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.042,
      },
    },
  };

  const letterVariants: Variants = {
    hidden: {
      filter: "blur(14px)",
      opacity: 0,
      y: 12,
      scale: 0.88,
    },
    visible: {
      filter: "blur(0px)",
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.5,
        ease: [0.12, 1, 0.22, 1] as const,
      },
    },
  };

  return (
    <motion.h2
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }}
      className="text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight text-neutral-900 leading-tight flex flex-wrap"
    >
      {words.map((word, wordIdx) => (
        <span
          key={wordIdx}
          className="inline-flex whitespace-nowrap mr-[0.28em] last:mr-0"
        >
          {word.split("").map((char, charIdx) => (
            <motion.span
              key={charIdx}
              variants={letterVariants}
              className="inline-block will-change-[filter,transform,opacity]"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h2>
  );
}

interface StrategyCard {
  tag?: string;
  isGlassTag?: boolean;
  title?: string;
  quote?: string;
  description?: string;
  name?: string;
  role?: string;
  avatar?: string;
  offsetClass: string;
  delay: number;
  initial: { opacity: number; x?: number; y?: number; scale?: number; rotate?: number };
  target: { opacity: number; x?: number; y?: number; scale?: number; rotate?: number };
  glowStyle: {
    background: string;
  };
}

const STRATEGY_CARDS: StrategyCard[] = [
  {
    tag: "Trust",
    isGlassTag: true,
    title: "Clarity that builds trust.",
    description:
      "Trust starts with clarity. We align goals, scope, and priorities from the beginning so the project stays organized, communication stays clear, and outcomes match your business targets.",
    offsetClass: "lg:translate-y-0",
    delay: 0,
    initial: { opacity: 0.15, x: -220, y: 80, rotate: -5, scale: 0.88 },
    target: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 },
    glowStyle: {
      background:
        "radial-gradient(circle at 85% 95%, rgba(254, 222, 86, 0.75) 0%, rgba(254, 240, 138, 0.45) 45%, rgba(255, 255, 255, 0) 75%)",
    },
  },
  {
    tag: "Transparency",
    isGlassTag: true,
    title: "Progress you can always see.",
    description:
      "We work with open roadmaps, measurable milestones, and regular updates so you always know progress, decisions, and next steps without guesswork.",
    offsetClass: "lg:translate-y-24",
    delay: 0.2,
    initial: { opacity: 0.15, y: -180, scale: 0.86 },
    target: { opacity: 1, y: 0, scale: 1 },
    glowStyle: {
      background:
        "radial-gradient(circle at 60% 95%, rgba(56, 189, 248, 0.45) 0%, rgba(192, 132, 252, 0.4) 40%, rgba(255, 255, 255, 0) 75%)",
    },
  },
  {
    tag: "Collaboration",
    isGlassTag: true,
    title: "Collaboration that accelerates results.",
    description:
      "Our collaboration model is practical and fast. Feedback is acted on in every phase so decisions are more efficient, revisions stay focused, and your website is ready sooner.",
    offsetClass: "lg:translate-y-8",
    delay: 0.4,
    initial: { opacity: 0.15, x: 220, y: 80, rotate: 5, scale: 0.88 },
    target: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 },
    glowStyle: {
      background:
        "radial-gradient(circle at 85% 90%, rgba(251, 113, 133, 0.55) 0%, rgba(253, 164, 175, 0.3) 45%, rgba(255, 255, 255, 0) 75%)",
    },
  },
];

export default function AboutCards() {
  const [isUpperHovered, setIsUpperHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relativeY = e.clientY - rect.top;
    // Trigger return path when cursor is in the upper portion of the section
    setIsUpperHovered(relativeY < rect.height * 0.26);
  };

  const handleMouseLeave = () => {
    setIsUpperHovered(false);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full py-16 sm:py-24 lg:py-32 bg-white border-b border-neutral-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row: Blur Text Reveal Heading */}
        <div className="flex items-center justify-between mb-12 sm:mb-16 cursor-default">
          <BlurTextHeading text="Godigitify values that drive your business forward" />
        </div>

        {/* 3 Staggered / Tiered Cards with Slow Directional & Return Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pb-12 lg:pb-28 items-start">
          {STRATEGY_CARDS.map((card, idx) => (
            <motion.div
              key={idx}
              initial={card.initial}
              whileInView={isUpperHovered ? card.initial : card.target}
              animate={isUpperHovered ? card.initial : undefined}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 4.0,
                ease: [0.12, 1, 0.22, 1],
                delay: isUpperHovered ? 0 : card.delay,
              }}
              className={`relative bg-white border border-neutral-200/80 rounded-[32px] sm:rounded-[38px] p-7 sm:p-9 min-h-[360px] sm:min-h-[400px] flex flex-col justify-between shadow-[0_12px_40px_rgba(0,0,0,0.03)] overflow-hidden ${card.offsetClass}`}
            >
              {/* Soft Blurred Gradient Aura at the base of card */}
              <div
                className="absolute inset-0 pointer-events-none rounded-[32px] sm:rounded-[38px]"
                style={card.glowStyle}
              />

              {/* Card Body Content */}
              <div className="relative z-10">
                {card.tag && (
                  <div className="mb-4">
                    {card.isGlassTag ? (
                      <span className="inline-flex items-center px-4 py-1.5 rounded-xl bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_4px_16px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.9)] text-[#47216B] font-mono text-xs font-semibold uppercase tracking-wider">
                        {card.tag}
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#47216B]/10 text-[#47216B] font-mono text-xs font-semibold uppercase tracking-wider">
                        {card.tag}
                      </span>
                    )}
                  </div>
                )}

                {card.title && (
                  <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 tracking-tight leading-snug mb-3">
                    {card.title}
                  </h3>
                )}

                {card.description && (
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal">
                    {card.description}
                  </p>
                )}

                {card.quote && (
                  <p className="text-lg sm:text-[19px] text-neutral-800 font-normal leading-[1.4] tracking-tight">
                    {card.quote}
                  </p>
                )}
              </div>

              {/* Author Row at Bottom (if present) */}
              {card.name && card.avatar && (
                <div className="flex items-center gap-3.5 relative z-10 pt-8">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-neutral-200 shadow-xs bg-neutral-100">
                    <Image
                      src={card.avatar}
                      alt={card.name}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-neutral-900 tracking-tight leading-tight">
                      {card.name}
                    </h4>
                    <p className="text-xs text-neutral-500 font-normal mt-0.5">
                      {card.role}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
