import type { Metadata } from "next";
import {
  GEO_META_TAGS,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";

export const metadata: Metadata = {
  title: "Privacy Notice & India DPDP Policy | Godigitify™",
  description:
    "Official Godigitify privacy notice and global data policy. Learn how we safeguard data in compliance with India DPDP, GDPR, CCPA and international standards.",
  keywords: [
    "India DPDP and global data privacy policy",
    "Godigitify privacy policy",
    "India DPDP compliance",
    "global data privacy policy",
    "data privacy notice",
    "GDPR compliance statement",
    "user data rights",
    "privacy notice",
    "data protection policy",
    "enterprise confidentiality",
  ],
  alternates: buildLanguageAlternates("/privacy-notice"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Privacy Notice & India DPDP Policy | Godigitify™",
    description:
      "Official Godigitify privacy notice and global data policy. Learn how we safeguard data in compliance with India DPDP, GDPR, CCPA and international standards.",
    url: `${SITE_URL}/privacy-notice`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Privacy Notice & India DPDP Policy | Godigitify™",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Notice & India DPDP Policy | Godigitify™",
    description:
      "Official Godigitify privacy notice and global data policy. Learn how we safeguard data in compliance with India DPDP, GDPR, CCPA and international standards.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdPrivacy = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/privacy-notice#webpage",
      "url": "https://godigitify.com/privacy-notice",
      "name": "Privacy Notice & India DPDP Policy | Godigitify™",
      "description":
        "Official Godigitify privacy notice and global data policy. Learn how we safeguard data in compliance with India DPDP, GDPR, CCPA and international standards.",
      "keywords": "India DPDP and global data privacy policy, India DPDP compliance, GDPR compliance statement",
      "isPartOf": { "@id": WEBSITE_ID },
      "inLanguage": "en-IN",
      "publisher": { "@id": ORG_ID }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/privacy-notice#breadcrumbs",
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
          "name": "Privacy Notice",
          "item": "https://godigitify.com/privacy-notice"
        }
      ]
    }
  ]
};

export default function PrivacyNoticeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPrivacy) }}
      />
      {children}
    </>
  );
}

