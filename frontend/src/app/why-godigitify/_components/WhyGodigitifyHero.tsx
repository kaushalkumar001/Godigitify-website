"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Zap,
  Users,
  Code2,
  Sparkles,
} from "lucide-react";
import { WHY_GODIGITIFY_DATA } from "./whyGodigitifyContentData";

export default function WhyGodigitifyHero() {
  const { hero } = WHY_GODIGITIFY_DATA;

  return (
    <section className="relative w-full bg-gradient-to-b from-[#FAF7FD] via-[#FDFBFE] to-white pt-28 lg:pt-36 pb-16 lg:pb-24 select-text overflow-hidden border-b border-neutral-200">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top Hero: Text Left + Illustration Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 lg:mb-20">
          {/* Left Column: Heading, Subtitle, 2 CTA Buttons */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#47216B]/10 border border-[#47216B]/20 text-[#47216B] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{hero.kicker}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold text-neutral-950 tracking-tight leading-[1.15]">
              {hero.title}{" "}
              <span className="text-[#47216B] block mt-1">
                {hero.titleHighlight}
              </span>
            </h1>

            <p className="text-base sm:text-[17px] text-gray-700 leading-relaxed font-normal max-w-xl">
              {hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-[#47216B] hover:bg-[#381857] text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-md shadow-md hover:shadow-lg transition-all duration-200"
              >
                {hero.primaryBtn}
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center border border-neutral-300 hover:border-[#47216B] hover:bg-[#47216B]/5 text-neutral-800 font-semibold text-sm sm:text-base px-8 py-3.5 rounded-md transition-all duration-200"
              >
                {hero.secondaryBtn}
              </Link>
            </div>
          </div>

          {/* Right Column: Image Only */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[560px]">
              <Image
                src="/images/why-godigitify-hero.jpg"
                alt="Why Godigitify"
                width={736}
                height={736}
                priority
                unoptimized
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>
        </div>

        {/* 4 Stat Cards Row (Visible with Crisp Borders & Shadows) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hero.stats.map((stat, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-6 transition-all duration-300 flex flex-col items-center text-center ${
                stat.isHighlighted
                  ? "bg-gradient-to-br from-[#47216B] to-[#361852] text-white shadow-xl shadow-[#47216B]/20 border border-[#47216B]"
                  : "bg-white text-neutral-900 border border-neutral-200/90 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-xl hover:border-[#47216B]/40"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${
                  stat.isHighlighted
                    ? "bg-white/15 text-white"
                    : "bg-[#47216B]/10 text-[#47216B]"
                }`}
              >
                {idx === 0 && <ShieldCheck className="w-6 h-6 stroke-[2]" />}
                {idx === 1 && <Zap className="w-6 h-6 stroke-[2]" />}
                {idx === 2 && <Users className="w-6 h-6 stroke-[2]" />}
                {idx === 3 && <Code2 className="w-6 h-6 stroke-[2]" />}
              </div>

              <div
                className={`text-3xl font-extrabold tracking-tight mb-1 ${
                  stat.isHighlighted ? "text-white" : "text-neutral-950"
                }`}
              >
                {stat.value}
              </div>

              <div
                className={`text-xs font-semibold uppercase tracking-wider ${
                  stat.isHighlighted ? "text-purple-200" : "text-gray-700"
                }`}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
