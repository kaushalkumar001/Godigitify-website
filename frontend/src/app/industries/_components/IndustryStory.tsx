"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Lenis from "lenis";
import { ChevronRight } from "lucide-react";
import type { IndustryScene } from "./industryScene";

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
  const lenisRef = useRef<Lenis | null>(null);
  const [mode, setMode] = useState<"film" | "static">("film");
  const [beat, setBeat] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shortMq = window.matchMedia("(max-height: 560px)");
    const sync = () => setMode(reducedMq.matches || shortMq.matches ? "static" : "film");
    sync();
    reducedMq.addEventListener("change", sync);
    shortMq.addEventListener("change", sync);
    return () => {
      reducedMq.removeEventListener("change", sync);
      shortMq.removeEventListener("change", sync);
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
    const measure = () => {
      run = section.offsetHeight - stage.offsetHeight;
      read();
    };
    const read = () => {
      const p = run > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / run)) : 0;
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
        read();
        return scene.ready;
      })
      .catch(() => !dead && setMode("static"));

    window.addEventListener("scroll", read, { passive: true });
    resize.observe(stage);
    resize.observe(section);
    return () => {
      dead = true;
      lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener("scroll", read);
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
      <h1 className="text-[34px] sm:text-5xl xl:text-[56px] font-medium tracking-tight leading-[1.06] text-neutral-950 text-balance">
        {headline}
      </h1>
      <p className="mt-4 lg:mt-6 text-base lg:text-[18px] text-neutral-700 leading-relaxed max-w-[42ch] lg:max-w-[34ch] xl:max-w-[42ch]">{lede}</p>
      <div className="mt-6 lg:mt-8 flex flex-wrap gap-3">
        <Link
          href={`/contact?industry=${encodeURIComponent(short)}`}
          className="inline-flex items-center gap-2.5 bg-[#47216B] hover:bg-[#361952] text-white font-semibold text-sm lg:text-base px-6 py-3.5 transition-colors"
        >
          Discuss your project
        </Link>
        <a
          href="#what-we-build"
          className="hidden sm:inline-flex items-center bg-white hover:bg-neutral-50 text-neutral-950 border border-neutral-300 font-semibold text-sm lg:text-base px-6 py-3.5 transition-colors"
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

  const place = "absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2";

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
          className="absolute inset-y-0 left-0 w-[62%] bg-gradient-to-r from-[#EFEAF6] from-62% to-transparent hidden lg:block pointer-events-none will-change-[opacity]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#EFEAF6] via-[#EFEAF6]/95 via-65% to-transparent lg:hidden pointer-events-none" />

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-22 lg:pt-24 pb-24 sm:pb-8 flex flex-col pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          {breadcrumb}

          <div className="relative flex-1 lg:max-w-[460px] xl:max-w-[530px]">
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
                  <h2 className="text-[30px] sm:text-4xl xl:text-[52px] font-medium tracking-tight leading-[1.08] text-balance">{s.title}</h2>
                  <p className="mt-4 lg:mt-6 text-base lg:text-[18px] text-neutral-700 leading-relaxed max-w-[44ch]">{s.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* step rail: shows where you are and jumps to a step */}
          <ol className="mt-7 lg:mt-0 grid grid-cols-4 gap-2 sm:gap-4 lg:max-w-[560px]">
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
                    className={`block mt-2.5 text-[13px] sm:text-[15px] transition-colors ${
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
