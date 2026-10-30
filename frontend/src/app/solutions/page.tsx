import React from "react";
import type { Metadata } from "next";
import { SolutionsClientContainer } from "./_components";

export const metadata: Metadata = {
  title: "Enterprise Solutions & AI Architecture | Godigitify™",
  description:
    "Solve your toughest business bottlenecks with Godigitify's end-to-end solutions: Real-time data pipelines, intelligent process automation, and cloud DevOps.",
  alternates: {
    canonical: "https://godigitify.com/solutions",
  },
  openGraph: {
    title: "Enterprise Solutions & AI Architecture | Godigitify™",
    description:
      "Solve your toughest business bottlenecks with Godigitify's end-to-end solutions: Real-time data pipelines, intelligent process automation, and cloud DevOps.",
    url: "https://godigitify.com/solutions",
  },
};

const jsonLdSolutions = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Autonomous AI & Intelligent Process Automation Consulting",
  "provider": {
    "@type": "Corporation",
    "name": "Godigitify™",
    "url": "https://godigitify.com"
  },
  "serviceType": "Artificial Intelligence Consulting & Custom Software Engineering",
  "description":
    "Enterprise-grade autonomous LLM agent systems, data pipeline modernizations, and cloud native architectures designed for Fortune 500 and high-growth innovators.",
  "areaServed": "Global"
};

export default function SolutionsPage() {
  return (
    <main className="bg-[#080B11] text-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSolutions) }}
      />
      <SolutionsClientContainer />
    </main>
  );
}
