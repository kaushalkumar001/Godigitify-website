import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Launch Your Workspace in Minutes | Godigitify™ Studio",
  description:
    "Configure your digital workspace, select tailored design tokens, and launch your high-conversion site engine in 3 intuitive steps.",
  keywords: [
    "start digital project online",
    "scaffold website online",
    "digital studio onboarding",
    "custom domain setup",
    "booking engine setup",
    "AI website builder studio",
  ],
  alternates: {
    canonical: "https://godigitify.com/get-started",
  },
  openGraph: {
    title: "Launch Your Workspace in Minutes | Godigitify™ Studio",
    description:
      "Configure your digital workspace, select tailored design tokens, and launch your high-conversion site engine in 3 intuitive steps.",
    url: "https://godigitify.com/get-started",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Launch Your Workspace in Minutes | Godigitify™ Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Launch Your Workspace in Minutes | Godigitify™ Studio",
    description:
      "Configure your digital workspace, select tailored design tokens, and launch your high-conversion site engine in 3 intuitive steps.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdGetStarted = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/get-started#webpage",
      "url": "https://godigitify.com/get-started",
      "name": "Launch Your Workspace in Minutes | Godigitify™ Studio",
      "description":
        "Configure your digital workspace, select tailored design tokens, and launch your high-conversion site engine in 3 intuitive steps."
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://godigitify.com/get-started#softwareapplication",
      "name": "Godigitify Studio 2.0",
      "operatingSystem": "Web-based",
      "applicationCategory": "DesignApplication, BusinessApplication",
      "description":
        "Autonomous website generator, multi-channel commerce platform, and real-time design token canvas.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    }
  ]
};

export default function GetStartedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGetStarted) }}
      />
      <div className="sr-only">
        <h1>Scaffold Your Digital Experience in 3 Fast Steps.</h1>
        <h2>From vision to deployed live workspace with automated booking, checkout, and AI copy generation.</h2>
      </div>
      {children}
    </>
  );
}

