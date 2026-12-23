"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { INSIGHTS, INSIGHT_TYPES, type Insight, type InsightType } from "../insightsData";
import InsightCover from "./InsightCover";

type Props = { onOpen: (item: Insight) => void };

const WRAP = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";
const H2 = "text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-tight leading-[1.12] text-balance";
const of = (type: InsightType) => INSIGHTS.filter((i) => i.type === type);
const typeName = (type: InsightType) => INSIGHT_TYPES.find((t) => t.key === type)!.one;

function Head({ id, title, text, dark = false }: { id: string; title: string; text: string; dark?: boolean }) {
  return (
    <div className="grid lg:grid-cols-12 gap-3 lg:gap-14 lg:items-end">
      <h2 id={id} className={`${H2} lg:col-span-7`}>
        {title}
      </h2>
      <p className={`lg:col-span-5 text-base lg:text-lg leading-relaxed ${dark ? "text-white/80" : "text-neutral-700"}`}>{text}</p>
    </div>
  );
}

function Reports({ onOpen }: Props) {
  return (
    <section id="report" aria-labelledby="report-title" className="scroll-mt-32 py-16 lg:py-24">
      <div className={WRAP}>
        <Head id="report-title" title="Reports" text="The wider picture on AI, cloud, data and security, for people planning the next year." />
        <ul className="mt-9 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-7 gap-y-10">
          {of("report").map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => onOpen(item)} className="group flex h-full w-full flex-col justify-start text-left cursor-pointer">
                <span className="block w-full overflow-hidden">
                  <InsightCover item={item} className="transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
                </span>
                <span className="mt-4 block text-[17px] lg:text-xl font-medium tracking-tight leading-snug group-hover:text-[#5B2D90] transition-colors">{item.title}</span>
                <span className="mt-1.5 block text-[15px] text-neutral-600">{item.date}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Phase 1: Establishing…" reads better next to a numeral without its own label */
const stepText = (line: string) => line.replace(/^(Phase|Step) \d+: /, "");

function Guides({ onOpen }: Props) {
  return (
    <section id="guide" aria-labelledby="guide-title" className="scroll-mt-32 bg-[#0B1F3A] text-white py-16 lg:py-24">
      <div className={WRAP}>
        <Head dark id="guide-title" title="Guides" text="Methods you can follow, each broken into three stages." />
        <div className="mt-9 lg:mt-14 border-b border-white/25">
          {of("guide").map((item) => (
            <article key={item.id} className="grid lg:grid-cols-12 gap-6 lg:gap-14 border-t border-white/25 py-9 lg:py-12">
              <div className="lg:col-span-5">
                <h3 className="text-2xl lg:text-[32px] font-medium tracking-tight leading-[1.15] text-balance">{item.title}</h3>
                <p className="mt-2 text-[15px] text-[#C9B6F2]">
                  {item.category}, {item.level?.toLowerCase()}
                </p>
                <button
                  type="button"
                  onClick={() => onOpen(item)}
                  className="mt-6 inline-flex items-center gap-2 border border-white/50 hover:bg-white hover:text-[#0B1F3A] font-semibold text-[15px] px-5 py-3 transition-colors cursor-pointer"
                >
                  Open guide
                  <span className="sr-only">: {item.title}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden />
                </button>
              </div>
              <ol className="lg:col-span-7 grid gap-5">
                {item.content.map((line, i) => (
                  <li key={line} className="grid grid-cols-[2.25rem_minmax(0,1fr)] text-base lg:text-lg leading-relaxed text-white/85">
                    <span className="font-medium text-[#C9B6F2] tabular-nums">{i + 1}</span>
                    {stepText(line)}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Articles({ onOpen }: Props) {
  const [lead, ...rest] = of("article");
  return (
    <section id="article" aria-labelledby="article-title" className="scroll-mt-32 py-16 lg:py-24">
      <div className={WRAP}>
        <Head id="article-title" title="Articles" text="Closer looks at one engineering problem at a time." />
        <div className="mt-9 lg:mt-14 grid lg:grid-cols-12 gap-10 lg:gap-14">
          <button type="button" onClick={() => onOpen(lead)} className="group lg:col-span-7 flex flex-col justify-start text-left cursor-pointer">
            <span className="block w-full overflow-hidden">
              <InsightCover item={lead} variant="art" className="aspect-[16/10] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
            </span>
            <span className="mt-6 block text-[28px] sm:text-4xl font-medium tracking-tight leading-[1.12] text-balance group-hover:text-[#5B2D90] transition-colors">{lead.title}</span>
            <span className="mt-3 block text-base lg:text-lg text-neutral-700 leading-relaxed max-w-[60ch]">{lead.desc}</span>
          </button>
          <ul className="lg:col-span-5 flex flex-col justify-between border-t border-neutral-300 lg:border-t-0">
            {rest.map((item) => (
              <li key={item.id} className="border-b border-neutral-300 last:border-b-0 lg:first:pt-0 py-6 lg:py-7">
                <button type="button" onClick={() => onOpen(item)} className="group grid w-full grid-cols-[96px_minmax(0,1fr)] sm:grid-cols-[132px_minmax(0,1fr)] gap-5 text-left cursor-pointer">
                  <InsightCover item={item} variant="art" className="aspect-square" />
                  <span>
                    <span className="block text-xl lg:text-[22px] font-medium tracking-tight leading-snug group-hover:text-[#5B2D90] transition-colors">{item.title}</span>
                    <span className="mt-2 text-[15px] text-neutral-700 leading-relaxed line-clamp-3">{item.desc}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Rows({ items, onOpen, showType = false }: Props & { items: Insight[]; showType?: boolean }) {
  return (
    <ul className="border-t border-neutral-400/70">
      {items.map((item) => (
        <li key={item.id} className="border-b border-neutral-400/70">
          <button type="button" onClick={() => onOpen(item)} className="group grid w-full lg:grid-cols-12 gap-x-14 gap-y-2 py-7 lg:py-9 text-left cursor-pointer">
            <span className="lg:col-span-2 text-[15px] lg:pt-1.5 text-neutral-700">{showType ? typeName(item.type) : item.date}</span>
            <span className="lg:col-span-9">
              <span className="block text-2xl lg:text-[30px] font-medium tracking-tight leading-[1.18] text-balance group-hover:text-[#5B2D90] transition-colors">{item.title}</span>
              <span className="mt-2.5 block text-base text-neutral-700 leading-relaxed max-w-[70ch]">{item.desc}</span>
            </span>
            <ArrowRight className="hidden lg:block w-6 h-6 mt-1.5 justify-self-end text-[#5B2D90] transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none" aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  );
}

function Blogs({ onOpen }: Props) {
  return (
    <section id="blog" aria-labelledby="blog-title" className="scroll-mt-32 bg-[#EFEAF6] py-16 lg:py-24">
      <div className={WRAP}>
        <Head id="blog-title" title="Blogs" text="Plain-language reads for founders and business leaders." />
        <div className="mt-9 lg:mt-14">
          <Rows items={of("blog")} onOpen={onOpen} />
        </div>
      </div>
    </section>
  );
}

export default function InsightsLibrary({ onOpen }: Props) {
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState<InsightType | null>(null);
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const searching = words.length > 0;
  const key = words.join(" ");
  const found = useMemo(
    () =>
      INSIGHTS.filter((i) => {
        const text = [i.title, i.desc, i.category, typeName(i.type), ...i.highlights, ...i.content].join(" ").toLowerCase();
        return key.split(" ").every((w) => text.includes(w));
      }),
    [key],
  );

  // mark the section being read
  useEffect(() => {
    if (searching) return;
    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id as InsightType);
          else setCurrent((c) => (c === e.target.id ? null : c));
        });
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    INSIGHT_TYPES.forEach(({ key: id }) => {
      const el = document.getElementById(id);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, [searching]);

  const go = (id: InsightType) => {
    setQuery("");
    window.history.replaceState(window.history.state, "", `#${id}`);
    // the sections return on the next frame when a search was open
    requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })));
  };

  return (
    <div id="library" className="scroll-mt-16 lg:scroll-mt-[72px]">
      <div className={`${WRAP} pt-14 lg:pt-20 pb-8 lg:pb-10 grid lg:grid-cols-12 gap-6 lg:gap-14 lg:items-center`}>
        <p className="lg:col-span-7 text-2xl lg:text-[32px] font-medium tracking-tight leading-tight text-balance">Find what you need, or read from the top.</p>
        <div className="lg:col-span-5 relative" role="search">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-600 pointer-events-none" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              // results appear below the field, so bring them into view as a search starts
              const library = document.getElementById("library");
              if (!query && library && Math.abs(library.getBoundingClientRect().top) > 160) library.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            placeholder="Search by topic, such as security"
            aria-label="Search insights"
            className="w-full border border-neutral-400 bg-white pl-12 pr-12 py-3.5 text-base placeholder:text-neutral-600 focus:outline-2 focus:outline-[#5B2D90] focus:outline-offset-0 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2.5 text-neutral-700 hover:text-[#47216B] cursor-pointer">
              <X className="w-5 h-5" aria-hidden />
            </button>
          )}
        </div>
      </div>

      <nav aria-label="Sections" className="sticky top-16 lg:top-[72px] z-30 bg-white border-y border-neutral-200">
        <div className={`${WRAP} overflow-x-auto no-scrollbar`}>
          <ul className="flex w-max gap-7 sm:gap-10">
            {INSIGHT_TYPES.map(({ key: id, many }) => {
              const on = !searching && current === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={on ? "location" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      go(id);
                    }}
                    className={`block py-4 text-[15px] sm:text-base border-b-2 transition-colors ${on ? "border-[#5B2D90] text-[#47216B] font-semibold" : "border-transparent text-neutral-600 hover:text-[#47216B]"}`}
                  >
                    {many}{" "}
                    <span className="ml-0.5 text-sm font-normal text-neutral-500 tabular-nums">{of(id).length}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <p className="sr-only" aria-live="polite">
        {searching ? `${found.length} ${found.length === 1 ? "result" : "results"}` : ""}
      </p>

      {searching ? (
        <section aria-label="Search results" className={`${WRAP} py-12 lg:py-16 min-h-[70vh]`}>
          <h2 className="text-2xl lg:text-3xl font-medium tracking-tight mb-7">
            {found.length ? `${found.length} ${found.length === 1 ? "result" : "results"} for “${query.trim()}”` : `Nothing found for “${query.trim()}”`}
          </h2>
          {found.length ? (
            <Rows items={found} onOpen={onOpen} showType />
          ) : (
            <p className="text-lg text-neutral-700">Try a broader word, such as AI, cloud, data or design.</p>
          )}
        </section>
      ) : (
        <>
          <Reports onOpen={onOpen} />
          <Guides onOpen={onOpen} />
          <Articles onOpen={onOpen} />
          <Blogs onOpen={onOpen} />
        </>
      )}
    </div>
  );
}
