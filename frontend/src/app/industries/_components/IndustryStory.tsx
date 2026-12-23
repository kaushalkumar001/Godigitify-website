"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Lenis from "lenis";
import { ChevronRight } from "lucide-react";
import type { IndustryScene } from "./industryScene";
import { copyRect, type Rect } from "../../../lib/stageFit";

interface IndustryStoryProps {
  slug: string;
  name: string;
  short: string;
  headline: string;
  lede: string;
  stages: { name: string; title: string; body: string }[];
}

const ramp = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Hero plus four-step workflow, told as one pinned scroll. Beat 0 is the hero,
 * beats 1-4 are the stages. Without WebGL, or with reduced motion, the same
 * copy is laid out as an ordinary hero and list.
 */
export default function IndustryStory({ slug, name, short, headline, lede, stages }: IndustryStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const veilRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const crumbRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [mode, setMode] = useState<"film" | "static">("film");
  const [beat, setBeat] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMode(reducedMq.matches ? "static" : "film");
    sync();
    reducedMq.addEventListener("change", sync);
    return () => {
      reducedMq.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (mode !== "film") return;
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!section || !canvas || !stage) return;

    let scene: IndustryScene | null = null;
    let dead = false;
    let live = false;
    let shown = -1;

    // Copy, step bars and model all follow this one eased value, frame by frame.
    // A block is fully gone at the halfway point, before the next one starts.
    const paint = (b: number) => {
      copyRefs.current.forEach((el, n) => {
        if (!el) return;
        const d = b - n;
        const away = ramp(0.36, 0.5, Math.abs(d));
        el.style.opacity = (1 - away).toFixed(3);
        el.style.visibility = away === 1 ? "hidden" : "visible";
        el.style.transform = `translate3d(0,${(-Math.sign(d) * away * 36).toFixed(1)}px,0)`;
      });
      barRefs.current.forEach((el, n) => {
        if (el) el.style.transform = `scaleX(${Math.min(1, Math.max(0, b - n)).toFixed(3)})`;
      });
      if (veilRef.current) veilRef.current.style.opacity = ramp(0.2, 0.7, b).toFixed(3);
      const near = Math.round(b);
      if (near !== shown) setBeat((shown = near));
    };

    // same wheel glide as the homepage; touch keeps the phone's own scrolling
    const lenis = new Lenis({
      lerp: 0.1,
      autoRaf: true,
      prevent: (node) => node.tagName === "HEADER", // the open menu scrolls by itself
    });
    lenisRef.current = lenis;

    // measured against the pinned stage, whose height (unlike innerHeight) stays
    // put when a phone's address bar slides away mid-scroll
    let run = 0;
    let last = 0;
    const measure = () => {
      const before = run;
      run = section.offsetHeight - stage.offsetHeight;
      // turning the phone changes the page height: stay on the same step
      if (before && last > 0 && last < 1 && Math.abs(run - before) > before * 0.08) {
        lenis.resize();
        lenis.scrollTo(section.getBoundingClientRect().top + window.scrollY + last * run, { immediate: true, force: true });
      }
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const portrait = h >= w;
      const text = copyRefs.current.map((el) => el && copyRect(stage, el, [el]));
      const crumb = crumbRef.current && copyRect(stage, crumbRef.current, [crumbRef.current]);
      const header = document.querySelector("header")?.offsetHeight ?? 72;
      const side = Math.max(12, w * 0.02);
      const is = (r: Rect | null): r is Rect => !!r;
      scene?.setLayout({
        // the last strip of a landscape phone belongs to the floating contact button
        safe: { l: side, t: Math.max(header, portrait ? (crumb?.b ?? 0) : 0) + 10, r: w - side, b: h - (!portrait && h < 560 ? 68 : 20) },
        // portrait: model above the copy. landscape: model beside it.
        copy: text.map((r) => (r ? [portrait ? { l: 0, t: r.t, r: w, b: h } : { l: 0, t: 0, r: r.r, b: h }] : [])),
      });
      // the fades that keep copy readable follow the copy's real edges
      const steps = text.slice(1).filter(is);
      if (veilRef.current) {
        const soft = Math.round(Math.max(80, w * 0.12));
        veilRef.current.style.width = `${Math.max(0, ...steps.map((r) => r.r)) + soft}px`;
        veilRef.current.style.setProperty("--soft", `${soft}px`);
      }
      if (fadeRef.current) fadeRef.current.style.height = `${h - Math.min(h, ...steps.map((r) => r.t)) + 48}px`;
      read();
    };
    const read = () => {
      const p = run > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / run)) : 0;
      last = p;
      scene?.setProgress(p);
      if (!live) paint(p * stages.length); // until the model is ready to drive it
    };
    const resize = new ResizeObserver(() => {
      scene?.resize();
      measure();
    });
    const seen = new IntersectionObserver(([e]) => scene?.setVisible(e.isIntersecting));

    import("./industryScene")
      .then(({ IndustryScene }) => {
        if (dead) return;
        scene = new IndustryScene(
          canvas,
          slug,
          () => {
            live = true;
            setReady(true);
          },
          paint
        );
        seen.observe(section);
        measure();
        return scene.ready;
      })
      .catch(() => !dead && setMode("static"));

    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", measure);
    resize.observe(stage);
    resize.observe(section);
    return () => {
      dead = true;
      lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", measure);
      resize.disconnect();
      seen.disconnect();
      scene?.dispose();
    };
  }, [mode, slug, stages.length]);

  const goTo = (n: number) => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const run = section.offsetHeight - stage.offsetHeight;
    lenisRef.current?.scrollTo(section.offsetTop + (run * n) / stages.length, { duration: 1.4 });
  };

  // fonts change line breaks, so frame again once they are in
  useEffect(() => {
    let on = true;
    document.fonts?.ready.then(() => on && window.dispatchEvent(new Event("resize")));
    return () => {
      on = false;
    };
  }, []);

  const breadcrumb = (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-neutral-600">
      <Link href="/industries" className="hover:text-[#47216B] transition-colors">
        Industries
      </Link>
      <ChevronRight className="w-4 h-4 text-neutral-400" aria-hidden />
      <span className="text-neutral-950 font-medium" aria-current="page">
        {short}
      </span>
    </nav>
  );
  const intro = (
    <>
      <h1 className="text-[clamp(1.75rem,8.6vw,3.6rem)] landscape:text-[clamp(1.9rem,3.7vw,3.5rem)] short:text-[26px] landscape:short:text-[clamp(1.3rem,6.6vh,2rem)] font-medium tracking-tight leading-[1.06] text-neutral-950 text-balance">
        {headline}
      </h1>
      <p className="mt-4 lg:mt-6 short:mt-2.5 text-base lg:text-[18px] short:text-sm text-neutral-700 leading-relaxed short:leading-snug max-w-[42ch] short:line-clamp-3 landscape:short:line-clamp-2">{lede}</p>
      <div className="mt-6 lg:mt-8 short:mt-3.5 flex flex-wrap gap-3">
        <Link
          href={`/contact?industry=${encodeURIComponent(short)}`}
          className="inline-flex items-center gap-2.5 bg-[#47216B] hover:bg-[#361952] text-white font-semibold text-sm lg:text-base short:text-sm px-6 short:px-4 py-3.5 short:py-2.5 transition-colors"
        >
          Discuss your project
        </Link>
        <a
          href="#what-we-build"
          className="hidden sm:inline-flex short:hidden items-center bg-white hover:bg-neutral-50 text-neutral-950 border border-neutral-300 font-semibold text-sm lg:text-base short:text-sm px-6 short:px-4 py-3.5 short:py-2.5 transition-colors"
        >
          See what we build
        </a>
      </div>
    </>
  );

  if (mode === "static") {
    return (
      <section aria-label={name} className="bg-[#EFEAF6] text-neutral-950 pt-28 lg:pt-36 pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {breadcrumb}
          <div className="mt-8 max-w-3xl">{intro}</div>
          <ol className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stages.map((s, i) => (
              <li key={s.name} className="border-t-2 border-[#5B2D90] pt-5">
                <p className="text-sm font-medium text-[#5B2D90]">
                  {i + 1}. {s.name}
                </p>
                <h2 className="mt-2 text-xl font-medium tracking-tight">{s.title}</h2>
                <p className="mt-2 text-[15px] text-neutral-700 leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  const place = "absolute inset-x-0 bottom-0 landscape:bottom-auto landscape:top-1/2 landscape:-translate-y-1/2";

  return (
    <section ref={sectionRef} aria-label={name} className="relative bg-[#EFEAF6] text-neutral-950" style={{ height: `${(stages.length + 1) * 100}vh` }}>
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <canvas ref={canvasRef} className="block w-full h-full" aria-hidden />
        </div>
        {/* keep the copy readable where the model passes behind it */}
        <div
          ref={veilRef}
          style={{ opacity: 0 }}
          className="absolute inset-y-0 left-0 bg-[linear-gradient(to_right,#EFEAF6_calc(100%-var(--soft,110px)),transparent)] hidden landscape:block pointer-events-none will-change-[opacity]"
        />
        <div ref={fadeRef} className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,#EFEAF6_calc(100%-56px),transparent)] landscape:hidden pointer-events-none" />

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-22 lg:pt-24 short:pt-[76px] landscape:short:pt-[68px] pb-24 landscape:pb-8 landscape:short:pb-4 flex flex-col pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          <div ref={crumbRef} className="landscape:short:hidden">
            {breadcrumb}
          </div>

          <div className="relative flex-1 landscape:w-[42%] landscape:max-w-[530px]">
            <div className={`${place} ${beat === 0 ? "" : "pointer-events-none"}`} inert={beat !== 0}>
              <div
                ref={(el) => {
                  copyRefs.current[0] = el;
                }}
                className="will-change-[opacity,transform]"
              >
                {intro}
              </div>
            </div>
            {stages.map((s, i) => (
              <div key={s.name} className={place}>
                <div
                  ref={(el) => {
                    copyRefs.current[i + 1] = el;
                  }}
                  style={{ opacity: 0 }}
                  className="will-change-[opacity,transform]"
                >
                  <h2 className="text-[clamp(1.6rem,7.6vw,3.2rem)] landscape:text-[clamp(1.7rem,3.4vw,3.25rem)] short:text-2xl landscape:short:text-[clamp(1.25rem,6.4vh,2rem)] font-medium tracking-tight leading-[1.08] text-balance">{s.title}</h2>
                  <p className="mt-4 lg:mt-6 short:mt-2 text-base lg:text-[18px] short:text-sm text-neutral-700 leading-relaxed short:leading-snug max-w-[44ch]">{s.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* step rail: shows where you are and jumps to a step */}
          <ol className="mt-7 short:mt-4 landscape:mt-0 grid grid-cols-4 gap-2 sm:gap-4 landscape:short:gap-1.5 landscape:w-[42%] landscape:max-w-[530px]">
            {stages.map((s, i) => (
              <li key={s.name}>
                <button
                  type="button"
                  onClick={() => goTo(i + 1)}
                  aria-current={beat === i + 1 ? "step" : undefined}
                  className="group w-full text-left cursor-pointer pt-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B2D90]"
                >
                  <span className="block h-[3px] bg-[#5B2D90]/20 overflow-hidden">
                    <span
                      ref={(el) => {
                        barRefs.current[i] = el;
                      }}
                      style={{ transform: "scaleX(0)" }}
                      className="block h-full bg-[#5B2D90] origin-left will-change-transform"
                    />
                  </span>
                  <span
                    className={`block mt-2.5 short:mt-1.5 text-[13px] landscape:text-[clamp(11px,1.1vw,15px)] truncate transition-colors ${
                      beat === i + 1 ? "text-[#47216B] font-semibold" : "text-neutral-600 group-hover:text-[#47216B]"
                    }`}
                  >
                    {s.name}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
