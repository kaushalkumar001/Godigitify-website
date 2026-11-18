import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice & India DPDP Data Policy | Godigitify™ Legal",
  description:
    "Official Godigitify privacy notice and global data policy. Learn how we safeguard data in compliance with India DPDP, GDPR, CCPA and international standards.",
  keywords: [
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
  alternates: {
    canonical: "https://godigitify.com/privacy-notice",
  },
  openGraph: {
    title: "Privacy Notice & India DPDP Data Policy | Godigitify™ Legal",
    description:
      "Official Godigitify privacy notice and global data policy. Learn how we safeguard data in compliance with India DPDP, GDPR, CCPA and international standards.",
    url: "https://godigitify.com/privacy-notice",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Privacy Notice & India DPDP Data Policy.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Notice & India DPDP Data Policy | Godigitify™ Legal",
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
      "name": "Privacy Notice & India DPDP Data Policy | Godigitify™ Legal",
      "description":
        "Official Godigitify privacy notice and global data policy. Learn how we safeguard data in compliance with India DPDP, GDPR, CCPA and international standards.",
      "publisher": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#organization",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      }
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

