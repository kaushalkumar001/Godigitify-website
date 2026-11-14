import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI and Technology Insights & Whitepapers | Godigitify™",
  description:
    "Access AI and technology insights, research whitepapers, and engineering teardowns published by Godigitify's principal research and digital architecture group.",
  keywords: [
    "AI and technology insights",
    "autonomous multi-agent frameworks",
    "enterprise LLM research",
    "cloud modern trends",
    "data architecture whitepaper",
    "multi agent AI frameworks for enterprise",
    "replace legacy RPA with AI automation",
    "engineering insights research",
    "AI whitepapers",
    "enterprise architecture blueprints",
    "tech publications",
  ],
  alternates: {
    canonical: "https://godigitify.com/insights",
  },
  openGraph: {
    title: "AI and Technology Insights & Whitepapers | Godigitify™",
    description:
      "Access AI and technology insights, research whitepapers, and engineering teardowns published by Godigitify's principal research and digital architecture group.",
    url: "https://godigitify.com/insights",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — AI and Technology Insights & Whitepapers.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI and Technology Insights & Whitepapers | Godigitify™",
    description:
      "Access AI and technology insights, research whitepapers, and engineering teardowns published by Godigitify's principal research and digital architecture group.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdInsights = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://godigitify.com/insights#collectionpage",
      "url": "https://godigitify.com/insights",
      "name": "AI and Technology Insights & Whitepapers | Godigitify™",
      "description":
        "Access AI and technology insights, research whitepapers, and engineering teardowns published by Godigitify's principal research and digital architecture group."
    },
    {
      "@type": "Blog",
      "@id": "https://godigitify.com/insights#blog",
      "url": "https://godigitify.com/insights",
      "name": "Godigitify Engineering & AI Intelligence Publications",
      "publisher": {
        "@type": "Organization",
        "name": "Godigitify™",
        "url": "https://godigitify.com",
        "logo": "https://godigitify.com/logo/GodigitifyColoredLogo.png"
      }
    }
  ]
};

export default function InsightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdInsights) }}
      />
      <div className="sr-only">
        <h1>Engineering Insights, Research &amp; Digital Frontier Reports.</h1>
        <h2>Actionable architectural blueprints published by Godigitify&apos;s principal research group.</h2>
      </div>
      {children}
    </>
  );
}

