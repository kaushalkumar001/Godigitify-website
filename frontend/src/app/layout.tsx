import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import GlobalLayout from "./_components/GlobalLayout";
import {
  AREA_SERVED_ENTITIES,
  GEO_META_TAGS,
  GOOGLE_MAPS_URL,
  LOCAL_BUSINESS_ID,
  LOGO_URL,
  OPENING_HOURS_SPEC,
  ORG_ID,
  PRIMARY_ADDRESS,
  PRIMARY_GEO,
  SITE_URL,
  TRICITY_SERVICE_AREA,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../lib/seo-geo";

import { Anton } from "next/font/google";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const clarkson = localFont({
  src: [
    {
      path: "../../public/fonts/clarkson-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/clarkson-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/clarkson-500.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-clarkson",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://godigitify.com"),
  title: {
    default: "Godigitify™ - We Digitify Possibilities",
    template: "%s",
  },
  description:
    "Godigitify™ — recognized among the best IT companies in Chandigarh & Mohali for enterprise technology consulting, autonomous AI, and digital engineering.",
  keywords: [
    "technology consulting and AI services",
    "best IT company in chandigarh",
    "best IT company in mohali",
    "top IT company in chandigarh",
    "top IT company in mohali",
    "technology consulting in chandigarh",
    "technology consulting in mohali",
    "enterprise digital solutions",
    "AI company in chandigarh",
    "AI company in mohali",
    "software development company in chandigarh",
    "software development company in mohali",
    "IT consulting company in chandigarh",
    "IT company in mohali",
    "digital products studio and AI web platforms",
    "autonomous AI workflows",
    "custom software development",
    "Next.js web development",
    "enterprise AI solutions",
    "Godigitify",
    "Godigitify Technologies",
    "we digitify possibilities",
  ],
  authors: [{ name: "Godigitify Technologies", url: "https://godigitify.com" }],
  creator: "Godigitify Technologies",
  publisher: "Godigitify Technologies",
  alternates: buildLanguageAlternates(),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Godigitify™ - We Digitify Possibilities",
    description:
      "Godigitify™ is an enterprise technology consulting, autonomous AI, and digital engineering firm delivering smart digital solutions in Chandigarh, Mohali & globally.",
    url: SITE_URL,
    siteName: "Godigitify™",
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ - We Digitify Possibilities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Godigitify™ - We Digitify Possibilities",
    description:
      "Godigitify™ is an enterprise technology consulting, autonomous AI, and digital engineering firm delivering smart digital solutions in Chandigarh, Mohali & globally.",
    site: "@godigitify",
    creator: "@godigitify",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo/favicon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/logo/favicon.png",
    apple: [
      { url: "/logo/favicon.png", type: "image/png" },
    ],
  },
};

const jsonLdCorporation = {
  "@context": "https://schema.org",
  "@type": ["Organization", "Corporation"],
  "@id": ORG_ID,
  "name": "Godigitify™",
  "legalName": "Godigitify Technologies",
  "alternateName": ["Godigitify", "Godigitify LLP", "Godigitify Consulting"],
  "slogan": "We Digitify Possibilities. Ideas Into Intelligent Growth.",
  "description":
    "Godigitify™ is a technology consulting and digital engineering firm based in Chandigarh & Mohali, combining artificial intelligence, software craftsmanship, and cloud architecture to build scalable systems for modern enterprises.",
  "url": SITE_URL,
  "logo": LOGO_URL,
  "image": LOGO_URL,
  "hasMap": GOOGLE_MAPS_URL,
  "address": PRIMARY_ADDRESS,
  "geo": PRIMARY_GEO,
  "serviceArea": TRICITY_SERVICE_AREA,
  "areaServed": AREA_SERVED_ENTITIES,
  "sameAs": [
    "https://www.linkedin.com/company/godigitifyofficial/posts/",
    "https://x.com/godigitify",
    "https://www.facebook.com/godigitify/",
    "https://youtube.com/@godigitify",
    "https://www.instagram.com/godigitify/"
  ],
  "knowsAbout": [
    "Artificial Intelligence",
    "Autonomous AI Agents",
    "Enterprise Software Engineering",
    "Cloud Architecture & Modernization",
    "Digital Transformation Consulting",
    "Next.js & TypeScript Web Applications",
    "Real-Time Data Pipelines & Analytics",
    "Intelligent Process Automation",
    "DevSecOps & Kubernetes Engineering"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Godigitify Enterprise Capabilities",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Enterprise Digital Solutions, Cloud & AI Automation in Chandigarh & Mohali",
          "url": "https://godigitify.com/solutions"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Digital Products Studio and AI Web Platforms in Chandigarh & Mohali",
          "url": "https://godigitify.com/products"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Enterprise Architecture & Technology Advisory Office Chandigarh",
          "url": "https://godigitify.com/contact"
        }
      }
    ]
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-9341594849",
    "contactType": "sales",
    "email": "hello@godigitify.com",
    "areaServed": ["IN", "US", "GB", "CA", "AU", "SG", "AE"],
    "availableLanguage": ["English", "Hindi", "Punjabi"]
  }
};

const jsonLdLocalBusiness = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": LOCAL_BUSINESS_ID,
  "name": "Godigitify™ — Technology Consulting & AI Studio (Chandigarh & Mohali)",
  "description":
    "Godigitify™ is a top-rated IT company in Chandigarh and Mohali specializing in enterprise technology consulting, autonomous AI workflows, Next.js web platforms, and cloud engineering.",
  "url": SITE_URL,
  "logo": LOGO_URL,
  "image": LOGO_URL,
  "telephone": "+91-9341594849",
  "email": "hello@godigitify.com",
  "priceRange": "$$$$",
  "hasMap": GOOGLE_MAPS_URL,
  "parentOrganization": { "@id": ORG_ID },
  "address": PRIMARY_ADDRESS,
  "geo": PRIMARY_GEO,
  "serviceArea": TRICITY_SERVICE_AREA,
  "areaServed": AREA_SERVED_ENTITIES,
  "openingHoursSpecification": OPENING_HOURS_SPEC,
  "sameAs": [
    "https://www.linkedin.com/company/godigitifyofficial/posts/",
    "https://x.com/godigitify",
    "https://www.facebook.com/godigitify/",
    "https://youtube.com/@godigitify",
    "https://www.instagram.com/godigitify/"
  ]
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  "name": "Godigitify™",
  "url": SITE_URL,
  "inLanguage": "en-IN",
  "publisher": { "@id": ORG_ID },
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://godigitify.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${clarkson.variable} ${anton.variable} ${clarkson.className} dark bg-black text-white`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCorporation) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocalBusiness) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className={`${clarkson.className} min-h-screen flex flex-col bg-black text-neutral-100 antialiased`}>
        <GlobalLayout>{children}</GlobalLayout>
      </body>
    </html>
  );
}
