import React from "react";
import type { Metadata } from "next";
import { SolutionsClientContainer } from "./_components";

export const metadata: Metadata = {
  title: "Enterprise Digital Solutions & AI Automation | Godigitify™",
  description:
    "Transform operations with enterprise digital solutions and AI automation from Godigitify: Real-time data pipelines, cloud modernization, and agentic DevOps.",
  keywords: [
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
    title: "Enterprise Digital Solutions & AI Automation | Godigitify™",
    description:
      "Transform operations with enterprise digital solutions and AI automation from Godigitify: Real-time data pipelines, cloud modernization, and agentic DevOps.",
    url: "https://godigitify.com/solutions",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Enterprise Digital Solutions & AI Automation | Godigitify™",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Digital Solutions & AI Automation | Godigitify™",
    description:
      "Transform operations with enterprise digital solutions and AI automation from Godigitify: Real-time data pipelines, cloud modernization, and agentic DevOps.",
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
      "name": "Enterprise Digital Solutions & AI Automation | Godigitify™",
      "description":
        "Transform operations with enterprise digital solutions and AI automation from Godigitify: Real-time data pipelines, cloud modernization, and agentic DevOps."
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
      <div className="sr-only">
        <h1>Smart Digital Solutions for Complex Enterprise Challenges.</h1>
        <h2>Combining AI, innovation, and high-performance engineering to accelerate operational velocity.</h2>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSolutions) }}
      />
      <SolutionsClientContainer />
    </main>
  );
}
