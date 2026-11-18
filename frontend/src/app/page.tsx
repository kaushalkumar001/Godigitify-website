import React from "react";
import type { Metadata } from "next";
import HomePageSections from "./_components/page";

export const metadata: Metadata = {
  title: "Technology Consulting & AI in Chandigarh, Mohali | Godigitify™",
  description:
    "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation & software engineering in Chandigarh & Mohali.",
  keywords: [
    "technology consulting in chandigarh",
    "technology consulting in mohali",
    "digital products studio and AI web platforms in chandigarh",
    "digital products studio and AI web platforms in mohali",
    "enterprise digital solutions, cloud and AI automation in chandigarh",
    "enterprise digital solutions, cloud and AI automation in mohali",
    "AI company in chandigarh",
    "AI company in mohali",
    "IT consulting company in chandigarh",
    "IT company in mohali",
    "software development company in chandigarh",
    "software development company in mohali",
    "digital engineering services in chandigarh mohali",
    "enterprise AI solutions",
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
    title: "Technology Consulting & AI in Chandigarh, Mohali | Godigitify™",
    description:
      "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation & software engineering in Chandigarh & Mohali.",
    url: "https://godigitify.com",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Technology Consulting, AI & Digital Engineering Services in Chandigarh & Mohali.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Consulting & AI in Chandigarh, Mohali | Godigitify™",
    description:
      "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation & software engineering in Chandigarh & Mohali.",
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
      "name": "Technology Consulting & AI in Chandigarh, Mohali | Godigitify™",
      "description":
        "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation & software engineering in Chandigarh & Mohali.",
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
      "image": "https://godigitify.com/logo/GodigitifyColoredLogo.png",
      "priceRange": "$$$$",
      "openingHours": "Mo-Fr 09:00-18:00",
      "parentOrganization": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#organization"
      },
      "telephone": "+91-9341594849",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Office 211, Second Floor, Orbit Signature Walk, VIP Road",
        "addressLocality": "Zirakpur, Chandigarh",
        "addressRegion": "Punjab",
        "postalCode": "140603",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "30.6425",
        "longitude": "76.8173"
      },
      "serviceType": [
        "Technology Consulting",
        "Digital Engineering Services",
        "Autonomous AI Solutions",
        "Enterprise Software Development",
        "Cloud Native Architecture",
        "Real-Time Data Pipelines"
      ],
      "areaServed": ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "India", "Global"]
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


