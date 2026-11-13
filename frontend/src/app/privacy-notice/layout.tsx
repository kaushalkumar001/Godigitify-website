import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice | Godigitify™ Global Data Policy",
  description:
    "Comprehensive privacy notice detailing how Godigitify™ collects, safeguards, and processes personal and enterprise telemetry data.",
  keywords: [
    "Godigitify privacy policy",
    "data privacy notice",
    "GDPR compliance statement",
    "user data rights",
    "privacy notice",
    "data protection policy",
    "GDPR compliance",
    "data sovereignty",
    "enterprise confidentiality",
  ],
  alternates: {
    canonical: "https://godigitify.com/privacy-notice",
  },
  openGraph: {
    title: "Privacy Notice | Godigitify™ Global Data Policy",
    description:
      "Comprehensive privacy notice detailing how Godigitify™ collects, safeguards, and processes personal and enterprise telemetry data.",
    url: "https://godigitify.com/privacy-notice",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Privacy Notice | Godigitify™ Global Data Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Notice | Godigitify™ Global Data Policy",
    description:
      "Comprehensive privacy notice detailing how Godigitify™ collects, safeguards, and processes personal and enterprise telemetry data.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdPrivacy = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/privacy-notice#webpage",
  "url": "https://godigitify.com/privacy-notice",
  "name": "Privacy Notice | Godigitify™ Global Data Policy",
  "description":
    "Comprehensive privacy notice detailing how Godigitify™ collects, safeguards, and processes personal and enterprise telemetry data.",
  "publisher": {
    "@type": "Corporation",
    "name": "Godigitify™",
    "url": "https://godigitify.com"
  }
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
      <div className="sr-only">
        <h1>Privacy Notice &amp; Data Protection Safeguards.</h1>
        <h2>Our transparent commitments to data sovereignty, confidentiality, and global privacy laws.</h2>
      </div>
      {children}
    </>
  );
}

