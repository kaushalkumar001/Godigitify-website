"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, TEDX, WORK_FILTERS, type WorkFilter } from "../workData";
import ProjectRow from "./ProjectRow";

const WRAP = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";
const count = (key: WorkFilter | "all") =>
  key === "events" ? 1 : key === "all" ? PROJECTS.length + 1 : PROJECTS.filter((p) => p.tags.includes(key)).length;

function RealEstatePanel() {
  return (
    <div className="group py-12 lg:py-20 grid lg:grid-cols-12 gap-7 lg:gap-14 items-center">
      <Link href="/industries/real-estate" tabIndex={-1} aria-hidden className="lg:col-span-7 block relative aspect-video border border-neutral-300 overflow-hidden">
        <Image
          src="/images/industries/real-estate.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
        />
      </Link>
      <div className="lg:col-span-5">
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-tight leading-[1.1] text-balance">Real estate projects are on the way</h2>
        <p className="mt-4 text-base lg:text-lg text-neutral-700 leading-relaxed max-w-[48ch]">
          We have nothing to show here yet. Until then, see what we build for property teams, from first enquiry to front door key.
        </p>
        <Link href="/industries/real-estate" className="mt-7 inline-flex items-center gap-2 bg-[#47216B] hover:bg-[#361952] text-white font-semibold text-[15px] px-6 py-3.5 transition-colors">
          See what we build for real estate
          <ArrowRight className="w-4 h-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

function EventsSection() {
  return (
    <section id="events" aria-labelledby="events-title" className="scroll-mt-32 bg-[#0B1F3A] text-white py-16 lg:py-24">
      <div className={WRAP}>
        <h2 id="events-title" className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-tight leading-[1.12] max-w-3xl text-balance">
          Events, conferences and webinars
        </h2>
        <article className="mt-10 lg:mt-14 grid lg:grid-cols-12 bg-[#071529]">
          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] lg:min-h-[500px]">
            <Image src={TEDX.image} alt="TEDx SVIET letters on the auditorium stage" fill sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover object-bottom" />
          </div>
          <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 flex flex-col">
            <h3 className="text-3xl lg:text-4xl font-medium tracking-tight">{TEDX.name}</h3>
            <p className="mt-4 text-base lg:text-lg text-white/80 leading-relaxed">{TEDX.summary}</p>
            <dl className="mt-8 border-t border-white/25">
              {[
                ["Date", TEDX.date],
                ["Venue", TEDX.venue],
                ["Theme", TEDX.theme],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-3.5 border-b border-white/15">
                  <dt className="text-white/70">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <a href={TEDX.url} target="_blank" rel="noopener noreferrer" className="mt-8 lg:mt-auto self-start inline-flex items-center gap-2 bg-white hover:bg-[#EDE6FA] text-[#0B1F3A] font-semibold text-[15px] px-6 py-3.5 transition-colors">
              See the event page
              <ArrowUpRight className="w-4 h-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </article>
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-white/25 pt-7">
          <p className="text-lg lg:text-xl text-white/90 max-w-[46ch]">Planning an IT conference or a webinar? Send us the date and the audience.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 font-semibold text-[#C9B6F2] hover:text-white transition-colors shrink-0">
            Talk to us about an event
            <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function WorkGallery() {
  const [filter, setFilter] = useState<WorkFilter | "all">("all");
  const shown = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter));
  const label = WORK_FILTERS.find((f) => f.key === filter)?.label;

  const choose = (key: WorkFilter | "all") => {
    setFilter(key);
    // a shorter list must not leave the reader stranded further down the page
    const top = document.getElementById("projects");
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: "start", behavior: "instant" });
  };

  return (
    <>
      <div id="projects" className="scroll-mt-16 lg:scroll-mt-[72px]" />
      <div className="sticky top-16 lg:top-[72px] z-30 bg-white border-y border-neutral-200">
        <div className={`${WRAP} overflow-x-auto no-scrollbar`}>
          <div role="group" aria-label="Filter work" className="flex w-max gap-6 sm:gap-9">
            {WORK_FILTERS.map(({ key, label: text }) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => choose(key)}
                className={`py-4 text-[15px] sm:text-base whitespace-nowrap border-b-2 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B2D90] ${
                  filter === key ? "border-[#5B2D90] text-[#47216B] font-semibold" : "border-transparent text-neutral-600 hover:text-[#47216B]"
                }`}
              >
                {text}
                {count(key) > 0 && <span className="ml-1.5 text-sm font-normal text-neutral-500 tabular-nums">{count(key)}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {`Showing ${label}: ${count(filter)} ${count(filter) === 1 ? "item" : "items"}`}
      </p>

      {filter !== "events" && (
        <div key={filter} className={`${WRAP} animate-tab-fade-in motion-reduce:animate-none`}>
          {shown.length ? shown.map((p, i) => <ProjectRow key={p.slug} project={p} flip={i % 2 === 1} first={i === 0} />) : <RealEstatePanel />}
        </div>
      )}
      {(filter === "all" || filter === "events") && <EventsSection />}
    </>
  );
}
