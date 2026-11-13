import React from "react";
import type { Metadata } from "next";
import { WhyGodigitifyClientContainer } from "./_components";

export const metadata: Metadata = {
  title: "Why Godigitify™ | The Engineering & Innovation Advantage",
  description:
    "Discover why leading brands trust Godigitify™: Zero legacy bloat, autonomous agentic speed, obsessive design fidelity, and enterprise reliability.",
  keywords: [
    "why choose Godigitify technology consulting",
    "consulting advantages",
    "AI agency vs traditional IT",
    "enterprise engineering benefits",
    "Why Godigitify",
    "engineering advantage",
    "digital transformation partner",
    "technology consulting company",
    "zero legacy bloat",
  ],
  alternates: {
    canonical: "https://godigitify.com/why-godigitify",
  },
  openGraph: {
    title: "Why Godigitify™ | The Engineering & Innovation Advantage",
    description:
      "Discover why leading brands trust Godigitify™: Zero legacy bloat, autonomous agentic speed, obsessive design fidelity, and enterprise reliability.",
    url: "https://godigitify.com/why-godigitify",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Why Godigitify™ | The Engineering & Innovation Advantage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Godigitify™ | The Engineering & Innovation Advantage",
    description:
      "Discover why leading brands trust Godigitify™: Zero legacy bloat, autonomous agentic speed, obsessive design fidelity, and enterprise reliability.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdWhyGodigitify = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/why-godigitify#webpage",
  "url": "https://godigitify.com/why-godigitify",
  "name": "Why Godigitify™ | The Engineering & Innovation Advantage",
  "description":
    "Discover why leading brands trust Godigitify™: Zero legacy bloat, autonomous agentic speed, obsessive design fidelity, and enterprise reliability.",
  "publisher": {
    "@type": "Corporation",
    "name": "Godigitify™",
    "url": "https://godigitify.com"
  }
};

export default function WhyGodigitifyPage() {
  return (
    <main className="bg-white text-neutral-900 min-h-screen select-text">
      <div className="sr-only">
        <h1>The Godigitify™ Advantage: Precision, Innovation &amp; Measurable ROI.</h1>
        <h2>Why enterprises choose our modern engineering studio over bloated legacy IT vendors.</h2>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWhyGodigitify) }}
      />
      <WhyGodigitifyClientContainer />
    </main>
  );
}
