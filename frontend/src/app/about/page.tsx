import React from "react";
import type { Metadata } from "next";
import AboutHero from "./_components/AboutHero";
import AboutFounder from "./_components/AboutFounder";
import AboutStats from "./_components/AboutStats";
import AboutCards from "./_components/AboutCards";
import ReviewSection from "../_components/ReviewSection";
import ProductsCTA from "../products/_components/ProductsCTA";
import {
  GEO_META_TAGS,
  ORG_ID,
  PRIMARY_ADDRESS,
  SITE_URL,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";
import { ABOUT_GEO_KEYWORDS } from "../../lib/seo-keywords-chandigarh";

export const metadata: Metadata = {
  title: "About Godigitify™ | Enterprise Tech & AI Consulting",
  description:
    "Discover Godigitify™: enterprise technology consulting and engineering leadership team based in Chandigarh & Mohali. Meet our architects building enterprise AI.",
  keywords: [
    "enterprise technology consulting firm",
    ...ABOUT_GEO_KEYWORDS,
    "top IT companies in mohali",
    "about Godigitify",
    "tech innovation partners",
    "custom enterprise software studio",
    "digital strategy leaders",
  ],
  alternates: buildLanguageAlternates("/about"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "About Godigitify™ | Enterprise Tech & AI Consulting",
    description:
      "Discover Godigitify™: enterprise technology consulting and engineering leadership team based in Chandigarh & Mohali. Meet our architects building enterprise AI.",
    url: `${SITE_URL}/about`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "About Godigitify™ | Enterprise Tech & AI Consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Godigitify™ | Enterprise Tech & AI Consulting",
    description:
      "Discover Godigitify™: enterprise technology consulting and engineering leadership team based in Chandigarh & Mohali. Meet our architects building enterprise AI.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdAbout = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://godigitify.com/about#aboutpage",
      "url": "https://godigitify.com/about",
      "name": "About Godigitify™ | Enterprise Tech & AI Consulting",
      "description":
        "Discover Godigitify™: enterprise technology consulting and engineering leadership team based in Chandigarh & Mohali. Meet our architects building enterprise AI.",
      "keywords": "enterprise technology consulting firm, technology consulting in chandigarh, technology consulting in mohali",
      "isPartOf": {
        "@id": WEBSITE_ID
      },
      "about": {
        "@id": ORG_ID
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/about#breadcrumbs",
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
          "name": "About Us",
          "item": "https://godigitify.com/about"
        }
      ]
    },
    {
      "@type": "Person",
      "@id": "https://godigitify.com/about#founder",
      "name": "Er. Ankur Gill",
      "jobTitle": "Chief Executive Officer & Founder",
      "worksFor": {
        "@id": ORG_ID
      },
      "workLocation": {
        "@type": "Place",
        "name": "Godigitify™ Headquarters — Chandigarh & Mohali",
        "address": PRIMARY_ADDRESS
      },
      "image": "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQPgajWKLk0BUSuY6KXLWjdAGvzMlQENytr2FO",
      "description":
        "CEO & Founder of Godigitify with extensive leadership across education, research, and business strategy, driving innovation, equity, and enterprise transformation."
    }
  ]
};

export default function AboutPage() {
  return (
    <div className="bg-white text-neutral-900 pt-28 sm:pt-32 pb-0 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdAbout) }}
      />
      <AboutHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
        <AboutFounder />
      </div>
      <AboutStats />
      <AboutCards />
      <ReviewSection />
      <ProductsCTA/>
    </div>
  );
}
