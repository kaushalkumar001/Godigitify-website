import React from "react";
import type { Metadata } from "next";
import ServicesClientContainer from "./_components/ServicesClientContainer";

export const metadata: Metadata = {
  title: "Digital Products & AI Studio Platform | Godigitify™",
  description:
    "Explore Godigitify's suite of digital engineering products, AI website generators, e-commerce engines, and booking infrastructure built for scale.",
  alternates: {
    canonical: "https://godigitify.com/products",
  },
  openGraph: {
    title: "Digital Products & AI Studio Platform | Godigitify™",
    description:
      "Explore Godigitify's suite of digital engineering products, AI website generators, e-commerce engines, and booking infrastructure built for scale.",
    url: "https://godigitify.com/products",
  },
};

const jsonLdProducts = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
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
