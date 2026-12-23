import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../workData";
import { CASE_STUDIES, type Screen } from "../caseStudies";
import WorkPreview from "../_components/WorkPreview";
import { GEO_META_TAGS, ORG_ID, SITE_URL, buildLanguageAlternates } from "../../../lib/seo-geo";
import styles from "./case-study.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES[slug];
  if (!study) return {};
  const { metaTitle: title, metaDescription: description } = study;
  const path = `/our-work/${slug}`;
  const image = PROJECTS.find((p) => p.slug === slug)?.image ?? "/logo/GodigitifyColoredLogo.png";
  return {
    title,
    description,
    alternates: buildLanguageAlternates(path),
    other: GEO_META_TAGS,
    ...(study.draft ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url: `${SITE_URL}${path}`, locale: "en_IN", alternateLocale: ["en_US"], type: "article", images: [{ url: image, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const WRAP = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";
const H2 = "text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-tight leading-[1.12] text-balance";

function ScreenShot({ screen }: { screen: Screen }) {
  return (
    <div className={`${styles.rise} border border-neutral-300 bg-white overflow-hidden`}>
      <Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw" className="block w-full h-auto" />
    </div>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[index];
  const study = CASE_STUDIES[slug];
  if (!project || !study) notFound();
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const url = `${SITE_URL}/our-work/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Our Work", item: `${SITE_URL}/our-work` },
          { "@type": "ListItem", position: 3, name: project.name, item: url },
        ],
      },
      {
        "@type": "Article",
        "@id": `${url}#case-study`,
        headline: study.headline,
        description: study.metaDescription,
        url,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        about: { "@type": "CreativeWork", name: project.name, ...(project.url ? { url: project.url } : {}) },
        ...(project.image ? { image: `${SITE_URL}${project.image}` } : {}),
      },
    ],
  };

  return (
    <div className="bg-white text-neutral-950 overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* the colour stops part-way down the preview, so the screenshot sits across the edge */}
      <section className="relative text-white pt-24 lg:pt-32">
        <div className="absolute inset-x-0 top-0 bottom-[22vw] lg:bottom-56" style={{ background: study.color }} aria-hidden />
        <div className={`${WRAP} relative`}>
          <nav aria-label="Breadcrumb" className="text-[15px] text-white/80">
            <ol className="flex flex-wrap gap-x-2">
              <li>
                <Link href="/our-work" className="hover:text-white underline-offset-4 hover:underline">
                  Our Work
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page">{project.name}</li>
            </ol>
          </nav>
          <div className="mt-8 lg:mt-12 grid lg:grid-cols-12 gap-6 lg:gap-14 lg:items-end">
            <h1 className="lg:col-span-7 text-[clamp(2.35rem,5.4vw,4.5rem)] font-medium tracking-tight leading-[1.05] text-balance">{study.headline}</h1>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-[52ch]">{study.intro}</p>
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 bg-white hover:bg-[#EFEAF6] text-[#0B1F3A] font-semibold text-[15px] px-6 py-3.5 transition-colors">
                  Visit {project.name}
                  <ArrowUpRight className="w-4 h-4" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
          <div className={`mt-10 lg:mt-16 text-neutral-950 ${project.image ? "" : "border border-white/25"}`}>
            <WorkPreview project={project} priority large />
          </div>
        </div>
      </section>

      <section aria-label="Project facts" className={`${WRAP} pt-10 lg:pt-14`}>
        <dl className={`grid sm:grid-cols-2 gap-x-10 ${study.facts.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {study.facts.map(([k, v]) => (
            <div key={k} className="border-t border-neutral-300 py-4">
              <dt className="text-[15px] text-neutral-600">{k}</dt>
              <dd className="mt-1 text-lg font-medium leading-snug text-balance">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${WRAP} py-16 lg:py-28 grid lg:grid-cols-12 gap-8 lg:gap-14`}>
        <h2 className={`${H2} lg:col-span-5`}>{study.audienceTitle}</h2>
        <dl className="lg:col-span-7">
          {study.audiences.map(({ who, need }) => (
            <div key={who} className="grid sm:grid-cols-5 gap-x-8 gap-y-1.5 border-t border-neutral-300 last:border-b py-5 lg:py-6">
              <dt className="sm:col-span-2 text-xl font-medium tracking-tight">{who}</dt>
              <dd className="sm:col-span-3 text-base lg:text-lg text-neutral-700 leading-relaxed">{need}</dd>
            </div>
          ))}
        </dl>
      </section>

      {study.features.length > 0 && (
        <section aria-label="What we built" className="bg-[#F4F6F9]">
          <div className={WRAP}>
            {study.features.map((f, i) => (
              <article key={f.title} className="grid lg:grid-cols-12 gap-7 lg:gap-14 items-center py-14 lg:py-24 border-b border-neutral-300 last:border-b-0">
                <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <ScreenShot screen={f.screen} />
                </div>
                <div className="lg:col-span-5">
                  <h2 className="text-[28px] sm:text-4xl lg:text-[40px] font-medium tracking-tight leading-[1.12] text-balance">{f.title}</h2>
                  <p className="mt-4 text-base lg:text-lg text-neutral-700 leading-relaxed max-w-[50ch]">{f.text}</p>
                  <ul className="mt-6 border-t border-neutral-400/70 max-w-[52ch]">
                    {f.points.map((point) => (
                      <li key={point} className="py-2.5 border-b border-neutral-300 text-[15px] text-neutral-800">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {study.phone && (
        <section className="text-white overflow-hidden" style={{ background: study.color }}>
          <div className={`${WRAP} grid lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-16 lg:pt-20`}>
            <div className="lg:col-span-6 lg:pb-20">
              <h2 className={H2}>{study.phone.title}</h2>
              <p className="mt-5 text-base lg:text-lg text-white/85 leading-relaxed max-w-[48ch]">{study.phone.text}</p>
            </div>
            <div className="lg:col-span-6 flex justify-center">
              {/* the phone runs off the bottom edge of the band */}
              <div className="w-[min(74vw,330px)] h-[min(128vw,580px)] rounded-t-[42px] border-[9px] border-b-0 border-neutral-950 bg-neutral-950 overflow-hidden">
                <Image src={study.phone.screen.src} alt={study.phone.screen.alt} width={study.phone.screen.width} height={study.phone.screen.height} sizes="330px" className="block w-full h-auto rounded-t-[33px]" />
              </div>
            </div>
          </div>
        </section>
      )}

      {study.steps && (
        <section className={`${WRAP} pt-16 lg:pt-28`}>
          <h2 className={`${H2} max-w-3xl`}>{study.stepsTitle}</h2>
          <ol className={`mt-9 lg:mt-14 grid sm:grid-cols-2 gap-x-8 ${study.steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
            {study.steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-[#5B2D90] pt-4 pb-8">
                <span className="text-[15px] text-[#5B2D90] font-medium tabular-nums">{i + 1}</span>
                <h3 className="mt-1 text-xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-2 text-base text-neutral-700 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {project.quote && (
        <section className={`${WRAP} pt-16 lg:pt-28`}>
          <blockquote className="max-w-5xl">
            <p className="text-[26px] sm:text-4xl lg:text-[46px] font-medium tracking-tight leading-[1.2] text-[#47216B] text-balance">“{study.quote ?? project.quote.text}”</p>
            <footer className="mt-6 text-base lg:text-lg text-neutral-700">
              <span className="font-medium text-neutral-950">{project.quote.name}</span>, {project.quote.role}
            </footer>
          </blockquote>
        </section>
      )}

      {study.inside && (
        <section className={`${WRAP} ${study.draft ? "" : "pt-16 lg:pt-28"} pb-16 lg:pb-28 grid lg:grid-cols-12 gap-7 lg:gap-14`}>
          <h2 className={`${H2} lg:col-span-5`}>{study.insideTitle}</h2>
          <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10 content-start">
            {study.inside.map((item) => (
              <li key={item} className="border-t border-neutral-300 py-3.5 text-base lg:text-lg">
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {study.draft && (
        <section className="bg-[#EFEAF6]">
          <div className={`${WRAP} py-14 lg:py-20 grid lg:grid-cols-12 gap-6 lg:gap-14 items-end`}>
            <h2 className={`${H2} lg:col-span-7`}>See it in a walkthrough</h2>
            <div className="lg:col-span-5">
              <p className="text-base lg:text-lg text-neutral-700 leading-relaxed">We have not published screens of this project. Tell us what you need and we will take you through the parts that matter to you.</p>
              <Link href="/contact" className="mt-6 inline-flex items-center gap-2 bg-[#47216B] hover:bg-[#361952] text-white font-semibold text-[15px] px-6 py-3.5 transition-colors">
                Ask for a walkthrough
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      <nav aria-label="Next case study" className="border-t border-neutral-300">
        <Link href={`/our-work/${next.slug}`} className="group block">
          <div className={`${WRAP} py-12 lg:py-16 flex items-center justify-between gap-6`}>
            <span>
              <span className="block text-base text-neutral-600">Next case study</span>
              <span className="mt-1 block text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08] group-hover:text-[#5B2D90] transition-colors text-balance">{next.name}</span>
            </span>
            <ArrowRight className="w-8 h-8 lg:w-12 lg:h-12 shrink-0 transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#5B2D90] motion-reduce:transition-none" aria-hidden />
          </div>
        </Link>
      </nav>

      <section className="bg-[#47216B] text-white py-16 lg:py-24">
        <div className={`${WRAP} flex flex-col lg:flex-row lg:items-end justify-between gap-8`}>
          <h2 className={`${H2} max-w-2xl`}>Have something you want built?</h2>
          <Link href="/contact" className="self-start lg:self-auto shrink-0 bg-white hover:bg-[#EFEAF6] text-[#47216B] font-semibold text-base px-7 py-4 transition-colors">
            Discuss your project
          </Link>
        </div>
      </section>
    </div>
  );
}
