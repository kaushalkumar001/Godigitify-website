import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getIndustryWork } from "../../our-work/industryWork";
import ProjectRow from "../../our-work/_components/ProjectRow";

/** This sector's own projects, laid out as on /our-work. Renders nothing when there are none. */
export default function IndustryWork({ slug, short }: { slug: string; short: string }) {
  const projects = getIndustryWork(slug);
  if (!projects.length) return null;
  return (
    <section id="work" aria-labelledby="work-title" className="pt-20 lg:pt-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <h2 id="work-title" className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-tight leading-[1.12] text-balance">
            Our work in {short.toLowerCase()}
          </h2>
          <Link href="/our-work" className="shrink-0 inline-flex items-center gap-2 font-semibold text-[#5B2D90] hover:text-[#361952] transition-colors">
            See all our work
            <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
        {projects.map((p, i) => (
          <ProjectRow key={p.slug} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
