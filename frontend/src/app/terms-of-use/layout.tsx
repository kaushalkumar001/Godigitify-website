import type { Metadata } from "next";
import {
  GEO_META_TAGS,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";

export const metadata: Metadata = {
  title: "Terms of Use & Master Services | Godigitify™",
  description:
    "Official Godigitify terms of use and master services agreement governing enterprise consulting engagements, digital platforms, and software licensing.",
  keywords: [
    "master services agreement and terms of use",
    "Godigitify terms of service",
    "terms of use",
    "master services agreement",
    "client service agreements",
    "platform licensing terms",
    "terms and conditions",
    "legal service framework",
    "Godigitify terms",
    "enterprise software license",
    "consulting service agreement",
  ],
  alternates: buildLanguageAlternates("/terms-of-use"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Terms of Use & Master Services | Godigitify™",
    description:
      "Official Godigitify terms of use and master services agreement governing enterprise consulting engagements, digital platforms, and software licensing.",
    url: `${SITE_URL}/terms-of-use`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Terms of Use & Master Services | Godigitify™",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use & Master Services | Godigitify™",
    description:
      "Official Godigitify terms of use and master services agreement governing enterprise consulting engagements, digital platforms, and software licensing.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdTerms = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/terms-of-use#webpage",
      "url": "https://godigitify.com/terms-of-use",
      "name": "Terms of Use & Master Services | Godigitify™",
      "description":
        "Official Godigitify terms of use and master services agreement governing enterprise consulting engagements, digital platforms, and software licensing.",
      "keywords": "master services agreement and terms of use, Godigitify terms of service, client service agreements",
      "isPartOf": { "@id": WEBSITE_ID },
      "inLanguage": "en-IN",
      "publisher": { "@id": ORG_ID }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/terms-of-use#breadcrumbs",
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
          "name": "Terms of Use",
          "item": "https://godigitify.com/terms-of-use"
        }
      ]
    }
  ]
};

export default function TermsOfUseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdTerms) }}
      />
      {children}
    </>
  );
}

