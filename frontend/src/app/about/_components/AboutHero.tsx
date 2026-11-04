"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useLoader } from "../../../context/LoaderContext";

function TypewriterHeroText({ text }: { text: string }) {
  const { isLoaderComplete } = useLoader();
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const [displayedCount, setDisplayedCount] = useState(0);

  useEffect(() => {
    if (!isInView || !isLoaderComplete) {
      setDisplayedCount(0);
      return;
    }

    setDisplayedCount(0);
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setDisplayedCount(index);
      if (index >= text.length) {
        clearInterval(timer);
      }
    }, 28);

    return () => clearInterval(timer);
  }, [isInView, isLoaderComplete, text]);

  return (
    <p
      ref={ref}
      className="text-3xl sm:text-4xl lg:text-[40px] font-medium tracking-tight text-neutral-900 leading-[1.08] max-w-7xl"
    >
      <span>{text.slice(0, displayedCount)}</span>
      <span className="opacity-0 select-none pointer-events-none" aria-hidden="true">
        {text.slice(displayedCount)}
      </span>
    </p>
  );
}

export default function AboutHero() {
  return (
    <section className="w-full py-6 sm:py-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Main Card */}
          <motion.div
            initial={{ opacity: 0.05, x: -240, y: 70, scale: 0.88, rotate: -2.5 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 3.4, ease: [0.12, 1, 0.22, 1] }}
            className="lg:col-span-8 bg-[#F8F8FA] border border-neutral-200/70 rounded-[32px] sm:rounded-[40px] p-7 sm:p-12 lg:p-14 flex flex-col justify-between relative overflow-hidden shadow-xs"
          >
            <div>
              {/* Top Pill Notification */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#47216B]/30 bg-[#47216B]/5 text-[#47216B] text-xs sm:text-sm font-medium mb-8 select-none transition-transform hover:scale-[1.02]"
              >
                <span>We Build Digital Futures</span>
                <span className="w-5 h-5 rounded-full bg-[#47216B] text-white flex items-center justify-center shrink-0">
                  <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                </span>
              </motion.div>

              {/* Mandatory SEO Headings conforming to Master Matrix */}
              <h1 className="sr-only">Architecting What&apos;s Next in Intelligent Enterprise Engineering.</h1>
              <h2 className="sr-only">Godigitify™ unites visionary technology consulting with battle-tested software craftsmanship.</h2>

              {/* Main Headline with Typewriter Animation */}
              <TypewriterHeroText text="Godigitify is a technology services and consulting company that combines AI, innovation, and engineering to deliver smart digital solutions for complex business challenges." />

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="mt-6 sm:mt-8 z-10 relative"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-black text-white font-medium text-sm sm:text-base hover:bg-neutral-800 active:scale-[0.98] transition-all shadow-sm"
                >
                  Get started
                </Link>
              </motion.div>
            </div>

            {/* Bottom Keyboard + Hand Line-Art Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 2.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative w-full max-w-[480px] sm:max-w-[500px] -mt-8 sm:-mt-20 lg:-mt-28 ml-auto -mb-4 -mr-2 sm:-mb-20 sm:-mr-10"
            >
              <Image
                src="/images/about-hero-keyboard.png"
                alt="Keyboard and card finance illustration"
                width={560}
                height={390}
                className="w-full h-auto object-contain select-none pointer-events-none"
                priority
              />
            </motion.div>
          </motion.div>

          {/* Right Column (Stacked Cards) */}
          <div className="lg:col-span-4 flex flex-col gap-6 justify-between">
            {/* Top Purple Card: "Elevate Your Venture With Us" */}
            <motion.div
              initial={{ opacity: 0.05, x: 240, y: -90, scale: 0.86, rotate: 2.5 }}
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: false, amount: 0.12 }}
              transition={{ duration: 3.4, ease: [0.12, 1, 0.22, 1], delay: 0.15 }}
              className="bg-[#47216B] rounded-[32px] sm:rounded-[40px] p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden min-h-[300px] sm:min-h-[440px] text-white shadow-xs"
            >
              <div className="flex items-start justify-between">
                <motion.h3
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                  className="text-2xl sm:text-[28px] font-semibold text-white tracking-tight leading-tight max-w-[220px]"
                >
                  Elevate Your <br />
                  Venture With Us
                </motion.h3>
              </div>

              {/* Chart Graphics with +80% Badge */}
              <div className="relative w-full mt-8">
                {/* +80% Badge positioned above the peak */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.6, y: -10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
                  className="absolute -top-10 right-2 sm:right-4 z-20 flex items-center gap-1.5 bg-[#FFE500] text-black font-extrabold text-[13px] px-3 py-1 rounded-full shadow-[0_4px_16px_rgba(255,229,0,0.5)] ring-2 ring-white/30 transform hover:scale-105 transition-transform select-none"
                >
                  <span>+80%</span>
                </motion.div>

                {/* Growth Chart SVG with Animated Path */}
                <svg
                  viewBox="0 0 320 160"
                  className="w-full h-[150px] sm:h-[170px] overflow-visible"
                  fill="none"
                >
                  <defs>
                    {/* Area Glow Gradient */}
                    <linearGradient id="chartAreaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                      <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
                    </linearGradient>

                    {/* Vertical Guide Line Gradient */}
                    <linearGradient id="stemGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.15" />
                    </linearGradient>

                    {/* Apex Halo Radial Glow */}
                    <radialGradient id="apexGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                      <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
                    </radialGradient>

                    {/* Soft Line Filter */}
                    <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#FFFFFF" floodOpacity="0.35" />
                    </filter>
                  </defs>

                  {/* Subtle Horizontal Reference Grid Lines */}
                  <line x1="0" y1="40" x2="320" y2="40" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" strokeWidth="1" />
                  <line x1="0" y1="90" x2="320" y2="90" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" strokeWidth="1" />
                  <line x1="0" y1="140" x2="320" y2="140" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

                  {/* Area Fill Under Curve */}
                  <motion.polygon
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 1.4, delay: 0.5 }}
                    points="12,112 75,76 155,92 275,20 275,160 12,160"
                    fill="url(#chartAreaGradient)"
                  />

                  {/* Vertical Guide Lines to baseline */}
                  <motion.line
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    x1="75"
                    y1="76"
                    x2="75"
                    y2="160"
                    stroke="url(#stemGradient)"
                    strokeWidth="2"
                  />
                  <motion.line
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 1.2, delay: 0.5 }}
                    x1="155"
                    y1="92"
                    x2="155"
                    y2="160"
                    stroke="url(#stemGradient)"
                    strokeWidth="2"
                  />
                  <motion.line
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 1.2, delay: 0.6 }}
                    x1="275"
                    y1="20"
                    x2="275"
                    y2="160"
                    stroke="url(#stemGradient)"
                    strokeWidth="2.5"
                  />

                  {/* Connecting Line Graph with animated draw */}
                  <motion.path
                    d="M 12 112 L 75 76 L 155 92 L 275 20"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                    stroke="white"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#glowFilter)"
                  />

                  {/* Data Node 1 */}
                  <motion.circle
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    cx="75"
                    cy="76"
                    r="6"
                    fill="#47216B"
                    stroke="white"
                    strokeWidth="2.5"
                  />

                  {/* Data Node 2 */}
                  <motion.circle
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    cx="155"
                    cy="92"
                    r="6"
                    fill="#47216B"
                    stroke="white"
                    strokeWidth="2.5"
                  />

                  {/* Apex Node 3 with Multi-Layer Radiant Pulse Glow */}
                  <circle cx="275" cy="20" r="18" fill="url(#apexGlow)" className="animate-pulse" />
                  <circle cx="275" cy="20" r="10" fill="rgba(255,255,255,0.4)" />
                  <motion.circle
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.9 }}
                    cx="275"
                    cy="20"
                    r="5.5"
                    fill="white"
                    stroke="#47216B"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Bottom Dark Card: "Start a Conversation" */}
            <motion.div
              initial={{ opacity: 0.05, x: 240, y: 100, scale: 0.86, rotate: -2.5 }}
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: false, amount: 0.12 }}
              transition={{ duration: 3.4, ease: [0.12, 1, 0.22, 1], delay: 0.28 }}
            >
              <Link
                href="/contact"
                className="group bg-[#0B0B0C] border border-white/10 rounded-[32px] sm:rounded-[40px] p-7 sm:p-9 flex flex-col justify-between text-white min-h-[175px] sm:min-h-[195px] relative overflow-hidden shadow-lg hover:border-white/20 transition-all duration-300 block"
              >
                {/* Ambient Background Radial Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#47216B]/40 rounded-full blur-2xl pointer-events-none group-hover:bg-[#47216B]/60 transition-colors" />

                {/* Card Header & Arrow CTA */}
                <div className="flex items-start justify-between relative z-10">
                  <h3 className="text-2xl sm:text-[28px] font-semibold text-white tracking-tight leading-snug">
                    Start a Conversation
                  </h3>
                  <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300 flex items-center justify-center text-white backdrop-blur-md border border-white/10 shrink-0 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shadow-sm">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>

                {/* Mentors Stack Row */}
                <div className="flex items-center mt-6 relative z-10">
                  <div className="flex items-center -space-x-2.5">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="w-10 h-10 rounded-full ring-2 ring-[#0B0B0C] overflow-hidden relative bg-neutral-800 shadow-md transform group-hover:scale-105 transition-transform duration-300 z-30"
                    >
                      <Image
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                        alt="Mentor 1"
                        width={40}
                        height={40}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className="w-10 h-10 rounded-full ring-2 ring-[#0B0B0C] overflow-hidden relative bg-neutral-800 shadow-md transform group-hover:scale-105 transition-transform duration-300 z-20"
                    >
                      <Image
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
                        alt="Mentor 2"
                        width={40}
                        height={40}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 0.8, delay: 0.6 }}
                      className="w-10 h-10 rounded-full ring-2 ring-[#0B0B0C] overflow-hidden relative bg-neutral-800 shadow-md transform group-hover:scale-105 transition-transform duration-300 z-10"
                    >
                      <Image
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
                        alt="Mentor 3"
                        width={40}
                        height={40}
                        className="w-full h-full object-cover"
                      />
                      {/* Active Live Dot */}
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full ring-2 ring-[#0B0B0C]" />
                    </motion.div>
                  </div>

                  {/* +56 Mentors Pill */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="ml-3 px-4 py-2 rounded-full border border-white/15 bg-white/5 group-hover:bg-white/10 group-hover:border-white/30 text-xs sm:text-sm font-medium text-neutral-200 transition-all duration-300 backdrop-blur-sm select-none flex items-center gap-1.5 shadow-xs"
                  >
                    <span>+56 mentors</span>
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
