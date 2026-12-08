import React from "react";
import type { Metadata } from "next";
import HomePageSections from "./_components/page";
import {
  AREA_SERVED_ENTITIES,
  GEO_META_TAGS,
  GOOGLE_MAPS_URL,
  LOGO_URL,
  OPENING_HOURS_SPEC,
  ORG_ID,
  PRIMARY_ADDRESS,
  PRIMARY_GEO,
  SITE_URL,
  TRICITY_SERVICE_AREA,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../lib/seo-geo";
import { HOME_GEO_KEYWORDS } from "../lib/seo-keywords-chandigarh";

export const metadata: Metadata = {
  title: "Godigitify™ - We Digitify Possibilities",
  description:
    "Godigitify™ — top IT company in Chandigarh & Mohali for enterprise technology consulting, autonomous AI workflows, cloud modernization & custom software.",
  keywords: [
    "technology consulting and AI services",
    "best IT company in chandigarh",
    "best IT company in mohali",
    ...HOME_GEO_KEYWORDS,
    "digital products studio and AI web platforms",
    "enterprise digital solutions",
    "enterprise AI solutions",
    "custom software development company",
    "autonomous AI workflows",
    "cloud application modernization",
    "intelligent process automation",
    "godigitify",
    "we digitify possibilities",
  ],
  alternates: buildLanguageAlternates(),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Godigitify™ - We Digitify Possibilities",
    description:
      "Godigitify™ is an enterprise technology consulting, autonomous AI, and digital engineering firm delivering smart digital solutions in Chandigarh, Mohali & globally.",
    url: SITE_URL,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ - We Digitify Possibilities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Godigitify™ - We Digitify Possibilities",
    description:
      "Godigitify™ is an enterprise technology consulting, autonomous AI, and digital engineering firm delivering smart digital solutions in Chandigarh, Mohali & globally.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdHome = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/#webpage",
      "url": "https://godigitify.com",
      "name": "Godigitify™ - We Digitify Possibilities",
      "description":
        "Godigitify™ is an enterprise technology consulting, autonomous AI, and digital engineering firm delivering smart digital solutions in Chandigarh, Mohali & globally.",
      "keywords": "technology consulting and AI services, best IT company in chandigarh, best IT company in mohali, technology consulting in chandigarh, technology consulting in mohali, enterprise AI solutions",
      "isPartOf": {
        "@id": WEBSITE_ID
      },
      "about": {
        "@id": ORG_ID
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://godigitify.com/#service",
      "name": "Godigitify™ Technology Consulting & Digital Engineering",
      "url": SITE_URL,
      "logo": LOGO_URL,
      "image": LOGO_URL,
      "priceRange": "$$$$",
      "hasMap": GOOGLE_MAPS_URL,
      "openingHoursSpecification": OPENING_HOURS_SPEC,
      "parentOrganization": {
        "@id": ORG_ID
      },
      "telephone": "+91-9341594849",
      "address": PRIMARY_ADDRESS,
      "geo": PRIMARY_GEO,
      "serviceArea": TRICITY_SERVICE_AREA,
      "serviceType": [
        "Technology Consulting",
        "Digital Engineering Services",
        "Autonomous AI Solutions",
        "Enterprise Software Development",
        "Cloud Native Architecture",
        "Real-Time Data Pipelines"
      ],
      "areaServed": AREA_SERVED_ENTITIES
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdHome) }}
      />
      <HomePageSections />
    </>
  );
}


