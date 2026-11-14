import React from "react";
import type { Metadata } from "next";
import { WhyGodigitifyClientContainer } from "./_components";

export const metadata: Metadata = {
  title: "Why Godigitify™ | Engineering Advantage & Enterprise ROI",
  description:
    "Why global enterprises choose Godigitify: Zero legacy overhead, autonomous AI velocity, obsessive software craftsmanship, and measurable business ROI.",
  keywords: [
    "why choose Godigitify engineering advantage",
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
    title: "Why Godigitify™ | Engineering Advantage & Enterprise ROI",
    description:
      "Why global enterprises choose Godigitify: Zero legacy overhead, autonomous AI velocity, obsessive software craftsmanship, and measurable business ROI.",
    url: "https://godigitify.com/why-godigitify",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Why Godigitify™ — Engineering Advantage & Enterprise ROI.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Godigitify™ | Engineering Advantage & Enterprise ROI",
    description:
      "Why global enterprises choose Godigitify: Zero legacy overhead, autonomous AI velocity, obsessive software craftsmanship, and measurable business ROI.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdWhyGodigitify = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/why-godigitify#webpage",
  "url": "https://godigitify.com/why-godigitify",
  "name": "Why Godigitify™ | Engineering Advantage & Enterprise ROI",
  "description":
    "Why global enterprises choose Godigitify: Zero legacy overhead, autonomous AI velocity, obsessive software craftsmanship, and measurable business ROI.",
  "publisher": {
    "@type": "Corporation",
    "@id": "https://godigitify.com/#organization",
    "name": "Godigitify™",
    "url": "https://godigitify.com"
  }
};

export default function WhyGodigitifyPage() {
  return (
    <main className="bg-white text-neutral-900 min-h-screen select-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWhyGodigitify) }}
      />
      <WhyGodigitifyClientContainer />
    </main>
  );
}
