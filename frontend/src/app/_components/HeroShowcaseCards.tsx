"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useLoader } from "../../context/LoaderContext";

interface CardData {
  id: string;
  image: string;
}

const ALL_CARDS: CardData[] = [
  {
    id: "card-1",
    image: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQPsp58NLk0BUSuY6KXLWjdAGvzMlQENytr2FO",
  },
  {
    id: "card-2",
    image: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQ3LErQvWUvbBYEfKmQWzIrua4ATsLn1iNx0dg",
  },
  {
    id: "card-3",
    image: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQzj7tVaikeIFQWX3opVAGSadB5ZDwgNO2HJrq",
  },
  {
    id: "card-4",
    image: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQKGXzaOg1B8UqHLNFGThifuOtnRc2ovQI9PXm",
  },
  {
    id: "card-5",
    image: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQK3Wvppg1B8UqHLNFGThifuOtnRc2ovQI9PXm",
  },
];

export default function HeroShowcaseCards() {
  const { isLoaderComplete } = useLoader();
  const [centerIndex, setCenterIndex] = useState(0);

  const nextCard = useCallback(() => {
    setCenterIndex((prev) => (prev + 1) % ALL_CARDS.length);
  }, []);

  // Auto-cycle smoothly across cards only when loader ends
  useEffect(() => {
    if (!isLoaderComplete) return;

    const timer = setInterval(nextCard, 2000);
    return () => clearInterval(timer);
  }, [isLoaderComplete, nextCard]);

  return (
    <div className="relative w-full max-w-[1720px] mx-auto mt-6 sm:mt-6 md:mt-25 px-2 sm:px-4 md:px-6 pb-6 overflow-hidden [perspective:1800px]">
      {/* 3D Stage Track */}
      <div className="relative w-full max-w-[1600px] mx-auto h-[240px] sm:h-[340px] md:h-[420px] lg:h-[480px] xl:h-[520px] flex items-center justify-center">
        {ALL_CARDS.map((card, index) => {
          // Calculate shortest circular offset from current center index
          let offset = index - centerIndex;
          const total = ALL_CARDS.length;

          if (offset < -Math.floor(total / 2)) {
            offset += total;
          } else if (offset > Math.floor(total / 2)) {
            offset -= total;
          }

          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          const isVisible = isCenter || isLeft || isRight;

          // Dynamic style calculation for smooth 60fps GPU-accelerated interpolation
          let translateX = "0%";
          let translateY = "0px";
          let rotate = "0deg";
          let scale = "1";
          let opacity = 0;
          let zIndex = 0;
          let pointerEvents: "auto" | "none" = "none";

          if (isCenter) {
            translateX = "0%";
            translateY = "-12px";
            rotate = "0deg";
            scale = "1";
            opacity = 1;
            zIndex = 30;
            pointerEvents = "auto";
          } else if (isLeft) {
            translateX = "-100%";
            translateY = "16px";
            rotate = "-2.8deg";
            scale = "0.93";
            opacity = 0.92;
            zIndex = 20;
            pointerEvents = "auto";
          } else if (isRight) {
            translateX = "100%";
            translateY = "16px";
            rotate = "2.8deg";
            scale = "0.93";
            opacity = 0.92;
            zIndex = 20;
            pointerEvents = "auto";
          } else if (offset < -1) {
            // Off-screen left buffer
            translateX = "-190%";
            translateY = "32px";
            rotate = "-5deg";
            scale = "0.85";
            opacity = 0;
            zIndex = 0;
            pointerEvents = "none";
          } else {
            // Off-screen right buffer
            translateX = "190%";
            translateY = "32px";
            rotate = "5deg";
            scale = "0.85";
            opacity = 0;
            zIndex = 0;
            pointerEvents = "none";
          }

          return (
            <div
              key={card.id}
              onClick={() => {
                if (isLeft || isRight) {
                  setCenterIndex(index);
                }
              }}
              style={{
                transform: `translateX(${translateX}) translateY(${translateY}) rotate(${rotate}) scale(${scale})`,
                opacity: opacity,
                zIndex: zIndex,
                pointerEvents: pointerEvents,
              }}
              className={`absolute top-0 w-[44%] sm:w-[43%] md:w-[42%] aspect-[16/10] select-none cursor-pointer rounded-2xl sm:rounded-3xl border border-white/15 shadow-2xl overflow-hidden will-change-transform ${
                isCenter ? "shadow-black/95 ring-1 ring-white/25" : "shadow-black/70"
              } transition-all duration-1000 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]`}
            >
              {/* Image Preview */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.image}
                alt={`Showcase ${card.id}`}
                className="w-full h-full object-fill object-top rounded-2xl sm:rounded-3xl pointer-events-none select-none transition-transform duration-1000 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
