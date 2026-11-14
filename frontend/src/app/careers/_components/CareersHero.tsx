"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function CareersHero() {
  const scrollToOpenings = () => {
    const openingsElement = document.getElementById("openings");
    if (openingsElement) {
      openingsElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full bg-[#EBECEE] text-[#141416] pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-14">
      <div className="max-w-[1400px] mx-auto">
        {/* Left-Aligned Headline, Description & CTA */}
        <div className="max-w-10xl text-left">

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#141416] mb-4 sm:mb-6"
          >
            Want to join the team {" "}?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-700 text-base sm:text-lg lg:text-xl font-normal leading-relaxed mb-8 max-w-10xl"
          >
            At Godigitify™, we&apos;re building intelligent, reward-driven digital experiences that connect businesses and technology around the world. If you&apos;re passionate about creativity, technology, and impact — you&apos;ll fit right in.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <button
              onClick={scrollToOpenings}
              className="inline-flex items-center justify-center bg-[#47216B] hover:bg-[#381a54] text-white font-medium text-sm sm:text-base px-7 py-3.5 rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:shadow"
            >
              See Open Roles
            </button>
          </motion.div>
        </div>

        {/* 3-Card Grid matching uploaded image layout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12 sm:mt-16"
        >
          {/* Card 1: Team Photo */}
          <div className="relative rounded-[28px] sm:rounded-[32px] overflow-hidden bg-gray-200 h-[300px] sm:h-[360px] lg:h-[400px] shadow-sm">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
              alt="Godigitify Team Members"
              fill
              priority
              className="object-cover object-center transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Card 2: Dark Brand Logo Box */}
          <div className="relative rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[#47216B] h-[300px] sm:h-[360px] lg:h-[400px] flex items-center justify-center p-8 shadow-sm">
            <div className="relative w-full max-w-[300px] sm:max-w-[290px] h-20 flex items-center justify-center">
              <Image
                src="/logo/GodigitifyCropWhite-logo.png"
                alt="Godigitify™ Logo"
                width={330}
                height={90}
                priority
                className="w-auto h-20 sm:h-24 object-contain"
              />
            </div>
          </div>

          {/* Card 3: Modern Workspace Photo */}
          <div className="relative rounded-[28px] sm:rounded-[32px] overflow-hidden bg-gray-200 h-[300px] sm:h-[360px] lg:h-[400px] shadow-sm">
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80"
              alt="Godigitify Modern Workspace"
              fill
              priority
              className="object-cover object-center transition-transform duration-500 hover:scale-105"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
