"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";

interface StatItem {
  value: string;
  numericValue: number;
  decimals: number;
  suffix: string;
  label: string;
}

// Crisp Counter Component with Smooth Eased Count-Up
function AnimatedCounter({
  numericValue,
  decimals,
  suffix,
}: {
  numericValue: number;
  decimals: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-40px" });

  useEffect(() => {
    if (!isInView) {
      setCount(0);
      return;
    }

    const duration = 1800; // 1.8s smooth count-up
    const startTime = performance.now();
    let animId: number;

    const updateCounter = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // Quintic ease-out curve for smooth precision
      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setCount(numericValue * easedProgress);

      if (progress < 1) {
        animId = requestAnimationFrame(updateCounter);
      } else {
        setCount(numericValue);
      }
    };

    animId = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(animId);
  }, [isInView, numericValue]);

  const formatted =
    decimals > 0 ? count.toFixed(decimals) : Math.round(count).toString();

  return (
    <span ref={ref} className="inline-block">
      {formatted}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const springScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.4,
  });

  const parallaxY = useTransform(springScroll, [0, 1], [25, -25]);

  const stats: StatItem[] = [
    {
      value: "500+",
      numericValue: 500,
      decimals: 0,
      suffix: "+",
      label: "Systems Deployed",
    },
    {
      value: "3.2x",
      numericValue: 3.2,
      decimals: 1,
      suffix: "x",
      label: "Avg. Efficiency Gain",
    },
    {
      value: "97%",
      numericValue: 97,
      decimals: 0,
      suffix: "%",
      label: "Client Retention",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="pt-20 sm:pt-24 pb-10 sm:pb-18 mt-0 bg-black text-white relative z-20 overflow-hidden select-none"
    >
      <motion.div
        style={{ y: parallaxY }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Headline caption */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base md:text-lg text-neutral-300 font-light tracking-wide max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          We build integrated digital ecosystems that replace fragmented tactics with predictable, automated growth systems.
        </motion.p>

        {/* 3 Large Minimalist Stats with Animated Counter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-8 items-center justify-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{
                duration: 0.7,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="flex flex-col items-center justify-center space-y-2 sm:space-y-3 cursor-default transition-all duration-300 group"
            >
              <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-white font-sans transition-colors duration-300 group-hover:text-white">
                <AnimatedCounter
                  numericValue={stat.numericValue}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </span>
              <span className="text-xs sm:text-sm font-light text-neutral-400 tracking-wide transition-colors duration-300 group-hover:text-neutral-200">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
