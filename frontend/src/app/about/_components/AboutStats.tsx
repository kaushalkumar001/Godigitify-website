"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useSpring } from "framer-motion";
import { useLoader } from "../../../context/LoaderContext";

interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function CounterNumber({ value, suffix = "", prefix = "", duration = 2.5 }: CounterProps) {
  const { isLoaderComplete } = useLoader();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState(0);

  const spring = useSpring(0, {
    duration: duration * 1000,
    bounce: 0,
  });

  useEffect(() => {
    if (isInView && isLoaderComplete) {
      spring.set(value);
    } else {
      spring.set(0);
    }
  }, [isInView, isLoaderComplete, spring, value]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      setDisplayValue(Math.round(latest));
    });
    return () => unsubscribe();
  }, [spring]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

export default function AboutStats() {
  return (
    <section className="w-full py-16 sm:py-0 bg-white border-b border-neutral-200/80 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop 5-Column Checkerboard Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:grid grid-cols-5 border-t border-l border-neutral-200"
        >
          {/* Row 1, Col 1: 27+ */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0 }}
            className="border-r border-b border-neutral-200 p-8 sm:p-10 min-h-[230px] flex flex-col items-center justify-center text-center bg-white hover:bg-[#47216B]/[0.02] transition-colors duration-300"
          >
            <span className="text-4xl xl:text-5xl font-bold tracking-tight text-[#47216B]">
              <CounterNumber value={27} suffix="+" />
            </span>
            <p className="text-sm font-normal text-neutral-900 mt-3.5 max-w-[180px] leading-snug">
              Countries served
            </p>
          </motion.div>

          {/* Row 1, Col 2: Empty cell */}
          <div className="border-r border-b border-neutral-200 bg-neutral-50/30" />

          {/* Row 1, Col 3: 8+ Years */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="border-r border-b border-neutral-200 p-8 sm:p-10 min-h-[230px] flex flex-col items-center justify-center text-center bg-white hover:bg-[#47216B]/[0.02] transition-colors duration-300"
          >
            <span className="text-4xl xl:text-5xl font-bold tracking-tight text-[#47216B]">
              <CounterNumber value={8} suffix="+ Years" />
            </span>
            <p className="text-sm font-normal text-neutral-900 mt-3.5 max-w-[210px] leading-snug">
              In practice – long enough to have seen what works
            </p>
          </motion.div>

          {/* Row 1, Col 4: Empty cell */}
          <div className="border-r border-b border-neutral-200 bg-neutral-50/30" />

          {/* Row 1, Col 5: 300+ */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="border-r border-b border-neutral-200 p-8 sm:p-10 min-h-[230px] flex flex-col items-center justify-center text-center bg-white hover:bg-[#47216B]/[0.02] transition-colors duration-300"
          >
            <span className="text-4xl xl:text-5xl font-bold tracking-tight text-[#47216B]">
              <CounterNumber value={300} suffix="+" />
            </span>
            <p className="text-sm font-normal text-neutral-900 mt-3.5 max-w-[190px] leading-snug">
              Global Client Spectrum
            </p>
          </motion.div>

          {/* Row 2, Col 1: Empty cell */}
          <div className="border-r border-b border-neutral-200 bg-neutral-50/30" />

          {/* Row 2, Col 2: 350+ */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="border-r border-b border-neutral-200 p-8 sm:p-10 min-h-[230px] flex flex-col items-center justify-center text-center bg-white hover:bg-[#47216B]/[0.02] transition-colors duration-300"
          >
            <span className="text-4xl xl:text-5xl font-bold tracking-tight text-[#47216B]">
              <CounterNumber value={350} suffix="+" />
            </span>
            <p className="text-sm font-normal text-neutral-900 mt-3.5 max-w-[210px] leading-snug">
              Projects delivered on time, with full source code handoff.
            </p>
          </motion.div>

          {/* Row 2, Col 3: Empty cell */}
          <div className="border-r border-b border-neutral-200 bg-neutral-50/30" />

          {/* Row 2, Col 4: 96% */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="border-r border-b border-neutral-200 p-8 sm:p-10 min-h-[230px] flex flex-col items-center justify-center text-center bg-white hover:bg-[#47216B]/[0.02] transition-colors duration-300"
          >
            <span className="text-4xl xl:text-5xl font-bold tracking-tight text-[#47216B]">
              <CounterNumber value={96} suffix="%" />
            </span>
            <p className="text-sm font-normal text-neutral-900 mt-3.5 max-w-[210px] leading-snug">
              Client return rate – The most honest metric we track.
            </p>
          </motion.div>

          {/* Row 2, Col 5: Empty cell */}
          <div className="border-r border-b border-neutral-200 bg-neutral-50/30" />
        </motion.div>

        {/* Mobile & Tablet Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:hidden border-t border-l border-neutral-200">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="border-r border-b border-neutral-200 p-8 min-h-[200px] flex flex-col items-center justify-center text-center"
          >
            <span className="text-4xl font-bold text-[#47216B]">
              <CounterNumber value={27} suffix="+" />
            </span>
            <p className="text-sm text-neutral-900 mt-3 max-w-[200px]">
              Countries served
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="border-r border-b border-neutral-200 p-8 min-h-[200px] flex flex-col items-center justify-center text-center"
          >
            <span className="text-4xl font-bold text-[#47216B]">
              <CounterNumber value={8} suffix="+ Years" />
            </span>
            <p className="text-sm text-neutral-900 mt-3 max-w-[200px]">
              In practice – long enough to have seen what works
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="border-r border-b border-neutral-200 p-8 min-h-[200px] flex flex-col items-center justify-center text-center"
          >
            <span className="text-4xl font-bold text-[#47216B]">
              <CounterNumber value={300} suffix="+" />
            </span>
            <p className="text-sm text-neutral-900 mt-3 max-w-[200px]">
              Global Client Spectrum
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="border-r border-b border-neutral-200 p-8 min-h-[200px] flex flex-col items-center justify-center text-center"
          >
            <span className="text-4xl font-bold text-[#47216B]">
              <CounterNumber value={350} suffix="+" />
            </span>
            <p className="text-sm text-neutral-900 mt-3 max-w-[200px]">
              Projects delivered on time, with full source code handoff.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="border-r border-b border-neutral-200 p-8 min-h-[200px] flex flex-col items-center justify-center text-center sm:col-span-2 md:col-span-1"
          >
            <span className="text-4xl font-bold text-[#47216B]">
              <CounterNumber value={96} suffix="%" />
            </span>
            <p className="text-sm text-neutral-900 mt-3 max-w-[200px]">
              Client return rate – The most honest metric we track.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
