"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export interface WhyChooseItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  points: string[];
  illustrationUrl: string;
  /** some artwork carries wide transparent margins; this trims them visually */
  illustrationScale?: string;
  panel: string;
}

const LAVENDER = "bg-[#E6DDF5]";
const PEACH = "bg-[#FFDECE]";
const PAPER = "bg-white";

const DEFAULT_CARDS: WhyChooseItem[] = [
  {
    id: "ai",
    tag: "AI",
    title: "AI-Enabled by Design",
    description: "We plan where AI helps before we write code, so it works inside the product instead of sitting beside it.",
    points: ["Use cases chosen by value and risk", "Answers grounded in your own data", "People approve what matters"],
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQPtqlkMLk0BUSuY6KXLWjdAGvzMlQENytr2FO",
    panel: LAVENDER,
  },
  {
    id: "business",
    tag: "Business",
    title: "Business-First Thinking",
    description: "Every project starts with the result you need. The technology is chosen to reach it, not the other way round.",
    points: ["Goals agreed before scope", "Smallest useful release first", "Plain language, no jargon"],
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQp006aKKjWOHDw4XQV9jg7bP6skKE5cuyRYxr",
    panel: PEACH,
  },
  {
    id: "security",
    tag: "Security",
    title: "Security-First Engineering",
    description: "Threats, access and data handling are part of the design, so security is not a surprise at the end.",
    points: ["Threat modelling at the start", "Access limited by role", "Checks in every release"],
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQWyfZtPCFeMPzoY9ONH8uBEiDv7L25KRXfTAk",
    panel: PAPER,
  },
  {
    id: "scale",
    tag: "Scale",
    title: "Built to Scale",
    description: "The first version is built so the tenth does not need a rewrite, whether that means more users, data or markets.",
    points: ["Cloud architecture that grows with use", "Load-tested before launch", "Clean APIs for what comes next"],
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQ14BB7s2CIRi93xAvPjHqQJw4XpgFrNo6Lb7a",
    illustrationScale: "scale-[1.6]",
    panel: LAVENDER,
  },
  {
    id: "results",
    tag: "Results",
    title: "Driven by Outcomes",
    description: "We agree how success will be measured, then keep checking the work against it after launch.",
    points: ["Clear measures from day one", "Progress you can see each sprint", "Improvements based on real use"],
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQtdULNQwmZl0dHyrEgBUaP62bRV85ecw34xiG",
    illustrationScale: "scale-[1.3]",
    panel: PEACH,
  },
  {
    id: "support",
    tag: "Support",
    title: "Dedicated Engineering Partnership",
    description: "You work directly with the engineers building your product, and the same team stays on after it ships.",
    points: ["Direct access to your team", "Documented code that you own", "Support and monitoring after launch"],
    illustrationUrl: "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQbcar2YO2jesTJp0OyBiZfqR1F6oCh9Utbr7Q",
    illustrationScale: "scale-[1.15]",
    panel: PAPER,
  },
];

interface WhyChooseProps {
  heading?: string;
  intro?: string;
  cards?: WhyChooseItem[];
}

/**
 * Six principles as one list. On desktop the open item fills the panel on the
 * right; on small screens it opens in place.
 */
export default function WhyChoose({
  heading = "Why Choose Us",
  intro = "Software, cloud, security and digital expertise in one team, built for measurable impact and long-term growth.",
  cards = DEFAULT_CARDS,
}: WhyChooseProps) {
  const [open, setOpen] = useState(0);

  return (
    <section className="w-full bg-[#EBECEE] text-[#141416] py-20 lg:py-28">
      <div className="max-w-[1450px] mx-auto px-4 sm:px-8 lg:px-14">
        <div className="grid lg:grid-cols-12 gap-x-12 gap-y-4 items-end">
          <h2 className="lg:col-span-5 text-4xl sm:text-5xl lg:text-[64px] font-medium tracking-tight leading-[1.02]">{heading}</h2>
          <p className="lg:col-span-7 text-lg lg:text-[22px] text-neutral-700 leading-snug max-w-[54ch]">{intro}</p>
        </div>

        <div className="relative mt-10 lg:mt-16 lg:min-h-[640px]">
          <ul className="lg:w-[41%] border-t border-[#141416]">
            {cards.map((card, i) => {
              const on = i === open;
              return (
                <li key={card.id} className="border-b border-[#141416]/15">
                  <h3>
                    <button
                      type="button"
                      id={`why-${card.id}`}
                      aria-expanded={on}
                      aria-controls={`why-${card.id}-panel`}
                      onClick={() => setOpen(i)}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse" && window.matchMedia("(min-width: 1024px)").matches) setOpen(i);
                      }}
                      className="relative w-full min-h-[72px] lg:min-h-[106px] py-4 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2D90]"
                    >
                      <span
                        aria-hidden
                        className={`absolute -top-px left-0 h-[3px] w-full bg-[#5B2D90] origin-left transition-transform duration-500 ease-out ${on ? "scale-x-100" : "scale-x-0"}`}
                      />
                      <span
                        className={`text-xl sm:text-2xl xl:text-[30px] font-medium tracking-tight leading-tight transition-colors duration-300 ${
                          on ? "text-[#47216B]" : "text-neutral-500 hover:text-[#141416]"
                        }`}
                      >
                        {card.title}
                      </span>
                      <span className={`text-sm lg:text-base shrink-0 transition-colors duration-300 ${on ? "text-[#47216B]" : "text-neutral-500"}`}>{card.tag}</span>
                    </button>
                  </h3>

                  <div
                    id={`why-${card.id}-panel`}
                    role="region"
                    aria-labelledby={`why-${card.id}`}
                    className={`${on ? "block" : "hidden"} mb-6 lg:mb-0 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[55%]`}
                  >
                    <div className={`h-full flex flex-col ${card.panel} animate-tab-fade-in motion-reduce:animate-none`}>
                      <div className="flex-1 min-h-[240px] lg:min-h-0 relative overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={card.illustrationUrl}
                          alt=""
                          className={`absolute inset-0 w-full h-full object-contain p-8 lg:p-12 ${card.illustrationScale ?? ""}`}
                        />
                      </div>
                      <div className="relative p-6 sm:p-8 lg:p-10 grid xl:grid-cols-2 gap-6 xl:gap-10 border-t border-[#141416]/10">
                        <p className="text-lg lg:text-xl leading-snug font-medium tracking-tight">{card.description}</p>
                        <ul className="space-y-2.5">
                          {card.points.map((p) => (
                            <li key={p} className="flex items-start gap-3 text-base text-neutral-800 leading-snug">
                              <Check className="w-[18px] h-[18px] mt-0.5 shrink-0 text-[#5B2D90]" aria-hidden />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
