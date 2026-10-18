import React from "react";
import { Milestone, Rocket, Globe2, Sparkles, Award } from "lucide-react";

export default function AboutFounderJourney() {
  const milestones = [
    {
      year: "2020",
      title: "The Genesis",
      description: "Godigitify started as a boutique design studio prototyping generative web components for indie fashion brands.",
      icon: Sparkles,
    },
    {
      year: "2022",
      title: "Fluid Engine 1.0",
      description: "Launched our unconstrained drag-and-drop spatial canvas, crossing 1 million active website deployments.",
      icon: Rocket,
    },
    {
      year: "2024",
      title: "Unified Omnichannel Commerce",
      description: "Integrated global multi-currency checkout, zero-fee payment routing, and automated booking systems.",
      icon: Globe2,
    },
    {
      year: "2026",
      title: "Godigitify Studio 2.0",
      description: "Released autonomous generative AI site architect, real-time design tokens, and enterprise cloud governance.",
      icon: Award,
    },
  ];

  return (
    <div className="py-16 sm:py-24">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">
          Our Journey
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">
          From boutique studio to global design ecosystem
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {milestones.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-neutral-300 hover:shadow-md transition-all flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-neutral-900 font-mono">{m.year}</span>
                  <div className="p-2 rounded-lg bg-neutral-200 text-neutral-900">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-base font-bold text-neutral-900 mb-2">{m.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{m.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
