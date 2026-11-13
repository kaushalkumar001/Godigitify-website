import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Notice & Privacy Controls | Godigitify™",
  description:
    "Details regarding our essential, functional, and performance cookie usage with granular consent management controls.",
  keywords: [
    "Godigitify cookie settings",
    "cookie policy",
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
    title: "Cookie Notice & Privacy Controls | Godigitify™",
    description:
      "Details regarding our essential, functional, and performance cookie usage with granular consent management controls.",
    url: "https://godigitify.com/cookie-notice",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Cookie Notice & Privacy Controls | Godigitify™",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Notice & Privacy Controls | Godigitify™",
    description:
      "Details regarding our essential, functional, and performance cookie usage with granular consent management controls.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdCookie = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/cookie-notice#webpage",
  "url": "https://godigitify.com/cookie-notice",
  "name": "Cookie Notice & Privacy Controls | Godigitify™",
  "description":
    "Details regarding our essential, functional, and performance cookie usage with granular consent management controls.",
  "publisher": {
    "@type": "Corporation",
    "name": "Godigitify™",
    "url": "https://godigitify.com"
  }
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
      <div className="sr-only">
        <h1>Cookie Notice &amp; User Preferences.</h1>
        <h2>Manage how cookies and tracking identifiers enhance your digital experience.</h2>
      </div>
      {children}
    </>
  );
}

