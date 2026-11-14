import React from "react";
import type { Metadata } from "next";
import { SolutionsClientContainer } from "./_components";

export const metadata: Metadata = {
  title: "Enterprise Digital Solutions, Cloud & AI Automation | Godigitify™",
  description:
    "Transform operations with enterprise digital solutions, cloud modernization, and autonomous AI automation engineered by Godigitify's principal architects.",
  keywords: [
    "enterprise digital solutions, cloud and AI automation",
    "enterprise digital solutions and AI automation",
    "data pipelines",
    "cloud modernization",
    "intelligent process automation",
    "cyber trust architecture",
    "autonomous agent development company",
    "enterprise AI consulting services",
    "autonomous workflow agents business",
    "cognitive automation enterprise solutions",
    "Kubernetes DevOps architecture consulting",
    "real time data pipeline engineering",
    "Snowflake data warehouse consulting",
    "executive MIS dashboard development",
    "AI ready data architecture company",
  ],
  alternates: {
    canonical: "https://godigitify.com/solutions",
  },
  openGraph: {
    title: "Enterprise Digital Solutions, Cloud & AI Automation | Godigitify™",
    description:
      "Transform operations with enterprise digital solutions, cloud modernization, and autonomous AI automation engineered by Godigitify's principal architects.",
    url: "https://godigitify.com/solutions",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Enterprise Digital Solutions, Cloud & AI Automation.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Digital Solutions, Cloud & AI Automation | Godigitify™",
    description:
      "Transform operations with enterprise digital solutions, cloud modernization, and autonomous AI automation engineered by Godigitify's principal architects.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdSolutions = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/solutions#webpage",
      "url": "https://godigitify.com/solutions",
      "name": "Enterprise Digital Solutions, Cloud & AI Automation | Godigitify™",
      "description":
        "Transform operations with enterprise digital solutions, cloud modernization, and autonomous AI automation engineered by Godigitify's principal architects."
    },
    {
      "@type": "Service",
      "@id": "https://godigitify.com/solutions#service-ai-automation",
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
    },
    {
      "@type": "TechnicalService",
      "@id": "https://godigitify.com/solutions#technical-service-cloud-data",
      "name": "Real-Time Data Pipelines & Cloud Infrastructure Modernization",
      "provider": {
        "@type": "Corporation",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      },
      "serviceType": "Cloud Native Architecture & Data Engineering",
      "description":
        "End-to-end real-time data streaming pipelines, zero-downtime Kubernetes deployments, and enterprise security compliance.",
      "areaServed": "Global"
    }
  ]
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
