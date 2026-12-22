"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDown, ArrowRight, Radio, Volume2 } from "lucide-react";
import ProductLifecycleCanvas from "./ProductLifecycleCanvas";
import FiveCircleProcessHero from "./FiveCircleProcessHero";
import { PORTAL_BEATS, PortalBeat } from "./storyData";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollExperience() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const lenis = reducedMotion
      ? null
      : new Lenis({
          lerp: 0.09,
          smoothWheel: true,
        });

    const raf = (time: number) => {
      lenis?.raf(time * 1000);
    };

    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const idx = Math.min(
            PORTAL_BEATS.length - 1,
            Math.max(0, Math.round(self.progress * (PORTAL_BEATS.length - 1)))
          );
          setActiveIndex((prev) => (prev !== idx ? idx : prev));
        },
      });
    }, wrapper);

    return () => {
      ctx.revert();
      if (lenis) {
        gsap.ticker.remove(raf);
        lenis.destroy();
      }
    };
  }, [reducedMotion]);

  const activeBeat: PortalBeat = PORTAL_BEATS[activeIndex] ?? PORTAL_BEATS[0];
  const isDark = activeBeat.theme === "dark";

  const scrollToBeat = (idx: number) => {
    const el = document.getElementById(`portal-beat-${idx + 1}`);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section
      ref={wrapperRef}
      aria-label="Godigitify 3D Scroll Experience"
      className="relative w-full transition-colors duration-500"
      style={{ backgroundColor: activeBeat.bgHex }}
    >
      {/* STICKY 3D WEBGL STAGE */}
      <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none z-0">
        {/* Blueprint '+' grid on light beats */}
        {!isDark && (
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "radial-gradient(rgba(11, 31, 58, 0.22) 1px, transparent 1px)",
              backgroundSize: "38px 38px",
            }}
          />
        )}

        <div className="absolute inset-0">
          <ProductLifecycleCanvas
            progressRef={progressRef}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* PortalGL Top Center Pill + Right Pill (Appears after Beat 0) */}
        {activeIndex > 0 && (
          <div className="absolute top-20 sm:top-24 left-4 sm:left-8 right-4 sm:right-8 flex items-center justify-between text-[11px] font-mono">
            <div className="w-24 hidden sm:block" />
            <div className="px-4 py-1 rounded-full bg-black text-white border border-white/25 tracking-widest font-bold flex items-center gap-2 shadow-lg">
              <span>GODIGITIFY</span>
              {activeIndex === 7 && (
                <span className="text-[10px] font-normal text-neutral-300 hidden sm:inline">
                  Services · Solutions · Contact
                </span>
              )}
            </div>
            <div className="px-3 py-1 rounded-full bg-black/90 text-white border border-white/25 flex items-center gap-2 text-[10px]">
              <Volume2 className="w-3 h-3 text-purple-300" />
              <span className="hidden sm:inline">AI-Enabled · {activeBeat.code}/08</span>
            </div>
          </div>
        )}
      </div>

      {/* PortalGL Bottom Command Pill (Beats 1..6) */}
      {activeIndex > 0 && activeIndex < 7 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 hidden md:flex items-center overflow-hidden rounded-full border border-[#5B2D90]/60 bg-black/90 text-white text-[11px] font-mono shadow-2xl">
          <span className="px-3.5 py-1.5 text-neutral-200">
            $ npx godigitify --init
          </span>
          <Link
            href="/contact"
            className="px-4 py-1.5 bg-[#5B2D90] hover:bg-[#6e38ad] text-white font-semibold tracking-wider flex items-center gap-1.5 transition-colors"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 2px, transparent 2px, transparent 6px)",
            }}
          >
            BUILD <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      )}

      {/* =====================================================================
          8 PORTALGL BEATS
         ===================================================================== */}
      <div className="relative z-10 -mt-[100vh]">
        {/* BEAT 01 (0s-3s): Light Opening with Logo, 3-line copy, 5 Animated Circles */}
        <div
          id="portal-beat-1"
          className="relative min-h-[108vh] flex flex-col items-center justify-between px-4 sm:px-8 pt-28 sm:pt-32 pb-14 text-center text-[#0B1F3A] overflow-hidden"
        >
          <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center gap-3.5">
            <Image
              src="/logo/GodigitifyColoredLogo.png"
              alt="Godigitify™"
              width={210}
              height={50}
              priority
              className="h-10 sm:h-11 w-auto object-contain"
            />
            <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-neutral-800 max-w-md">
              Godigitify engineers AI-enabled, security-first digital platforms
              and intelligent workflows for ambitious enterprises.
            </p>
            <p className="text-xs sm:text-sm font-semibold italic text-[#5B2D90]">
              We Digitify Possibilities.
            </p>
          </div>

          <FiveCircleProcessHero
            onSelectBeat={scrollToBeat}
            reducedMotion={reducedMotion}
          />

          <button
            type="button"
            onClick={() => scrollToBeat(1)}
            className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#5B2D90]/20 hover:bg-[#5B2D90] hover:text-white text-neutral-900 text-xs font-medium shadow-sm transition-colors cursor-pointer"
          >
            <span>Continue scrolling</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* BEAT 02 (3s-6s): Dark Starfield + Center Disc + Right Headline */}
        <div
          id="portal-beat-2"
          className="relative min-h-[115vh] flex items-center px-6 sm:px-12 lg:px-20 py-28 text-white"
        >
          <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="hidden lg:block lg:col-span-7" />
            <div className="lg:col-span-5 text-left space-y-2">
              <h2 className="text-3xl sm:text-5xl font-medium tracking-tight leading-[1.06]">
                Scrolling creates momentum, systems scale in sync
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 font-mono">
                AI-Enabled. Security-First. Growth-Driven.
              </p>
            </div>
          </div>
        </div>

        {/* BEAT 03 (6s-9s): Chamfered Launchpad Frame Left + Giant Editorial Right */}
        <div
          id="portal-beat-3"
          className="relative min-h-[120vh] flex items-center px-5 sm:px-10 lg:px-14 py-24 text-[#0B1F3A]"
        >
          <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Chamfered Technical Frame around the 3D Rocket */}
            <div
              className="lg:col-span-5 relative min-h-[440px] sm:min-h-[520px] border border-[#5B2D90]/75 p-5 flex flex-col justify-between"
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 64px) 0, 100% 64px, 100% 100%, 0 100%)",
              }}
            >
              <div className="flex items-start justify-between text-[10px] font-mono text-neutral-600">
                <div>
                  <div className="inline-block px-2 py-0.5 bg-[#5B2D90] text-white font-semibold mb-1.5">
                    Canvas 03: Launchpad
                  </div>
                  <div>● T=00:00:00</div>
                  <div>FORMAT GODIGITIFY</div>
                </div>
                <div className="pr-10">DATE 2026-12-17</div>
              </div>

              {/* 3 Numbered Leader-Line Callouts */}
              <div className="self-end flex flex-col gap-5 my-auto pr-2 text-xs font-medium">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-black text-white text-[10px] font-mono flex items-center justify-center">
                    1
                  </span>
                  <span>AI-Enabled</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full border border-neutral-400 bg-white/80 text-[10px] font-mono flex items-center justify-center">
                    2
                  </span>
                  <span>Security-First</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full border border-neutral-400 bg-white/80 text-[10px] font-mono flex items-center justify-center">
                    3
                  </span>
                  <span>Growth-Driven</span>
                </div>
              </div>
              <div />
            </div>

            {/* Right Giant Muted Editorial Copy */}
            <div className="lg:col-span-7 lg:pl-10">
              <p className="text-3xl sm:text-5xl font-medium tracking-tight leading-[1.08] text-neutral-400/90">
                Every framed view on this page is a live 3D portal. Your product
                scales where your vision goes.
              </p>
            </div>
          </div>
        </div>

        {/* BEAT 04 (9s-12s): Rocket Liftoff Diagonal Continuation */}
        <div
          id="portal-beat-4"
          className="relative min-h-[100vh] flex items-center justify-end px-6 sm:px-14 py-24 text-[#0B1F3A]"
        >
          <div className="max-w-lg text-right space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#5B2D90]">
              IGNITION SEQUENCE
            </p>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-neutral-400">
              From concept to production orbit.
            </h2>
          </div>
        </div>

        {/* BEAT 05 (15s-18s): DOM-Synced Tracking Cards */}
        <div
          id="portal-beat-5"
          className="relative min-h-[115vh] flex flex-col justify-center px-5 sm:px-10 lg:px-16 py-24 text-[#0B1F3A]"
        >
          <div className="max-w-6xl w-full mx-auto space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl sm:text-5xl font-medium tracking-tight leading-[1.08] text-neutral-500">
                Deploy your vision into our stack to start scaling.
              </h2>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-300/80 hover:bg-[#5B2D90] hover:text-white text-xs font-medium transition-colors"
              >
                <span>Explore Godigitify Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
              {/* Left Wireframe Tracking Card */}
              <div className="border border-neutral-400/70 bg-white/40 backdrop-blur-sm p-5 min-h-[260px] flex flex-col justify-between">
                <div>
                  <span className="inline-block px-2 py-0.5 bg-neutral-300 text-[10px] font-mono mb-2">
                    Tracking
                  </span>
                  <div className="text-sm font-semibold">
                    Any enterprise workflow to AI
                  </div>
                </div>
                <div className="text-[11px] font-mono text-neutral-500">
                  Web Apps · SaaS · Agentic Workflows
                </div>
              </div>

              {/* Right Solid #5B2D90 Tracking Card */}
              <div className="space-y-4">
                <div className="bg-[#5B2D90] text-white p-5 min-h-[230px] flex flex-col justify-between shadow-xl">
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-black/40 text-[10px] font-mono mb-2">
                      Tracking
                    </span>
                    <div className="text-sm font-semibold">
                      Following growth perfectly
                    </div>
                  </div>
                  <div className="text-[11px] font-mono text-purple-200">
                    Cloud Architecture · Zero-Trust Security
                  </div>
                </div>
                <p className="text-2xl sm:text-4xl font-medium tracking-tight text-neutral-400">
                  Your growth stays in sync with our code.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BEAT 06 (21s-24s): Triple Trapezoidal Viewport Window */}
        <div
          id="portal-beat-6"
          className="relative min-h-[115vh] flex flex-col items-center justify-center px-5 sm:px-10 py-24 text-[#0B1F3A]"
        >
          <div className="max-w-5xl w-full mx-auto space-y-6">
            <div className="rounded-3xl border border-neutral-300 bg-white/85 p-3 shadow-xl">
              <div className="grid grid-cols-3 gap-2.5 h-52 sm:h-72">
                <div className="rounded-2xl bg-[#050814] border border-[#5B2D90]/40 flex items-end p-4 text-[11px] font-mono text-purple-300">
                  01 / ARCHITECTURE
                </div>
                <div className="rounded-2xl bg-[#050814] border border-[#5B2D90]/60 flex items-end p-4 text-[11px] font-mono text-white">
                  02 / ENGINEERING
                </div>
                <div className="rounded-2xl bg-[#050814] border border-[#5B2D90]/40 flex items-end p-4 text-[11px] font-mono text-purple-300">
                  03 / CLOUD SCALE
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
              <div>
                <p className="text-xl sm:text-3xl font-medium tracking-tight text-neutral-400">
                  &ldquo;Technology is an incident in time.&rdquo;
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  Godigitify — We Digitify Possibilities
                </p>
              </div>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-300/80 hover:bg-[#5B2D90] hover:text-white text-xs font-medium transition-colors self-start"
              >
                <span>How we build</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* BEAT 07 (27s-36s): LIVE Broadcast Frame + Telemetry Log + PiP */}
        <div
          id="portal-beat-7"
          className="relative min-h-[120vh] flex flex-col justify-between p-4 sm:p-8 text-white"
        >
          <div className="flex-1 rounded-3xl border border-[#5B2D90]/80 p-5 sm:p-7 flex flex-col justify-between min-h-[78vh]">
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-purple-300">
                <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                LIVE
              </span>
              <span className="text-neutral-300">
                GODIGITIFY 2026© ENTERPRISE LAUNCH
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
              {/* Live Telemetry Log */}
              <div className="w-full sm:w-80 space-y-1.5 font-mono text-[11px] bg-black/55 border border-white/10 rounded-xl p-3.5 backdrop-blur-md">
                <div className="text-purple-300">[AI-Agent] workflow pipeline ready</div>
                <div className="text-sky-300">[SecOps] zero-trust TLS 1.3 verified</div>
                <div className="text-emerald-300">[Cloud] 99.99% uptime cluster active</div>
                <div className="pt-2 border-t border-white/10 text-neutral-400 flex items-center justify-between">
                  <span>Send to the console...</span>
                  <span>→</span>
                </div>
              </div>

              {/* PiP Command Deck */}
              <div className="w-56 rounded-xl border border-[#5B2D90]/60 bg-[#0B1F3A]/85 p-3 backdrop-blur-md text-[11px] font-mono">
                <div className="text-purple-300 mb-1">Godigitify Ops</div>
                <div className="text-neutral-200">
                  AI-Enabled · Security-First · Growth-Driven
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BEAT 08 (40s-45s): Glowing Horizon + Giant GODIGITIFY + Vertical Laser Beams */}
        <div
          id="portal-beat-8"
          className="relative min-h-screen flex flex-col items-center justify-end px-6 sm:px-12 pb-20 pt-32 text-white overflow-hidden"
        >
          {/* Thin Horizontal Light Horizon */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[44%] h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent shadow-[0_0_26px_rgba(168,85,247,0.95)]"
          />

          {/* Vertical Purple Laser Grid Lines at Bottom */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-44 opacity-70 pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(91,45,144,0.65) 0px, rgba(91,45,144,0.65) 1px, transparent 1px, transparent 30px)",
              maskImage: "linear-gradient(to top, black 0%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)",
            }}
          />

          <div className="relative max-w-5xl w-full mx-auto space-y-10 text-center">
            <h2 className="text-4xl sm:text-7xl lg:text-8xl font-bold tracking-[0.22em] uppercase text-neutral-200">
              GODIGITIFY
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-left text-xs font-mono text-neutral-300 max-w-3xl mx-auto">
              <div className="space-y-1.5">
                <Link href="/products" className="block hover:text-white">
                  AI &amp; Agents
                </Link>
                <Link href="/solutions" className="block hover:text-white">
                  SaaS Platforms
                </Link>
                <Link href="/contact" className="block hover:text-white">
                  Start Project
                </Link>
              </div>
              <div className="space-y-1.5">
                <Link href="/about" className="block hover:text-white">
                  About Us
                </Link>
                <Link href="/insights" className="block hover:text-white">
                  Insights
                </Link>
                <Link href="/security" className="block hover:text-white">
                  Security
                </Link>
              </div>
              <div className="col-span-2 space-y-1 text-neutral-400">
                <div>[01] GODIGITIFY TECHNOLOGIES</div>
                <div>[02] AI-ENABLED · SECURITY-FIRST</div>
                <div>[03] GROWTH-DRIVEN · WE DIGITIFY POSSIBILITIES</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
