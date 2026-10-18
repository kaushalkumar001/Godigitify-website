"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const active = TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 sm:py-32 bg-neutral-950 text-white border-t border-white/10 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
            Voices of Godigitify
          </span>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white mt-2">
            Trusted by extraordinary founders
          </h2>
        </div>

        <div className="relative bg-gradient-to-b from-neutral-900 to-neutral-950 border border-white/15 rounded-3xl p-8 sm:p-14 shadow-2xl">
          <Quote className="w-12 h-12 text-white/10 mb-6" />

          <p className="text-xl sm:text-2xl md:text-3xl font-light text-neutral-100 leading-relaxed font-serif tracking-normal">
            &ldquo;{active.quote}&rdquo;
          </p>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full bg-cover bg-center border border-white/20 shrink-0"
                style={{ backgroundImage: `url('${active.avatar}')` }}
              />
              <div>
                <h4 className="text-base font-bold text-white">{active.author}</h4>
                <p className="text-xs text-neutral-400">
                  {active.role} — <span className="text-neutral-300">{active.company}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center text-amber-400">
                {[...Array(active.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Previous story"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextTestimonial}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Next story"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
