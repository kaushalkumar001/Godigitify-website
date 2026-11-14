import React from "react";
import type { Metadata } from "next";
import AboutHero from "./_components/AboutHero";
import AboutFounder from "./_components/AboutFounder";
import AboutStats from "./_components/AboutStats";
import AboutCards from "./_components/AboutCards";
import ReviewSection from "../_components/ReviewSection";
import ProductsCTA from "../products/_components/ProductsCTA";

export const metadata: Metadata = {
  title: "About Godigitify™ | Technology Consulting & Engineering Leadership",
  description:
    "Discover how Godigitify™ engineers tomorrow's digital capabilities. Meet our leadership and explore our philosophy of precision, craftsmanship, and AI excellence.",
  keywords: [
    "technology consulting and engineering leadership",
    "enterprise technology consulting firm",
    "software engineering leadership",
    "tech innovation partners",
    "AI consulting architects",
    "about Godigitify",
    "custom enterprise software studio",
    "digital strategy leaders",
  ],
  alternates: {
    canonical: "https://godigitify.com/about",
  },
  openGraph: {
    title: "About Godigitify™ | Technology Consulting & Engineering Leadership",
    description:
      "Discover how Godigitify™ engineers tomorrow's digital capabilities. Meet our leadership and explore our philosophy of precision, craftsmanship, and AI excellence.",
    url: "https://godigitify.com/about",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "About Godigitify™ — Technology Consulting & Engineering Leadership.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Godigitify™ | Technology Consulting & Engineering Leadership",
    description:
      "Discover how Godigitify™ engineers tomorrow's digital capabilities. Meet our leadership and explore our philosophy of precision, craftsmanship, and AI excellence.",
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
      "name": "About Godigitify™ | Technology Consulting & Engineering Leadership",
      "description":
        "Discover how Godigitify™ engineers tomorrow's digital capabilities. Meet our leadership and explore our philosophy of precision, craftsmanship, and AI excellence.",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://godigitify.com/#website",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      }
    },
    {
      "@type": "Person",
      "@id": "https://godigitify.com/about#founder",
      "name": "Er. Ankur Gill",
      "jobTitle": "Chief Executive Officer & Founder",
      "worksFor": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#organization",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      },
      "image": "https://5v8ykjwg24.ufs.sh/f/zd4kLqikeIFQPgajWKLk0BUSuY6KXLWjdAGvzMlQENytr2FO",
      "description":
        "CEO & Founder of Godigitify with extensive leadership across education, research, and business strategy, driving innovation, equity, and enterprise transformation."
    },
    {
      "@type": "Corporation",
      "@id": "https://godigitify.com/#organization",
      "name": "Godigitify™",
      "url": "https://godigitify.com",
      "logo": "https://godigitify.com/logo/GodigitifyColoredLogo.png",
      "founder": {
        "@id": "https://godigitify.com/about#founder"
      }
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
