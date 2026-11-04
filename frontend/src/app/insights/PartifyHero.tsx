"use client";

import React from "react";
import Image from "next/image";

export default function PartifyHero() {
  return (
    <div
      id="overview"
      className="w-full bg-white text-neutral-900 font-sans overflow-hidden"
    >
      {/* Hero Body: 2 Columns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-center px-0 pt-6 sm:pt-10 lg:pt-12 pb-10 sm:pb-14 lg:pb-16">
        {/* Left Column: Typography & Pill Badges with expanded width */}
        <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[40px] xl:text-[45px] 2xl:text-[48px] font-normal tracking-tight text-neutral-900 leading-[1.3] sm:leading-[1.24] lg:leading-[1.2]">
            {/* Line 1: Discover the joy of + 3D icon */}
            <span className="inline-block whitespace-nowrap">
              <span>Discover the joy of </span>
              {/* 3D Isometric Connector Icon */}
              <span className="inline-flex align-middle mx-1.5 -mt-1 sm:-mt-2 shadow-xs">
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 inline-block"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ filter: "drop-shadow(0 6px 10px rgba(130, 146, 252, 0.45))" }}
                >
                  {/* Center top face */}
                  <path d="M20 9L28 13.5L20 18L12 13.5Z" fill="#C2CDFF" />
                  {/* Right arm top face */}
                  <path d="M28 13.5L35 17.5L31 20L24 16Z" fill="#D3DCFF" />
                  {/* Left arm top face */}
                  <path d="M12 13.5L5 17.5L9 20L16 16Z" fill="#B4C3FE" />
                  {/* Bottom arm top face */}
                  <path d="M20 18L25 21L20 24L15 21Z" fill="#A8BBFE" />
                  {/* Left side vertical facets */}
                  <path d="M5 17.5L9 20V25.5L5 23Z" fill="#758CFE" />
                  <path d="M15 21L20 24V29.5L15 26.5Z" fill="#6980FA" />
                  {/* Right side vertical facets */}
                  <path d="M31 20L35 17.5V23L31 25.5Z" fill="#5066E8" />
                  <path d="M20 24L25 21V26.5L20 29.5Z" fill="#4258DA" />
                  {/* Center node detail */}
                  <ellipse cx="20" cy="13.5" rx="2.5" ry="1.4" fill="#E6ECFF" />
                </svg>
              </span>
            </span>
            <br />
            {/* Line 2: effortless digital engineering */}
            <span className="inline-block whitespace-nowrap mt-1">
              <span className="inline-block bg-[#DDE4FD] border border-[#CAD5FD] text-neutral-900 font-semibold px-3.5 sm:px-5 py-0.5 sm:py-1 rounded-full text-[0.88em] leading-normal shadow-xs mr-2 sm:mr-3 align-baseline">
                effortless
              </span>{" "}
              <span>digital engineering</span>
            </span>
            <br />
            {/* Line 3: scaling with Godigitify. */}
            <span className="inline-block whitespace-nowrap mt-1">
              <span>scaling </span>{" "}
              <span className="inline-block bg-[#DDE4FD] border border-[#CAD5FD] text-neutral-900 font-semibold px-3.5 sm:px-5 py-0.5 sm:py-1 rounded-full text-[0.88em] leading-normal shadow-xs ml-1 align-baseline">
                with Godigitify.
              </span>
            </span>
          </h2>

          {/* Subtext Paragraph */}
          <p className="text-sm sm:text-base lg:text-lg text-neutral-500 font-normal leading-relaxed max-w-xl xl:max-w-2xl mt-6 sm:mt-8">
            Godigitify&apos;s enterprise intelligence &amp; engineering insights are now available and ready to revolutionize the way you think about digital systems and software innovation.
          </p>
        </div>

        {/* Right Column: Redesigned High-Fidelity 3D Modular Puzzle Image */}
        <div className="lg:col-span-5 xl:col-span-5 flex items-center justify-center lg:justify-end relative">
          <div className="w-full max-w-[480px] xl:max-w-[520px] aspect-[4/3] relative flex items-center justify-center">
            <Image
              src="/images/insights-hero-modular.jpg"
              alt="Godigitify Modular Digital Architecture"
              width={640}
              height={480}
              priority
              className="w-full h-auto object-contain select-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Feature Bar */}
      <div className="border-t border-neutral-200/90 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200/90">
        {/* Column 1: GET STARTED Black Pill Button */}
        <div className="py-6 sm:py-7 pr-6 flex items-center justify-center lg:justify-start">
          <a
            href="#report"
            className="inline-flex items-center justify-center bg-black hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider px-9 py-4 rounded-full transition-all shadow-xs hover:shadow hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            GET STARTED
          </a>
        </div>

        {/* Column 2: A WORLD OF POSSIBILITIES */}
        <a
          href="#report"
          className="py-6 sm:py-7 px-4 sm:px-6 flex items-start gap-4 hover:bg-neutral-50/70 transition-colors group cursor-pointer"
        >
          {/* Wireframe Technical Icon Box */}
          <div className="w-11 h-11 rounded-lg border border-neutral-300 bg-white p-2.5 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-black transition-colors">
            <svg
              className="w-full h-full text-neutral-800"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            >
              <rect x="2" y="2" width="20" height="20" rx="2" strokeDasharray="2 2" stroke="#94A3B8" />
              <circle cx="7" cy="7" r="2" fill="currentColor" />
              <circle cx="17" cy="17" r="2" fill="currentColor" />
              <line x1="7" y1="7" x2="17" y2="17" />
              <line x1="17" y1="7" x2="12" y2="12" />
              <circle cx="17" cy="7" r="1.5" />
              <circle cx="7" cy="17" r="1.5" />
            </svg>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 group-hover:text-black flex items-center gap-1 transition-colors">
              <span>A WORLD OF POSSIBILITIES</span>
              <span className="font-mono text-sm leading-none">&gt;</span>
            </h4>
            <p className="text-xs text-neutral-500 mt-1.5 leading-normal">
              Discover our enterprise architectures, agentic AI frameworks, and cloud-native systems.
            </p>
          </div>
        </a>

        {/* Column 3: QUALITY THAT YOU CAN TRUST */}
        <a
          href="#guide"
          className="py-6 sm:py-7 px-4 sm:px-6 flex items-start gap-4 hover:bg-neutral-50/70 transition-colors group cursor-pointer"
        >
          {/* Wireframe Technical Icon Box */}
          <div className="w-11 h-11 rounded-lg border border-neutral-300 bg-white p-2.5 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-black transition-colors">
            <svg
              className="w-full h-full text-neutral-800"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            >
              <rect x="2" y="2" width="20" height="20" rx="2" strokeDasharray="2 2" stroke="#94A3B8" />
              <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              <path d="M12 3V6 M12 18V21 M3 12H6 M18 12H21" />
              <circle cx="5" cy="5" r="1" fill="#94A3B8" />
              <circle cx="19" cy="5" r="1" fill="#94A3B8" />
              <circle cx="5" cy="19" r="1" fill="#94A3B8" />
              <circle cx="19" cy="19" r="1" fill="#94A3B8" />
            </svg>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 group-hover:text-black flex items-center gap-1 transition-colors">
              <span>QUALITY THAT YOU CAN TRUST</span>
              <span className="font-mono text-sm leading-none">&gt;</span>
            </h4>
            <p className="text-xs text-neutral-500 mt-1.5 leading-normal">
              Explore production-tested engineering benchmarks, zero-trust security, and technical guides.
            </p>
          </div>
        </a>

        {/* Column 4: SCALE YOUR SYSTEMS FASTER */}
        <a
          href="#article"
          className="py-6 sm:py-7 px-4 sm:px-6 flex items-start gap-4 hover:bg-neutral-50/70 transition-colors group cursor-pointer"
        >
          {/* Wireframe Technical Icon Box */}
          <div className="w-11 h-11 rounded-lg border border-neutral-300 bg-white p-2.5 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-black transition-colors">
            <svg
              className="w-full h-full text-neutral-800"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            >
              <rect x="2" y="2" width="20" height="20" rx="2" strokeDasharray="2 2" stroke="#94A3B8" />
              <path d="M5 19L19 5" strokeLinecap="round" strokeWidth="1.5" />
              <path d="M10 5H19V14" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              <circle cx="6" cy="18" r="2" fill="currentColor" />
              <line x1="6" y1="12" x2="10" y2="8" stroke="#94A3B8" strokeDasharray="1.5 1.5" />
              <line x1="12" y1="18" x2="16" y2="14" stroke="#94A3B8" strokeDasharray="1.5 1.5" />
            </svg>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 group-hover:text-black flex items-center gap-1 transition-colors">
              <span>SCALE YOUR SYSTEMS FASTER</span>
              <span className="font-mono text-sm leading-none">&gt;</span>
            </h4>
            <p className="text-xs text-neutral-500 mt-1.5 leading-normal">
              Enterprise-grade digital velocity, rapid prototyping, and automated deployment pipelines.
            </p>
          </div>
        </a>
      </div>
    </div>
  );
}
