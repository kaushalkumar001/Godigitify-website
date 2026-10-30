import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights & Technical Publications | Godigitify™ Intelligence",
  description:
    "Deep dives, research whitepapers, and engineering tear-downs on autonomous multi-agent systems, data pipelines, and scalable enterprise architecture.",
  alternates: {
    canonical: "https://godigitify.com/insights",
  },
  openGraph: {
    title: "Insights & Technical Publications | Godigitify™ Intelligence",
    description:
      "Deep dives, research whitepapers, and engineering tear-downs on autonomous multi-agent systems, data pipelines, and scalable enterprise architecture.",
    url: "https://godigitify.com/insights",
  },
};

export default function InsightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

