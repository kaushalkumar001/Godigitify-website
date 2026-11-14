import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise Security and Compliance | Godigitify™ Trust",
  description:
    "Learn how Godigitify enforces enterprise security and compliance: SOC2 readiness, end-to-end data encryption, zero-trust cloud topologies, and GDPR safeguards.",
  keywords: [
    "enterprise security and compliance Godigitify",
    "SOC2 compliance",
    "zero trust cloud architecture",
    "data encryption standards",
    "GDPR trust",
    "data privacy",
    "zero trust cloud",
    "enterprise digital trust",
    "end to end data encryption",
  ],
  alternates: {
    canonical: "https://godigitify.com/security-trust-centre",
  },
  openGraph: {
    title: "Enterprise Security and Compliance | Godigitify™ Trust",
    description:
      "Learn how Godigitify enforces enterprise security and compliance: SOC2 readiness, end-to-end data encryption, zero-trust cloud topologies, and GDPR safeguards.",
    url: "https://godigitify.com/security-trust-centre",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Enterprise Security and Compliance.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Security and Compliance | Godigitify™ Trust",
    description:
      "Learn how Godigitify enforces enterprise security and compliance: SOC2 readiness, end-to-end data encryption, zero-trust cloud topologies, and GDPR safeguards.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdSecurity = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/security-trust-centre#webpage",
  "url": "https://godigitify.com/security-trust-centre",
  "name": "Enterprise Security and Compliance | Godigitify™ Trust",
  "description":
    "Learn how Godigitify enforces enterprise security and compliance: SOC2 readiness, end-to-end data encryption, zero-trust cloud topologies, and GDPR safeguards.",
  "publisher": {
    "@type": "Corporation",
    "@id": "https://godigitify.com/#corporation",
    "name": "Godigitify™",
    "url": "https://godigitify.com"
  }
};

export default function SecurityTrustCentreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSecurity) }}
      />
      <div className="sr-only">
        <h1>Uncompromising Security &amp; Enterprise Digital Trust.</h1>
        <h2>Security-first engineering practices protecting your mission-critical data at every layer.</h2>
      </div>
      {children}
    </>
  );
}

