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
    default: "Technology Services and Consulting Company | Godigitify™",
    template: "%s",
  },
  description:
    "Godigitify™ is a premier technology services and consulting company delivering AI digital solutions, enterprise software development, and autonomous workflows.",
  keywords: [
    "technology services and consulting company",
    "enterprise technology consulting firm",
    "enterprise digital solutions and AI automation",
    "AI website builder and digital products",
    "AI digital solutions",
    "enterprise software development",
    "autonomous AI workflows",
    "digital transformation consulting",
    "custom software development company",
    "intelligent process automation",
    "autonomous agent development company",
    "enterprise AI consulting services",
    "data engineering pipelines",
    "Next.js web applications",
    "AI website builder studio",
    "cloud application modernization consulting",
    "software engineering careers AI",
    "AI and technology insights",
    "why choose Godigitify technology consulting",
    "technology consulting contact",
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
    title: "Technology Services and Consulting Company | Godigitify™",
    description:
      "Godigitify™ is a premier technology services and consulting company delivering AI digital solutions, enterprise software development, and autonomous workflows.",
    url: "https://godigitify.com",
    siteName: "Godigitify™",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Technology Services and Consulting Company.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Services and Consulting Company | Godigitify™",
    description:
      "Godigitify™ is a premier technology services and consulting company delivering AI digital solutions, enterprise software development, and autonomous workflows.",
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
  "@type": "Corporation",
  "name": "Godigitify™",
  "legalName": "Godigitify Technologies",
  "slogan": "We Digitify Possibilities. Ideas Into Intelligent Growth.",
  "description":
    "Godigitify™ is a technology services and consulting company that combines AI, innovation, and engineering to deliver smart digital solutions for complex business challenges.",
  "url": "https://godigitify.com",
  "logo": "https://godigitify.com/logo/GodigitifyColoredLogo.png",
  "sameAs": [
    "https://www.linkedin.com/company/godigitifyofficial/posts/",
    "https://x.com/godigitify",
    "https://www.facebook.com/godigitify/",
    "https://youtube.com/@godigitify",
    "https://www.instagram.com/godigitify/"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-800-GODIGIT",
    "contactType": "sales",
    "email": "hello@godigitify.com",
    "availableLanguage": ["English"]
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
