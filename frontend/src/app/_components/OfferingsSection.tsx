"use client";

import React from "react";
import Link from "next/link";
import {
  Layers,
  Sparkles,
  ShoppingBag,
  Zap,
  BarChart3,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { CORE_FEATURES } from "../data";

const iconMap: Record<string, React.ElementType> = {
  Layers,
  Sparkles,
  ShoppingBag,
  Zap,
  BarChart3,
  ShieldCheck,
};

export default function OfferingsSection() {
  return (
    <section className="py-24 sm:py-32 bg-neutral-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-neutral-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Power Under The Hood</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white leading-tight">
            Engineered for perfection. Built for scale.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-4">
            From your very first visitor to multi-million dollar annual sales, Godigitify provides everything you need in one seamless, high-performance platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {CORE_FEATURES.map((feature, idx) => {
            const Icon = iconMap[feature.icon] || Layers;
            return (
              <div
                key={idx}
                className="group relative p-8 rounded-2xl bg-neutral-900/60 border border-white/10 hover:border-white/25 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-2xl overflow-hidden flex flex-col justify-between"
              >
                <div
                  className={`absolute -right-12 -top-12 w-36 h-36 bg-gradient-to-br ${feature.gradient} rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none`}
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-white/10 text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/5 text-neutral-300 border border-white/10">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-neutral-400 group-hover:text-white transition-colors">
                  <span>Explore capability</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
