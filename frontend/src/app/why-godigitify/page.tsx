import React from "react";
import type { Metadata } from "next";
import { WhyGodigitifyClientContainer } from "./_components";

export const metadata: Metadata = {
  title: "Why Godigitify™ | The Engineering & Innovation Advantage",
  description:
    "Discover why leading brands trust Godigitify™: Zero legacy bloat, autonomous agentic speed, obsessive design fidelity, and enterprise reliability.",
  alternates: {
    canonical: "https://godigitify.com/why-godigitify",
  },
  openGraph: {
    title: "Why Godigitify™ | The Engineering & Innovation Advantage",
    description:
      "Discover why leading brands trust Godigitify™: Zero legacy bloat, autonomous agentic speed, obsessive design fidelity, and enterprise reliability.",
    url: "https://godigitify.com/why-godigitify",
  },
};

export default function WhyGodigitifyPage() {
  return (
    <main className="bg-white text-neutral-900 min-h-screen select-text">
      <WhyGodigitifyClientContainer />
    </main>
  );
}
