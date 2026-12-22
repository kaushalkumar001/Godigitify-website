import type { Metadata } from "next";
import { GEO_META_TAGS, SITE_URL, buildLanguageAlternates } from "../../lib/seo-geo";

const TITLE = "Industries We Support | Godigitify";
const DESCRIPTION =
  "Explore how Godigitify connects brand, digital experience, software and growth systems for education, D2C and B2B businesses.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: buildLanguageAlternates("/industries"),
  other: GEO_META_TAGS,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/industries`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [{ url: "/logo/GodigitifyColoredLogo.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/logo/GodigitifyColoredLogo.png"] },
};

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
