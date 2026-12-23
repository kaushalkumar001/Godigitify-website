"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import styles from "./work-opener.module.css";

export interface OpenerItem {
  name: string;
  kind: string;
  image: string;
  color: string;
  href: string;
  cta: string;
  url?: string;
}

/** A row of closed projects, one of them open. Side by side on large screens, stacked on small ones. */
export default function WorkOpener({ items }: { items: OpenerItem[] }) {
  const [open, setOpen] = useState(0);

  const choose = (i: number, label: HTMLElement) => {
    setOpen(i);
    // stacked: a panel closing above pulls this one up, so bring it back below the header
    window.setTimeout(() => {
      const top = label.getBoundingClientRect().top;
      if (top < 72) window.scrollBy({ top: top - 80, behavior: "smooth" });
    }, 600);
  };

  return (
    <div className={styles.row} style={{ "--closed": items.length - 1 } as React.CSSProperties}>
      {items.map((item, i) => {
        const on = i === open;
        return (
          <div
            key={item.name}
            className={`${styles.panel} text-white`}
            data-open={on}
            style={{ background: item.color }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && window.matchMedia("(min-width: 1024px)").matches) setOpen(i);
            }}
          >
            <button type="button" aria-expanded={on} aria-controls={`opener-${i}`} onClick={(e) => choose(i, e.currentTarget)} className={styles.label}>
              <span className={styles.name}>{item.name}</span>
              <Plus className={`${styles.plus} w-5 h-5 shrink-0`} aria-hidden />
            </button>
            <div id={`opener-${i}`} className={styles.body} inert={!on}>
              <div className={styles.inner}>
                <Link href={item.href} tabIndex={-1} aria-hidden className={styles.shot}>
                  <Image src={item.image} alt="" fill priority={i === 0} loading={i === 0 ? undefined : "eager"} sizes="(min-width: 1024px) 740px, 100vw" className="object-cover object-top" />
                </Link>
                <div className="p-5 lg:px-7 lg:py-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                  <p>
                    <span className={`${styles.openName} text-2xl font-medium tracking-tight`}>{item.name}</span>
                    <span className="block text-[15px] text-white/80">{item.kind}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold text-[15px]">
                    <Link href={item.href} className="inline-flex items-center gap-2 bg-white hover:bg-[#EFEAF6] text-[#0B1F3A] px-5 py-3 transition-colors">
                      {item.cta}
                      <span className="sr-only">: {item.name}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden />
                    </Link>
                    {item.url && (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 underline underline-offset-4 decoration-1 hover:decoration-2">
                        Open live
                        <span className="sr-only">: {item.name} (opens in a new tab)</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
