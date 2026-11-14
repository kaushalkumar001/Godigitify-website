import React from "react";
import type { Metadata } from "next";
import HomePageSections from "./_components/page";

export const metadata: Metadata = {
  title: "Technology Consulting, AI & Digital Engineering Services | Godigitify™",
  description:
    "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation, and custom software engineering built for scale.",
  keywords: [
    "technology consulting",
    "digital engineering services",
    "enterprise AI solutions",
    "technology services and consulting company",
    "enterprise technology consulting firm",
    "enterprise digital solutions and AI automation",
    "digital transformation services",
    "custom software development company",
    "autonomous AI workflows",
    "cloud application modernization",
    "intelligent process automation",
    "godigitify",
    "we digitify possibilities",
  ],
  alternates: {
    canonical: "https://godigitify.com",
  },
  openGraph: {
    title: "Technology Consulting, AI & Digital Engineering Services | Godigitify™",
    description:
      "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation, and custom software engineering built for scale.",
    url: "https://godigitify.com",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Technology Consulting, AI & Digital Engineering Services.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Consulting, AI & Digital Engineering Services | Godigitify™",
    description:
      "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation, and custom software engineering built for scale.",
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
      "name": "Technology Consulting, AI & Digital Engineering Services | Godigitify™",
      "description":
        "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation, and custom software engineering built for scale.",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://godigitify.com/#website",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      },
      "about": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#organization"
      },
      "inLanguage": "en-US"
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://godigitify.com/#service",
      "name": "Godigitify™ Technology Consulting & Digital Engineering",
      "url": "https://godigitify.com",
      "logo": "https://godigitify.com/logo/GodigitifyColoredLogo.png",
      "parentOrganization": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#organization"
      },
      "serviceType": [
        "Technology Consulting",
        "Digital Engineering Services",
        "Autonomous AI Solutions",
        "Enterprise Software Development",
        "Cloud Native Architecture",
        "Real-Time Data Pipelines"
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


