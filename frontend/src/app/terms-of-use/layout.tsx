import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | Godigitify™ Legal Terms & Conditions",
  description:
    "Official terms of use governing access to Godigitify™ digital products, consulting engagements, and website software services.",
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
    title: "Terms of Use | Godigitify™ Legal Terms & Conditions",
    description:
      "Official terms of use governing access to Godigitify™ digital products, consulting engagements, and website software services.",
    url: "https://godigitify.com/terms-of-use",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Terms of Use | Godigitify™ Legal Terms & Conditions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use | Godigitify™ Legal Terms & Conditions",
    description:
      "Official terms of use governing access to Godigitify™ digital products, consulting engagements, and website software services.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdTerms = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://godigitify.com/terms-of-use#webpage",
  "url": "https://godigitify.com/terms-of-use",
  "name": "Terms of Use | Godigitify™ Legal Terms & Conditions",
  "description":
    "Official terms of use governing access to Godigitify™ digital products, consulting engagements, and website software services.",
  "publisher": {
    "@type": "Corporation",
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

