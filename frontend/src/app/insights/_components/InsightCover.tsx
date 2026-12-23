import React from "react";
import type { Insight } from "../insightsData";
import styles from "./insights.module.css";

/* Every cover is drawn from the piece's own subject, in five brand colours. */
const P = "#47216B";
const N = "#0B1F3A";
const L = "#C9B6F2";
const O = "#FFB899";
const W = "#FFFFFF";

type Look = { bg: string; ink: string; art: React.ReactNode };
const ring = (cx: number, cy: number, r: number, stroke: string, w = 2) => <circle key={`${cx}-${cy}-${r}`} cx={cx} cy={cy} r={r} fill="none" stroke={stroke} strokeWidth={w} />;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/* art sits in a 300 x 240 box */
const LOOKS: Record<string, Look> = {
  // one agent, many tools
  "state-of-ai-2026": {
    bg: P,
    ink: W,
    art: (
      <>
        {[
          [52, 52, 15],
          [150, 30, 10],
          [246, 66, 19],
          [258, 172, 11],
          [160, 214, 16],
          [48, 184, 21],
        ].map(([x, y, r], i) => (
          <g key={i}>
            <path d={`M150 122L${x} ${y}`} stroke={L} strokeWidth="2" />
            <circle cx={x} cy={y} r={r} fill={i % 3 === 2 ? O : i % 2 ? W : L} />
          </g>
        ))}
        <circle cx="150" cy="122" r="42" fill={W} />
        <circle cx="150" cy="122" r="18" fill={P} />
      </>
    ),
  },
  // cost coming down in steps
  "cloud-roi-index": {
    bg: "#DDE4FD",
    ink: N,
    art: (
      <>
        {[200, 168, 140, 100, 74, 52].map((h, i) => (
          <rect key={i} x={12 + i * 47} y={224 - h} width="38" height={h} fill={i === 5 ? O : i > 2 ? P : N} />
        ))}
      </>
    ),
  },
  // layers of a data stack
  "data-stack-analytics": {
    bg: N,
    ink: W,
    art: (
      <>
        {[3, 2, 1, 0].map((i) => (
          <path key={i} d={`M150 ${24 + i * 40}L272 ${74 + i * 40}L150 ${124 + i * 40}L28 ${74 + i * 40}Z`} fill={[O, W, L, "#6B45A3"][i]} stroke={N} strokeWidth="4" />
        ))}
      </>
    ),
  },
  // layers of protection around one keyhole
  "cybersecurity-digital-trust": {
    bg: "#EFEAF6",
    ink: P,
    art: (
      <>
        {[112, 92, 72].map((r) => ring(150, 120, r, P, 3))}
        <circle cx="150" cy="120" r="52" fill={P} />
        <circle cx="150" cy="110" r="13" fill={O} />
        <path d="M144 116L156 116L161 146L139 146Z" fill={O} />
      </>
    ),
  },
  // a path with decisions on it
  "agentic-ai-playbook": {
    bg: N,
    ink: W,
    art: (
      <>
        <path d="M34 40H150V118H262V200H92" fill="none" stroke={L} strokeWidth="3" />
        <rect x="14" y="20" width="58" height="40" fill={W} />
        <path d="M150 82L188 118L150 154L112 118Z" fill={O} />
        <circle cx="262" cy="118" r="21" fill={L} />
        <rect x="66" y="180" width="58" height="40" fill={W} />
        <path d="M196 184L224 200L196 216Z" fill={O} />
      </>
    ),
  },
  // one block becomes many
  "monolith-to-microservices": {
    bg: L,
    ink: P,
    art: (
      <>
        <rect x="16" y="50" width="118" height="140" fill={P} />
        {range(12).map((i) => (
          <rect key={i} x={164 + (i % 3) * 43} y={48 + Math.floor(i / 3) * 37} width="32" height="27" fill={i % 5 === 1 ? W : i % 4 === 0 ? O : P} />
        ))}
      </>
    ),
  },
  "realtime-data-streaming": {
    bg: P,
    ink: W,
    art: (
      <>
        {range(7).map((i) => (
          <g key={i}>
            <path d={`M10 ${30 + i * 30}H290`} stroke={L} strokeOpacity=".4" strokeWidth="2" />
            <rect x={20 + ((i * 83) % 170)} y={23 + i * 30} width={46 + ((i * 37) % 50)} height="14" fill={i % 3 === 1 ? O : W} />
          </g>
        ))}
      </>
    ),
  },
  "design-system-guide": {
    bg: "#FFDECE",
    ink: P,
    art: (
      <>
        <rect x="42" y="16" width="100" height="100" fill={P} />
        <circle cx="208" cy="66" r="50" fill={W} />
        <path d="M42 226A100 100 0 0 1 142 126V226Z" fill={W} />
        <path d="M158 126H258L158 226Z" fill={O} />
      </>
    ),
  },
  // nine of ten never make it
  "why-ai-pocs-fail": {
    bg: "#FFDECE",
    ink: P,
    art: (
      <>
        {range(10).map((i) => (
          <circle key={i} cx={38 + (i % 5) * 56} cy={i > 4 ? 156 : 84} r="22" fill={i === 8 ? P : "none"} stroke={P} strokeWidth="3" />
        ))}
      </>
    ),
  },
  "frontend-performance-60fps": {
    bg: N,
    ink: W,
    art: (
      <>
        {range(20).map((i) => (
          <rect key={i} x={12 + i * 14} y={i === 13 ? 60 : 100} width="6" height={i === 13 ? 120 : 40} fill={i === 13 ? O : L} />
        ))}
      </>
    ),
  },
  // a tangle, then a straight line
  "shift-to-intelligent-automation": {
    bg: L,
    ink: P,
    art: (
      <>
        <path d="M10 120C40 20 90 30 70 110S20 200 80 190S150 60 100 60S60 170 130 170S150 120 176 120H290" fill="none" stroke={P} strokeWidth="5" />
        <circle cx="236" cy="120" r="17" fill={O} />
      </>
    ),
  },
  "distributed-systems-reliability": {
    bg: P,
    ink: W,
    art: (
      <>
        <path d="M150 50L60 186H240Z" fill="none" stroke={L} strokeWidth="3" />
        {[
          [150, 54, W],
          [62, 184, O],
          [238, 184, L],
        ].map(([x, y, c]) => (
          <circle key={String(x)} cx={x} cy={y} r="36" fill={String(c)} />
        ))}
      </>
    ),
  },
  // ninety days, filling up
  "blog-ai-agent-first-90-days": {
    bg: "#EFEAF6",
    ink: P,
    art: (
      <>
        {range(90).map((i) => (
          <rect key={i} x={18 + (i % 10) * 27} y={5 + Math.floor(i / 10) * 26} width="20" height="19" fill={i === 89 ? O : i > 59 ? P : i > 29 ? "#8D6CC4" : L} />
        ))}
      </>
    ),
  },
};

const FALLBACK = LOOKS["design-system-guide"];

/** `poster` prints the title on the cover; `art` is the drawing alone. Decorative: the title is always beside it. */
export default function InsightCover({ item, variant = "poster", className = "" }: { item: Insight; variant?: "poster" | "art"; className?: string }) {
  const { bg, ink, art } = LOOKS[item.id] ?? FALLBACK;
  const drawing = (
    <svg viewBox="0 0 300 240" className={styles.drawing}>
      {art}
    </svg>
  );
  if (variant === "art") {
    return (
      <div aria-hidden className={`${styles.artOnly} ${className}`} style={{ background: bg }}>
        {drawing}
      </div>
    );
  }
  return (
    <div aria-hidden className={`${styles.cover} ${className}`} style={{ background: bg, color: ink }}>
      <div className={styles.sheet}>
        <p className={styles.coverTitle}>{item.title}</p>
        {drawing}
        <p className={styles.coverFoot}>
          <span>{item.category}</span>
          <span>Godigitify</span>
        </p>
      </div>
    </div>
  );
}
