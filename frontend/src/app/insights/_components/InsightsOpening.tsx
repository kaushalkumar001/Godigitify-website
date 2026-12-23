"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { FEATURED, INSIGHT_TYPES, type Insight } from "../insightsData";
import InsightCover from "./InsightCover";
import styles from "./insights.module.css";

const TINTS = ["#EFEAF6", "#EFEAF6", "#E3E9F6", "#FFF0E8", "#E9E2F8"];
const LAST = FEATURED.length;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Scroll 0..1 to step 0..4, resting on each step so there is time to read it. */
const toStep = (p: number) => {
  const x = p * LAST;
  const i = Math.min(LAST - 1, Math.floor(x));
  return i + smooth(clamp((x - i - 0.2) / 0.6));
};

/** Where cover i is at step s: 0 is the open fan, n has cover n - 1 on top of the pile.
    A read cover leaves upwards beside the text, or sideways when the text is above it. */
function place(i: number, s: number, stacked = false) {
  const gather = clamp(s);
  const depth = i - Math.max(0, s - 1);
  const off = i - (LAST - 1) / 2;
  const behind = Math.max(0, depth);
  const gone = clamp(-depth);
  const x = mix(off * 29, behind * 5, gather) - gone * (stacked ? 200 : 40);
  const y = mix(Math.abs(off) * Math.abs(off) * 5, behind * -3.5, gather) - gone * (stacked ? 12 : 200);
  const r = mix(off * 9, behind * 2.2, gather) - gone * 16;
  const k = mix(0.78, 1 - behind * 0.045, gather);
  return `translate3d(${x.toFixed(3)}%, ${y.toFixed(3)}%, 0) rotate(${r.toFixed(3)}deg) scale(${k.toFixed(4)})`;
}

export default function InsightsOpening({ onOpen }: { onOpen: (item: Insight) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    let shown = -1;
    let last = 0;

    const target = () => {
      const run = el.offsetHeight - window.innerHeight;
      return run < window.innerHeight ? 0 : toStep(clamp(-el.getBoundingClientRect().top / run));
    };
    const draw = (now: number) => {
      const goal = target();
      const dt = Math.min(50, now - last || 16);
      last = now;
      // eases a stepped mouse wheel; the same speed on 60 and 120 Hz screens
      shown = shown < 0 || Math.abs(goal - shown) < 0.0005 ? goal : mix(shown, goal, 1 - Math.exp(-dt / 90));
      const stacked = window.innerWidth < 1024; // as in the stylesheet
      cards.current.forEach((c, i) => {
        if (c) c.style.transform = place(i, shown, stacked);
      });
      setStep(Math.round(shown));
      frame = shown === goal ? 0 : requestAnimationFrame(draw);
      if (!frame) last = 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  return (
    <section ref={track} className={styles.track} aria-label="Insights">
      <div className={styles.stage} style={{ backgroundColor: TINTS[step] }}>
        <div className={`${styles.stageGrid} max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}>
          <div className={styles.copy}>
            <div className={styles.step} data-on={step === 0}>
              <h1 className="text-[clamp(2.75rem,6.5vw,6rem)] font-medium tracking-tight leading-[0.98]">
                Read before <span className="block text-[#5B2D90]">you build</span>
              </h1>
              <p className="mt-4 lg:mt-7 text-base sm:text-lg lg:text-xl text-neutral-700 leading-relaxed max-w-[44ch]">
                Reports, guides, articles and short reads on AI, data, cloud, security and design, for people who have to make them work.
              </p>
              <a href="#library" className="mt-4 lg:mt-7 inline-flex items-center gap-2 font-semibold text-[#47216B] underline underline-offset-[6px] decoration-1 hover:decoration-2">
                Go to the library
                <ArrowDown className="w-4 h-4" aria-hidden />
              </a>
            </div>
            {FEATURED.map((item, i) => (
              <div key={item.id} className={styles.step} data-on={step === i + 1}>
                <p className="text-base lg:text-lg font-medium text-[#5B2D90]">{INSIGHT_TYPES.find((t) => t.key === item.type)?.one}</p>
                <h2 className="mt-1.5 lg:mt-3 text-[clamp(1.75rem,4vw,3.5rem)] font-medium tracking-tight leading-[1.06] text-balance">{item.title}</h2>
                <p className="mt-3 lg:mt-5 text-base lg:text-lg text-neutral-700 leading-relaxed max-w-[48ch] line-clamp-3 lg:line-clamp-none">{item.intro ?? item.desc}</p>
                <button
                  type="button"
                  onClick={() => onOpen(item)}
                  className="mt-4 lg:mt-7 inline-flex items-center gap-2 bg-[#47216B] hover:bg-[#361952] text-white font-semibold text-[15px] px-6 py-3.5 transition-colors cursor-pointer"
                >
                  Read it
                  <span className="sr-only">: {item.title}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden />
                </button>
              </div>
            ))}
          </div>
          <div className={styles.pile} aria-hidden>
            {FEATURED.map((item, i) => (
              <div
                key={item.id}
                ref={(node) => {
                  cards.current[i] = node;
                }}
                className={styles.card}
                style={{ transform: place(i, 0), zIndex: LAST - i }}
              >
                <InsightCover item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
