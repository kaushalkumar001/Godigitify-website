import React from "react";
import type { Metadata } from "next";
import { SolutionsClientContainer } from "./_components";

export const metadata: Metadata = {
  title: "Enterprise Digital Solutions, Cloud & AI | Chandigarh, Mohali",
  description:
    "Transform operations with enterprise digital solutions, cloud modernization & autonomous AI automation in Chandigarh & Mohali engineered by Godigitify.",
  keywords: [
    "enterprise digital solutions in chandigarh",
    "enterprise digital solutions in mohali",
    "cloud and AI automation in chandigarh",
    "cloud and AI automation in mohali",
    "enterprise digital solutions, cloud and AI automation in chandigarh",
    "enterprise digital solutions, cloud and AI automation in mohali",
    "cloud modernization services in chandigarh",
    "cloud modernization services in mohali",
    "data pipeline engineering chandigarh",
    "intelligent process automation mohali",
    "autonomous agent development chandigarh mohali",
    "Kubernetes DevOps consulting chandigarh",
    "enterprise AI consulting mohali",
    "custom software development company",
    "intelligent process automation",
  ],
  alternates: {
    canonical: "https://godigitify.com/solutions",
  },
  openGraph: {
    title: "Enterprise Digital Solutions, Cloud & AI | Chandigarh, Mohali",
    description:
      "Transform operations with enterprise digital solutions, cloud modernization & autonomous AI automation in Chandigarh & Mohali engineered by Godigitify.",
    url: "https://godigitify.com/solutions",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Enterprise Digital Solutions, Cloud & AI Automation in Chandigarh & Mohali.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Digital Solutions, Cloud & AI | Chandigarh, Mohali",
    description:
      "Transform operations with enterprise digital solutions, cloud modernization & autonomous AI automation in Chandigarh & Mohali engineered by Godigitify.",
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
      "name": "Enterprise Digital Solutions, Cloud & AI | Chandigarh, Mohali",
      "description":
        "Transform operations with enterprise digital solutions, cloud modernization & autonomous AI automation in Chandigarh & Mohali engineered by Godigitify."
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/solutions#breadcrumbs",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://godigitify.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Solutions",
          "item": "https://godigitify.com/solutions"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://godigitify.com/solutions#service-ai-automation",
      "name": "Enterprise Digital Solutions & AI Automation",
      "provider": {
        "@type": "Corporation",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      },
      "serviceType": "Cloud Modernization, Data Engineering & Autonomous AI Systems",
      "description":
        "Enterprise-grade digital solutions, cloud modernization, data pipelines, and AI automation for businesses in Chandigarh, Mohali, and global enterprises.",
      "areaServed": ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "India", "Global"]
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
      "areaServed": ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "India", "Global"]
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
