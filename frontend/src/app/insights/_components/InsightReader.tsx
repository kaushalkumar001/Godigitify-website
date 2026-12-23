"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Download, Link2, X } from "lucide-react";
import { INSIGHTS, INSIGHT_TYPES, type Insight } from "../insightsData";
import InsightCover from "./InsightCover";
import styles from "./insights.module.css";

function download(item: Insight) {
  const text = `# ${item.title}

Published by Godigitify
${[item.category, item.date ?? item.level].filter(Boolean).join(", ")}

${item.desc}

## Key points

${item.highlights.map((h) => `- ${h}`).join("\n")}

## Summary

${item.content.join("\n\n")}

Questions? https://godigitify.com/contact
`;
  const url = URL.createObjectURL(new Blob([text], { type: "text/markdown;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `Godigitify-${item.id}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

/** Side panel for one piece. Uses the native dialog, so focus stays inside and Escape closes it. */
export default function InsightReader({ item, onClose, onOpen }: { item: Insight | null; onClose: () => void; onOpen: (item: Insight) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
    document.documentElement.style.overflow = item ? "hidden" : "";
    scroller.current?.scrollTo(0, 0);
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [item]);

  const copy = async () => {
    if (!item) return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/insights?read=${item.id}`);
      setCopied(item.id);
      window.setTimeout(() => setCopied(null), 2500);
    } catch {
      // clipboard blocked: the address bar already holds the same link
    }
  };

  const same = item ? INSIGHTS.filter((i) => i.type === item.type) : [];
  const next = item ? same[(same.indexOf(item) + 1) % same.length] : null;
  const type = item && INSIGHT_TYPES.find((t) => t.key === item.type)!;
  const tool = "inline-flex items-center gap-2 px-3 py-2.5 text-[15px] font-medium text-neutral-700 hover:text-[#47216B] hover:bg-[#EFEAF6] transition-colors cursor-pointer";

  return (
    <dialog
      ref={dialog}
      data-lenis-prevent
      aria-labelledby="reader-title"
      className={styles.reader}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {item && type && next && (
        <div className={`${styles.panel} ml-auto flex h-full w-full max-w-[760px] flex-col bg-white text-neutral-950`}>
          <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-3 sm:px-7 py-2.5">
            <div className="flex">
              <button type="button" onClick={copy} className={tool}>
                {copied === item.id ? <Check className="w-4 h-4" aria-hidden /> : <Link2 className="w-4 h-4" aria-hidden />}
                <span aria-live="polite">{copied === item.id ? "Link copied" : "Copy link"}</span>
              </button>
              <button type="button" onClick={() => download(item)} className={tool}>
                <Download className="w-4 h-4" aria-hidden />
                Download
              </button>
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className={tool}>
              <X className="w-5 h-5" aria-hidden />
            </button>
          </div>

          <div ref={scroller} className="flex-1 overflow-y-auto overscroll-contain">
            <div className="px-5 sm:px-10 lg:px-14 pt-9 sm:pt-12 pb-12">
              <p className="text-base font-medium text-[#5B2D90]">
                {type.one}
                <span className="font-normal text-neutral-600">
                  {", "}
                  {item.date ?? item.category}
                </span>
              </p>
              <h2 id="reader-title" className="mt-2 text-[30px] sm:text-[42px] font-medium tracking-tight leading-[1.1] text-balance">
                {item.title}
              </h2>
              <p className="mt-5 text-lg sm:text-xl text-neutral-700 leading-relaxed">{item.desc}</p>
              {item.type !== "blog" && <InsightCover item={item} variant="art" className="mt-8 aspect-[16/8]" />}

              <h3 className="mt-10 text-xl font-medium tracking-tight">Key points</h3>
              <ul className="mt-3 border-t border-neutral-300">
                {item.highlights.map((h) => (
                  <li key={h} className="border-b border-neutral-300 py-4 text-[17px] leading-relaxed">
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-10 grid gap-5 text-[17px] sm:text-lg leading-[1.7] text-neutral-800">
                {item.content.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-12 bg-[#EFEAF6] p-6 sm:p-8">
                <h3 className="text-2xl font-medium tracking-tight">{item.type === "report" || item.type === "guide" ? `Want the full ${item.type}?` : "Want to talk it through?"}</h3>
                <p className="mt-2 text-base text-neutral-700 leading-relaxed">
                  {item.type === "report" || item.type === "guide" ? "This is a summary. Send us a request and our team will follow up with you." : "Tell us what you are working on and our team will follow up with you."}
                </p>
                <Link
                  href={item.type === "report" || item.type === "guide" ? `/contact?inquiry=${type.one}&title=${encodeURIComponent(item.title)}` : "/contact"}
                  className="mt-5 inline-flex items-center gap-2 bg-[#47216B] hover:bg-[#361952] text-white font-semibold text-[15px] px-6 py-3.5 transition-colors"
                >
                  {item.type === "report" || item.type === "guide" ? `Request the full ${item.type}` : "Contact us"}
                  <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            </div>

            <button type="button" onClick={() => onOpen(next)} className="group flex w-full items-center justify-between gap-6 border-t border-neutral-300 px-5 sm:px-10 lg:px-14 py-8 text-left cursor-pointer">
              <span>
                <span className="block text-[15px] text-neutral-600">Next {type.one.toLowerCase()}</span>
                <span className="mt-1 block text-xl sm:text-2xl font-medium tracking-tight leading-snug group-hover:text-[#5B2D90] transition-colors">{next.title}</span>
              </span>
              <ArrowRight className="w-6 h-6 shrink-0 text-[#5B2D90]" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
