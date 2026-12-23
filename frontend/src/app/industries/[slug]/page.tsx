import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Plus } from "lucide-react";
import { INDUSTRIES } from "../industriesData";
import { INDUSTRY_PAGES } from "../industryPages";
import IndustryStory from "../_components/IndustryStory";
import IndustryWork from "../_components/IndustryWork";
import { AREA_SERVED_ENTITIES, GEO_META_TAGS, ORG_ID, SITE_URL, buildLanguageAlternates } from "../../../lib/seo-geo";

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = INDUSTRY_PAGES[slug];
  if (!page) return {};
  const { metaTitle: title, metaDescription: description } = page;
  const path = `/industries/${slug}`;
  return {
    title,
    description,
    alternates: buildLanguageAlternates(path),
    other: GEO_META_TAGS,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      locale: "en_IN",
      alternateLocale: ["en_US"],
      type: "website",
      images: [{ url: "/logo/GodigitifyColoredLogo.png", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/logo/GodigitifyColoredLogo.png"] },
  };
}

const WRAP = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";
const H2 = "text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-tight leading-[1.12] text-balance";

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const index = INDUSTRIES.findIndex((i) => i.slug === slug);
  const industry = INDUSTRIES[index];
  const page = INDUSTRY_PAGES[slug];
  if (!industry || !page) notFound();
  const next = INDUSTRIES[(index + 1) % INDUSTRIES.length];
  const contactHref = `/contact?industry=${encodeURIComponent(industry.short)}`;
  const url = `${SITE_URL}/industries/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE_URL}/industries` },
          { "@type": "ListItem", position: 3, name: industry.name, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.metaTitle.split(" | ")[0],
        description: page.metaDescription,
        serviceType: `Software development for ${industry.name}`,
        provider: { "@id": ORG_ID },
        areaServed: AREA_SERVED_ENTITIES,
        url,
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const links = [
    { title: "Services", items: industry.services, notes: page.services },
    { title: "Solutions", items: industry.solutions, notes: page.solutions },
  ];

  return (
    <div className="bg-white text-neutral-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <IndustryStory
        slug={slug}
        name={industry.name}
        short={industry.short}
        headline={page.headline}
        lede={page.lede}
        stages={page.stages}
      />

      {/* Problems and responses */}
      <section className="py-20 lg:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} max-w-3xl`}>{page.problemsTitle}</h2>
          <dl className="mt-10 lg:mt-14 border-t border-neutral-950">
            {page.problems.map((p) => (
              <div key={p.problem} className="grid lg:grid-cols-2 gap-x-12 gap-y-2 py-6 lg:py-8 border-b border-neutral-200">
                <dt className="text-lg lg:text-[22px] leading-snug text-neutral-500">{p.problem}</dt>
                <dd className="text-lg lg:text-[22px] leading-snug font-medium text-[#47216B]">{p.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What we build */}
      <section id="what-we-build" className="py-20 lg:py-28 bg-[#F4F6F9] scroll-mt-16">
        <div className={`${WRAP} grid lg:grid-cols-12 gap-10 lg:gap-12`}>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className={H2}>What we build for {industry.short === "Fintech & BFSI" ? "financial services" : industry.short.toLowerCase()}</h2>
              <p className="mt-5 text-base text-neutral-700 leading-relaxed max-w-[42ch]">
                Start with one of these or combine several. Each is scoped, built and supported by the same team.
              </p>
            </div>
          </div>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-neutral-200 border border-neutral-200">
            {page.builds.map((b) => (
              <li key={b.title} className="bg-white p-7 lg:p-9">
                <h3 className="text-xl lg:text-[22px] font-medium tracking-tight">{b.title}</h3>
                <p className="mt-2.5 text-[15px] lg:text-base text-neutral-600 leading-relaxed">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* This sector's own projects, if there are any */}
      <IndustryWork slug={slug} short={industry.short} />

      {/* Services and solutions mapped to the sector */}
      <section className="py-20 lg:py-28 bg-[#0B1F3A] text-white">
        <div className={WRAP}>
          <h2 className={`${H2} max-w-3xl`}>The services and solutions behind it</h2>
          <div className="mt-10 lg:mt-14 grid lg:grid-cols-2 gap-12 lg:gap-16">
            {links.map((col) => (
              <div key={col.title}>
                <h3 className="text-lg font-medium text-[#C9B6F2] pb-4 border-b border-white/25">{col.title}</h3>
                <ul>
                  {col.items.map((it) => (
                    <li key={it.href} className="border-b border-white/15">
                      <Link href={it.href} className="group flex items-start justify-between gap-6 py-6">
                        <span>
                          <span className="block text-xl lg:text-2xl font-medium tracking-tight group-hover:text-[#C9B6F2] transition-colors">
                            {it.label}
                          </span>
                          {col.notes[it.href] && (
                            <span className="block mt-1.5 text-[15px] text-white/70">{col.notes[it.href]}</span>
                          )}
                        </span>
                        <ArrowUpRight className="w-5 h-5 mt-1.5 shrink-0 text-white/50 group-hover:text-[#C9B6F2] transition-colors" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-20 lg:py-24 border-b border-neutral-200">
        <div className={`${WRAP} grid lg:grid-cols-12 gap-10 lg:gap-12`}>
          <h2 className="lg:col-span-4 text-2xl sm:text-3xl font-medium tracking-tight leading-tight text-balance">
            Standards and rules we design around
          </h2>
          <dl className="lg:col-span-8 grid sm:grid-cols-2 gap-x-12">
            {page.standards.map((s) => (
              <div key={s.name} className="flex items-baseline justify-between gap-6 py-4 border-b border-neutral-200">
                <dt className="text-lg font-medium shrink-0">{s.name}</dt>
                <dd className="text-[15px] text-neutral-600 text-right">{s.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28">
        <div className={`${WRAP} grid lg:grid-cols-12 gap-10 lg:gap-12`}>
          <h2 className={`lg:col-span-4 ${H2}`}>Questions we get asked</h2>
          <div className="lg:col-span-8 border-t border-neutral-950">
            {page.faqs.map((f) => (
              <details key={f.q} className="group border-b border-neutral-200">
                <summary className="flex items-start justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:text-[#47216B] transition-colors">
                  <span className="text-lg lg:text-xl font-medium tracking-tight">{f.q}</span>
                  <Plus className="w-5 h-5 mt-1 shrink-0 text-[#5B2D90] transition-transform duration-200 group-open:rotate-45" aria-hidden />
                </summary>
                <p className="pb-7 pr-10 text-base text-neutral-700 leading-relaxed max-w-[68ch]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact and next sector */}
      <section className="grid lg:grid-cols-3">
        <div className="lg:col-span-2 bg-[#47216B] text-white px-4 sm:px-6 lg:pl-8 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12 py-16 lg:py-24">
          <h2 className={`${H2} max-w-2xl`}>Tell us what is slowing your team down</h2>
          <p className="mt-5 text-base lg:text-lg text-white/80 leading-relaxed max-w-[52ch]">
            A short call is enough to work out whether we can help, what to build first and what it would involve.
          </p>
          <Link href={contactHref} className="mt-9 inline-flex items-center bg-white hover:bg-[#EFEAF6] text-[#47216B] font-semibold text-base px-7 py-4 transition-colors">
            Discuss your project
          </Link>
        </div>
        <Link href={`/industries/${next.slug}`} className="group bg-[#FFDECE] text-neutral-950 px-4 sm:px-6 lg:px-12 py-14 lg:py-24 flex flex-col justify-between gap-10">
          <span className="text-base text-neutral-700">Next industry</span>
          <span className="flex items-end justify-between gap-4">
            <span className="text-3xl lg:text-4xl font-medium tracking-tight leading-tight group-hover:text-[#47216B] transition-colors">{next.short}</span>
            <ArrowUpRight className="w-7 h-7 shrink-0 text-[#47216B] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
          </span>
        </Link>
      </section>
    </div>
  );
}
