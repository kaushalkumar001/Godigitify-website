import React from "react";
import type { Metadata } from "next";
import AboutHero from "./_components/AboutHero";
import AboutFounder from "./_components/AboutFounder";
import AboutStats from "./_components/AboutStats";
import AboutCards from "./_components/AboutCards";
import ReviewSection from "../_components/ReviewSection";
import ProductsCTA from "../products/_components/ProductsCTA";

export const metadata: Metadata = {
  title: "About Godigitify™ | Tech Consulting & AI in Chandigarh, Mohali",
  description:
    "Discover Godigitify™: premier technology consulting and engineering leadership team based in Chandigarh & Mohali. Meet our architects building enterprise AI.",
  keywords: [
    "technology consulting in chandigarh",
    "technology consulting in mohali",
    "IT consulting company in chandigarh",
    "top IT companies in mohali",
    "software engineering leadership chandigarh",
    "AI consulting architects mohali",
    "about Godigitify chandigarh",
    "enterprise technology consulting firm chandigarh mohali",
    "tech innovation partners",
    "custom enterprise software studio",
    "digital strategy leaders",
  ],
  alternates: {
    canonical: "https://godigitify.com/about",
  },
  openGraph: {
    title: "About Godigitify™ | Tech Consulting & AI in Chandigarh, Mohali",
    description:
      "Discover Godigitify™: premier technology consulting and engineering leadership team based in Chandigarh & Mohali. Meet our architects building enterprise AI.",
    url: "https://godigitify.com/about",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "About Godigitify™ — Tech Consulting & AI Leadership in Chandigarh & Mohali.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Godigitify™ | Tech Consulting & AI in Chandigarh, Mohali",
    description:
      "Discover Godigitify™: premier technology consulting and engineering leadership team based in Chandigarh & Mohali. Meet our architects building enterprise AI.",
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
      "name": "About Godigitify™ | Tech Consulting & AI in Chandigarh, Mohali",
      "description":
        "Discover Godigitify™: premier technology consulting and engineering leadership team based in Chandigarh & Mohali. Meet our architects building enterprise AI.",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://godigitify.com/#website",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      }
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
