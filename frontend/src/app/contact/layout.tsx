import type { Metadata } from "next";
import {
  AREA_SERVED_ENTITIES,
  GEO_META_TAGS,
  GOOGLE_MAPS_URL,
  LOCAL_BUSINESS_ID,
  LOGO_URL,
  OPENING_HOURS_SPEC,
  ORG_ID,
  PRIMARY_ADDRESS,
  PRIMARY_GEO,
  SITE_URL,
  TRICITY_SERVICE_AREA,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";
import { CONTACT_GEO_KEYWORDS } from "../../lib/seo-keywords-chandigarh";

export const metadata: Metadata = {
  title: "Contact Godigitify™ | Tech & AI Advisory Office",
  description:
    "Connect with Godigitify's technology consulting office in Chandigarh & Mohali (Zirakpur). Schedule an AI consultation or request enterprise software proposals.",
  keywords: [
    "technology consulting and AI advisory",
    "best IT company in chandigarh",
    "best IT company in mohali",
    ...CONTACT_GEO_KEYWORDS,
    "IT company in chandigarh contact number",
    "software company in mohali contact",
    "Godigitify office chandigarh mohali zirakpur",
    "technology advisory booking",
    "software architecture consultation",
    "schedule AI consultation",
    "request technical proposal",
  ],
  alternates: buildLanguageAlternates("/contact"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Contact Godigitify™ | Tech & AI Advisory Office",
    description:
      "Connect with Godigitify's technology consulting office in Chandigarh & Mohali (Zirakpur). Schedule an AI consultation or request enterprise software proposals.",
    url: `${SITE_URL}/contact`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Contact Godigitify™ | Tech & AI Advisory Office",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Godigitify™ | Tech & AI Advisory Office",
    description:
      "Connect with Godigitify's technology consulting office in Chandigarh & Mohali (Zirakpur). Schedule an AI consultation or request enterprise software proposals.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdContact = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://godigitify.com/contact#contactpage",
      "url": "https://godigitify.com/contact",
      "name": "Contact Godigitify™ | Tech & AI Advisory Office",
      "description":
        "Connect with Godigitify's technology consulting office in Chandigarh & Mohali (Zirakpur). Schedule an AI consultation or request enterprise software proposals.",
      "keywords": "technology consulting and AI advisory, IT company in chandigarh contact number, software company in mohali contact",
      "isPartOf": { "@id": WEBSITE_ID },
      "mainEntity": { "@id": LOCAL_BUSINESS_ID },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/contact#breadcrumbs",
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
          "name": "Contact",
          "item": "https://godigitify.com/contact"
        }
      ]
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": LOCAL_BUSINESS_ID,
      "name": "Godigitify™ — Technology Consulting & Digital Engineering",
      "image": LOGO_URL,
      "logo": LOGO_URL,
      "telephone": "+91-9341594849",
      "email": "hello@godigitify.com",
      "url": SITE_URL,
      "priceRange": "$$$$",
      "hasMap": GOOGLE_MAPS_URL,
      "parentOrganization": { "@id": ORG_ID },
      "address": PRIMARY_ADDRESS,
      "geo": PRIMARY_GEO,
      "serviceArea": TRICITY_SERVICE_AREA,
      "openingHoursSpecification": OPENING_HOURS_SPEC,
      "areaServed": AREA_SERVED_ENTITIES
    }
  ]
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdContact) }}
      />
      {children}
    </>
  );
}

