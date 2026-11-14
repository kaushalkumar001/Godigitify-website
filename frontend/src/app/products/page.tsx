import React from "react";
import type { Metadata } from "next";
import ServicesClientContainer from "./_components/ServicesClientContainer";

export const metadata: Metadata = {
  title: "Digital Products Studio & AI Web Platforms | Godigitify™",
  description:
    "Accelerate scale with Godigitify's digital products studio, AI website generators, e-commerce engines, and high-performance cloud software platforms.",
  keywords: [
    "digital products studio and AI web platforms",
    "AI website builder and digital products",
    "digital product engineering",
    "SaaS studio platform",
    "website generator AI",
    "custom software tools",
    "custom software development company",
    "full stack typescript engineering agency",
    "enterprise Next.js application development",
    "cloud application modernization consulting",
    "AI website builder studio",
    "digital brand engineering agency",
    "Next.js 16 high performance web developers",
    "custom LLM integration agency",
    "intelligent process automation services",
  ],
  alternates: {
    canonical: "https://godigitify.com/products",
  },
  openGraph: {
    title: "Digital Products Studio & AI Web Platforms | Godigitify™",
    description:
      "Accelerate scale with Godigitify's digital products studio, AI website generators, e-commerce engines, and high-performance cloud software platforms.",
    url: "https://godigitify.com/products",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Digital Products Studio & AI Web Platforms.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Products Studio & AI Web Platforms | Godigitify™",
    description:
      "Accelerate scale with Godigitify's digital products studio, AI website generators, e-commerce engines, and high-performance cloud software platforms.",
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
      "name": "Digital Products Studio & AI Web Platforms | Godigitify™",
      "description":
        "Accelerate scale with Godigitify's digital products studio, AI website generators, e-commerce engines, and high-performance cloud software platforms."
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
      "name": "Autonomous AI & Intelligent Process Automation Consulting",
      "provider": {
        "@type": "Corporation",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      },
      "serviceType": "Artificial Intelligence Consulting & Custom Software Engineering",
      "description":
        "Enterprise-grade autonomous LLM agent systems, data pipeline modernizations, and cloud native architectures designed for Fortune 500 and high-growth innovators.",
      "areaServed": "Global"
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
