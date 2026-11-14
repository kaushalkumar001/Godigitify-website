import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology Insights, Enterprise AI Research & Publications | Godigitify™",
  description:
    "Access architectural blueprints, peer-reviewed AI whitepapers, and engineering teardowns published by Godigitify's principal enterprise research group.",
  keywords: [
    "technology insights and enterprise AI research",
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
    title: "Technology Insights, Enterprise AI Research & Publications | Godigitify™",
    description:
      "Access architectural blueprints, peer-reviewed AI whitepapers, and engineering teardowns published by Godigitify's principal enterprise research group.",
    url: "https://godigitify.com/insights",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Technology Insights, Enterprise AI Research & Publications.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Insights, Enterprise AI Research & Publications | Godigitify™",
    description:
      "Access architectural blueprints, peer-reviewed AI whitepapers, and engineering teardowns published by Godigitify's principal enterprise research group.",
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
      "name": "Technology Insights, Enterprise AI Research & Publications | Godigitify™",
      "description":
        "Access architectural blueprints, peer-reviewed AI whitepapers, and engineering teardowns published by Godigitify's principal enterprise research group."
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
      {children}
    </>
  );
}

