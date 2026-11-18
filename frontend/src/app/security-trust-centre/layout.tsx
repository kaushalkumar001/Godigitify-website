import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security & Trust Centre | Godigitify™ Enterprise Security",
  description:
    "Review Godigitify's enterprise security posture: SOC2 readiness, zero-trust cloud architecture, GDPR & India DPDP data protection governance and compliance.",
  keywords: [
    "enterprise cloud security chandigarh",
    "data protection DPDP compliance india",
    "secure software development mohali",
    "SOC2 compliance readiness india",
    "zero trust cloud architecture chandigarh",
    "enterprise security, trust and compliance centre",
    "enterprise security and compliance Godigitify",
    "data encryption standards",
    "zero trust cloud",
  ],
  alternates: {
    canonical: "https://godigitify.com/security-trust-centre",
  },
  openGraph: {
    title: "Security & Trust Centre | Godigitify™ Enterprise Security",
    description:
      "Review Godigitify's enterprise security posture: SOC2 readiness, zero-trust cloud architecture, GDPR & India DPDP data protection governance and compliance.",
    url: "https://godigitify.com/security-trust-centre",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Security & Trust Centre in Chandigarh, India.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security & Trust Centre | Godigitify™ Enterprise Security",
    description:
      "Review Godigitify's enterprise security posture: SOC2 readiness, zero-trust cloud architecture, GDPR & India DPDP data protection governance and compliance.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdSecurity = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/security-trust-centre#webpage",
      "url": "https://godigitify.com/security-trust-centre",
      "name": "Security & Trust Centre | Godigitify™ Enterprise Security",
      "description":
        "Review Godigitify's enterprise security posture: SOC2 readiness, zero-trust cloud architecture, GDPR & India DPDP data protection governance and compliance.",
      "publisher": {
        "@type": "Corporation",
        "@id": "https://godigitify.com/#organization",
        "name": "Godigitify™",
        "url": "https://godigitify.com"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/security-trust-centre#breadcrumbs",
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
          "name": "Security & Trust Centre",
          "item": "https://godigitify.com/security-trust-centre"
        }
      ]
    }
  ]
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

