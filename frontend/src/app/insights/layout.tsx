import type { Metadata } from "next";
import {
  GEO_META_TAGS,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";
import { INSIGHTS_GEO_KEYWORDS } from "../../lib/seo-keywords-chandigarh";

export const metadata: Metadata = {
  title: "Business Growth, Technology & Digital Strategy Insights | Godigitify",
  description:
    "Practical insights on brand strategy, website performance, e-commerce, SEO, software and business automation from Godigitify.",
  keywords: [
    "business growth insights",
    "brand strategy and positioning",
    "website performance and SEO",
    "e-commerce conversion",
    "custom software and business automation",
    ...INSIGHTS_GEO_KEYWORDS,
  ],
  alternates: buildLanguageAlternates("/insights"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Business Growth, Technology & Digital Strategy Insights | Godigitify",
    description:
      "Practical insights on brand strategy, website performance, e-commerce, SEO, software and business automation from Godigitify.",
    url: `${SITE_URL}/insights`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Business Growth, Technology & Digital Strategy Insights | Godigitify",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Growth, Technology & Digital Strategy Insights | Godigitify",
    description:
      "Practical insights on brand strategy, website performance, e-commerce, SEO, software and business automation from Godigitify.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdInsights = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://godigitify.com/insights#collectionpage",
      "url": "https://godigitify.com/insights",
      "name": "Business Growth, Technology & Digital Strategy Insights | Godigitify",
      "description":
        "Practical insights on brand strategy, website performance, e-commerce, SEO, software and business automation from Godigitify.",
      "keywords": "brand strategy, website performance, e-commerce, SEO, software, business automation",
      "isPartOf": { "@id": WEBSITE_ID },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/insights#breadcrumbs",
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
          "name": "Insights",
          "item": "https://godigitify.com/insights"
        }
      ]
    },
    {
      "@type": "Blog",
      "@id": "https://godigitify.com/insights#blog",
      "url": "https://godigitify.com/insights",
      "name": "Godigitify Engineering & AI Intelligence Publications",
      "inLanguage": "en-IN",
      "publisher": { "@id": ORG_ID }
    }
  ]
};

export default function InsightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdInsights) }}
      />
      {children}
    </>
  );
}

