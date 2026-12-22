import React from "react";
import type { Metadata } from "next";
import { SolutionsClientContainer } from "./_components";
import {
  AREA_SERVED_ENTITIES,
  GEO_META_TAGS,
  ORG_ID,
  SITE_URL,
  TRICITY_SERVICE_AREA,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";
import { SOLUTIONS_GEO_KEYWORDS } from "../../lib/seo-keywords-chandigarh";

export const metadata: Metadata = {
  title: "Custom Software Development Company | Godigitify",
  description:
    "Godigitify builds custom business software, dashboards, portals and connected workflows designed around your real operating needs.",
  keywords: [
    "custom software development company",
    "CRM and ERP software development",
    "business workflow automation",
    "AI automation services",
    ...SOLUTIONS_GEO_KEYWORDS,
  ],
  alternates: buildLanguageAlternates("/solutions"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Custom Software Development Company | Godigitify",
    description:
      "Godigitify builds custom business software, dashboards, portals and connected workflows designed around your real operating needs.",
    url: `${SITE_URL}/solutions`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Custom Software Development Company | Godigitify",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Software Development Company | Godigitify",
    description:
      "Godigitify builds custom business software, dashboards, portals and connected workflows designed around your real operating needs.",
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
      "name": "Enterprise Digital Solutions, Cloud & AI | Godigitify™",
      "description":
        "Transform operations with enterprise digital solutions, cloud modernization & autonomous AI automation engineered by Godigitify™ in Chandigarh & Mohali.",
      "keywords": "enterprise digital solutions and AI automation, cloud modernization services, intelligent process automation",
      "isPartOf": { "@id": WEBSITE_ID },
      "about": { "@id": ORG_ID },
      "inLanguage": "en-IN"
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
      "provider": { "@id": ORG_ID },
      "serviceType": "Cloud Modernization, Data Engineering & Autonomous AI Systems",
      "description":
        "Enterprise-grade digital solutions, cloud modernization, data pipelines, and AI automation for businesses in Chandigarh, Mohali, and global enterprises.",
      "serviceArea": TRICITY_SERVICE_AREA,
      "areaServed": AREA_SERVED_ENTITIES
    },
    {
      "@type": "Service",
      "@id": "https://godigitify.com/solutions#technical-service-cloud-data",
      "name": "Real-Time Data Pipelines & Cloud Infrastructure Modernization",
      "provider": { "@id": ORG_ID },
      "serviceType": "Cloud Native Architecture & Data Engineering",
      "description":
        "End-to-end real-time data streaming pipelines, zero-downtime Kubernetes deployments, and enterprise security compliance.",
      "serviceArea": TRICITY_SERVICE_AREA,
      "areaServed": AREA_SERVED_ENTITIES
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
