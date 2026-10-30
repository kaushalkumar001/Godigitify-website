"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { WHY_GODIGITIFY_DATA } from "./whyGodigitifyContentData";

export default function WhyGodigitifyFeatures() {
  const { whyChooseUs } = WHY_GODIGITIFY_DATA;

  return (
    <section className="py-20 lg:py-28 bg-white text-neutral-900 w-full select-text overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top Header: Badge + Two-column layout (Headline Left, Paragraph Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-end mb-12 sm:mb-16">
          {/* Left Column: Pill Badge + Big Two-Line Headline */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#47216B]/10 border border-[#47216B]/20 text-[#47216B] text-xs font-semibold tracking-wide shadow-sm mb-4">
              {whyChooseUs.kicker}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-neutral-950 tracking-tight leading-[1.15]">
              Your Goals, Our <br className="hidden sm:inline" />
              Commitment
            </h2>
          </div>

          {/* Right Column: Paragraph */}
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15px] text-neutral-700 font-normal leading-relaxed">
              {whyChooseUs.description}
            </p>
          </div>
        </div>

        {/* 3-Column Card Grid matching uploaded mockup */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {whyChooseUs.cards.map((card, idx) => {
            const isDark = card.isDark;

            return (
              <div
                key={idx}
                className={`relative rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 flex flex-col justify-between ${
                  isDark
                    ? "bg-[#0A0A0C] text-white border border-neutral-800 shadow-2xl shadow-neutral-950/25"
                    : "bg-white text-neutral-950 border border-neutral-200/90 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
                }`}
              >
                {/* Top: Card Header & Arrow */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3
                      className={`text-lg sm:text-xl font-bold tracking-tight ${
                        isDark ? "text-white" : "text-neutral-950"
                      }`}
                    >
                      {card.number ? `${card.number}. ` : ""}
                      {card.title}
                    </h3>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        isDark ? "text-white" : "text-neutral-900"
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5 stroke-[2.2]" />
                    </div>
                  </div>

                  <p
                    className={`text-xs sm:text-[13px] leading-relaxed mb-6 font-normal ${
                      isDark ? "text-neutral-400" : "text-neutral-700"
                    }`}
                  >
                    {card.description}
                  </p>
                </div>

                {/* Bottom: Nestled Photo with rounded corners */}
                <div className="relative w-full rounded-2xl overflow-hidden aspect-[16/11] bg-neutral-100 mt-auto">
                  <Image
                    src={card.image}
                    alt={card.title}
                    width={500}
                    height={380}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
