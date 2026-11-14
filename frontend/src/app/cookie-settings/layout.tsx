import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Godigitify Cookie Settings & Preferences | Godigitify™",
  description:
    "Manage your Godigitify cookie settings and consent preferences. Granular controls to customize performance, analytics, and functional tracking in real time.",
  keywords: [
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
    title: "Godigitify Cookie Settings & Preferences | Godigitify™",
    description:
      "Manage your Godigitify cookie settings and consent preferences. Granular controls to customize performance, analytics, and functional tracking in real time.",
    url: "https://godigitify.com/cookie-settings",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Cookie Settings and Preferences.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Godigitify Cookie Settings & Preferences | Godigitify™",
    description:
      "Manage your Godigitify cookie settings and consent preferences. Granular controls to customize performance, analytics, and functional tracking in real time.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdCookieSettings = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/cookie-settings#webpage",
  "url": "https://godigitify.com/cookie-settings",
  "name": "Godigitify Cookie Settings & Preferences | Godigitify™",
  "description":
    "Manage your Godigitify cookie settings and consent preferences. Granular controls to customize performance, analytics, and functional tracking in real time.",
  "publisher": {
    "@type": "Corporation",
    "@id": "https://godigitify.com/#corporation",
    "name": "Godigitify™",
    "url": "https://godigitify.com"
  }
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
      <div className="sr-only">
        <h1>Cookie Settings &amp; Consent Preferences.</h1>
        <h2>Granular privacy controls to customize essential, functional, and performance cookie preferences.</h2>
      </div>
      {children}
    </>
  );
}

