import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice & Global Data Policy | Godigitify™ Legal",
  description:
    "Official Godigitify privacy notice and global data policy. Learn how we safeguard client telemetry and personal data in strict compliance with GDPR and CCPA.",
  keywords: [
    "Godigitify privacy policy",
    "global data privacy policy",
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
    title: "Privacy Notice & Global Data Policy | Godigitify™ Legal",
    description:
      "Official Godigitify privacy notice and global data policy. Learn how we safeguard client telemetry and personal data in strict compliance with GDPR and CCPA.",
    url: "https://godigitify.com/privacy-notice",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Privacy Notice & Global Data Policy.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Notice & Global Data Policy | Godigitify™ Legal",
    description:
      "Official Godigitify privacy notice and global data policy. Learn how we safeguard client telemetry and personal data in strict compliance with GDPR and CCPA.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdPrivacy = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/privacy-notice#webpage",
  "url": "https://godigitify.com/privacy-notice",
  "name": "Privacy Notice & Global Data Policy | Godigitify™ Legal",
  "description":
    "Official Godigitify privacy notice and global data policy. Learn how we safeguard client telemetry and personal data in strict compliance with GDPR and CCPA.",
  "publisher": {
    "@type": "Corporation",
    "@id": "https://godigitify.com/#organization",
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
      {children}
    </>
  );
}

