import type { Metadata } from "next";
import {
  GEO_META_TAGS,
  SITE_URL,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";
import { CAREERS_GEO_KEYWORDS } from "../../lib/seo-keywords-chandigarh";

export const metadata: Metadata = {
  title: "Careers at Godigitify | Engineering, Design & Growth",
  description:
    "Explore opportunities at Godigitify across software engineering, UI/UX design, digital strategy and growth execution.",
  keywords: [
    "careers at Godigitify",
    "software engineering careers",
    "UI UX design careers",
    "digital marketing careers",
    ...CAREERS_GEO_KEYWORDS,
  ],
  alternates: buildLanguageAlternates("/careers"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Careers at Godigitify | Engineering, Design & Growth",
    description:
      "Explore opportunities at Godigitify across software engineering, UI/UX design, digital strategy and growth execution.",
    url: `${SITE_URL}/careers`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Careers at Godigitify | Engineering, Design & Growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Godigitify | Engineering, Design & Growth",
    description:
      "Explore opportunities at Godigitify across software engineering, UI/UX design, digital strategy and growth execution.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdCareers = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/careers#webpage",
      "url": "https://godigitify.com/careers",
      "name": "Careers at Godigitify | Engineering, Design & Growth",
      "description":
        "Explore opportunities at Godigitify across software engineering, UI/UX design, digital strategy and growth execution.",
      "keywords": "careers at Godigitify, software engineering, UI UX design, digital marketing",
      "isPartOf": { "@id": WEBSITE_ID },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/careers#breadcrumbs",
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
          "name": "Careers",
          "item": "https://godigitify.com/careers"
        }
      ]
    }
  ]
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCareers) }}
      />
      {children}
    </>
  );
}

