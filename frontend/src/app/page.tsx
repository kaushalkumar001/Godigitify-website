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
  title: "Godigitify | Business Growth & Technology Partner",
  description:
    "Godigitify connects brand strategy, websites, software and growth marketing to help businesses build a stronger digital foundation.",
  keywords: [
    "business growth partner India",
    "digital growth and technology partner",
    "brand strategy and identity",
    "website design and development",
    "custom software development",
    "SEO and performance marketing",
    "business workflow automation",
    "Godigitify",
  ],
  alternates: buildLanguageAlternates(),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Godigitify | Business Growth & Technology Partner",
    description:
      "Godigitify connects brand strategy, websites, software and growth marketing to help businesses build a stronger digital foundation.",
    url: SITE_URL,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify | Business Growth & Technology Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Godigitify | Business Growth & Technology Partner",
    description:
      "Godigitify connects brand strategy, websites, software and growth marketing to help businesses build a stronger digital foundation.",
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
      "name": "Godigitify | Business Growth & Technology Partner",
      "description":
        "Godigitify connects brand strategy, websites, software and growth marketing to help businesses build a stronger digital foundation.",
      "keywords": "business growth partner India, digital growth and technology partner, brand strategy, website development, custom software, growth marketing",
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
      "name": "Godigitify | Business Growth & Technology Partner",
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
        "Brand Strategy & Identity",
        "Website Design & Development",
        "E-commerce Development & Growth",
        "Custom Software & Digital Products",
        "Growth Marketing & SEO",
        "AI & Workflow Automation"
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


