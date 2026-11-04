import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get In Touch | Schedule Architecture Advisory | Godigitify™",
  description:
    "Connect with Godigitify's principal architects to discuss technical implementations, custom software roadmaps, and autonomous AI system integration.",
  keywords: [
    "technology consulting contact",
    "schedule AI consultation",
    "request technical proposal",
    "Godigitify contact number",
    "enterprise inquiry",
    "enterprise workflow automation consulting",
  ],
  alternates: {
    canonical: "https://godigitify.com/contact",
  },
  openGraph: {
    title: "Get In Touch | Schedule Architecture Advisory | Godigitify™",
    description:
      "Connect with Godigitify's principal architects to discuss technical implementations, custom software roadmaps, and autonomous AI system integration.",
    url: "https://godigitify.com/contact",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Get In Touch | Schedule Architecture Advisory | Godigitify™",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Get In Touch | Schedule Architecture Advisory | Godigitify™",
    description:
      "Connect with Godigitify's principal architects to discuss technical implementations, custom software roadmaps, and autonomous AI system integration.",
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
      "name": "Godigitify™ Contact & Architecture Advisory",
      "description":
        "Connect with Godigitify's principal architects to discuss technical implementations, custom software roadmaps, and autonomous AI system integration.",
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

