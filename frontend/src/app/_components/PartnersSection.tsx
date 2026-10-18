"use client";

import React, { useRef, useState, useEffect } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface CardItem {
  id: string;
  title: string;
  description: string;
  videoSrc: string;
}

const CARDS: CardItem[] = [
  {
    id: "digital-growth",
    title: "Digital Growth Systems",
    description:
      "We build modern digital solutions that help businesses launch faster, work smarter and scale with confidence.",
    videoSrc:
      "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQk7Gy4SqcjosJq9F8ylgutBAPCXYwzTIHenZO",
  },
  {
    id: "ai-automation",
    title: "AI & Automation Architecture",
    description:
      "Smart automation that reduces manual work and keeps your business moving faster.",
    videoSrc:
      "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQ6AUkqjGHRwAunQB4SqIdY9Jbxg5LlNCOofUP",
  },
  {
    id: "scalable-platform",
    title: "Scalable Platform Engineering",
    description:
      "Scalable web platforms and applications built for speed, security and long-term growth.",
    videoSrc:
      "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQBp5He6KTM3X59yhAp8HJq6jcvs4QUEogRViw",
  },
  {
    id: "ecommerce-growth",
    title: "E-Commerce Growth Infrastructure",
    description:
      "Commerce systems built to simplify operations and accelerate profitable growth.",
    videoSrc:
      "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQCwsNmK5fG5vaEBtwqyHrzjRN8Ou1b93okgi0",
  },
  {
    id: "custom-ecosystem",
    title: "Performance & Cloud Infrastructure",
    description:
      "High-availability architecture engineered for low-latency, resilient global operations.",
    videoSrc:
      "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQ5gkLYMxB2DP4COKl9AiJs0qpda5xh3kZHRTL",
  },
];

export default function PartnersSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(1);

  // Calculate max index based on screen size (4 on lg, 2 on sm/md, 1 on mobile)
  useEffect(() => {
    const updateMaxIndex = () => {
      const width = window.innerWidth;
      let visibleCards = 4;
      if (width < 640) visibleCards = 1;
      else if (width < 1024) visibleCards = 2;
      else visibleCards = 4;

      const newMax = Math.max(0, CARDS.length - visibleCards);
      setMaxIndex(newMax);
      setCurrentIndex((prev) => Math.min(prev, newMax));
    };

    updateMaxIndex();
    window.addEventListener("resize", updateMaxIndex);
    return () => window.removeEventListener("resize", updateMaxIndex);
  }, []);

  const scrollToSlide = (index: number) => {
    const clampedIndex = Math.max(0, Math.min(index, maxIndex));
    setCurrentIndex(clampedIndex);

    if (containerRef.current) {
      const card = containerRef.current.children[clampedIndex] as HTMLElement;
      if (card) {
        card.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "start",
        });
      }
    }
  };

  const handlePrev = () => {
    scrollToSlide(currentIndex - 1);
  };

  const handleNext = () => {
    scrollToSlide(currentIndex + 1);
  };

  return (
    <section className="pt-20 lg:pt-28 pb-0 bg-white text-neutral-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight text-neutral-950 leading-[1.08]">
              Everything You Need
              <br />
              <span className="font-normal text-neutral-950">on one platform</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 max-w-md lg:max-w-lg leading-relaxed lg:pb-1">
            Integrated systems that replace fragmented tactics with predictable,
            automated growth infrastructure
          </p>
        </div>

        {/* Carousel Viewport (Showing exactly 4 cards at once on desktop) */}
        <div className="relative overflow-hidden">
          <div
            ref={containerRef}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            className="flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar [&::-webkit-scrollbar]:hidden pb-2"
          >
            {CARDS.map((card) => (
              <div
                key={card.id}
                className="shrink-0 w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3*1.5rem)/4)] snap-start group relative bg-[#181715] rounded-[26px] p-6 sm:p-7 flex flex-col justify-between min-h-[480px] sm:min-h-[520px] overflow-hidden border border-neutral-800/60 shadow-xl transition-all duration-300 hover:shadow-2xl hover:border-neutral-700"
              >
                {/* Header */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-neutral-400 mt-2 leading-relaxed line-clamp-3">
                    {card.description}
                  </p>
                </div>

                {/* Visual Graphic Video */}
                <div className="relative mt-8 sm:mt-10 rounded-2xl overflow-hidden border border-white/10 aspect-[4/4.2] shadow-inner bg-black">
                  <video
                    src={card.videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Bottom Arrow */}
                <div className="mt-5 flex justify-end">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Pagination & Navigation Controls */}
        <div className="mt-8 sm:mt-10 flex items-center justify-between">
          {/* Empty spacer for alignment */}
          <div className="w-20 hidden sm:block" />

          {/* Centered Dots Pagination Indicator */}
          <div className="flex items-center gap-1.5 mx-auto sm:mx-0">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={index}
                  onClick={() => scrollToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`transition-all duration-300 ${
                    isActive
                      ? "w-7 h-1.5 bg-neutral-800 rounded-full"
                      : "w-1.5 h-1.5 bg-neutral-300 hover:bg-neutral-400 rounded-full"
                  }`}
                />
              );
            })}
          </div>

          {/* Right-aligned Prev / Next Circular Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous slide"
              className={`w-9 h-9 rounded-full border border-neutral-300 bg-white text-neutral-700 flex items-center justify-center transition-all shadow-sm active:scale-95 ${
                currentIndex === 0
                  ? "opacity-40 cursor-not-allowed"
                  : "hover:border-neutral-900 hover:text-neutral-950 hover:shadow"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              aria-label="Next slide"
              className={`w-9 h-9 rounded-full border border-neutral-300 bg-white text-neutral-700 flex items-center justify-center transition-all shadow-sm active:scale-95 ${
                currentIndex >= maxIndex
                  ? "opacity-40 cursor-not-allowed"
                  : "hover:border-neutral-900 hover:text-neutral-950 hover:shadow"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
