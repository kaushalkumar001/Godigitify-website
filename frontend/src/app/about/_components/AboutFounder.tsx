import React from "react";
import Image from "next/image";

export default function AboutFounder() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Left Column: Portrait */}
        <div className="lg:col-span-5">
          <div className="relative w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/90 hover:border-[#47216B]/40 transition-colors duration-500 shadow-sm group">
            <div className="relative aspect-[4/5] w-full scale-140">
              <Image
                src="https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQPgajWKLk0BUSuY6KXLWjdAGvzMlQENytr2FO"
                alt="Er. Ankur Gill, Chief Executive Officer & Founder"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center grayscale contrast-[1.03] group-hover:grayscale-0 transition-all duration-700 ease-out"
                priority
              />
            </div>

            {/* Clean Minimalist Caption Block */}
            <div className="p-6 bg-white border-t border-neutral-200/80 flex items-end justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-medium tracking-tight text-neutral-900 group-hover:text-[#47216B] transition-colors duration-300">
                  Er. Ankur Gill
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 mt-0.5 font-normal">
                  Chief Executive Officer &amp; Founder
                </p>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-[#47216B]/10 text-[#47216B] font-mono text-[11px] font-semibold uppercase tracking-wider">
                CEO / FOUNDER
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Narrative & Philosophy */}
        <div className="lg:col-span-7 flex flex-col justify-between pt-2">
          <div>
            {/* Minimalist Kicker Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#47216B]/10 border border-[#47216B]/25 text-[#47216B] text-xs font-semibold tracking-wider uppercase font-mono mb-6">
              <span className="w-2 h-2 rounded-full bg-[#47216B]" />
              <span>Chief Executive Officer &amp; Founder</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.03em] text-neutral-950 leading-[1.14]">
              We turn ideas into smart digital solutions that drive <span className="text-[#47216B] font-medium">real growth.</span>
            </h2>

            {/* Lead Quote & Narrative */}
            <div className="mt-8 space-y-6 text-gray-700 leading-relaxed font-normal">
              <div className="pl-5 border-l-2 border-[#47216B] bg-[#47216B]/[0.02] py-2 rounded-r-xl">
                <p className="text-base sm:text-lg text-neutral-900 font-normal italic leading-snug">
                  &ldquo;At Godigitify, we believe technology should empower possibilities and ignite progress. Our mission is to transform ideas into impact through inclusive, innovative, and intelligent solutions.&rdquo;
                </p>
              </div>

              <p className="text-base text-gray-700 leading-relaxed">
                With over a decade of leadership across education, research, and business strategy, our CEO, Ankur Gill, has cultivated a future-focused approach that bridges academia with industry. His vision drives our dedication to innovation, equity, and meaningful transformation.
              </p>

              <p className="text-base text-gray-700 leading-relaxed">
                Under his guidance, Godigitify has delivered 50+ successful projects, empowering institutions and enterprises to achieve their digital goals while championing access, creativity, and long-term impact.
              </p>
            </div>
          </div>

          {/* Minimal Footnote Metadata Grid */}
          <div className="mt-12 pt-8 border-t border-neutral-200/80 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-gray-700">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#47216B] font-semibold mb-1">
                Experience
              </span>
              <span className="text-neutral-900 font-medium">3 Decades Leadership Experience</span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#47216B] font-semibold mb-1">
                Track Record
              </span>
              <span className="text-neutral-900 font-medium">500+ Projects Successfully Delivered</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#47216B] font-semibold mb-1">
                Focus
              </span>
              <span className="text-neutral-900 font-medium">Inclusive Innovation Driving Positive Impact</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
