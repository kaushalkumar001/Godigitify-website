"use client";

import React from "react";
import Link from "next/link";
import { Check, Presentation, Sparkles } from "lucide-react";
import { WHY_GODIGITIFY_DATA } from "./whyGodigitifyContentData";

export default function WhyGodigitifyJourney() {
  const { about } = WHY_GODIGITIFY_DATA;

  return (
    <section className="py-20 lg:py-28 bg-white text-neutral-900 w-full select-text border-b border-neutral-200 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Team Collaboration Illustration inside Organic Shape */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[500px] aspect-[4/3] flex items-center justify-center">
              {/* Organic Background Shape in purple gradient */}
              <div
                className="absolute inset-0 rounded-[44px] rotate-[-2deg] opacity-90 transition-transform hover:rotate-0 duration-500"
                style={{
                  background:
                    "radial-gradient(ellipse at 30% 70%, #5B2D90 0%, #47216B 60%, #361852 100%)",
                  boxShadow: "0 20px 45px -10px rgba(71, 33, 107, 0.3)",
                }}
              />

              {/* Graphic Mockup representing Collaborative Whiteboard */}
              <div className="relative z-10 w-[84%] bg-white rounded-xl p-6 shadow-2xl border border-white/60 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#47216B]/10 text-[#47216B] flex items-center justify-center">
                      <Presentation className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-neutral-900">
                        Strategic Roadmapping
                      </div>
                      <div className="text-[10px] text-gray-500 font-medium">
                        Unified Architecture
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    Active Sprint
                  </span>
                </div>

                {/* Team Mini Flow Visualization */}
                <div className="space-y-2.5 text-xs text-neutral-700">
                  <div className="p-2.5 bg-neutral-50 rounded-lg flex items-center justify-between border border-neutral-100">
                    <span className="font-medium">1. Problem Discovery</span>
                    <span className="text-[#47216B] font-bold">Business-First</span>
                  </div>
                  <div className="p-2.5 bg-neutral-50 rounded-lg flex items-center justify-between border border-neutral-100">
                    <span className="font-medium">2. AI & Security Hardening</span>
                    <span className="text-[#47216B] font-bold">Zero-Trust</span>
                  </div>
                  <div className="p-2.5 bg-neutral-50 rounded-lg flex items-center justify-between border border-neutral-100">
                    <span className="font-medium">3. Production Deployment</span>
                    <span className="text-[#47216B] font-bold">Continuous</span>
                  </div>
                </div>

                <div className="p-3 bg-[#47216B]/5 rounded-lg border border-[#47216B]/10 flex items-center gap-2.5 text-xs text-[#47216B] font-semibold">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Single accountability across your entire technical stack.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: About Us / Section 21 Content + 4 Checklist Items */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#47216B] block mb-2">
                {about.kicker}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 tracking-tight leading-snug">
                {about.title}
              </h2>
            </div>

            <p className="text-base text-gray-700 leading-relaxed font-normal">
              {about.description}
            </p>

            {/* Checklist with checkmarks */}
            <div className="space-y-3.5 pt-2">
              {about.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#47216B]/10 text-[#47216B] flex items-center justify-center shrink-0 mt-0.5 border border-[#47216B]/20">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="text-sm sm:text-[15px] text-gray-700 font-medium leading-relaxed">
                    {bullet}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div className="pt-3">
              <Link
                href={about.btnHref}
                className="inline-flex items-center justify-center bg-[#47216B] hover:bg-[#381857] text-white font-medium text-sm sm:text-base px-8 py-3.5 rounded-md shadow-md hover:shadow-lg transition-all duration-200"
              >
                {about.btnText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
