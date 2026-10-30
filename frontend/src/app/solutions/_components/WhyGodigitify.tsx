"use client";

import React from "react";

export interface WhyGodigitifyCard {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface WhyGodigitifyProps {
  kicker?: string;
  headline?: string;
  cards?: WhyGodigitifyCard[];
}

export default function WhyGodigitify({
  kicker = "WHY GODIGITIFY",
  headline = "Set up fast, resolve even faster",
  cards,
}: WhyGodigitifyProps) {
  const defaultCards: WhyGodigitifyCard[] = [
    {
      id: "easy-to-implement",
      icon: (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[82px] h-[82px] sm:w-[90px] sm:h-[90px] mx-auto text-[#47216B]"
        >
          {/* Leaves */}
          <path
            d="M20 30.5C18.5 24 22 17.5 29.5 16.5C30.5 24 26.5 30 20 30.5Z"
            fill="currentColor"
          />
          <path
            d="M44 26C45.5 19.5 42 13 34.5 12C33.5 19.5 37.5 25.5 44 26Z"
            fill="currentColor"
          />
          {/* Pot */}
          <path
            d="M21 34H43C43.8 34 44.5 34.6 44.4 35.4L41.6 50.4C41.4 51.3 40.6 52 39.7 52H24.3C23.4 52 22.6 51.3 22.4 50.4L19.6 35.4C19.5 34.6 20.2 34 21 34Z"
            fill="currentColor"
          />
        </svg>
      ),
      title: "Easy to implement, designed to grow with you",
      description:
        "Ready from day one and built to scale to any complexity without a host of developers, meaning fast time to value and low TCO.",
    },
    {
      id: "ai-resolutions",
      icon: (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[82px] h-[82px] sm:w-[90px] sm:h-[90px] mx-auto text-[#47216B]"
        >
          {/* Top Star Sparkle */}
          <path
            d="M21 12C21.3 14.8 23.2 16.7 26 17C23.2 17.3 21.3 19.2 21 22C20.7 19.2 18.8 17.3 16 17C18.8 16.7 20.7 14.8 21 12Z"
            fill="currentColor"
          />
          {/* Bottom Left Star Sparkle */}
          <path
            d="M17 29C17.2 30.9 18.4 32.1 20.3 32.3C18.4 32.5 17.2 33.7 17 35.6C16.8 33.7 15.6 32.5 13.7 32.3C15.6 32.1 16.8 30.9 17 29Z"
            fill="currentColor"
          />
          {/* Headset Arc */}
          <path
            d="M32 18C24.3 18 18 24.3 18 32V38C18 41.3 20.7 44 24 44H26V30H24C22.9 30 22 30.9 22 32V36C22 36.6 21.6 37 21 37H20.5V32C20.5 25.6 25.6 20.5 32 20.5C38.4 20.5 43.5 25.6 43.5 32V40C43.5 41.1 42.6 42 41.5 42H37C36.4 42 36 42.4 36 43V45C36 45.6 36.4 46 37 46H42C45.3 46 48 43.3 48 40V32C48 24.3 41.7 18 32 18Z"
            fill="currentColor"
          />
          {/* Right Ear Cushion */}
          <rect x="42" y="30" width="6" height="13" rx="3" fill="currentColor" />
          {/* Mic Tip */}
          <circle cx="34" cy="44.5" r="3.5" fill="currentColor" />
        </svg>
      ),
      title: "AI built to drive resolutions",
      description:
        "AI trained on over 18 billion service interactions to deliver the fast, accurate service your employees deserve.",
    },
    {
      id: "flexibility-without-complexity",
      icon: (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[82px] h-[82px] sm:w-[90px] sm:h-[90px] mx-auto text-[#47216B]"
        >
          {/* Jigsaw puzzle piece scaled to match visual weight */}
          <path
            d="M17 15C15.5 15 14.5 16 14.5 17.5V26C18 26 21 28.5 21 32C21 35.5 18 38 14.5 38V46.5C14.5 48 15.5 49 17 49H26C26 45.5 28.5 42.5 32 42.5C35.5 42.5 38 45.5 38 49H47C48.5 49 49.5 48 49.5 46.5V38C53 38 56 35.5 56 32C56 28.5 53 26 49.5 26V17.5C49.5 16 48.5 15 47 15H38C38 18.5 35.5 21.5 32 21.5C28.5 21.5 26 18.5 26 15H17Z"
            fill="currentColor"
          />
        </svg>
      ),
      title: "Flexibility, without the complexity",
      description:
        "Integrate, adapt and customise without the high cost or heavy resources to keep pace with a rapidly evolving workplace.",
    },
    {
      id: "beautifully-simple",
      icon: (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[82px] h-[82px] sm:w-[90px] sm:h-[90px] mx-auto text-[#47216B]"
        >
          {/* Outer circle scaled to match visual weight */}
          <circle cx="32" cy="32" r="19" fill="currentColor" />
          {/* Eye Left */}
          <circle cx="25.5" cy="26.5" r="2.3" fill="#FFFFFF" />
          {/* Eye Right */}
          <circle cx="38.5" cy="26.5" r="2.3" fill="#FFFFFF" />
          {/* Smiling Mouth */}
          <path
            d="M23.5 35C24.8 40.5 28 43 32 43C36 43 39.2 40.5 40.5 35H23.5Z"
            fill="#FFFFFF"
          />
        </svg>
      ),
      title: "Beautifully simple",
      description:
        "An intuitive solution that’s loved by employees and unlocks greater productivity, whether you’re getting or giving support.",
    },
  ];

  const items = cards || defaultCards;

  return (
    <section className="w-full bg-white text-neutral-900 py-20 sm:py-28 px-6 sm:px-12 lg:px-20 xl:px-28 select-text font-sans antialiased border-t border-neutral-100">
      <div className="max-w-[1360px] mx-auto text-center">
        {/* Header Kicker */}
        <p className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-neutral-900 mb-3">
          {kicker}
        </p>

        {/* Main Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-neutral-950 tracking-tight leading-[1.14] mb-12 sm:mb-16">
          {headline}
        </h2>

        {/* 4-Column Feature Grid with Perfect Vertical Alignment */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-start">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center px-2 h-full"
            >
              {/* 1. Icon Container: Equal height ensuring all icons align on the same baseline */}
              <div className="h-22 sm:h-26 flex items-center justify-center mb-5 w-full">
                {item.icon}
              </div>

              {/* 2. Title Container: Consistent min-height so all 4 titles start on the same top line AND all 4 descriptions start on the exact same line */}
              <div className="min-h-[56px] sm:min-h-[64px] lg:min-h-[72px] flex items-start justify-center mb-3 w-full">
                <h3 className="text-lg sm:text-[20px] lg:text-[21px] font-bold text-neutral-950 tracking-tight leading-snug max-w-[260px]">
                  {item.title}
                </h3>
              </div>

              {/* 3. Description: Exact line-height and centered max-width */}
              <p className="text-sm sm:text-[14.5px] text-gray-700 leading-relaxed font-normal max-w-[280px] mx-auto">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
