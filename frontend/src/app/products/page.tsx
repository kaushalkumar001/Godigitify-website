import React from "react";
import type { Metadata } from "next";
import ServicesClientContainer from "./_components/ServicesClientContainer";

export const metadata: Metadata = {
  title: "Digital Products Studio & AI Web Platforms in Chandigarh, Mohali",
  description:
    "Accelerate scale with Godigitify: top digital products studio and AI web platforms in Chandigarh & Mohali. Modern Next.js apps, SaaS & custom cloud software.",
  keywords: [
    "digital products studio and AI web platforms in chandigarh",
    "digital products studio and AI web platforms in mohali",
    "digital products studio in chandigarh",
    "digital products studio in mohali",
    "AI web platforms in chandigarh",
    "AI web platforms in mohali",
    "AI website builder in chandigarh",
    "AI website builder in mohali",
    "web development company in chandigarh",
    "web development company in mohali",
    "custom software development company in chandigarh",
    "custom software development company in mohali",
    "Next.js web development agency chandigarh",
    "SaaS product studio mohali",
    "digital product engineering chandigarh mohali",
    "custom software development company",
    "cloud application modernization consulting",
    "AI website builder studio",
  ],
  alternates: {
    canonical: "https://godigitify.com/products",
  },
  openGraph: {
    title: "Digital Products Studio & AI Web Platforms in Chandigarh, Mohali",
    description:
      "Accelerate scale with Godigitify: top digital products studio and AI web platforms in Chandigarh & Mohali. Modern Next.js apps, SaaS & custom cloud software.",
    url: "https://godigitify.com/products",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Digital Products Studio & AI Web Platforms in Chandigarh & Mohali.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Products Studio & AI Web Platforms in Chandigarh, Mohali",
    description:
      "Accelerate scale with Godigitify: top digital products studio and AI web platforms in Chandigarh & Mohali. Modern Next.js apps, SaaS & custom cloud software.",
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
      "name": "Digital Products Studio & AI Web Platforms in Chandigarh, Mohali",
      "description":
        "Accelerate scale with Godigitify: top digital products studio and AI web platforms in Chandigarh & Mohali. Modern Next.js apps, SaaS & custom cloud software."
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
      "provider": {
        "@type": "Corporation",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      },
      "serviceType": "Artificial Intelligence Consulting & Custom Software Engineering",
      "description":
        "Enterprise-grade digital products studio and AI web platforms in Chandigarh, Mohali & global markets. Next.js applications, SaaS architectures, and autonomous AI systems.",
      "areaServed": ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "India", "Global"]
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
