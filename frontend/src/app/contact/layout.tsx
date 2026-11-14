import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Godigitify™ | Technology Advisory & Architecture Consulting",
  description:
    "Connect with Godigitify's principal technology consultants and architects to schedule an advisory session, request an RFP proposal, or scope custom software.",
  keywords: [
    "technology advisory and architecture consulting",
    "technology consulting contact",
    "schedule AI consultation",
    "request technical proposal",
    "Godigitify contact number",
    "enterprise inquiry",
    "technology advisory booking",
    "software architecture consultation",
  ],
  alternates: {
    canonical: "https://godigitify.com/contact",
  },
  openGraph: {
    title: "Contact Godigitify™ | Technology Advisory & Architecture Consulting",
    description:
      "Connect with Godigitify's principal technology consultants and architects to schedule an advisory session, request an RFP proposal, or scope custom software.",
    url: "https://godigitify.com/contact",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Technology Advisory & Architecture Consulting.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Godigitify™ | Technology Advisory & Architecture Consulting",
    description:
      "Connect with Godigitify's principal technology consultants and architects to schedule an advisory session, request an RFP proposal, or scope custom software.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdContact = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://godigitify.com/contact#contactpage",
      "url": "https://godigitify.com/contact",
      "name": "Contact Godigitify™ | Technology Advisory & Architecture Consulting",
      "description":
        "Connect with Godigitify's principal technology consultants and architects to schedule an advisory session, request an RFP proposal, or scope custom software.",
      "mainEntity": {
        "@type": "LocalBusiness",
        "@id": "https://godigitify.com/#localbusiness",
        "name": "Godigitify™",
        "image": "https://godigitify.com/logo/GodigitifyColoredLogo.png",
        "telephone": "+1-800-GODIGIT",
        "email": "hello@godigitify.com",
        "url": "https://godigitify.com",
        "priceRange": "$$$$",
        "openingHours": "Mo-Fr 09:00-18:00",
        "areaServed": "Global"
      }
    }
  ]
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdContact) }}
      />
      {children}
    </>
  );
}

