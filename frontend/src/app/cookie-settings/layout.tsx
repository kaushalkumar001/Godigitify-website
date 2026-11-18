import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Settings & Consent Preferences | Godigitify™",
  description:
    "Customize your cookie settings and tracking preferences on Godigitify™. Manage performance, analytics, and functional cookie consents in real time.",
  keywords: [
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
  alternates: {
    canonical: "https://godigitify.com/cookie-settings",
  },
  openGraph: {
    title: "Cookie Settings & Consent Preferences | Godigitify™",
    description:
      "Customize your cookie settings and tracking preferences on Godigitify™. Manage performance, analytics, and functional cookie consents in real time.",
    url: "https://godigitify.com/cookie-settings",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Cookie Settings & Consent Preferences.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Settings & Consent Preferences | Godigitify™",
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
      "name": "Cookie Settings & Consent Preferences | Godigitify™",
      "description":
        "Customize your cookie settings and tracking preferences on Godigitify™. Manage performance, analytics, and functional cookie consents in real time.",
      "publisher": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#organization",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      }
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

