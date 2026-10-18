"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLoader } from "../../context/LoaderContext";

export default function PageLoader() {
  const { loading, completeLoader } = useLoader();

  return (
    <AnimatePresence mode="wait" onExitComplete={completeLoader}>
      {loading && (
        <motion.div
          key="global-page-loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-white select-none pointer-events-auto"
        >
          {/* Small Compact Loader Container */}
          <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center pointer-events-none">
            {/* Single Small Outer Circle Base Track */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 160 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="80"
                cy="80"
                r="65"
                stroke="#47216B"
                strokeOpacity="0.2"
                strokeWidth="2.5"
              />
            </svg>

            {/* Rotating Outer Arc Comet Trail in #47216B */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <svg
                className="w-full h-full"
                viewBox="0 0 160 160"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* #47216B Comet Gradient */}
                  <linearGradient id="purpleCometSmall" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#47216B" stopOpacity="0" />
                    <stop offset="65%" stopColor="#47216B" stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#47216B" stopOpacity="1" />
                  </linearGradient>
                </defs>

                {/* Single Small Outer Rotating Arc */}
                <path
                  d="M 80 15 A 65 65 0 0 1 140 56"
                  stroke="url(#purpleCometSmall)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Solid #47216B Head Tip */}
                <circle
                  cx="140"
                  cy="56"
                  r="2.5"
                  fill="#47216B"
                />
              </svg>
            </motion.div>

            {/* Center Logo with Gentle Breathing Motion */}
            <motion.div
              animate={{
                scale: [0.95, 1.05, 0.95],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.8,
                ease: "easeInOut",
              }}
              className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center p-1.5"
            >
              <Image
                src="/logo/favicon.png"
                alt="Godigitify"
                width={56}
                height={56}
                priority
                className="w-full h-full object-contain"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
