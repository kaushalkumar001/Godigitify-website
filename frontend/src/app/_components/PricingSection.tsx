"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING_PLANS } from "../data";

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 sm:py-32 bg-black text-white border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
            Simple, Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white mt-2 leading-tight">
            Invest in your digital legacy
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-3">
            Start with a 14-day free trial. No credit card required. Cancel anytime.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 bg-neutral-900 border border-white/10 p-1.5 rounded-full">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all ${
                !annual ? "bg-white text-black shadow" : "text-neutral-400 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-full transition-all ${
                annual ? "bg-white text-black shadow" : "text-neutral-400 hover:text-white"
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-b from-neutral-900 to-neutral-950 border-2 border-white/40 shadow-2xl scale-[1.02] z-10"
                    : "bg-neutral-950 border border-white/10 hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-xs text-neutral-400 min-h-[32px] leading-snug">
                    {plan.tagline}
                  </p>

                  <div className="mt-6 mb-6 pb-6 border-b border-white/10">
                    <div className="flex items-baseline gap-1">
                      {typeof price === "number" && (
                        <span className="text-2xl font-bold text-neutral-400">$</span>
                      )}
                      <span className="text-4xl font-black text-white tracking-tight">
                        {price}
                      </span>
                      {typeof price === "number" && (
                        <span className="text-xs text-neutral-400 font-medium">/ month</span>
                      )}
                    </div>
                    {annual && typeof price === "number" && (
                      <span className="text-[11px] text-neutral-500 block mt-1">
                        Billed annually (${price * 12}/yr)
                      </span>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.id === "enterprise" ? "/contact" : "/get-started"}
                  className={`w-full py-3 rounded-sm font-bold text-xs uppercase tracking-wider text-center transition-all ${
                    plan.popular
                      ? "bg-white text-black hover:bg-neutral-200 shadow-xl"
                      : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
