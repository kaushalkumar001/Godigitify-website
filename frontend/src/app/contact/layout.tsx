import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology Consulting Contact & Advisory | Godigitify™",
  description:
    "Contact Godigitify's technology consulting team to schedule an architecture advisory, request a proposal, or build custom enterprise software and AI systems.",
  keywords: [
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
    title: "Technology Consulting Contact & Advisory | Godigitify™",
    description:
      "Contact Godigitify's technology consulting team to schedule an architecture advisory, request a proposal, or build custom enterprise software and AI systems.",
    url: "https://godigitify.com/contact",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Technology Consulting Contact & Advisory.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Consulting Contact & Advisory | Godigitify™",
    description:
      "Contact Godigitify's technology consulting team to schedule an architecture advisory, request a proposal, or build custom enterprise software and AI systems.",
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
      "name": "Technology Consulting Contact & Advisory | Godigitify™",
      "description":
        "Contact Godigitify's technology consulting team to schedule an architecture advisory, request a proposal, or build custom enterprise software and AI systems.",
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
      <div className="sr-only">
        <h1>Let&apos;s Build What&apos;s Next. Get In Touch With Our Engineering Team.</h1>
        <h2>Request technical consultation, whitepapers, or enterprise advisory tailored to your roadmap.</h2>
      </div>
      {children}
    </>
  );
}

