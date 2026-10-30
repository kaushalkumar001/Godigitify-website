"use client";

import React, { useState } from "react";
import Link from "next/link";
import Logo from "../_components/Logo";
import {
  Sparkles,
  ArrowRight,
  Check,
  Globe,
  Palette,
  ShoppingBag,
  Calendar,
  Layers,
} from "lucide-react";
import { SHOWCASE_TEMPLATES } from "../data";
import { saveProject } from "@/lib/godigitifyStore";

export default function GetStartedPage() {
  const [step, setStep] = useState(1);
  const [selectedGoal, setSelectedGoal] = useState("Bookings & Appointments");
  const [selectedTemplate, setSelectedTemplate] = useState("balance-wellness");
  const [siteName, setSiteName] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);

  const goals = [
    { id: "Bookings & Appointments", icon: Calendar, desc: "Schedule appointments, workshops & intake" },
    { id: "Online Store & Commerce", icon: ShoppingBag, desc: "Sell physical products, merchandise & digital items" },
    { id: "Portfolio & Visual Showcase", icon: Palette, desc: "Cinematic galleries for creatives & photographers" },
    { id: "SaaS & Tech Platform", icon: Layers, desc: "High-conversion software & product landing pages" },
  ];

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSubdomain = (siteName || "mysite").toLowerCase().replace(/[^a-z0-9]/g, "") || "mysite";
    try {
      await saveProject({
        name: siteName || "My Iconic Site",
        goal: selectedGoal,
        template: selectedTemplate,
        subdomain: cleanSubdomain,
        customDomain: `${cleanSubdomain}.com`,
      });
    } catch (err) {
      console.error("Failed to save project:", err);
    }
    setIsCompleted(true);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between pb-8 border-b border-white/10 mb-8">
          <Logo size="md" theme="dark" />
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400">
            <span className={step >= 1 ? "text-white font-bold" : ""}>1. Goal</span>
            <span>&rarr;</span>
            <span className={step >= 2 ? "text-white font-bold" : ""}>2. Template</span>
            <span>&rarr;</span>
            <span className={step >= 3 ? "text-white font-bold" : ""}>3. Domain</span>
          </div>
        </div>

        {isCompleted ? (
          <div className="bg-neutral-950 border border-white/15 rounded-3xl p-10 sm:p-14 text-center space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8" />
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              Your Godigitify Workspace is Ready!
            </h1>

            <p className="text-sm text-neutral-300 max-w-md mx-auto">
              We&apos;ve scaffolded <span className="font-semibold text-white">{siteName || "My Iconic Site"}</span> using the{" "}
              <span className="font-semibold text-white">{selectedTemplate}</span> design tokens and live booking engine.
            </p>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 max-w-sm mx-auto font-mono text-xs text-neutral-300">
              https://{(siteName || "mysite").toLowerCase().replace(/[^a-z0-9]/g, "")}.godigitify.app
            </div>

            <div className="pt-4 flex justify-center gap-4">
              <Link
                href="/"
                className="px-8 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-neutral-200 transition-all shadow-xl"
              >
                Open Studio Canvas &rarr;
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-neutral-950 border border-white/15 rounded-3xl p-8 sm:p-12 shadow-2xl">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Step 1 of 3
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                    What are you building today?
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                    This helps our engine configure your primary navigation and checkout capabilities.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {goals.map((g) => {
                    const Icon = g.icon;
                    const isSelected = selectedGoal === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setSelectedGoal(g.id)}
                        className={`p-5 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                          isSelected
                            ? "bg-white text-black border-white shadow-xl scale-[1.02]"
                            : "bg-neutral-900/80 text-neutral-200 border-white/10 hover:border-white/20 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <Icon className={`w-5 h-5 ${isSelected ? "text-black" : "text-neutral-400"}`} />
                          {isSelected && <Check className="w-4 h-4 text-black font-bold" />}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold">{g.id}</h4>
                          <p className={`text-xs mt-1 ${isSelected ? "text-neutral-700" : "text-neutral-400"}`}>
                            {g.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-6 border-t border-white/10 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-8 py-3 bg-white text-black hover:bg-neutral-200 font-bold text-xs uppercase tracking-wider rounded-sm transition-all flex items-center gap-2"
                  >
                    <span>Continue to Templates</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Step 2 of 3
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                    Choose your baseline design
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                    Every element and font can be modified later in the studio editor.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {SHOWCASE_TEMPLATES.slice(0, 3).map((t) => {
                    const isSelected = selectedTemplate === t.id;
                    return (
                      <div
                        key={t.id}
                        onClick={() => setSelectedTemplate(t.id)}
                        className={`cursor-pointer p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                          isSelected
                            ? "bg-neutral-900 border-white ring-2 ring-white/50 shadow-xl"
                            : "bg-neutral-900/50 border-white/10 hover:border-white/20"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] uppercase font-bold text-neutral-400">{t.category}</span>
                            {isSelected && <Check className="w-4 h-4 text-emerald-400" />}
                          </div>
                          <h4 className="text-lg font-bold text-white">{t.title}</h4>
                          <p className="text-xs text-neutral-400 mt-1 line-clamp-2">{t.description}</p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-neutral-400 flex items-center justify-between">
                          <span>{t.theme} aesthetic</span>
                          <span className="text-white font-semibold underline">Select</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-6 border-t border-white/10 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-2.5 text-xs font-semibold text-neutral-400 hover:text-white"
                  >
                    &larr; Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-8 py-3 bg-white text-black hover:bg-neutral-200 font-bold text-xs uppercase tracking-wider rounded-sm transition-all flex items-center gap-2"
                  >
                    <span>Continue to Domain</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleFinish} className="space-y-6 animate-in fade-in">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Step 3 of 3
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                    Name your site
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                    You will receive a free temporary staging URL and can attach your custom domain anytime.
                  </p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-2">
                    Site or Brand Name
                  </label>
                  <input
                    type="text"
                    required
                    value={siteName}
                    onChange={(e) => setSiteName(e.target.value)}
                    placeholder="e.g. Balance Wellness Studio"
                    className="w-full bg-neutral-900 border border-white/15 focus:border-white text-white px-4 py-3 rounded-lg text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 text-xs text-neutral-300">
                  <Globe className="w-5 h-5 text-cyan-400 shrink-0" />
                  <span>
                    Staging Domain:{" "}
                    <span className="font-mono text-white">
                      {(siteName || "mysite").toLowerCase().replace(/[^a-z0-9]/g, "") || "mysite"}.godigitify.app
                    </span>
                  </span>
                </div>

                <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-2.5 text-xs font-semibold text-neutral-400 hover:text-white"
                  >
                    &larr; Back
                  </button>
                  <button
                    type="submit"
                    className="px-9 py-3.5 bg-white text-black hover:bg-neutral-200 font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-xl flex items-center gap-2 active:scale-95"
                  >
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Launch Godigitify Studio</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
