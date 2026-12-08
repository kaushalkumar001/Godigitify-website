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
  title: "Technology Insights & AI Research | Godigitify™",
  description:
    "Read enterprise AI whitepapers, cloud architecture insights, and software engineering teardowns from Godigitify's research team in Chandigarh & Mohali.",
  keywords: [
    "enterprise AI research and technology insights",
    ...INSIGHTS_GEO_KEYWORDS,
    "autonomous multi-agent frameworks",
    "enterprise LLM research",
    "multi agent AI frameworks for enterprise",
  ],
  alternates: buildLanguageAlternates("/insights"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Technology Insights & AI Research | Godigitify™",
    description:
      "Read enterprise AI whitepapers, cloud architecture insights, and software engineering teardowns from Godigitify's research team in Chandigarh & Mohali.",
    url: `${SITE_URL}/insights`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Technology Insights & AI Research | Godigitify™",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Insights & AI Research | Godigitify™",
    description:
      "Read enterprise AI whitepapers, cloud architecture insights, and software engineering teardowns from Godigitify's research team in Chandigarh & Mohali.",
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
      "name": "Technology Insights & AI Research | Godigitify™",
      "description":
        "Read enterprise AI whitepapers, cloud architecture insights, and software engineering teardowns from Godigitify's research team in Chandigarh & Mohali.",
      "keywords": "enterprise AI research and technology insights, autonomous multi-agent frameworks, cloud architecture blueprints",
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

