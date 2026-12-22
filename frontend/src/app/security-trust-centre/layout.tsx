import type { Metadata } from "next";
import {
  GEO_META_TAGS,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";
import { SECURITY_GEO_KEYWORDS } from "../../lib/seo-keywords-chandigarh";

export const metadata: Metadata = {
  title: "Security & Trust Centre | Godigitify",
  description:
    "Review Godigitify's approach to application security, data handling, privacy governance and responsible engineering.",
  keywords: [
    "Godigitify security and trust",
    "application security practices",
    "data protection and privacy governance",
    ...SECURITY_GEO_KEYWORDS,
  ],
  alternates: buildLanguageAlternates("/security-trust-centre"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Security & Trust Centre | Godigitify",
    description:
      "Review Godigitify's approach to application security, data handling, privacy governance and responsible engineering.",
    url: `${SITE_URL}/security-trust-centre`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Security & Trust Centre | Godigitify",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security & Trust Centre | Godigitify",
    description:
      "Review Godigitify's approach to application security, data handling, privacy governance and responsible engineering.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdSecurity = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/security-trust-centre#webpage",
      "url": "https://godigitify.com/security-trust-centre",
      "name": "Security & Trust Centre | Godigitify",
      "description":
        "Review Godigitify's approach to application security, data handling, privacy governance and responsible engineering.",
      "keywords": "application security, data protection, privacy governance, Godigitify",
      "isPartOf": { "@id": WEBSITE_ID },
      "inLanguage": "en-IN",
      "publisher": { "@id": ORG_ID }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/security-trust-centre#breadcrumbs",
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
          "name": "Security & Trust Centre",
          "item": "https://godigitify.com/security-trust-centre"
        }
      ]
    }
  ]
};

export default function SecurityTrustCentreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSecurity) }}
      />
      {children}
    </>
  );
}

