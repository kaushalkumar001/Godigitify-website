import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Godigitify Cookie Settings & Privacy Policy | Legal",
  description:
    "Details regarding Godigitify cookie settings, functional cookies, and performance tracking controls with comprehensive user consent management options.",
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
    title: "Godigitify Cookie Settings & Privacy Policy | Legal",
    description:
      "Details regarding Godigitify cookie settings, functional cookies, and performance tracking controls with comprehensive user consent management options.",
    url: "https://godigitify.com/cookie-notice",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Cookie Settings and Privacy Policy.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Godigitify Cookie Settings & Privacy Policy | Legal",
    description:
      "Details regarding Godigitify cookie settings, functional cookies, and performance tracking controls with comprehensive user consent management options.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdCookie = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/cookie-notice#webpage",
  "url": "https://godigitify.com/cookie-notice",
  "name": "Godigitify Cookie Settings & Privacy Policy | Legal",
  "description":
    "Details regarding Godigitify cookie settings, functional cookies, and performance tracking controls with comprehensive user consent management options.",
  "publisher": {
    "@type": "Corporation",
    "@id": "https://godigitify.com/#corporation",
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

