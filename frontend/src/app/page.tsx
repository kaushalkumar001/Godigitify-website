import React from "react";
import type { Metadata } from "next";
import HomePageSections from "./_components/page";

export const metadata: Metadata = {
  title: "Technology Services and Consulting Company | Godigitify™",
  description:
    "Godigitify™ is a premier technology services and consulting company delivering AI digital solutions, enterprise software development, and autonomous workflows.",
  keywords: [
    "technology services and consulting company",
    "AI digital solutions",
    "enterprise software development",
    "autonomous AI workflows",
    "digital transformation consulting",
    "custom software development company",
    "godigitify",
    "we digitify possibilities",
    "digital solutions for complex business challenges",
  ],
  alternates: {
    canonical: "https://godigitify.com",
  },
  openGraph: {
    title: "Technology Services and Consulting Company | Godigitify™",
    description:
      "Godigitify™ is a premier technology services and consulting company delivering AI digital solutions, enterprise software development, and autonomous workflows.",
    url: "https://godigitify.com",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Technology Services and Consulting Company.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Services and Consulting Company | Godigitify™",
    description:
      "Godigitify™ is a premier technology services and consulting company delivering AI digital solutions, enterprise software development, and autonomous workflows.",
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
      "name": "Technology Services and Consulting Company | Godigitify™",
      "description":
        "Godigitify™ is a premier technology services and consulting company delivering AI digital solutions, enterprise software development, and autonomous workflows.",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://godigitify.com/#website",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      },
      "about": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#corporation"
      },
      "inLanguage": "en-US"
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://godigitify.com/#service",
      "name": "Godigitify™ Technology Services & Consulting",
      "url": "https://godigitify.com",
      "logo": "https://godigitify.com/logo/GodigitifyColoredLogo.png",
      "parentOrganization": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#corporation"
      },
      "serviceType": [
        "Technology Consulting",
        "AI Digital Solutions",
        "Enterprise Software Development",
        "Autonomous AI Workflows",
        "Cloud Modernization",
        "Data Engineering Pipelines"
      ],
      "areaServed": "Global"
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


