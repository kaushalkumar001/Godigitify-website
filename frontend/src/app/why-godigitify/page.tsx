import React from "react";
import type { Metadata } from "next";
import { WhyGodigitifyClientContainer } from "./_components";

export const metadata: Metadata = {
  title: "Why Choose Godigitify™ | Technology Consulting Advantage",
  description:
    "Why choose Godigitify for technology consulting: Zero legacy bloat, autonomous agentic speed, high-precision engineering craftsmanship, and measurable ROI.",
  keywords: [
    "why choose Godigitify technology consulting",
    "technology consulting advantages",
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
    title: "Why Choose Godigitify™ | Technology Consulting Advantage",
    description:
      "Why choose Godigitify for technology consulting: Zero legacy bloat, autonomous agentic speed, high-precision engineering craftsmanship, and measurable ROI.",
    url: "https://godigitify.com/why-godigitify",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Why Choose Godigitify™ — Technology Consulting Advantage.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Choose Godigitify™ | Technology Consulting Advantage",
    description:
      "Why choose Godigitify for technology consulting: Zero legacy bloat, autonomous agentic speed, high-precision engineering craftsmanship, and measurable ROI.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdWhyGodigitify = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/why-godigitify#webpage",
  "url": "https://godigitify.com/why-godigitify",
  "name": "Why Choose Godigitify™ | Technology Consulting Advantage",
  "description":
    "Why choose Godigitify for technology consulting: Zero legacy bloat, autonomous agentic speed, high-precision engineering craftsmanship, and measurable ROI.",
  "publisher": {
    "@type": "Corporation",
    "@id": "https://godigitify.com/#corporation",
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
