import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Godigitify Terms of Service & Legal Framework | Legal",
  description:
    "Official Godigitify terms of service governing access to digital products, engineering consulting engagements, website services, and client contracts.",
  keywords: [
    "Godigitify terms of service",
    "terms of use",
    "client service agreements",
    "platform licensing terms",
    "terms and conditions",
    "legal service framework",
    "Godigitify terms",
    "enterprise software license",
    "consulting service agreement",
  ],
  alternates: {
    canonical: "https://godigitify.com/terms-of-use",
  },
  openGraph: {
    title: "Godigitify Terms of Service & Legal Framework | Legal",
    description:
      "Official Godigitify terms of service governing access to digital products, engineering consulting engagements, website services, and client contracts.",
    url: "https://godigitify.com/terms-of-use",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Terms of Service and Legal Framework.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Godigitify Terms of Service & Legal Framework | Legal",
    description:
      "Official Godigitify terms of service governing access to digital products, engineering consulting engagements, website services, and client contracts.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdTerms = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/terms-of-use#webpage",
  "url": "https://godigitify.com/terms-of-use",
  "name": "Godigitify Terms of Service & Legal Framework | Legal",
  "description":
    "Official Godigitify terms of service governing access to digital products, engineering consulting engagements, website services, and client contracts.",
  "publisher": {
    "@type": "Corporation",
    "@id": "https://godigitify.com/#corporation",
    "name": "Godigitify™",
    "url": "https://godigitify.com"
  }
};

export default function TermsOfUseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdTerms) }}
      />
      <div className="sr-only">
        <h1>Terms of Use &amp; Service Framework.</h1>
        <h2>Legal agreements and terms of engagement for clients, partners, and visitors.</h2>
      </div>
      {children}
    </>
  );
}

