import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import WorkGallery from "./_components/WorkGallery";
import WorkOpener, { type OpenerItem } from "./_components/WorkOpener";
import { CASE_STUDIES } from "./caseStudies";
import { PROJECTS, TEDX } from "./workData";
import { GEO_META_TAGS, ORG_ID, SITE_URL, buildLanguageAlternates } from "../../lib/seo-geo";

const TITLE = "Our Work: Websites, Platforms & Events | Godigitify";
const DESCRIPTION =
  "Websites, learning platforms, school software and events by Godigitify, including SVIET, SALCI, Techlearns, Alliance International School and TEDx SVIET.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: buildLanguageAlternates("/our-work"),
  other: GEO_META_TAGS,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/our-work`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [{ url: "/logo/GodigitifyColoredLogo.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/logo/GodigitifyColoredLogo.png"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Our Work",
  description: DESCRIPTION,
  url: `${SITE_URL}/our-work`,
  publisher: { "@id": ORG_ID },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "CreativeWork", name: p.name, description: p.summary, url: `${SITE_URL}/our-work/${p.slug}` },
    })),
  },
};

/** the projects with a real screen, plus the event */
const OPENER: OpenerItem[] = [
  ...PROJECTS.flatMap((p) =>
    p.image ? [{ name: p.name, kind: p.kind, image: p.image, color: CASE_STUDIES[p.slug].color, href: `/our-work/${p.slug}`, cta: "Case study", url: p.url }] : [],
  ),
  { name: TEDX.name, kind: "Event", image: TEDX.image, color: "#8F1D1D", href: "#events", cta: "Event details", url: TEDX.url },
];

export default function OurWorkPage() {
  return (
    <div className="bg-white text-neutral-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative pt-28 lg:pt-32">
        {/* the colour ends part-way down the panels */}
        <div className="absolute inset-x-0 top-0 bottom-40 lg:bottom-56 bg-[#EFEAF6]" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-14 lg:items-end">
            <h1 className="lg:col-span-7 text-[clamp(2.75rem,7.2vw,6.5rem)] font-medium tracking-tight leading-[0.98]">
              Work you can <span className="block text-[#5B2D90]">open and try</span>
            </h1>
            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-lg lg:text-xl text-neutral-700 leading-relaxed max-w-[46ch]">
                College and school websites, learning platforms, business software and events. Most of them are live, so click through and judge for yourself.
              </p>
              <a href="#projects" className="mt-5 inline-flex items-center gap-2 font-semibold text-[#47216B] underline underline-offset-[6px] decoration-1 hover:decoration-2">
                See all work
                <ArrowDown className="w-4 h-4" aria-hidden />
              </a>
            </div>
          </div>
          <div className="mt-9 lg:mt-12 mb-14 lg:mb-20 @container">
            <WorkOpener items={OPENER} />
          </div>
        </div>
      </section>

      <WorkGallery />

      <section className="bg-[#47216B] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-tight leading-[1.12] max-w-2xl text-balance">
            Have something you want built?
          </h2>
          <Link href="/contact" className="self-start lg:self-auto shrink-0 bg-white hover:bg-[#EFEAF6] text-[#47216B] font-semibold text-base px-7 py-4 transition-colors">
            Discuss your project
          </Link>
        </div>
      </section>
    </div>
  );
}
