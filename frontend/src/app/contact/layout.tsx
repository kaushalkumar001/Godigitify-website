import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Godigitify™ | Tech Consulting in Chandigarh & Mohali",
  description:
    "Contact Godigitify's technology consulting office in Chandigarh & Mohali (Zirakpur). Schedule an AI consultation or request enterprise software proposals.",
  keywords: [
    "IT company in chandigarh contact number",
    "software company in mohali contact",
    "technology consulting in chandigarh contact",
    "hire AI developers in chandigarh",
    "hire software developers in mohali",
    "Godigitify office chandigarh mohali zirakpur",
    "technology advisory booking chandigarh",
    "software architecture consultation mohali",
    "technology advisory and architecture consulting",
    "technology consulting contact",
    "schedule AI consultation",
    "request technical proposal",
  ],
  alternates: {
    canonical: "https://godigitify.com/contact",
  },
  openGraph: {
    title: "Contact Godigitify™ | Tech Consulting in Chandigarh & Mohali",
    description:
      "Contact Godigitify's technology consulting office in Chandigarh & Mohali (Zirakpur). Schedule an AI consultation or request enterprise software proposals.",
    url: "https://godigitify.com/contact",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Tech Consulting Office in Chandigarh & Mohali.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Godigitify™ | Tech Consulting in Chandigarh & Mohali",
    description:
      "Contact Godigitify's technology consulting office in Chandigarh & Mohali (Zirakpur). Schedule an AI consultation or request enterprise software proposals.",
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
      "name": "Contact Godigitify™ | Tech Consulting in Chandigarh & Mohali",
      "description":
        "Contact Godigitify's technology consulting office in Chandigarh & Mohali (Zirakpur). Schedule an AI consultation or request enterprise software proposals."
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/contact#breadcrumbs",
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
          "name": "Contact",
          "item": "https://godigitify.com/contact"
        }
      ]
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://godigitify.com/#localbusiness",
      "name": "Godigitify™ — Technology Consulting & Digital Engineering",
      "image": "https://godigitify.com/logo/GodigitifyColoredLogo.png",
      "telephone": "+91-9341594849",
      "email": "hello@godigitify.com",
      "url": "https://godigitify.com",
      "priceRange": "$$$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Office 211, Second Floor, Orbit Signature Walk, VIP Road",
        "addressLocality": "Zirakpur, Chandigarh",
        "addressRegion": "Punjab",
        "postalCode": "140603",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "30.6425",
        "longitude": "76.8173"
      },
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "India", "Global"]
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

