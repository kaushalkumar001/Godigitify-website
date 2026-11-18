import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology Insights & AI Research | Godigitify™ Chandigarh",
  description:
    "Read enterprise AI whitepapers, cloud architecture insights, and software engineering teardowns from Godigitify's research team in Chandigarh, India.",
  keywords: [
    "enterprise AI research chandigarh",
    "technology insights blog india",
    "software engineering whitepapers chandigarh",
    "AI tech trends mohali",
    "cloud architecture blueprints chandigarh",
    "technology insights and enterprise AI research",
    "AI and technology insights",
    "autonomous multi-agent frameworks",
    "enterprise LLM research",
    "multi agent AI frameworks for enterprise",
  ],
  alternates: {
    canonical: "https://godigitify.com/insights",
  },
  openGraph: {
    title: "Technology Insights & AI Research | Godigitify™ Chandigarh",
    description:
      "Read enterprise AI whitepapers, cloud architecture insights, and software engineering teardowns from Godigitify's research team in Chandigarh, India.",
    url: "https://godigitify.com/insights",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Technology Insights & AI Research in Chandigarh, India.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Insights & AI Research | Godigitify™ Chandigarh",
    description:
      "Read enterprise AI whitepapers, cloud architecture insights, and software engineering teardowns from Godigitify's research team in Chandigarh, India.",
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
      "name": "Technology Insights & AI Research | Godigitify™ Chandigarh",
      "description":
        "Read enterprise AI whitepapers, cloud architecture insights, and software engineering teardowns from Godigitify's research team in Chandigarh, India."
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/insights#breadcrumbs",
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
          "name": "Insights",
          "item": "https://godigitify.com/insights"
        }
      ]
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

