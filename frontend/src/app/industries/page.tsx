import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "./industriesData";
import { getIndustryWork } from "../our-work/industryWork";
import SolutionsCTA from "../solutions/_components/SolutionsCTA";

export default function IndustriesPage() {
  return (
    <div className="min-h-screen bg-[#F4F6F9] text-neutral-900">
      {/* Hero */}
      <section className="bg-white pt-28 sm:pt-36 pb-14 sm:pb-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#5B2D90]">
            <span className="w-8 h-px bg-[#5B2D90]" />
            Industries
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] max-w-4xl">
            Built for the industries <span className="text-[#5B2D90]">that move the world.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-neutral-600 max-w-2xl leading-relaxed">
            Every sector has its own rules, users and risks. We bring AI, engineering and security expertise shaped
            around the realities of your industry.
          </p>

          {/* Sector pages */}
          <nav aria-label="Industries" className="mt-10 flex flex-wrap gap-2">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-200 bg-white text-sm font-medium text-neutral-800 hover:border-[#5B2D90] hover:text-[#5B2D90] transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#5B2D90]" />
                  {ind.short}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Industry sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-6">
        {INDUSTRIES.map((ind, i) => {
          const Icon = ind.icon;
          const dark = i % 2 === 1;
          const work = getIndustryWork(ind.slug);
          return (
            <section
              key={ind.slug}
              id={ind.slug}
              className={`scroll-mt-28 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] border ${
                dark ? "bg-[#0B1F3A] border-[#0B1F3A] text-white" : "bg-white border-neutral-200/90"
              }`}
            >
              {/* Left: identity + challenge */}
              <div className={`p-8 sm:p-10 lg:p-12 flex flex-col ${dark ? "lg:border-r border-white/10" : "lg:border-r border-neutral-200/90"}`}>
                <div className="flex items-center justify-between">
                  <span className={`w-12 h-12 grid place-items-center ${dark ? "bg-[#5B2D90]" : "bg-[#5B2D90]/10"}`}>
                    <Icon className={`w-6 h-6 ${dark ? "text-white" : "text-[#5B2D90]"}`} />
                  </span>
                  <span className={`text-xs font-mono tracking-[0.2em] ${dark ? "text-white/50" : "text-neutral-400"}`}>
                    {String(i + 1).padStart(2, "0")} / {String(INDUSTRIES.length).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-8 text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                  <Link href={`/industries/${ind.slug}`} className="hover:underline underline-offset-4 decoration-1">
                    {ind.name}
                  </Link>
                </h2>
                <p className={`mt-4 text-base leading-relaxed ${dark ? "text-white/70" : "text-neutral-600"}`}>{ind.challenge}</p>
                <div className={`mt-auto pt-8 ${dark ? "text-white" : "text-neutral-900"}`}>
                  <p className={`text-[11px] uppercase tracking-[0.2em] ${dark ? "text-white/50" : "text-neutral-400"}`}>Outcome</p>
                  <p className="mt-1 text-lg font-semibold">{ind.outcome}</p>
                </div>
              </div>

              {/* Right: what we build + related services */}
              <div className="p-8 sm:p-10 lg:p-12 flex flex-col">
                <p className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${dark ? "text-[#C9B6F2]" : "text-[#5B2D90]"}`}>
                  What we build
                </p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ind.builds.map((b) => (
                    <li
                      key={b}
                      className={`flex items-start gap-2.5 p-4 text-sm leading-snug border ${
                        dark ? "border-white/15 bg-white/[0.04]" : "border-neutral-200 bg-[#F7F6FA]"
                      }`}
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-px ${dark ? "text-[#C9B6F2]" : "text-[#5B2D90]"}`} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <p className={`mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] ${dark ? "text-white/50" : "text-neutral-400"}`}>
                  Related services and solutions
                </p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {[...ind.services, ...ind.solutions].map((sv) => (
                    <Link
                      key={sv.label}
                      href={sv.href}
                      className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                        dark ? "text-white/80 hover:text-white" : "text-neutral-700 hover:text-[#5B2D90]"
                      }`}
                    >
                      {sv.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>

                {work.length > 0 && (
                  <>
                    <p className={`mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] ${dark ? "text-white/50" : "text-neutral-400"}`}>
                      Our work
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                      {work.map((project) => (
                        <Link
                          key={project.slug}
                          href={`/our-work/${project.slug}`}
                          className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                            dark ? "text-white/80 hover:text-white" : "text-neutral-700 hover:text-[#5B2D90]"
                          }`}
                        >
                          {project.name}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      ))}
                    </div>
                  </>
                )}

                <div className="mt-auto pt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Link
                    href={`/industries/${ind.slug}`}
                    className={`inline-flex items-center gap-2 px-6 py-3.5 text-[13px] font-semibold transition-colors group ${
                      dark ? "bg-white text-[#0B1F3A] hover:bg-[#EDE6FA]" : "bg-[#1E1E22] text-white hover:bg-black"
                    }`}
                  >
                    Explore {ind.short}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link
                    href={`/contact?industry=${encodeURIComponent(ind.short)}`}
                    className={`text-[13px] font-semibold underline underline-offset-4 decoration-1 transition-colors ${
                      dark ? "text-white/80 hover:text-white" : "text-neutral-700 hover:text-[#5B2D90]"
                    }`}
                  >
                    Talk to us
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <SolutionsCTA />
    </div>
  );
}
