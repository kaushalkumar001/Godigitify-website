import React from "react";
import type { Metadata } from "next";
import ServicesClientContainer from "./_components/ServicesClientContainer";
import {
  AREA_SERVED_ENTITIES,
  GEO_META_TAGS,
  ORG_ID,
  SITE_URL,
  TRICITY_SERVICE_AREA,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";
import { PRODUCTS_GEO_KEYWORDS } from "../../lib/seo-keywords-chandigarh";

export const metadata: Metadata = {
  title: "Digital Products Studio & AI Platforms | Godigitify™",
  description:
    "Accelerate scale with Godigitify™: digital products studio and AI web platforms in Chandigarh & Mohali. Modern Next.js apps, SaaS & custom cloud software.",
  keywords: [
    "AI web platforms and digital products studio",
    ...PRODUCTS_GEO_KEYWORDS,
    "AI web platforms",
    "AI website builder studio",
    "custom software development company",
    "Next.js web development agency",
    "SaaS product studio",
    "cloud application modernization consulting",
  ],
  alternates: buildLanguageAlternates("/products"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Digital Products Studio & AI Platforms | Godigitify™",
    description:
      "Accelerate scale with Godigitify™: digital products studio and AI web platforms in Chandigarh & Mohali. Modern Next.js apps, SaaS & custom cloud software.",
    url: `${SITE_URL}/products`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Digital Products Studio & AI Platforms | Godigitify™",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Products Studio & AI Platforms | Godigitify™",
    description:
      "Accelerate scale with Godigitify™: digital products studio and AI web platforms in Chandigarh & Mohali. Modern Next.js apps, SaaS & custom cloud software.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdProducts = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://godigitify.com/products#collectionpage",
      "url": "https://godigitify.com/products",
      "name": "Digital Products Studio & AI Platforms | Godigitify™",
      "description":
        "Accelerate scale with Godigitify™: digital products studio and AI web platforms in Chandigarh & Mohali. Modern Next.js apps, SaaS & custom cloud software.",
      "keywords": "AI web platforms and digital products studio, digital products studio in chandigarh, digital products studio in mohali",
      "isPartOf": { "@id": WEBSITE_ID },
      "about": { "@id": ORG_ID },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/products#breadcrumbs",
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
          "name": "Products",
          "item": "https://godigitify.com/products"
        }
      ]
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://godigitify.com/products#studio2",
      "name": "Godigitify Studio 2.0",
      "operatingSystem": "Web-based",
      "applicationCategory": "DesignApplication, BusinessApplication",
      "description":
        "Autonomous website generator, multi-channel commerce platform, and real-time design token canvas.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    },
    {
      "@type": "Service",
      "@id": "https://godigitify.com/products#service-ai",
      "name": "Digital Products Studio & AI Web Platforms Consulting",
      "provider": { "@id": ORG_ID },
      "serviceType": "Artificial Intelligence Consulting & Custom Software Engineering",
      "description":
        "Enterprise-grade digital products studio and AI web platforms in Chandigarh, Mohali & global markets. Next.js applications, SaaS architectures, and autonomous AI systems.",
      "serviceArea": TRICITY_SERVICE_AREA,
      "areaServed": AREA_SERVED_ENTITIES
    }
  ]
};

export default function ServicesPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdProducts) }}
      />
      <ServicesClientContainer />
    </main>
  );
}
