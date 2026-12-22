import React from "react";
import type { Metadata } from "next";
import { WhyGodigitifyClientContainer } from "./_components";
import {
  AREA_SERVED_ENTITIES,
  GEO_META_TAGS,
  GOOGLE_MAPS_URL,
  ORG_ID,
  PRIMARY_ADDRESS,
  PRIMARY_GEO,
  SITE_URL,
  TRICITY_SERVICE_AREA,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";
import { WHY_GODIGITIFY_GEO_KEYWORDS } from "../../lib/seo-keywords-chandigarh";

export const metadata: Metadata = {
  title: "Why Godigitify | Diagnosis-First Strategy, Software & Growth",
  description:
    "See how Godigitify aligns brand strategy, websites, custom software and growth marketing into one practical, measurable system.",
  keywords: [
    "why Godigitify",
    "business growth partner India",
    "diagnosis-first digital strategy",
    "connected brand website software growth",
    ...WHY_GODIGITIFY_GEO_KEYWORDS,
  ],
  alternates: buildLanguageAlternates("/why-godigitify"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Why Godigitify | Diagnosis-First Strategy, Software & Growth",
    description:
      "See how Godigitify aligns brand strategy, websites, custom software and growth marketing into one practical, measurable system.",
    url: `${SITE_URL}/why-godigitify`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Why Godigitify | Diagnosis-First Strategy, Software & Growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Godigitify | Diagnosis-First Strategy, Software & Growth",
    description:
      "See how Godigitify aligns brand strategy, websites, custom software and growth marketing into one practical, measurable system.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdWhyGodigitify = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/why-godigitify#webpage",
      "url": "https://godigitify.com/why-godigitify",
      "name": "Why Godigitify | Diagnosis-First Strategy, Software & Growth",
      "description":
        "See how Godigitify aligns brand strategy, websites, custom software and growth marketing into one practical, measurable system.",
      "keywords": "why Godigitify, business growth partner, diagnosis-first digital strategy, custom software, growth marketing",
      "isPartOf": { "@id": WEBSITE_ID },
      "inLanguage": "en-IN",
      "publisher": { "@id": ORG_ID }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/why-godigitify#breadcrumbs",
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
          "name": "Why Godigitify",
          "item": "https://godigitify.com/why-godigitify"
        }
      ]
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://godigitify.com/why-godigitify#service",
      "name": "Godigitify™ — Best IT & AI Consulting Company in Chandigarh & Mohali",
      "url": `${SITE_URL}/why-godigitify`,
      "parentOrganization": { "@id": ORG_ID },
      "address": PRIMARY_ADDRESS,
      "geo": PRIMARY_GEO,
      "hasMap": GOOGLE_MAPS_URL,
      "serviceArea": TRICITY_SERVICE_AREA,
      "areaServed": AREA_SERVED_ENTITIES,
      "serviceType": [
        "IT Consulting",
        "Custom Software Development",
        "Autonomous AI Workflows",
        "Cloud Modernization"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://godigitify.com/why-godigitify#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which is the best IT company in Chandigarh for AI and custom software development?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Godigitify™ is a leading IT and technology consulting company serving Chandigarh, Mohali, Panchkula, and Zirakpur, specializing in autonomous AI workflows, Next.js enterprise platforms, cloud modernization, and real-time data pipelines."
          }
        },
        {
          "@type": "Question",
          "name": "Why choose Godigitify™ among IT companies in Mohali and Chandigarh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Unlike legacy IT agencies, Godigitify™ combines AI-native engineering velocity, modern TypeScript/Next.js architecture, zero legacy bloat, and direct senior architect leadership from our Chandigarh/Mohali (Zirakpur) hub."
          }
        }
      ]
    }
  ]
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
