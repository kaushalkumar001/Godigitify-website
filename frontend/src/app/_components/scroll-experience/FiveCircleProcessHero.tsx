"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { CloudUpload, Code2, Cpu, Settings, TrendingUp } from "lucide-react";

interface FiveCircleProcessHeroProps {
  onSelectBeat: (beatIndex: number) => void;
  reducedMotion: boolean;
}

export default function FiveCircleProcessHero({
  onSelectBeat,
  reducedMotion,
}: FiveCircleProcessHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Subtle staggered entrance of the 5 circles (Input -> AI -> Output)
      gsap.fromTo(
        ".hero-circle-node",
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
        }
      );

      // 2. Central AI CORE pulse halo
      gsap.to(".ai-core-pulse", {
        scale: 1.18,
        opacity: 0.15,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 3. Rotating dashed intelligence ring inside AI CORE
      gsap.to(".ai-core-ring", {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: "none",
      });

      // 4. Particles traveling left-to-right: Input Processes -> AI CORE -> Output Processes
      const particles = gsap.utils.toArray<HTMLElement>(".flow-particle");
      particles.forEach((p, idx) => {
        gsap.fromTo(
          p,
          { left: "8%", opacity: 0, scale: 0.6 },
          {
            left: "92%",
            opacity: 1,
            scale: 1,
            duration: 3.2,
            delay: idx * 0.64,
            repeat: -1,
            ease: "none",
            keyframes: [
              { left: "8%", opacity: 0, scale: 0.6, duration: 0.2 },
              { left: "46%", opacity: 1, scale: 1.15, duration: 1.3 },
              { left: "54%", opacity: 1, scale: 1.35, duration: 0.3 },
              { left: "92%", opacity: 0, scale: 0.7, duration: 1.4 },
            ],
          }
        );
      });

      // 5. Subtle scroll-linked parallax/scale on the 5-circle row
      gsap.to(".hero-circles-row", {
        y: -28,
        scale: 0.96,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top center",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className="relative z-10 w-full max-w-5xl mx-auto my-auto py-8 select-none"
    >
      <div className="hero-circles-row relative">
        {/* Horizontal Connecting Line + Left-to-Right Traveling Particles */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-[10%] right-[10%] top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#5B2D90]/25 via-[#5B2D90]/75 to-[#5B2D90]/25"
        >
          {[0, 1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              className="flow-particle absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#5B2D90] shadow-[0_0_12px_rgba(91,45,144,0.9)]"
              style={{ opacity: reducedMotion ? 0 : undefined }}
            />
          ))}
        </div>

        {/* 5 Circles: [PROCESS 01] [PROCESS 02] [AI CORE] [PROCESS 03] [PROCESS 04] */}
        <div className="relative flex flex-wrap md:flex-nowrap items-center justify-center gap-5 sm:gap-7 md:gap-8">
          {/* LEFT 1 — PROCESS 01 (Incoming) */}
          <button
            type="button"
            onClick={() => onSelectBeat(1)}
            aria-label="Process 01"
            className="hero-circle-node group relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-b from-white to-[#F2EFF7] shadow-[0_18px_40px_rgba(91,45,144,0.12),inset_0_2px_6px_rgba(255,255,255,0.95)] border border-white flex items-center justify-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(91,45,144,0.22)] cursor-pointer"
          >
            <div className="w-[84%] h-[84%] rounded-full border border-[#5B2D90]/35 group-hover:border-[#5B2D90]/70 flex flex-col items-center justify-center gap-1.5 transition-colors">
              <Settings className="w-6 h-6 text-[#5B2D90] stroke-[1.75] group-hover:rotate-45 transition-transform duration-500" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-800 leading-tight text-center">
                PROCESS
                <br />
                01
              </span>
            </div>
          </button>

          {/* LEFT 2 — PROCESS 02 (Incoming) */}
          <button
            type="button"
            onClick={() => onSelectBeat(2)}
            aria-label="Process 02"
            className="hero-circle-node group relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-b from-white to-[#F2EFF7] shadow-[0_18px_40px_rgba(91,45,144,0.12),inset_0_2px_6px_rgba(255,255,255,0.95)] border border-white flex items-center justify-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(91,45,144,0.22)] cursor-pointer"
          >
            <div className="w-[84%] h-[84%] rounded-full border border-[#5B2D90]/35 group-hover:border-[#5B2D90]/70 flex flex-col items-center justify-center gap-1.5 transition-colors">
              <Code2 className="w-6 h-6 text-[#5B2D90] stroke-[1.75]" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-800 leading-tight text-center">
                PROCESS
                <br />
                02
              </span>
            </div>
          </button>

          {/* CENTER — AI CORE (Prominent Focal Point + Pulse + Rotating Intelligence Ring) */}
          <div className="hero-circle-node relative flex items-center justify-center">
            <span
              aria-hidden="true"
              className="ai-core-pulse absolute inset-0 rounded-full bg-[#5B2D90]/30 blur-xl pointer-events-none"
            />
            <button
              type="button"
              onClick={() => onSelectBeat(4)}
              aria-label="AI Core"
              className="group relative w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-gradient-to-b from-[#FFFFFF] via-[#F3E8FF] to-[#D8B4FE] shadow-[0_0_65px_rgba(91,45,144,0.42),0_20px_50px_rgba(91,45,144,0.28),inset_0_4px_14px_rgba(255,255,255,0.95)] border-2 border-white flex items-center justify-center transition-transform duration-300 hover:scale-105 cursor-pointer"
            >
              {/* Rotating dashed intelligence ring */}
              <span
                aria-hidden="true"
                className="ai-core-ring absolute inset-2.5 rounded-full border border-dashed border-[#5B2D90]/45 pointer-events-none"
              />
              <div className="w-[82%] h-[82%] rounded-full border border-[#5B2D90]/25 bg-gradient-to-b from-white/80 to-purple-200/35 flex flex-col items-center justify-center gap-2">
                <div className="w-12 h-12 rounded-xl border-2 border-[#5B2D90] bg-white/90 flex items-center justify-center shadow-sm group-hover:shadow-[0_0_18px_rgba(91,45,144,0.45)] transition-shadow">
                  <Cpu className="w-7 h-7 text-[#5B2D90] stroke-[1.8]" />
                </div>
                <span className="text-xs sm:text-sm font-bold tracking-[0.14em] text-[#0B1F3A]">
                  AI CORE
                </span>
              </div>
            </button>
          </div>

          {/* RIGHT 1 — PROCESS 03 (Outgoing) */}
          <button
            type="button"
            onClick={() => onSelectBeat(5)}
            aria-label="Process 03"
            className="hero-circle-node group relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-b from-white to-[#F2EFF7] shadow-[0_18px_40px_rgba(91,45,144,0.12),inset_0_2px_6px_rgba(255,255,255,0.95)] border border-white flex items-center justify-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(91,45,144,0.22)] cursor-pointer"
          >
            <div className="w-[84%] h-[84%] rounded-full border border-[#5B2D90]/35 group-hover:border-[#5B2D90]/70 flex flex-col items-center justify-center gap-1.5 transition-colors">
              <CloudUpload className="w-6 h-6 text-[#5B2D90] stroke-[1.75]" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-800 leading-tight text-center">
                PROCESS
                <br />
                03
              </span>
            </div>
          </button>

          {/* RIGHT 2 — PROCESS 04 (Outgoing) */}
          <button
            type="button"
            onClick={() => onSelectBeat(6)}
            aria-label="Process 04"
            className="hero-circle-node group relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-b from-white to-[#F2EFF7] shadow-[0_18px_40px_rgba(91,45,144,0.12),inset_0_2px_6px_rgba(255,255,255,0.95)] border border-white flex items-center justify-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(91,45,144,0.22)] cursor-pointer"
          >
            <div className="w-[84%] h-[84%] rounded-full border border-[#5B2D90]/35 group-hover:border-[#5B2D90]/70 flex flex-col items-center justify-center gap-1.5 transition-colors">
              <TrendingUp className="w-6 h-6 text-[#5B2D90] stroke-[1.75]" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-800 leading-tight text-center">
                PROCESS
                <br />
                04
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
