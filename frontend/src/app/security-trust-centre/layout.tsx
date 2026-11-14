import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security, Trust & Compliance Centre | Godigitify™ Enterprise",
  description:
    "Explore Godigitify's enterprise security posture: SOC2 compliance readiness, zero-trust cloud architecture, end-to-end data encryption, and GDPR data governance.",
  keywords: [
    "enterprise security, trust and compliance centre",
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
    title: "Security, Trust & Compliance Centre | Godigitify™ Enterprise",
    description:
      "Explore Godigitify's enterprise security posture: SOC2 compliance readiness, zero-trust cloud architecture, end-to-end data encryption, and GDPR data governance.",
    url: "https://godigitify.com/security-trust-centre",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Security, Trust & Compliance Centre.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security, Trust & Compliance Centre | Godigitify™ Enterprise",
    description:
      "Explore Godigitify's enterprise security posture: SOC2 compliance readiness, zero-trust cloud architecture, end-to-end data encryption, and GDPR data governance.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdSecurity = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/security-trust-centre#webpage",
  "url": "https://godigitify.com/security-trust-centre",
  "name": "Security, Trust & Compliance Centre | Godigitify™ Enterprise",
  "description":
    "Explore Godigitify's enterprise security posture: SOC2 compliance readiness, zero-trust cloud architecture, end-to-end data encryption, and GDPR data governance.",
  "publisher": {
    "@type": "Corporation",
    "@id": "https://godigitify.com/#organization",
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
      {children}
    </>
  );
}

