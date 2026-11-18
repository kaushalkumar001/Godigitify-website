import React from "react";
import type { Metadata } from "next";
import { WhyGodigitifyClientContainer } from "./_components";

export const metadata: Metadata = {
  title: "Why Godigitify™ | Top IT & AI Consulting in Chandigarh, Mohali",
  description:
    "Why enterprises choose Godigitify in Chandigarh & Mohali: AI-native velocity, modern software craftsmanship, zero legacy drag, and measurable business ROI.",
  keywords: [
    "best IT company in chandigarh",
    "best IT company in mohali",
    "top software consulting firm chandigarh",
    "why choose Godigitify chandigarh mohali",
    "AI agency vs traditional IT chandigarh",
    "enterprise software craftsmanship mohali",
    "why choose Godigitify engineering advantage",
    "why choose Godigitify technology consulting",
    "technology consulting advantages",
    "digital transformation partner",
    "zero legacy bloat",
  ],
  alternates: {
    canonical: "https://godigitify.com/why-godigitify",
  },
  openGraph: {
    title: "Why Godigitify™ | Top IT & AI Consulting in Chandigarh, Mohali",
    description:
      "Why enterprises choose Godigitify in Chandigarh & Mohali: AI-native velocity, modern software craftsmanship, zero legacy drag, and measurable business ROI.",
    url: "https://godigitify.com/why-godigitify",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Why Godigitify™ — Top IT & AI Consulting in Chandigarh & Mohali.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Godigitify™ | Top IT & AI Consulting in Chandigarh, Mohali",
    description:
      "Why enterprises choose Godigitify in Chandigarh & Mohali: AI-native velocity, modern software craftsmanship, zero legacy drag, and measurable business ROI.",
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
      "name": "Why Godigitify™ | Top IT & AI Consulting in Chandigarh, Mohali",
      "description":
        "Why enterprises choose Godigitify in Chandigarh & Mohali: AI-native velocity, modern software craftsmanship, zero legacy drag, and measurable business ROI.",
      "publisher": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#organization",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      }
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
