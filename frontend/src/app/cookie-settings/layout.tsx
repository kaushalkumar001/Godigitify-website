import type { Metadata } from "next";
import {
  GEO_META_TAGS,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";

export const metadata: Metadata = {
  title: "Cookie Settings & Consent | Godigitify™",
  description:
    "Customize your cookie settings and tracking preferences on Godigitify™. Manage performance, analytics, and functional cookie consents in real time.",
  keywords: [
    "cookie consent settings and user telemetry preferences",
    "cookie settings and consent preferences",
    "Godigitify cookie settings",
    "cookie policy",
    "cookie preferences",
    "analytics consent",
    "cookie settings",
    "consent manager",
    "tracking preferences",
    "Godigitify privacy controls",
  ],
  alternates: buildLanguageAlternates("/cookie-settings"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Cookie Settings & Consent | Godigitify™",
    description:
      "Customize your cookie settings and tracking preferences on Godigitify™. Manage performance, analytics, and functional cookie consents in real time.",
    url: `${SITE_URL}/cookie-settings`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Cookie Settings & Consent | Godigitify™",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Settings & Consent | Godigitify™",
    description:
      "Customize your cookie settings and tracking preferences on Godigitify™. Manage performance, analytics, and functional cookie consents in real time.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdCookieSettings = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/cookie-settings#webpage",
      "url": "https://godigitify.com/cookie-settings",
      "name": "Cookie Settings & Consent | Godigitify™",
      "description":
        "Customize your cookie settings and tracking preferences on Godigitify™. Manage performance, analytics, and functional cookie consents in real time.",
      "keywords": "cookie consent settings and user telemetry preferences, cookie settings, consent manager",
      "isPartOf": { "@id": WEBSITE_ID },
      "inLanguage": "en-IN",
      "publisher": { "@id": ORG_ID }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/cookie-settings#breadcrumbs",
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
          "name": "Cookie Settings",
          "item": "https://godigitify.com/cookie-settings"
        }
      ]
    }
  ]
};

export default function CookieSettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCookieSettings) }}
      />
      {children}
    </>
  );
}

