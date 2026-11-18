import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Notice & Tracking Policy | Godigitify™ Legal",
  description:
    "Learn how Godigitify utilizes cookies and tracking technologies to optimize performance and security, complete with comprehensive user consent controls.",
  keywords: [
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
  alternates: {
    canonical: "https://godigitify.com/cookie-notice",
  },
  openGraph: {
    title: "Cookie Notice & Tracking Policy | Godigitify™ Legal",
    description:
      "Learn how Godigitify utilizes cookies and tracking technologies to optimize performance and security, complete with comprehensive user consent controls.",
    url: "https://godigitify.com/cookie-notice",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Cookie Notice & Tracking Policy.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Notice & Tracking Policy | Godigitify™ Legal",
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
      "name": "Cookie Notice & Tracking Policy | Godigitify™ Legal",
      "description":
        "Learn how Godigitify utilizes cookies and tracking technologies to optimize performance and security, complete with comprehensive user consent controls.",
      "publisher": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#organization",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      }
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

