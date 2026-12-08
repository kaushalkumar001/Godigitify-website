import type { Metadata } from "next";
import {
  GEO_META_TAGS,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";

export const metadata: Metadata = {
  title: "Cookie Notice & Tracking Policy | Godigitify™",
  description:
    "Learn how Godigitify utilizes cookies and tracking technologies to optimize performance and security, complete with comprehensive user consent controls.",
  keywords: [
    "cookie tracking and session privacy policy",
    "Godigitify cookie settings",
    "cookie policy",
    "cookie tracking policy",
    "cookie preferences",
    "analytics consent",
    "cookie notice",
    "tracking preferences",
    "privacy controls",
    "cookie consent management",
    "Godigitify cookies",
  ],
  alternates: buildLanguageAlternates("/cookie-notice"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Cookie Notice & Tracking Policy | Godigitify™",
    description:
      "Learn how Godigitify utilizes cookies and tracking technologies to optimize performance and security, complete with comprehensive user consent controls.",
    url: `${SITE_URL}/cookie-notice`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Cookie Notice & Tracking Policy | Godigitify™",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Notice & Tracking Policy | Godigitify™",
    description:
      "Learn how Godigitify utilizes cookies and tracking technologies to optimize performance and security, complete with comprehensive user consent controls.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdCookie = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/cookie-notice#webpage",
      "url": "https://godigitify.com/cookie-notice",
      "name": "Cookie Notice & Tracking Policy | Godigitify™",
      "description":
        "Learn how Godigitify utilizes cookies and tracking technologies to optimize performance and security, complete with comprehensive user consent controls.",
      "keywords": "cookie tracking and session privacy policy, cookie notice, cookie policy",
      "isPartOf": { "@id": WEBSITE_ID },
      "inLanguage": "en-IN",
      "publisher": { "@id": ORG_ID }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/cookie-notice#breadcrumbs",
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
          "name": "Cookie Notice",
          "item": "https://godigitify.com/cookie-notice"
        }
      ]
    }
  ]
};

export default function CookieNoticeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCookie) }}
      />
      {children}
    </>
  );
}

