import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use & Master Services Agreement | Godigitify™ Legal",
  description:
    "Official Godigitify terms of use and master services agreement governing enterprise consulting engagements, digital platforms, and software licensing.",
  keywords: [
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
  alternates: {
    canonical: "https://godigitify.com/terms-of-use",
  },
  openGraph: {
    title: "Terms of Use & Master Services Agreement | Godigitify™ Legal",
    description:
      "Official Godigitify terms of use and master services agreement governing enterprise consulting engagements, digital platforms, and software licensing.",
    url: "https://godigitify.com/terms-of-use",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Terms of Use & Master Services Agreement.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use & Master Services Agreement | Godigitify™ Legal",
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
      "name": "Terms of Use & Master Services Agreement | Godigitify™ Legal",
      "description":
        "Official Godigitify terms of use and master services agreement governing enterprise consulting engagements, digital platforms, and software licensing.",
      "publisher": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#organization",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      }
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

