import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "../workData";
import WorkPreview from "./WorkPreview";

/** One project: preview on one side, details on the other. */
export default function ProjectRow({ project, flip = false, first = false }: { project: Project; flip?: boolean; first?: boolean }) {
  return (
    <article id={project.slug} className="group scroll-mt-40 grid lg:grid-cols-12 gap-7 lg:gap-14 items-center py-12 lg:py-20 border-b border-neutral-200 last:border-b-0">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <Link href={`/our-work/${project.slug}`} tabIndex={-1} aria-hidden className="block">
          <WorkPreview project={project} priority={first} />
        </Link>
      </div>
      <div className="lg:col-span-5">
        <p className="text-base text-[#5B2D90] font-medium">{project.kind}</p>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-tight leading-[1.1] text-balance">{project.name}</h2>
        <p className="mt-4 text-base lg:text-lg text-neutral-700 leading-relaxed max-w-[48ch]">{project.summary}</p>
        {project.includes && (
          <ul className="mt-6 border-t border-neutral-300 max-w-[52ch]">
            {project.includes.map((item) => (
              <li key={item} className="py-2.5 border-b border-neutral-200 text-[15px] text-neutral-800">
                {item}
              </li>
            ))}
          </ul>
        )}
        {project.quote && (
          <blockquote className="mt-6 max-w-[48ch]">
            <p className="text-lg font-medium leading-snug text-[#47216B]">“{project.quote.text}”</p>
            <footer className="mt-2 text-sm text-neutral-600">
              {project.quote.name}, {project.quote.role}
            </footer>
          </blockquote>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={`/our-work/${project.slug}`}
            className="inline-flex items-center gap-2 bg-[#47216B] hover:bg-[#361952] text-white font-semibold text-[15px] px-6 py-3.5 transition-colors"
          >
            Case study
            <span className="sr-only">: {project.name}</span>
            <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-neutral-400 hover:border-[#47216B] hover:text-[#47216B] font-semibold text-[15px] px-6 py-3.5 transition-colors"
            >
              Visit website
              <ArrowUpRight className="w-4 h-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
