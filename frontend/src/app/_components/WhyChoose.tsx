"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export interface WhyChooseItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  illustrationUrl?: string;
  illustration?: React.ReactNode;
  illustrationScale?: string;
}

const DEFAULT_CARDS: WhyChooseItem[] = [
  {
    id: "card-1",
    number: "01",
    tag: "AI",
    title: "AI-Enabled by Design",
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQPtqlkMLk0BUSuY6KXLWjdAGvzMlQENytr2FO",
  },
  {
    id: "card-2",
    number: "02",
    tag: "Business",
    title: "Business-First Thinking",
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQp006aKKjWOHDw4XQV9jg7bP6skKE5cuyRYxr",
  },
  {
    id: "card-3",
    number: "03",
    tag: "Security",
    title: "Security-First Engineering",
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQWyfZtPCFeMPzoY9ONH8uBEiDv7L25KRXfTAk",
  },
  {
    id: "card-4",
    number: "04",
    tag: "Scale",
    title: "Built to Scale",
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQ14BB7s2CIRi93xAvPjHqQJw4XpgFrNo6Lb7a",
    illustrationScale: "scale-140 sm:scale-180",
  },
  {
    id: "card-5",
    number: "05",
    tag: "Results",
    title: "Driven by Outcomes",
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQtdULNQwmZl0dHyrEgBUaP62bRV85ecw34xiG",
    illustrationScale: "scale-140 sm:scale-130",
  },
  {
    id: "card-6",
    number: "06",
    tag: "Support",
    title: "Dedicated Engineering Partnership",
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQbcar2YO2jesTJp0OyBiZfqR1F6oCh9Utbr7Q",
    illustrationScale: "scale-140 sm:scale-130",
  },
];

interface WhyChooseProps {
  subtitleLines?: string[];
  heading?: string;
  cards?: WhyChooseItem[];
}

export default function WhyChoose({
  subtitleLines = [
    "Business-first. AI-enabled. Built to scale.",
    "Software, cloud, security, and digital expertise",
    "Built for measurable impact and long-term growth",
  ],
  heading = "Why Choose Us",
  cards = DEFAULT_CARDS,
}: WhyChooseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const springScroll = useSpring(scrollYProgress, {
    stiffness: 18,
    damping: 35,
    mass: 1.6,
  });

  const parallaxY = useTransform(springScroll, [0, 1], [6, -6]);

  return (
    <section ref={sectionRef} className="w-full bg-[#EBECEE] text-[#141416] py-16 sm:py-24 px-4 sm:px-8 lg:px-14 overflow-hidden">
      <div className="max-w-[1450px] mx-auto">
        {/* Top 3-Line Subtitle Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-40px" }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-4xl mx-auto mb-16 sm:mb-24 space-y-1.5"
        >
          {subtitleLines.map((line, idx) => (
            <p
              key={idx}
              className="text-xl sm:text-2xl lg:text-[32px] font-normal text-neutral-600 tracking-tight leading-snug"
            >
              {line}
            </p>
          ))}
        </motion.div>

        {/* Section Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-40px" }}
          transition={{ duration: 2.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141416] mb-8 sm:mb-10"
        >
          {heading}
        </motion.h2>

        {/* Cards Grid */}
        <motion.div style={{ y: parallaxY }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{
                duration: 3.8,
                delay: (idx % 3) * 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-[#D9DDE2] p-6 sm:p-8 flex flex-col justify-between min-h-[360px] sm:min-h-[400px] relative rounded-none border border-black/5"
            >
              {/* Number Badge Top Left */}
              <div className="w-10 h-10 rounded-full bg-[#0B0E14] text-white font-bold text-sm flex items-center justify-center font-mono select-none">
                {card.number}
              </div>

              {/* Vector Line-Art Illustration Container */}
              <div className="my-6 flex items-center justify-center h-48 sm:h-56 w-full overflow-hidden">
                {card.illustrationUrl ? (
                  <img
                    src={card.illustrationUrl}
                    alt={card.title}
                    className={`w-full h-full max-h-52 object-contain ${
                      card.illustrationScale || (card.number === "04" ? "scale-140 sm:scale-150" : "")
                    }`}
                  />
                ) : (
                  card.illustration
                )}
              </div>

              {/* Bottom Metadata & Title */}
              <div>
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-normal text-neutral-800 mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#141416] inline-block" />
                  <span>{card.tag}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#141416] tracking-tight leading-snug">
                  {card.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
