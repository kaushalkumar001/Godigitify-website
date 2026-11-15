import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import GlobalLayout from "./_components/GlobalLayout";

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
    default: "Technology Consulting & AI Services in Chandigarh, Mohali | Godigitify™",
    template: "%s",
  },
  description:
    "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation & software engineering in Chandigarh & Mohali.",
  keywords: [
    "technology consulting in chandigarh",
    "technology consulting in mohali",
    "digital products studio and AI web platforms in chandigarh",
    "digital products studio and AI web platforms in mohali",
    "enterprise digital solutions, cloud and AI automation in chandigarh",
    "enterprise digital solutions, cloud and AI automation in mohali",
    "AI company in chandigarh",
    "AI company in mohali",
    "software development company in chandigarh",
    "software development company in mohali",
    "IT consulting company in chandigarh",
    "IT company in mohali",
    "digital engineering services in chandigarh mohali",
    "autonomous AI workflows chandigarh",
    "custom software development chandigarh",
    "Next.js web development chandigarh mohali",
    "enterprise AI solutions in chandigarh mohali",
    "technology services and consulting company in chandigarh",
    "technology services and consulting company in mohali",
    "Godigitify",
    "Godigitify Technologies",
    "we digitify possibilities",
  ],
  authors: [{ name: "Godigitify Technologies", url: "https://godigitify.com" }],
  creator: "Godigitify Technologies",
  publisher: "Godigitify Technologies",
  alternates: {
    canonical: "https://godigitify.com",
  },
  openGraph: {
    title: "Technology Consulting & AI Services in Chandigarh, Mohali | Godigitify™",
    description:
      "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation & software engineering in Chandigarh & Mohali.",
    url: "https://godigitify.com",
    siteName: "Godigitify™",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Technology Consulting, AI & Digital Engineering Services in Chandigarh & Mohali.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Consulting & AI Services in Chandigarh, Mohali | Godigitify™",
    description:
      "Partner with Godigitify™ for enterprise technology consulting, autonomous AI workflows, digital transformation & software engineering in Chandigarh & Mohali.",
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
  "@id": "https://godigitify.com/#organization",
  "name": "Godigitify™",
  "legalName": "Godigitify Technologies",
  "alternateName": ["Godigitify", "Godigitify LLP", "Godigitify Consulting"],
  "slogan": "We Digitify Possibilities. Ideas Into Intelligent Growth.",
  "description":
    "Godigitify™ is a technology consulting and digital engineering firm based in Chandigarh & Mohali, combining artificial intelligence, software craftsmanship, and cloud architecture to build scalable systems for modern enterprises.",
  "url": "https://godigitify.com",
  "logo": "https://godigitify.com/logo/GodigitifyColoredLogo.png",
  "image": "https://godigitify.com/logo/GodigitifyColoredLogo.png",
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
  "areaServed": [
    { "@type": "City", "name": "Chandigarh" },
    { "@type": "City", "name": "Mohali" },
    { "@type": "City", "name": "Panchkula" },
    { "@type": "City", "name": "Zirakpur" },
    { "@type": "Country", "name": "India" },
    { "@type": "AdministrativeArea", "name": "Global" }
  ],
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
    "areaServed": ["IN", "US", "Global"],
    "availableLanguage": ["English", "Hindi", "Punjabi"]
  }
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Godigitify™",
  "url": "https://godigitify.com",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className={`${clarkson.className} min-h-screen flex flex-col bg-black text-neutral-100 antialiased`}>
        <GlobalLayout>{children}</GlobalLayout>
      </body>
    </html>
  );
}
