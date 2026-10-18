"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Palette,
  Type,
  Layout,
  Sliders,
  RefreshCw,
  ArrowRight,
  Smartphone,
  Monitor,
} from "lucide-react";

export default function EnvironmentSection() {
  const [activeFont, setActiveFont] = useState<"serif" | "sans" | "mono">("serif");
  const [activeTheme, setActiveTheme] = useState<"noir" | "terrazzo" | "aegean" | "minimal">("noir");
  const [showBookings, setShowBookings] = useState(true);
  const [deviceView, setDeviceView] = useState<"desktop" | "mobile">("desktop");

  const themes = {
    noir: {
      bg: "bg-neutral-950",
      card: "bg-neutral-900 border-white/10 text-white",
      accent: "text-sky-400 bg-sky-400/10 border-sky-400/30",
      button: "bg-white text-black hover:bg-neutral-200",
      text: "text-neutral-300",
      subtext: "text-neutral-400",
      title: "text-white",
    },
    terrazzo: {
      bg: "bg-[#e8dfd5]",
      card: "bg-[#f5ede3] border-stone-300 text-stone-900",
      accent: "text-amber-800 bg-amber-800/10 border-amber-800/30",
      button: "bg-stone-900 text-white hover:bg-stone-800",
      text: "text-stone-700",
      subtext: "text-stone-500",
      title: "text-stone-950",
    },
    aegean: {
      bg: "bg-slate-950",
      card: "bg-slate-900 border-cyan-500/20 text-white",
      accent: "text-cyan-400 bg-cyan-400/10 border-cyan-400/30",
      button: "bg-cyan-400 text-black hover:bg-cyan-300 font-bold",
      text: "text-slate-300",
      subtext: "text-slate-400",
      title: "text-white",
    },
    minimal: {
      bg: "bg-white",
      card: "bg-neutral-50 border-neutral-200 text-neutral-900",
      accent: "text-neutral-900 bg-neutral-200 border-neutral-300",
      button: "bg-neutral-950 text-white hover:bg-neutral-800",
      text: "text-neutral-700",
      subtext: "text-neutral-500",
      title: "text-neutral-950",
    },
  };

  const fontClass = {
    serif: "font-serif",
    sans: "font-sans",
    mono: "font-mono",
  }[activeFont];

  const currentTheme = themes[activeTheme];

  return (
    <section className="py-24 sm:py-32 bg-black text-white border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">
            <Sliders className="w-4 h-4 text-purple-400" />
            <span>Interactive Studio Sandbox</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white leading-tight">
            Design freely. Change everything in real time.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-3">
            Test typography scales, color palettes, and commerce blocks below to see how effortless brand transformation is with Godigitify.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" /> Design Tokens
              </h3>
              <button
                type="button"
                onClick={() => {
                  setActiveFont("serif");
                  setActiveTheme("noir");
                  setShowBookings(true);
                }}
                className="text-[11px] text-neutral-400 hover:text-white flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            <div>
              <label className="text-xs font-semibold text-neutral-300 block mb-2.5 flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-neutral-400" /> Typography Hierarchy
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["serif", "sans", "mono"] as const).map((font) => (
                  <button
                    key={font}
                    type="button"
                    onClick={() => setActiveFont(font)}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all border ${
                      activeFont === font
                        ? "bg-white text-black border-white shadow"
                        : "bg-white/5 text-neutral-400 border-white/10 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {font}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-neutral-300 block mb-2.5 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-neutral-400" /> Global Palette
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "noir", label: "Obsidian Noir", dot: "bg-neutral-950 border-white/40" },
                  { id: "terrazzo", label: "Warm Terrazzo", dot: "bg-[#e8dfd5] border-stone-600" },
                  { id: "aegean", label: "Aegean Cyan", dot: "bg-slate-900 border-cyan-400" },
                  { id: "minimal", label: "Pure Minimal", dot: "bg-white border-neutral-400" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTheme(item.id as any)}
                    className={`flex items-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-all border ${
                      activeTheme === item.id
                        ? "bg-white/15 text-white border-white/40"
                        : "bg-white/5 text-neutral-400 border-white/10 hover:text-white"
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full border ${item.dot}`}></span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <label className="text-xs font-semibold text-neutral-300 block mb-2.5 flex items-center gap-1.5">
                <Layout className="w-3.5 h-3.5 text-neutral-400" /> Component Modules
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                <span className="text-xs text-neutral-200">Live Booking Widget</span>
                <input
                  type="checkbox"
                  checked={showBookings}
                  onChange={(e) => setShowBookings(e.target.checked)}
                  className="rounded bg-neutral-800 text-white focus:ring-0 w-4 h-4 cursor-pointer"
                />
              </label>
            </div>

            <div className="pt-4 border-t border-white/10">
              <Link
                href="/get-started"
                className="w-full flex items-center justify-center gap-2 bg-white text-black font-bold text-xs uppercase tracking-wider py-3 rounded-lg hover:bg-neutral-200 transition-all shadow-lg"
              >
                <span>Export to Godigitify Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col items-center">
            <div className="w-full flex items-center justify-between px-4 py-2 bg-neutral-900 border border-white/10 rounded-t-2xl text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                <span className="ml-2 font-mono text-[11px] text-neutral-400">
                  preview.godigitify.live
                </span>
              </div>

              <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/5">
                <button
                  type="button"
                  onClick={() => setDeviceView("desktop")}
                  className={`p-1 rounded ${
                    deviceView === "desktop" ? "bg-white/20 text-white" : "text-neutral-500"
                  }`}
                  aria-label="Desktop view"
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceView("mobile")}
                  className={`p-1 rounded ${
                    deviceView === "mobile" ? "bg-white/20 text-white" : "text-neutral-500"
                  }`}
                  aria-label="Mobile view"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div
              className={`w-full transition-all duration-300 border-x border-b border-white/10 rounded-b-2xl overflow-hidden p-6 sm:p-10 ${
                currentTheme.bg
              } ${fontClass} ${
                deviceView === "mobile" ? "max-w-sm shadow-2xl mx-auto" : "w-full"
              }`}
            >
              <div className="flex items-center justify-between pb-6 border-b border-current/10">
                <span className={`text-lg font-bold tracking-tight ${currentTheme.title}`}>
                  KINETIC STUDIO
                </span>
                <div className={`hidden sm:flex items-center gap-4 text-xs ${currentTheme.subtext}`}>
                  <span>Exhibitions</span>
                  <span>Archives</span>
                  <span>Contact</span>
                </div>
                <button
                  type="button"
                  className={`text-xs px-3 py-1.5 rounded uppercase font-semibold ${currentTheme.button}`}
                >
                  Join List
                </button>
              </div>

              <div className="py-12 sm:py-16 text-center max-w-lg mx-auto">
                <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full border mb-4 inline-block ${currentTheme.accent}`}>
                  Autumn Collection 2026
                </span>
                <h3 className={`text-3xl sm:text-5xl font-bold tracking-tight leading-none mb-4 ${currentTheme.title}`}>
                  Form Meets Pure Momentum
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${currentTheme.text}`}>
                  An exploration of contemporary movement, spatial architecture, and sensory acoustics.
                </p>

                {showBookings && (
                  <div className={`p-4 rounded-xl border shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-left ${currentTheme.card}`}>
                    <div>
                      <h4 className="text-xs font-bold">Upcoming Gallery Session</h4>
                      <p className="text-[10px] opacity-75">Saturday 7:00 PM • 12 seats remaining</p>
                    </div>
                    <button
                      type="button"
                      className={`text-xs uppercase font-bold px-4 py-2 rounded ${currentTheme.button} shrink-0`}
                    >
                      Reserve Pass
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
